const pool = require("@/db/pool");

exports.getAllCategory = async () => {
  try {
    const { rows } = await pool.query(`SELECT * FROM categories;`);
    return rows;
  } catch (error) {
    throw new Error(`Failed to load categories: ${error.message}`);
  }
};

exports.getAllProduct = async () => {
  try {
    const { rows } = await pool.query(`SELECT * FROM products;`);
    return rows;
  } catch (error) {
    throw new Error(`Failed to load products: ${error.message}`);
  }
};

exports.getProductCategory = async (category_id) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM products WHERE category_id = $1;`,
      [category_id]
    );
    return rows;
  } catch (error) {
    throw new Error(`Failed to find products: ${error.message}`);
  }
};

exports.createCategory = async (name) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM categories WHERE name = $1;`,
      [name]
    );

    if (rows.length === 0) {
      await pool.query(`INSERT INTO categories (name) VALUES ($1);`, [name]);
    }
  } catch (error) {
    throw new Error(`Failed to create category: ${error.message}`);
  }
};

exports.addProduct = async (name, price, quantity, category_id) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM products WHERE name = $1;`,
      [name]
    );

    if (rows.length === 0) {
      await pool.query(
        `INSERT INTO products (name, price, quantity, category_id) VALUES ($1, $2, $3, $4);`,
        [name, price, quantity, category_id]
      );
    }

    if (rows.length > 0) {
      await pool.query(
        `UPDATE products SET name = $1, price = $2, quantity = $3, category_id = $4 WHERE id = $5`,
        [name, price, quantity, category_id, rows[0].id]
      );
    }
  } catch (error) {
    throw new Error(`Failed to add products: ${error.message}`);
  }
};

exports.deleteProduct = async (id) => {
  try {
    await pool.query(`DELETE FROM products WHERE id = $1`, [id]);
  } catch (error) {
    throw new Error(`Failed to delete products: ${error.message}`);
  }
};

exports.deleteCategory = async (id) => {
  try {
    await pool.query(`DELETE FROM products WHERE category_id = $1`, [id]);
    await pool.query(`DELETE FROM categories WHERE id = $1`, [id]);
  } catch (error) {
    throw new Error(`Failed to delete category: ${error.message}`);
  }
};
