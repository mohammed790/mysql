const express = require("express");
const { pool, DB_NAME } = require("./Q1_dbInit");

const router = express.Router();

// Helper to check if a column exists on a table
async function columnExists(tableName, columnName) {
  const [rows] = await pool.execute(
    `SELECT COUNT(*) AS count
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [DB_NAME, tableName, columnName]
  );
  return rows[0].count > 0;
}

// Q5.1: Add a Category column to the Products table — POST /schema/products/add-category
router.post("/products/add-category", async (req, res, next) => {
  try {
    if (await columnExists("Products", "Category")) {
      return res.status(200).json({
        message: "Category column already exists in Products table.",
      });
    }

    await pool.query(
      "ALTER TABLE Products ADD COLUMN Category VARCHAR(100)"
    );

    return res.status(200).json({
      message: "Category column added to Products table successfully.",
    });
  } catch (err) {
    next(err);
  }
});

// Q5.2: Remove the Category column from the Products table — DELETE /schema/products/remove-category
router.delete("/products/remove-category", async (req, res, next) => {
  try {
    if (!(await columnExists("Products", "Category"))) {
      return res.status(404).json({
        message: "Category column does not exist in Products table.",
      });
    }

    await pool.query("ALTER TABLE Products DROP COLUMN Category");

    return res.status(200).json({
      message: "Category column removed from Products table successfully.",
    });
  } catch (err) {
    next(err);
  }
});

// Q5.3: Change ContactNumber to VARCHAR(15) — PATCH /schema/suppliers/contact-number
router.patch("/suppliers/contact-number", async (req, res, next) => {
  try {
    await pool.query(
      "ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)"
    );

    return res.status(200).json({
      message: "Suppliers.ContactNumber changed to VARCHAR(15) successfully.",
    });
  } catch (err) {
    next(err);
  }
});

// Q5.4: Add a NOT NULL constraint to ProductName — PATCH /schema/products/product-name-not-null
router.patch("/products/product-name-not-null", async (req, res, next) => {
  try {
    const [nullRows] = await pool.execute(
      "SELECT COUNT(*) AS count FROM Products WHERE ProductName IS NULL"
    );
    if (nullRows[0].count > 0) {
      return res.status(409).json({
        message:
          "Cannot add NOT NULL constraint while existing Products rows have NULL ProductName.",
      });
    }

    await pool.query(
      "ALTER TABLE Products MODIFY COLUMN ProductName TEXT NOT NULL"
    );

    return res.status(200).json({
      message: "NOT NULL constraint added to Products.ProductName successfully.",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
