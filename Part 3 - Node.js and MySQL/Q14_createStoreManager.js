const { pool, DB_NAME } = require("./Q1_dbInit");

function verifyAdminKey(req, res) {
  const expectedKey = process.env.ADMIN_API_KEY || "super-secret-admin-key";
  const providedKey = req.headers["x-admin-key"];

  if (!providedKey || providedKey !== expectedKey) {
    res.status(401).json({
      message: "Unauthorized. Provide a valid 'x-admin-key' header.",
    });
    return false;
  }
  return true;
}

// Q14: Create MySQL user 'store_manager' and grant SELECT, INSERT, UPDATE on all tables
// POST /admin/users/store-manager
async function createStoreManager(req, res, next) {
  try {
    if (!verifyAdminKey(req, res)) return;

    const password =
      (req.body && req.body.password) ||
      process.env.STORE_MANAGER_PASSWORD ||
      "StoreManager@123";

    await pool.query(
      "CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY ?",
      [password]
    );

    await pool.query(
      `GRANT SELECT, INSERT, UPDATE ON \`${DB_NAME}\`.* TO 'store_manager'@'localhost'`
    );

    await pool.query("FLUSH PRIVILEGES");

    return res.status(201).json({
      message: `User 'store_manager'@'localhost' created and granted SELECT, INSERT, UPDATE on '${DB_NAME}.*'.`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStoreManager,
  verifyAdminKey,
};
