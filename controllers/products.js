const db = require("@/db/queries");

exports.getProductsPage = async (req, res) => {
  const categorys = await db.getAllCategory();
  const products = await db.getAllProduct();
  res.render("products", { categorys, products });
};
