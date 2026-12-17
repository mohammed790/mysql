const express = require("express");
const { pool } = require("./Q1_dbInit");

const router = express.Router();

// Q2.1: Create a product — POST /products
router.post("/", async (req, res, next) => {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body || {};

    if (!ProductName || Price === undefined || StockQuantity === undefined) {
      return res.status(400).json({
        message: "ProductName, Price, and StockQuantity are required.",
      });
    }

    if (SupplierID !== undefined && SupplierID !== null) {
      const [suppliers] = await pool.execute(
        "SELECT SupplierID FROM Suppliers WHERE SupplierID = ?",
        [SupplierID]
      );
      if (suppliers.length === 0) {
        return res.status(404).json({ message: "Supplier not found." });
      }
    }

    const [result] = await pool.execute(
      `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
       VALUES (?, ?, ?, ?)`,
      [ProductName, Number(Price), Number(StockQuantity), SupplierID ?? null]
    );

    const [created] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [result.insertId]
    );

    return res.status(201).json({
      message: "Product created successfully.",
      product: created[0],
    });
  } catch (err) {
    next(err);
  }
});

// Q2.2: Retrieve all products — GET /products
router.get("/", async (req, res, next) => {
  try {
    const [products] = await pool.execute("SELECT * FROM Products");
    return res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// Q2.3: Retrieve a product by ID — GET /products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Q2.4: Update a product — PATCH /products/:id and PUT /products/:id
async function updateProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const [existing] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ message: "Product not found." });
    }

    const { ProductName, Price, StockQuantity, SupplierID } = req.body || {};
    const fields = [];
    const values = [];

    if (ProductName !== undefined) {
      fields.push("ProductName = ?");
      values.push(ProductName);
    }
    if (Price !== undefined) {
      fields.push("Price = ?");
      values.push(Number(Price));
    }
    if (StockQuantity !== undefined) {
      fields.push("StockQuantity = ?");
      values.push(Number(StockQuantity));
    }
    if (SupplierID !== undefined) {
      if (SupplierID !== null) {
        const [suppliers] = await pool.execute(
          "SELECT SupplierID FROM Suppliers WHERE SupplierID = ?",
          [SupplierID]
        );
        if (suppliers.length === 0) {
          return res.status(404).json({ message: "Supplier not found." });
        }
      }
      fields.push("SupplierID = ?");
      values.push(SupplierID);
    }

    if (fields.length === 0) {
      return res.status(400).json({
        message: "Provide at least one field to update (ProductName, Price, StockQuantity, SupplierID).",
      });
    }

    values.push(id);
    await pool.execute(
      `UPDATE Products SET ${fields.join(", ")} WHERE ProductID = ?`,
      values
    );

    const [updated] = await pool.execute(
      "SELECT * FROM Products WHERE ProductID = ?",
      [id]
    );

    return res.status(200).json({
      message: "Product updated successfully.",
      product: updated[0],
    });
  } catch (err) {
    next(err);
  }
}

router.patch("/:id", updateProduct);
router.put("/:id", updateProduct);

// Q2.5: Delete a product — DELETE /products/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const [result] = await pool.execute(
      "DELETE FROM Products WHERE ProductID = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.status(200).json({ message: "Product deleted successfully." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
