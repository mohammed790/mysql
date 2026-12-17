const { pool } = require("./Q1_dbInit");

// Q7: Update the price of 'Bread' to 25.00 — PATCH /products/bread/price
async function updateBreadPrice(req, res, next) {
  try {
    const newPrice =
      req.body && req.body.price !== undefined ? Number(req.body.price) : 25.0;

    const [result] = await pool.execute(
      "UPDATE Products SET Price = ? WHERE ProductName = ?",
      [newPrice, "Bread"]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Bread' not found." });
    }

    const [updated] = await pool.execute(
      "SELECT * FROM Products WHERE ProductName = ?",
      ["Bread"]
    );

    return res.status(200).json({
      message: `Price of 'Bread' updated to ${newPrice.toFixed(2)} successfully.`,
      products: updated,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = updateBreadPrice;
