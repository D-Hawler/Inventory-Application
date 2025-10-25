const pool = require("@/db/pool");

exports.addCategory = async (name) => {
  await pool.query(`INSERT INTO categories (name) VALUES ($1);`, [name]);
};

exports.addProduct = async (name, price, quantity, category_id) => {
  await pool.query(
    `INSERT INTO categories (name, price, quantity, category_id) VALUES ($1, $2, $3, $4);`,
    [name, price, quantity, category_id]
  );
};
