const { addCategory } = require('@/db/queries');

exports.addCategoryController = async (req, res) => {
    const { categoryName } = req.body;
    await addCategory(categoryName);

    res.render("home");
};
