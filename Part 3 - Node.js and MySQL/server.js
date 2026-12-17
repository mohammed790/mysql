const path = require("path");
const express = require("express");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const { initDatabase, initDatabaseHandler } = require("./Q1_dbInit");
const productsRouter = require("./Q2_productsCrud");
const suppliersRouter = require("./Q3_suppliersCrud");
const salesRouter = require("./Q4_salesManagement");
const schemaRouter = require("./Q5_schemaModifications");
const { seedDataHandler } = require("./Q6_seedData");
const updateBreadPrice = require("./Q7_updateBreadPrice");
const deleteEggs = require("./Q8_deleteEggs");
const getTotalQuantitySold = require("./Q9_totalQuantitySold");
const getHighestStockProduct = require("./Q10_highestStockProduct");
const getSuppliersStartingWithF = require("./Q11_suppliersStartingWithF");
const getUnsoldProducts = require("./Q12_unsoldProducts");
const getSalesDetails = require("./Q13_salesDetailsJoin");
const { createStoreManager } = require("./Q14_createStoreManager");
const revokeUpdatePermission = require("./Q15_revokeUpdatePermission");
const grantDeleteOnSales = require("./Q16_grantDeleteOnSales");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Retail Store RESTful API (Assignment 4 - Part 3) is running.",
  });
});

// Q1: Initialize database & tables
app.post("/init-db", initDatabaseHandler);

// Q6: Seed initial data (FreshFoods, Milk/Bread/Eggs, and 2 units Milk sale)
app.post("/seed", seedDataHandler);

// Q7 & Q8: Specific product endpoints (registered BEFORE /products/:id)
app.patch("/products/bread/price", updateBreadPrice);
app.delete("/products/eggs", deleteEggs);

// Q2: CRUD operations for Products
app.use("/products", productsRouter);

// Q3: CRUD operations for Suppliers
app.use("/suppliers", suppliersRouter);

// Q4: Sales management endpoints
app.use("/sales", salesRouter);

// Q5: Database schema modification endpoints
app.use("/schema", schemaRouter);

// Q9 - Q13: Reporting endpoints
app.get("/reports/total-quantity-sold", getTotalQuantitySold);
app.get("/reports/highest-stock", getHighestStockProduct);
app.get("/reports/suppliers-starting-with-f", getSuppliersStartingWithF);
app.get("/reports/unsold-products", getUnsoldProducts);
app.get("/reports/sales-details", getSalesDetails);

// Q14 - Q16: Secure MySQL user & permission administration endpoints
app.post("/admin/users/store-manager", createStoreManager);
app.post("/admin/users/store-manager/revoke-update", revokeUpdatePermission);
app.post("/admin/users/store-manager/grant-delete-sales", grantDeleteOnSales);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found.` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: "Internal server error.",
    error: err.message || err.code || "Unknown error",
  });
});

async function startServer() {
  try {
    await initDatabase();
    console.log("MySQL database and tables are ready.");
  } catch (err) {
    console.warn(
      `Warning: Could not auto-initialize MySQL on startup (${err.message || err.code}). ` +
        "Verify MySQL is running and .env credentials are set, then call POST /init-db."
    );
  }

  return app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
