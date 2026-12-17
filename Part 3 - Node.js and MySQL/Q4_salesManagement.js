const express = require("express");
const { pool } = require("./Q1_dbInit");

const router = express.Router();

// Q4.1: Record a sale — POST /sales
router.post("/", async (req, res, next) => {
  const connection = await pool.getConnection();
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body || {};

    if (!ProductID || !QuantitySold || Number(QuantitySold) <= 0) {
      return res.status(400).json({
        message: "Valid ProductID and positive QuantitySold are required.",
      });
    }

    const saleDateValue = SaleDate || new Date().toISOString().slice(0, 10);

    await connection.beginTransaction();

    const [products] = await connection.execute(
      "SELECT ProductID, ProductName, StockQuantity FROM Products WHERE ProductID = ? FOR UPDATE",
      [Number(ProductID)]
    );

    if (products.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Product not found." });
    }

    const product = products[0];
    if (product.StockQuantity < Number(QuantitySold)) {
      await connection.rollback();
      return res.status(400).json({
        message: `Insufficient stock. Available: ${product.StockQuantity}, requested: ${QuantitySold}.`,
      });
    }

    const [saleResult] = await connection.execute(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
      [Number(ProductID), Number(QuantitySold), saleDateValue]
    );

    await connection.execute(
      "UPDATE Products SET StockQuantity = StockQuantity - ? WHERE ProductID = ?",
      [Number(QuantitySold), Number(ProductID)]
    );

    await connection.commit();

    const [created] = await pool.execute(
      "SELECT * FROM Sales WHERE SaleID = ?",
      [saleResult.insertId]
    );

    return res.status(201).json({
      message: "Sale recorded successfully.",
      sale: created[0],
    });
  } catch (err) {
    await connection.rollback();
    next(err);
  } finally {
    connection.release();
  }
});

// Q4.2: Retrieve all sales — GET /sales
router.get("/", async (req, res, next) => {
  try {
    const [sales] = await pool.execute("SELECT * FROM Sales");
    return res.status(200).json(sales);
  } catch (err) {
    next(err);
  }
});

// Q4.3: Retrieve sales for a specific product — GET /sales/product/:productId
router.get("/product/:productId", async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);
    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const [products] = await pool.execute(
      "SELECT ProductID, ProductName FROM Products WHERE ProductID = ?",
      [productId]
    );
    if (products.length === 0) {
      return res.status(404).json({ message: "Product not found." });
    }

    const [sales] = await pool.execute(
      "SELECT * FROM Sales WHERE ProductID = ? ORDER BY SaleDate DESC",
      [productId]
    );

    return res.status(200).json({
      product: products[0],
      sales,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
