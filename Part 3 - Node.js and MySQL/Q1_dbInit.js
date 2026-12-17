const path = require("path");
const mysql = require("mysql2/promise");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = Number(process.env.DB_PORT) || 3306;
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "retail_store";

if (!/^[a-zA-Z0-9_]+$/.test(DB_NAME)) {
  throw new Error(
    `Invalid DB_NAME "${DB_NAME}". Only letters, numbers, and underscores are allowed.`
  );
}

// Q1: Configure a MySQL connection pool using mysql2/promise
const pool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,
});

/**
 * Creates the database (if it does not exist) and creates the
 * Suppliers, Products, and Sales tables with primary & foreign keys.
 */
async function initDatabase() {
  // 1. Bootstrap connection without selecting a database so we can create it if missing
  const bootstrapConn = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  try {
    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await bootstrapConn.end();
  }

  // 2. Create Suppliers table first (referenced by Products.SupplierID)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT PRIMARY KEY AUTO_INCREMENT,
      SupplierName TEXT,
      ContactNumber TEXT
    )
  `);

  // 3. Create Products table with FK referencing Suppliers(SupplierID)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT PRIMARY KEY AUTO_INCREMENT,
      ProductName TEXT,
      Price DECIMAL(10, 2),
      StockQuantity INT,
      SupplierID INT,
      CONSTRAINT fk_products_supplier
        FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
        ON DELETE SET NULL
        ON UPDATE CASCADE
    )
  `);

  // 4. Create Sales table with FK referencing Products(ProductID)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT PRIMARY KEY AUTO_INCREMENT,
      ProductID INT,
      QuantitySold INT,
      SaleDate DATE,
      CONSTRAINT fk_sales_product
        FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
    )
  `);

  return {
    database: DB_NAME,
    tables: ["Suppliers", "Products", "Sales"],
  };
}

// Express endpoint handler: POST /init-db
async function initDatabaseHandler(req, res, next) {
  try {
    const info = await initDatabase();
    return res.status(200).json({
      message: "Database and tables initialized successfully.",
      ...info,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  pool,
  DB_NAME,
  initDatabase,
  initDatabaseHandler,
};

// Allow standalone execution: node "Part 3 - Node.js and MySQL/Q1_dbInit.js"
if (require.main === module) {
  initDatabase()
    .then((info) => {
      console.log("Database initialized successfully:", info);
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to initialize database:", err.message);
      process.exit(1);
    });
}
