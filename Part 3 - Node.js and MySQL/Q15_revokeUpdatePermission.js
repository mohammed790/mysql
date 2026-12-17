const { pool, DB_NAME } = require("./Q1_dbInit");
const { verifyAdminKey } = require("./Q14_createStoreManager");

// Q15: Revoke UPDATE permission from 'store_manager'
// POST /admin/users/store-manager/revoke-update
async function revokeUpdatePermission(req, res, next) {
  try {
    if (!verifyAdminKey(req, res)) return;

    await pool.query(
      `REVOKE UPDATE ON \`${DB_NAME}\`.* FROM 'store_manager'@'localhost'`
    );

    await pool.query("FLUSH PRIVILEGES");

    return res.status(200).json({
      message: `UPDATE permission revoked from 'store_manager'@'localhost' on '${DB_NAME}.*'.`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = revokeUpdatePermission;
