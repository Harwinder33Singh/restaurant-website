-- Create database for Bombay House Restaurant
CREATE DATABASE IF NOT EXISTS bombayhouse_restaurant;
USE bombayhouse_restaurant;

-- Drop existing table if it exists
DROP TABLE IF EXISTS Products;

-- Create Products table for restaurant menu items
CREATE TABLE IF NOT EXISTS Products (
    RecNumber INT AUTO_INCREMENT PRIMARY KEY,
    ID VARCHAR(10) UNIQUE NOT NULL,
    Name VARCHAR(50) NOT NULL,
    Description VARCHAR(150),
    Cost DECIMAL(10, 2) NOT NULL
);

-- Insert restaurant menu items (appetizers, curries, biryani, tandoori, desserts, beverages)

-- Appetizers
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('APP001', 'Samosas', 'Crispy fried pastries filled with spiced potatoes and peas', 6.99),
('APP002', 'Pakoras', 'Mixed vegetable fritters with chickpea flour batter', 7.99),
('APP003', 'Chicken Tikka', 'Tender chicken pieces marinated in yogurt and spices', 9.99),
('APP004', 'Paneer Tikka', 'Grilled cottage cheese with bell peppers and onions', 8.99),
('APP005', 'Mixed Platter', 'Assortment of samosas, pakoras, and tikka items', 12.99);

-- Curries
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('CURRY001', 'Butter Chicken', 'Tender chicken in rich tomato and cream sauce', 16.99),
('CURRY002', 'Chicken Curry', 'Traditional North Indian chicken curry with aromatic spices', 15.99),
('CURRY003', 'Paneer Makhani', 'Cottage cheese in creamy tomato and butter sauce', 14.99),
('CURRY004', 'Lamb Curry', 'Slow-cooked lamb in traditional Indian spices', 18.99),
('CURRY005', 'Dal Makhani', 'Black lentils slow-cooked with butter and cream', 12.99);

-- Biryani
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('BIRYANI001', 'Chicken Biryani', 'Fragrant basmati rice with tender chicken and aromatic spices', 17.99),
('BIRYANI002', 'Lamb Biryani', 'Premium basmati rice with succulent lamb and saffron', 19.99),
('BIRYANI003', 'Vegetable Biryani', 'Mixed vegetables with basmati rice and aromatic spices', 15.99),
('BIRYANI004', 'Goat Biryani', 'Traditional goat biryani with long-grain basmati rice', 18.99),
('BIRYANI005', 'Hyderabadi Biryani', 'Spicy biryani with chicken, mutton, or vegetables', 20.99);

-- Tandoori Specialties
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('TANDOOR001', 'Tandoori Chicken', 'Whole chicken marinated in yogurt and tandoori spices', 22.99),
('TANDOOR002', 'Seekh Kebab', 'Minced lamb skewers grilled in clay tandoor oven', 19.99),
('TANDOOR003', 'Tandoori Fish', 'Fresh fish marinated in spices and grilled in tandoor', 21.99),
('TANDOOR004', 'Chicken Tikka Masala', 'Tandoori chicken in rich tomato and cream sauce', 18.99),
('TANDOOR005', 'Mixed Grill', 'Assortment of tandoori chicken, seekh kebab, and fish', 24.99);

-- Desserts
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('DESS001', 'Gulab Jamun', 'Soft milk dumplings in rose-flavored sugar syrup', 6.99),
('DESS002', 'Ras Malai', 'Soft cottage cheese dumplings in sweetened milk', 7.99),
('DESS003', 'Kheer', 'Traditional rice pudding with nuts and cardamom', 5.99),
('DESS004', 'Kulfi', 'Traditional Indian ice cream in various flavors', 4.99),
('DESS005', 'Gajar Halwa', 'Carrot pudding with nuts and cardamom', 6.99);

-- Beverages
INSERT INTO Products (ID, Name, Description, Cost) VALUES
('BEV001', 'Mango Lassi', 'Sweet yogurt drink with fresh mango', 4.99),
('BEV002', 'Masala Chai', 'Traditional spiced tea with milk', 3.99),
('BEV003', 'Sweet Lassi', 'Sweet yogurt drink with rose water', 3.99),
('BEV004', 'Fresh Lime Soda', 'Sparkling water with fresh lime and mint', 2.99),
('BEV005', 'Jaljeera', 'Spiced cumin water with mint and lemon', 2.99);

-- Display all menu items
SELECT * FROM Products ORDER BY 
    CASE 
        WHEN ID LIKE 'APP%' THEN 1
        WHEN ID LIKE 'CURRY%' THEN 2
        WHEN ID LIKE 'BIRYANI%' THEN 3
        WHEN ID LIKE 'TANDOOR%' THEN 4
        WHEN ID LIKE 'DESS%' THEN 5
        WHEN ID LIKE 'BEV%' THEN 6
    END, RecNumber;