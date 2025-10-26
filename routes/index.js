const indexRouter = require("express").Router();
const { getHomePage, addCategoryController } = require("@/controllers/index");

indexRouter.get("/", getHomePage);
indexRouter.post("/", addCategoryController);

module.exports = indexRouter;
