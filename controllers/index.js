const db = require("@/db/queries");

exports.getHomePage = async (req, res) => {
  const categorys = await db.getAllCategory();
  res.render("home", { categorys });
};

exports.addCategoryController = async (req, res) => {
  const { categoryName } = req.body;
  await db.createCategory(categoryName);

  res.redirect("/");
};
