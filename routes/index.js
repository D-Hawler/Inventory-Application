const indexRouter = require("express").Router();

indexRouter.get("/", (req, res) => {
  res.render("home");
});

module.exports = indexRouter;
