const { pool } = require("./Q1_dbInit");

// Q13: Retrieve all sales including ProductName, QuantitySold, and SaleDate using SQL JOIN
// GET /reports/sales-details
async function getSalesDetails(req, res, next) {
  try {
    const [rows] = await pool.execute(`
      SELECT
        s.SaleID,
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM Sales s
      INNER JOIN Products p ON s.ProductID = p.ProductID
      ORDER BY s.SaleDate DESC, s.SaleID ASC
    `);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No sales records found." });
    }

    return res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = getSalesDetails;
