const db = require("./database");
function all() {
  const list = db
    .prepare("SELECT id,name,icon,color,created_at FROM habits ORDER BY id")
    .all();
  const entries = db.prepare("SELECT habit_id,day,status FROM entries").all();
  return list.map((habit) => ({
    ...habit,
    entries: Object.fromEntries(
      entries
        .filter((entry) => entry.habit_id === habit.id)
        .map(({ day, status }) => [day, status]),
    ),
  }));
}
function create(name, icon, color) {
  const result = db
    .prepare("INSERT INTO habits(name,icon,color) VALUES(?,?,?)")
    .run(name, icon, color);
  return db
    .prepare("SELECT id,name,icon,color,created_at FROM habits WHERE id=?")
    .get(result.lastInsertRowid);
}
function setStatus(id, day, status) {
  if (status === "none")
    return db
      .prepare("DELETE FROM entries WHERE habit_id=? AND day=?")
      .run(id, day);
  return db
    .prepare(
      "INSERT INTO entries(habit_id,day,status) VALUES(?,?,?) ON CONFLICT(habit_id,day) DO UPDATE SET status=excluded.status",
    )
    .run(id, day, status);
}
function remove(id) {
  return db.prepare("DELETE FROM habits WHERE id=?").run(id).changes > 0;
}
module.exports = { all, create, setStatus, remove };
