const db = require("@/db/queries");

exports.getProductsPage = async (req, res, next) => {
  try {
    const categorys = await db.getAllCategory();
    const products = await db.getAllProduct();
    res.render("products", { categorys, products });
  } catch (error) {
    next(error);
  }
};

exports.getCategoryPage = async (req, res, next) => {
  try {
    const { categoryName } = req.params;

    const categorys = await db.getAllCategory();
    const category = categorys.find(
      (category) => category.name === categoryName
    );

    const products = await db.getProductCategory(category.id);
    res.render("products", { categorys, products });
  } catch (error) {
    next(error);
  }
};

exports.addCategoryController = async (req, res, next) => {
  try {
    const { categoryName } = req.body;
    await db.createCategory(categoryName);

    res.redirect(req.headers.referer);
  } catch (error) {
    next(error);
  }
};

exports.addProductController = async (req, res, next) => {
  try {
    const { nameProduct, priceProduct, quantityProduct, category_id } =
      req.body;
    await db.addProduct(
      nameProduct,
      priceProduct,
      quantityProduct,
      category_id
    );

    res.redirect(req.headers.referer);
  } catch (error) {
    next(error);
  }
};

exports.deleteProductController = async (req, res, next) => {
  try {
    const { id } = req.query;
    await db.deleteProduct(id);

    res.redirect(req.headers.referer);
  } catch (error) {
    next(error);
  }
};

exports.deleteCategoryController = async (req, res, next) => {
  try {
    const { id } = req.query;
    await db.deleteCategory(id);

    res.redirect(req.headers.referer);
  } catch (error) {
    next(error);
  }
};
