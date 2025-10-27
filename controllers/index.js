const db = require("@/db/queries");

exports.getHomePage = async (req, res, next) => {
  try {
    const categorys = await db.getAllCategory();
    res.render("home", { categorys });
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
