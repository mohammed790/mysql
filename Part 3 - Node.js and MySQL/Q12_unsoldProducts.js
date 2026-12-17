const { pool } = require("./Q1_dbInit");

// Q12: Retrieve all products that have never been sold
// GET /reports/unsold-products
async function getUnsoldProducts(req, res, next) {
  try {
    const [rows] = await pool.execute(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
    `);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "All products have been sold at least once.",
      });
    }

    return res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = getUnsoldProducts;
