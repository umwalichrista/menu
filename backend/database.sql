CREATE DATABASE IF NOT EXISTS menu_hub;
USE menu_hub;

CREATE TABLE IF NOT EXISTS settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  table_count INT NOT NULL DEFAULT 20,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(255) NOT NULL,
  category_id INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_menu_items_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  table_number VARCHAR(20) NOT NULL,
  status ENUM('pending', 'accepted', 'cancelled') NOT NULL DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_item_id INT NOT NULL,
  quantity INT NOT NULL,
  price_at_order DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_menu_item FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);

INSERT INTO settings (table_count)
SELECT 20
WHERE NOT EXISTS (SELECT 1 FROM settings);

INSERT INTO categories (name) VALUES
('Appetizers'),
('Mains'),
('Drinks')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO menu_items (name, description, category_id, price) VALUES
('Crispy Calamari', 'Lightly fried squid with garlic aioli', (SELECT id FROM categories WHERE name = 'Appetizers'), 8500),
('Bruschetta', 'Toasted bread, tomatoes, basil, olive oil', (SELECT id FROM categories WHERE name = 'Appetizers'), 6000),
('Grilled Chicken Bowl', 'Herb chicken, rice, greens, tahini', (SELECT id FROM categories WHERE name = 'Mains'), 14000),
('Mushroom Risotto', 'Creamy arborio rice with parmesan', (SELECT id FROM categories WHERE name = 'Mains'), 13500),
('Sparkling Lemonade', 'Fresh lemon with sparkling water', (SELECT id FROM categories WHERE name = 'Drinks'), 4000),
('Cold Brew Coffee', 'Slow-brewed coffee over ice', (SELECT id FROM categories WHERE name = 'Drinks'), 3750);
