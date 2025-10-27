const express = require("express");
const path = require("node:path");
require("module-alias/register");
require("dotenv").config();

const indexRouter = require("@/routes/index");
const productsRouter = require("@/routes/products");
const { init } = require("@/db/init");

const app = express();

(async () => {
  await init();
})();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use("/", indexRouter);

app.use("/products", productsRouter);

app.use((err, req, res, next) => {
  console.log(err);
  res.render('error', {back: req.headers.referer});
});

const PORT = process.env.PORT;
app.listen(PORT, (error) => {
  if (error) throw new Error(error);

  console.log(`http://localhost:${PORT}/`);
});
