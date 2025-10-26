const db = require("@/db/queries");

exports.getProductsPage = async (req, res) => {
  const categorys = await db.getAllCategory();
  const products = await db.getAllProduct();
  res.render("products", { categorys, products });
};

exports.getCategoryPage = async (req, res) => {
  const { categoryName } = req.params;

  const categorys = await db.getAllCategory();
  const category = categorys.find((category) => category.name === categoryName);

  const products = await db.getProductCategory(category.id);
  res.render("products", { categorys, products });
};

exports.addCategoryController = async (req, res) => {
  const { categoryName } = req.body;
  await db.createCategory(categoryName);

  res.redirect(req.headers.referer);
};

exports.addProductController = async (req, res) => {
  const { nameProduct, priceProduct, quantityProduct, category_id } = req.body;
  await db.addProduct(nameProduct, priceProduct, quantityProduct, category_id);

  res.redirect(req.headers.referer);
};
