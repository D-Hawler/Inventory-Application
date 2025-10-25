const productsRouter = require("express").Router();
const { getProductsPage } = require("@/controllers/products");

productsRouter.get("/", getProductsPage);

module.exports = productsRouter;
