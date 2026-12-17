const { pool } = require("./Q1_dbInit");

// Q10: Retrieve the product with the highest stock quantity
// GET /reports/highest-stock
async function getHighestStockProduct(req, res, next) {
  try {
    const [rows] = await pool.execute(`
      SELECT *
      FROM Products
      WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)
    `);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No products found." });
    }

    return res.status(200).json(rows.length === 1 ? rows[0] : rows);
  } catch (err) {
    next(err);
  }
}

module.exports = getHighestStockProduct;
