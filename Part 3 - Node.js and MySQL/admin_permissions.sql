-- Standalone SQL Script for Questions 14, 15, and 16
-- Run with a MySQL account that has CREATE USER and GRANT OPTION privileges (e.g., root).

-- Q14: Create MySQL user 'store_manager' and grant SELECT, INSERT, UPDATE on all tables
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'StoreManager@123';
GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Q15: Revoke the UPDATE permission from 'store_manager'
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Q16: Grant DELETE permission to 'store_manager' only on the Sales table
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Optional verification
SHOW GRANTS FOR 'store_manager'@'localhost';
