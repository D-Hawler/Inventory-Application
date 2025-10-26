const productsRouter = require("express").Router();
const { getProductsPage, getCategoryPage } = require("@/controllers/products");

productsRouter.get("/", getProductsPage);
productsRouter.get("/:categoryName", getCategoryPage);

module.exports = productsRouter;
