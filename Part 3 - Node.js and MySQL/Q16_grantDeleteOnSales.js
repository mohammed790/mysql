const { pool, DB_NAME } = require("./Q1_dbInit");
const { verifyAdminKey } = require("./Q14_createStoreManager");

// Q16: Grant DELETE permission to 'store_manager' ONLY on the Sales table
// POST /admin/users/store-manager/grant-delete-sales
async function grantDeleteOnSales(req, res, next) {
  try {
    if (!verifyAdminKey(req, res)) return;

    await pool.query(
      `GRANT DELETE ON \`${DB_NAME}\`.Sales TO 'store_manager'@'localhost'`
    );

    await pool.query("FLUSH PRIVILEGES");

    return res.status(200).json({
      message: `DELETE permission granted to 'store_manager'@'localhost' on '${DB_NAME}.Sales' only.`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = grantDeleteOnSales;
