const habits = require("../models/habit");
const icons = new Set([
  "📚",
  "🏃",
  "💧",
  "🧘",
  "✍️",
  "🥗",
  "🎸",
  "🌿",
  "💤",
  "✦",
]);
const colors = new Set([
  "#8072dc",
  "#e89171",
  "#5fa991",
  "#d17ca1",
  "#568fc1",
  "#c89b4e",
]);
function key(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return {
      key: key(d),
      label: new Intl.DateTimeFormat("en", { weekday: "short" }).format(d),
      date: d.getDate(),
      today: i === 6,
    };
  });
}
function home(_req, res) {
  const list = habits.all(),
    week = days();
  res.render("index", {
    habits: list,
    days: week,
    completed: list.filter((h) => h.entries[week[6].key] === "done").length,
  });
}
function create(req, res) {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (!name || name.length > 80)
    return res.status(400).send("Enter a habit name with 1 to 80 characters.");
  habits.create(
    name,
    icons.has(req.body.icon) ? req.body.icon : "✦",
    colors.has(req.body.color) ? req.body.color : "#8072dc",
  );
  return res.redirect("/");
}
function setStatus(req, res) {
  const id = Number(req.params.id),
    { day, status } = req.body;
  if (
    !Number.isInteger(id) ||
    id < 1 ||
    !/^\d{4}-\d{2}-\d{2}$/.test(day || "") ||
    !["done", "missed", "none"].includes(status)
  )
    return res.status(400).send("Invalid habit status update.");
  habits.setStatus(id, day, status);
  return res.redirect("/");
}
function remove(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || !habits.remove(id))
    return res.status(404).send("Habit not found.");
  return res.redirect("/");
}
module.exports = { home, create, setStatus, remove };
