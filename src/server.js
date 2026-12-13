const express = require("express");
const path = require("node:path");
const routes = require("./routes/habitRoutes");
const app = express();
const port = Number(process.env.PORT) || 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use("/assets", express.static(path.join(__dirname, "../public")));
app.use("/", routes);
app.use((_req, res) => res.status(404).send("Page not found"));
if (require.main === module)
  app.listen(port, () =>
    console.log(`Habit Tracker at http://localhost:${port}`),
  );
module.exports = app;
