const indexRouter = require("express").Router();
const { addCategoryController } = require('@/controllers/index');

indexRouter.get("/", (req, res) => {
  res.render("home");
});

indexRouter.post('/', addCategoryController);

module.exports = indexRouter;
