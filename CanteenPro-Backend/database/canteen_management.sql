DROP DATABASE IF EXISTS canteen_management;
CREATE DATABASE canteen_management;
USE canteen_management;

-- Project compatible users table: admin + student login both here
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student') DEFAULT 'student'
);

-- Extra staff table from your database
CREATE TABLE staff (
    staff_id INT AUTO_INCREMENT PRIMARY KEY,
    staff_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15),
    designation VARCHAR(50)
);

-- Project compatible food table + your Quantity and Availability_Status columns
CREATE TABLE food_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    food_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    quantity INT NOT NULL DEFAULT 0,
    availability_status VARCHAR(20) DEFAULT 'Available'
);

-- Project compatible orders table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('Pending', 'Preparing', 'Ready', 'Delivered', 'Completed') DEFAULT 'Pending',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Project compatible order details table
CREATE TABLE order_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    food_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES food_items(id) ON DELETE CASCADE
);

-- Extra payment table from your database
CREATE TABLE payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    payment_mode VARCHAR(20),
    amount DECIMAL(10,2),
    payment_date DATE,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Login data
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'subham.sahu@nist.edu', 'subham123', 'admin'),
('System Manager', 'manager@nist.edu', 'manager123', 'admin'),
('Anisha Swain', 'anisha.swain@nist.edu', 'anisha123', 'admin'),
('Prabhasini Nayak', 'prabhasini.nayak@nist.edu', 'prabhasini123', 'admin'),
('Subham Sahu', 'subham.sahu.cse@nist.edu', 'subham123', 'student'),
('Rahul Das', 'rahul.das@nist.edu', 'rahul123', 'student'),
('Priya Mishra', 'priya.mishra@nist.edu', 'priya123', 'student'),
('Aakash Nayak', 'aakash.nayak@nist.edu', 'aakash123', 'student'),
('Sneha Rout', 'sneha.rout@nist.edu', 'sneha123', 'student'),
('Rohit Patel', 'rohit.patel@nist.edu', 'rohit123', 'student');

INSERT INTO staff (staff_name, phone_number, designation) VALUES
('Subham Sahu', '9876500001', 'Cook'),
('Anisha Swain', '9876500002', 'Cashier'),
('Prabhasini Nayak', '9876500003', 'Manager'),
('Anand Sumit', '9876500004', 'Helper');

INSERT INTO food_items (food_name, category, price, description, quantity, availability_status) VALUES
('Burger', 'Fast Food', 80.00, 'Fresh burger with veg patty', 50, 'Available'),
('Pizza', 'Fast Food', 150.00, 'Cheese pizza', 30, 'Available'),
('Veg Roll', 'Snacks', 60.00, 'Vegetable roll', 40, 'Available'),
('Cold Coffee', 'Beverage', 70.00, 'Cold coffee', 35, 'Available'),
('Masala Dosa', 'South Indian', 90.00, 'Crispy masala dosa', 25, 'Available'),
('Paneer Tikka', 'Snacks', 120.00, 'Grilled paneer tikka', 20, 'Available'),
('Veg Noodles', 'Chinese', 100.00, 'Veg noodles', 30, 'Available'),
('French Fries', 'Snacks', 55.00, 'Crispy fries', 60, 'Available'),
('Lemon Juice', 'Beverage', 30.00, 'Fresh lemon juice', 80, 'Available'),
('Pav Bhaji', 'Fast Food', 85.00, 'Mumbai style pav bhaji', 45, 'Available');

INSERT INTO orders (user_id, total_amount, status, order_date) VALUES
(3, 230.00, 'Delivered', NOW()),
(4, 150.00, 'Pending', NOW()),
(5, 120.00, 'Delivered', NOW()),
(6, 90.00, 'Delivered', NOW()),
(7, 100.00, 'Pending', NOW()),
(8, 85.00, 'Delivered', NOW());

INSERT INTO order_details (order_id, food_id, quantity, price) VALUES
(1, 1, 1, 80.00),
(1, 2, 1, 150.00),
(2, 2, 1, 150.00),
(3, 6, 1, 120.00),
(4, 5, 1, 90.00),
(5, 7, 1, 100.00),
(6, 10, 1, 85.00);

INSERT INTO payment (order_id, payment_mode, amount, payment_date) VALUES
(1, 'Cash', 230.00, CURDATE()),
(2, 'UPI', 150.00, CURDATE()),
(3, 'Card', 120.00, CURDATE()),
(4, 'Cash', 90.00, CURDATE()),
(5, 'UPI', 100.00, CURDATE()),
(6, 'Card', 85.00, CURDATE());

-- Check queries
SHOW TABLES;
SELECT * FROM users;
SELECT * FROM staff;
SELECT * FROM food_items;
SELECT * FROM orders;
SELECT * FROM order_details;
SELECT * FROM payment;
