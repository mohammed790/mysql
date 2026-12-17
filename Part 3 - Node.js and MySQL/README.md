# Part 3: Retail Store RESTful API (Node.js, Express.js & MySQL)

## Quick Start

1. Configure your MySQL credentials in `../.env` (copied from `../.env.example`).
2. Start the server from the `Assignment 4` root folder:
   ```bash
   npm start
   ```
3. Optional: Run the standalone seed script (Q6):
   ```bash
   npm run seed
   ```
4. Import `../Assignment4.postman_collection.json` into Postman to test all 16 tasks.

---

## Files & Endpoint Mapping (Q1 – Q16)

| File | Question | Endpoints / Purpose |
| :--- | :---: | :--- |
| `Q1_dbInit.js` | **Q1** | MySQL `mysql2/promise` pool, auto-creates DB & `Suppliers`, `Products`, `Sales` tables (`POST /init-db`) |
| `Q2_productsCrud.js` | **Q2** | `POST /products`, `GET /products`, `GET /products/:id`, `PATCH/PUT /products/:id`, `DELETE /products/:id` |
| `Q3_suppliersCrud.js` | **Q3** | `POST /suppliers`, `GET /suppliers`, `GET /suppliers/:id`, `PATCH/PUT /suppliers/:id`, `DELETE /suppliers/:id` |
| `Q4_salesManagement.js` | **Q4** | `POST /sales`, `GET /sales`, `GET /sales/product/:productId` |
| `Q5_schemaModifications.js` | **Q5** | `POST /schema/products/add-category`, `DELETE /schema/products/remove-category`, `PATCH /schema/suppliers/contact-number`, `PATCH /schema/products/product-name-not-null` |
| `Q6_seedData.js` | **Q6** | `POST /seed` (and standalone script) — inserts `FreshFoods`, `Milk`/`Bread`/`Eggs`, and 2 units `Milk` sale on `2025-05-20` |
| `Q7_updateBreadPrice.js` | **Q7** | `PATCH /products/bread/price` — updates `Bread` price to `25.00` |
| `Q8_deleteEggs.js` | **Q8** | `DELETE /products/eggs` — deletes product `Eggs` |
| `Q9_totalQuantitySold.js` | **Q9** | `GET /reports/total-quantity-sold` — aggregate `SUM(QuantitySold)` per product |
| `Q10_highestStockProduct.js` | **Q10** | `GET /reports/highest-stock` — product(s) with highest `StockQuantity` |
| `Q11_suppliersStartingWithF.js` | **Q11** | `GET /reports/suppliers-starting-with-f` — suppliers matching `LIKE 'F%'` |
| `Q12_unsoldProducts.js` | **Q12** | `GET /reports/unsold-products` — products with no rows in `Sales` |
| `Q13_salesDetailsJoin.js` | **Q13** | `GET /reports/sales-details` — all sales with `ProductName`, `QuantitySold`, `SaleDate` via `INNER JOIN` |
| `Q14_createStoreManager.js` | **Q14** | `POST /admin/users/store-manager` — creates `store_manager` & grants `SELECT, INSERT, UPDATE` on all tables |
| `Q15_revokeUpdatePermission.js` | **Q15** | `POST /admin/users/store-manager/revoke-update` — revokes `UPDATE` from `store_manager` |
| `Q16_grantDeleteOnSales.js` | **Q16** | `POST /admin/users/store-manager/grant-delete-sales` — grants `DELETE` to `store_manager` on `Sales` only |
| `admin_permissions.sql` | **Q14–Q16** | Standalone MySQL SQL script for user creation and privilege management |
| `server.js` | **Main** | Express entry point mounting all routers and handlers in exact route order |
