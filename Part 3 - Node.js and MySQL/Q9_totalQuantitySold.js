const { pool } = require("./Q1_dbInit");

// Q9: Retrieve total quantity sold for each product using SQL aggregate functions
// GET /reports/total-quantity-sold
async function getTotalQuantitySold(req, res, next) {
  try {
    const [rows] = await pool.execute(`
      SELECT
        p.ProductID,
        p.ProductName,
        COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
      ORDER BY TotalQuantitySold DESC, p.ProductID ASC
    `);

    return res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = getTotalQuantitySold;
