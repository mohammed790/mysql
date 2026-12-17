const { pool, initDatabase } = require("./Q1_dbInit");

/**
 * Q6: Inserts the initial seed data:
 *  a. Supplier 'FreshFoods' with contact number '01001234567'
 *  b. Three products provided by 'FreshFoods':
 *       i.   'Milk'  (Price: 15.00, StockQuantity: 50)
 *       ii.  'Bread' (Price: 10.00, StockQuantity: 30)
 *       iii. 'Eggs'  (Price: 20.00, StockQuantity: 40)
 *  c. Sale of 2 units of 'Milk' made on '2025-05-20'
 */
async function seedInitialData() {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // a. Add supplier 'FreshFoods' (reuse if already exists)
    const [existingSuppliers] = await connection.execute(
      "SELECT SupplierID FROM Suppliers WHERE SupplierName = ? LIMIT 1",
      ["FreshFoods"]
    );

    let supplierId;
    if (existingSuppliers.length > 0) {
      supplierId = existingSuppliers[0].SupplierID;
    } else {
      const [supRes] = await connection.execute(
        "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
        ["FreshFoods", "01001234567"]
      );
      supplierId = supRes.insertId;
    }

    // b. Insert the three products provided by 'FreshFoods'
    const productsToInsert = [
      { name: "Milk", price: 15.0, stock: 50 },
      { name: "Bread", price: 10.0, stock: 30 },
      { name: "Eggs", price: 20.0, stock: 40 },
    ];

    const insertedProducts = {};
    for (const item of productsToInsert) {
      const [existingProd] = await connection.execute(
        "SELECT ProductID FROM Products WHERE ProductName = ? AND SupplierID = ? LIMIT 1",
        [item.name, supplierId]
      );

      if (existingProd.length > 0) {
        insertedProducts[item.name] = existingProd[0].ProductID;
      } else {
        const [prodRes] = await connection.execute(
          `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
           VALUES (?, ?, ?, ?)`,
          [item.name, item.price, item.stock, supplierId]
        );
        insertedProducts[item.name] = prodRes.insertId;
      }
    }

    // c. Add a record for the sale of 2 units of 'Milk' made on '2025-05-20'
    const milkId = insertedProducts.Milk;
    const [existingSale] = await connection.execute(
      `SELECT SaleID FROM Sales
       WHERE ProductID = ? AND QuantitySold = ? AND SaleDate = ?
       LIMIT 1`,
      [milkId, 2, "2025-05-20"]
    );

    let saleId;
    if (existingSale.length > 0) {
      saleId = existingSale[0].SaleID;
    } else {
      const [saleRes] = await connection.execute(
        "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
        [milkId, 2, "2025-05-20"]
      );
      saleId = saleRes.insertId;
    }

    await connection.commit();

    return {
      supplier: {
        SupplierID: supplierId,
        SupplierName: "FreshFoods",
        ContactNumber: "01001234567",
      },
      products: insertedProducts,
      sale: {
        SaleID: saleId,
        ProductID: milkId,
        QuantitySold: 2,
        SaleDate: "2025-05-20",
      },
    };
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

// Express endpoint handler: POST /seed
async function seedDataHandler(req, res, next) {
  try {
    const seeded = await seedInitialData();
    return res.status(201).json({
      message: "Initial data seeded successfully.",
      data: seeded,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  seedInitialData,
  seedDataHandler,
};

// Allow standalone script execution: node "Part 3 - Node.js and MySQL/Q6_seedData.js"
if (require.main === module) {
  (async () => {
    try {
      await initDatabase();
      const seeded = await seedInitialData();
      console.log("Initial data seeded successfully:", seeded);
      process.exit(0);
    } catch (err) {
      console.error("Failed to seed initial data:", err.message);
      process.exit(1);
    }
  })();
}
