const pool = require("@/db/pool");

exports.init = async () => {
  console.log("Checking the database structure...");

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        quantity NUMERIC(10, 2) NOT NULL,
        category_id INTEGER REFERENCES categories(id)
      );
    `);

    console.log("The database is ready");
  } catch (error) {
    console.error("Error creating table:", error.message);
  }
};
