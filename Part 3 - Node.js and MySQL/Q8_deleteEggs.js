const { pool } = require("./Q1_dbInit");

// Q8: Delete the product 'Eggs' — DELETE /products/eggs
async function deleteEggs(req, res, next) {
  try {
    const [result] = await pool.execute(
      "DELETE FROM Products WHERE ProductName = ?",
      ["Eggs"]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Eggs' not found." });
    }

    return res.status(200).json({
      message: "Product 'Eggs' deleted successfully.",
      deletedCount: result.affectedRows,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = deleteEggs;
