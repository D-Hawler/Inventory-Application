const productsRouter = require("express").Router();
const controllers = require("@/controllers/products");

productsRouter.get("/", controllers.getProductsPage);
productsRouter.post("/", controllers.addProductController);

productsRouter.get("/delete", controllers.deleteProductController);
productsRouter.get("/deleteCategory", controllers.deleteCategoryController);

productsRouter.get("/:categoryName", controllers.getCategoryPage);

module.exports = productsRouter;
