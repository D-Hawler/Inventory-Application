const express = require("express");
const path = require("node:path");
require("module-alias/register");

const indexRouter = require("@/routes");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use("/", indexRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) throw new Error(error);

  console.log(`http://localhost:${PORT}/`);
});
