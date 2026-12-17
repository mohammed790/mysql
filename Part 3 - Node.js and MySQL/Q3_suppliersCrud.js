const express = require("express");
const { pool } = require("./Q1_dbInit");

const router = express.Router();

// Q3.1: Create a supplier — POST /suppliers
router.post("/", async (req, res, next) => {
  try {
    const { SupplierName, ContactNumber } = req.body || {};

    if (!SupplierName || !ContactNumber) {
      return res.status(400).json({
        message: "SupplierName and ContactNumber are required.",
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
      [SupplierName, ContactNumber]
    );

    const [created] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [result.insertId]
    );

    return res.status(201).json({
      message: "Supplier created successfully.",
      supplier: created[0],
    });
  } catch (err) {
    next(err);
  }
});

// Q3.2: Retrieve all suppliers — GET /suppliers
router.get("/", async (req, res, next) => {
  try {
    const [suppliers] = await pool.execute("SELECT * FROM Suppliers");
    return res.status(200).json(suppliers);
  } catch (err) {
    next(err);
  }
});

// Convenience endpoint: Retrieve a supplier by ID — GET /suppliers/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid supplier ID." });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Supplier not found." });
    }

    return res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Q3.3: Update supplier information — PATCH /suppliers/:id and PUT /suppliers/:id
async function updateSupplier(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid supplier ID." });
    }

    const [existing] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ message: "Supplier not found." });
    }

    const { SupplierName, ContactNumber } = req.body || {};
    const fields = [];
    const values = [];

    if (SupplierName !== undefined) {
      fields.push("SupplierName = ?");
      values.push(SupplierName);
    }
    if (ContactNumber !== undefined) {
      fields.push("ContactNumber = ?");
      values.push(ContactNumber);
    }

    if (fields.length === 0) {
      return res.status(400).json({
        message: "Provide at least one field to update (SupplierName, ContactNumber).",
      });
    }

    values.push(id);
    await pool.execute(
      `UPDATE Suppliers SET ${fields.join(", ")} WHERE SupplierID = ?`,
      values
    );

    const [updated] = await pool.execute(
      "SELECT * FROM Suppliers WHERE SupplierID = ?",
      [id]
    );

    return res.status(200).json({
      message: "Supplier updated successfully.",
      supplier: updated[0],
    });
  } catch (err) {
    next(err);
  }
}

router.patch("/:id", updateSupplier);
router.put("/:id", updateSupplier);

// Q3.4: Delete a supplier — DELETE /suppliers/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid supplier ID." });
    }

    const [result] = await pool.execute(
      "DELETE FROM Suppliers WHERE SupplierID = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found." });
    }

    return res.status(200).json({ message: "Supplier deleted successfully." });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
