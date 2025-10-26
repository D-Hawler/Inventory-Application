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
