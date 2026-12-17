const { pool } = require("./Q1_dbInit");

// Q11: Retrieve suppliers whose names start with 'F'
// GET /reports/suppliers-starting-with-f
async function getSuppliersStartingWithF(req, res, next) {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "No suppliers found starting with 'F'.",
      });
    }

    return res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = getSuppliersStartingWithF;
