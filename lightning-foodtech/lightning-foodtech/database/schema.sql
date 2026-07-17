-- ============================================================
--  Lightning FoodTech  |  Thanjavur Food Shop Directory
--  Database: MySQL
--  File: schema.sql
--  Run this file first to create the database, tables and
--  sample data (10 shops + 40 food items).
-- ============================================================

DROP DATABASE IF EXISTS lightning_foodtech;
CREATE DATABASE lightning_foodtech CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lightning_foodtech;

-- ------------------------------------------------------------
-- Table: shops
-- ------------------------------------------------------------
CREATE TABLE shops (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(150) NOT NULL,
    tagline         VARCHAR(200),
    area            VARCHAR(120) NOT NULL,
    address         VARCHAR(255) NOT NULL,
    phone           VARCHAR(20),
    speciality      VARCHAR(150),
    food_type       ENUM('Veg', 'Non-Veg', 'Both') NOT NULL DEFAULT 'Both',
    rating          DECIMAL(2,1) DEFAULT 4.0,
    opening_time    TIME NOT NULL,
    closing_time    TIME NOT NULL,
    icon            VARCHAR(10) DEFAULT '🍽️',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Table: foods
-- ------------------------------------------------------------
CREATE TABLE foods (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    shop_id         INT NOT NULL,
    name            VARCHAR(150) NOT NULL,
    description     VARCHAR(255),
    price           DECIMAL(6,2) NOT NULL,
    category        VARCHAR(60) NOT NULL,
    food_type       ENUM('Veg', 'Non-Veg') NOT NULL DEFAULT 'Veg',
    is_special      TINYINT(1) DEFAULT 0,
    icon            VARCHAR(10) DEFAULT '🍛',
    FOREIGN KEY (shop_id) REFERENCES shops(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Seed data: 10 Thanjavur food shops
-- ------------------------------------------------------------
INSERT INTO shops (name, tagline, area, address, phone, speciality, food_type, rating, opening_time, closing_time, icon) VALUES
('Sri Meenakshi Bhavan', 'Traditional Thanjavur thali since 1978', 'South Main Street', '14, South Main Street, Thanjavur - 613001', '04362-231145', 'Full meals & filter coffee', 'Veg', 4.5, '06:30:00', '22:00:00', '🍛'),
('Nawab Biryani Corner', 'Home of the authentic seeraga samba biryani', 'Big Bazaar Street', '27, Big Bazaar Street, Thanjavur - 613001', '04362-278812', 'Thanjavur seeraga samba biryani', 'Non-Veg', 4.6, '11:00:00', '23:00:00', '🍚'),
('Karpagam Mess', 'Chettinad flavours, Thanjavur style', 'Trichy Road', '58, Trichy Road, Thanjavur - 613005', '04362-245901', 'Chettinad chicken & mutton curry', 'Non-Veg', 4.3, '11:30:00', '22:30:00', '🍗'),
('Annapoorani Tiffin Center', 'Hot tiffin, every single morning', 'Gandhiji Road', '9, Gandhiji Road, Thanjavur - 613001', '04362-223367', 'Idli, dosai & pongal', 'Veg', 4.4, '06:00:00', '11:00:00', '🥞'),
('Thanjai Sweets & Snacks', 'Sweetness of Thanjavur, packed with love', 'East Main Street', '3, East Main Street, Thanjavur - 613009', '04362-256478', 'Adhirasam & Thanjavur diamond biscuit', 'Veg', 4.7, '08:00:00', '21:00:00', '🍬'),
('Cauvery Fish Fry Stall', 'Fresh from the Cauvery, straight to the pan', 'Vallam Road', '112, Vallam Road, Thanjavur - 613403', '04362-267234', 'River fish fry & prawn roast', 'Non-Veg', 4.2, '16:00:00', '23:30:00', '🐟'),
('Raja Rasam House', 'A rasam for every mood', 'Medical College Road', '45, Medical College Road, Thanjavur - 613004', '04362-289012', 'Garlic rasam & vatha kuzhambu meals', 'Veg', 4.3, '11:00:00', '21:30:00', '🍲'),
('Big Temple Filter Coffee Shop', 'Coffee with a view of the Brihadeeswarar Gopuram', 'Membalam Road', '2, Membalam Road, Thanjavur - 613007', '04362-230456', 'Degree filter coffee', 'Veg', 4.8, '06:00:00', '20:00:00', '☕'),
('Kaveri Kal Dosa Corner', 'Stone-ground batter, crisp every time', 'Karanthai', '76, Karanthai Main Road, Thanjavur - 613002', '04362-244890', 'Kal dosa & kara chutney', 'Veg', 4.5, '16:30:00', '22:30:00', '🫓'),
('Thanjavur Sweets Junction', 'Every festival starts here', 'Railway Station Road', '21, Railway Station Road, Thanjavur - 613001', '04362-211023', 'Mixture, sweets & ice creams', 'Veg', 4.4, '09:00:00', '21:30:00', '🍨');

-- ------------------------------------------------------------
-- Seed data: foods for each shop (4 items per shop = 40 items)
-- ------------------------------------------------------------

-- Shop 1: Sri Meenakshi Bhavan
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(1, 'Thanjavur Full Meals', 'Rice, sambar, rasam, kootu, poriyal, appalam & payasam on a banana leaf', 120.00, 'Meals', 'Veg', 1, '🍛'),
(1, 'Filter Coffee', 'Strong degree coffee served in a davara-tumbler', 25.00, 'Beverage', 'Veg', 0, '☕'),
(1, 'Curd Rice', 'Cooling curd rice with tempering and pomegranate', 60.00, 'Rice', 'Veg', 0, '🍚'),
(1, 'Vada Curry', 'Crushed lentil vada simmered in spicy gravy', 40.00, 'Side Dish', 'Veg', 0, '🍢');

-- Shop 2: Nawab Biryani Corner
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(2, 'Thanjavur Seeraga Samba Mutton Biryani', 'Short-grain seeraga samba rice layered with tender mutton', 220.00, 'Biryani', 'Non-Veg', 1, '🍚'),
(2, 'Chicken Biryani', 'Fragrant biryani with country chicken', 180.00, 'Biryani', 'Non-Veg', 0, '🍗'),
(2, 'Egg Biryani', 'Boiled eggs tossed into masala biryani rice', 140.00, 'Biryani', 'Non-Veg', 0, '🥚'),
(2, 'Onion Raita', 'Cooling curd side with onion and green chilli', 30.00, 'Side Dish', 'Veg', 0, '🥗');

-- Shop 3: Karpagam Mess
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(3, 'Chettinad Chicken Curry', 'Fiery chicken curry roasted with Chettinad spices', 160.00, 'Curry', 'Non-Veg', 1, '🍗'),
(3, 'Mutton Chukka', 'Dry-roasted mutton with curry leaves and pepper', 200.00, 'Curry', 'Non-Veg', 0, '🥘'),
(3, 'Parotta (2 pcs)', 'Flaky layered parotta, best with kurma or salna', 30.00, 'Bread', 'Veg', 0, '🫓'),
(3, 'Nattu Kozhi Soup', 'Country chicken pepper soup', 70.00, 'Soup', 'Non-Veg', 0, '🍲');

-- Shop 4: Annapoorani Tiffin Center
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(4, 'Soft Idli (4 pcs)', 'Steamed rice cakes served with sambar & 2 chutneys', 40.00, 'Tiffin', 'Veg', 1, '🥟'),
(4, 'Ghee Pongal', 'Rice and moong dal cooked in ghee with cashew & pepper', 50.00, 'Tiffin', 'Veg', 0, '🍚'),
(4, 'Masala Dosai', 'Crisp dosa filled with spiced potato masala', 55.00, 'Tiffin', 'Veg', 0, '🌯'),
(4, 'Medu Vadai (2 pcs)', 'Crispy lentil doughnuts served with sambar', 35.00, 'Tiffin', 'Veg', 0, '🍩');

-- Shop 5: Thanjai Sweets & Snacks
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(5, 'Adhirasam', 'Traditional jaggery & rice-flour sweet, deep fried', 25.00, 'Sweet', 'Veg', 1, '🍩'),
(5, 'Thanjavur Diamond Biscuit', 'Crisp diamond-cut sweet pastry snack', 180.00, 'Snack', 'Veg', 1, '🔶'),
(5, 'Ellu Urundai', 'Sesame and jaggery energy balls', 15.00, 'Sweet', 'Veg', 0, '⚫'),
(5, 'Mixture', 'Crunchy savoury mix of sev, boondi and peanuts', 100.00, 'Snack', 'Veg', 0, '🥨');

-- Shop 6: Cauvery Fish Fry Stall
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(6, 'Vanjaram Fish Fry', 'Seer fish marinated in spices and shallow fried', 250.00, 'Fry', 'Non-Veg', 1, '🐟'),
(6, 'Prawn Roast', 'River prawns roasted with onion and curry leaves', 220.00, 'Roast', 'Non-Veg', 0, '🦐'),
(6, 'Meen Kuzhambu', 'Tangy tamarind fish curry', 150.00, 'Curry', 'Non-Veg', 0, '🍲'),
(6, 'Fish Biryani', 'Local river fish layered with masala rice', 190.00, 'Biryani', 'Non-Veg', 0, '🍚');

-- Shop 7: Raja Rasam House
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(7, 'Garlic Rasam', 'Peppery rasam infused with roasted garlic', 45.00, 'Rasam', 'Veg', 1, '🍲'),
(7, 'Vatha Kuzhambu Meals', 'Sun-dried vegetable tangy gravy with rice', 90.00, 'Meals', 'Veg', 0, '🍛'),
(7, 'Poondu Kuzhambu', 'Thick garlic tamarind gravy', 60.00, 'Curry', 'Veg', 0, '🧄'),
(7, 'Mor Milagai Rice', 'Rice with fried sun-dried chilli and buttermilk', 55.00, 'Rice', 'Veg', 0, '🌶️');

-- Shop 8: Big Temple Filter Coffee Shop
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(8, 'Degree Filter Coffee', 'Pure filter coffee made with fresh cow milk', 20.00, 'Beverage', 'Veg', 1, '☕'),
(8, 'Rava Kesari', 'Sweet semolina pudding with ghee and cashew', 35.00, 'Sweet', 'Veg', 0, '🍮'),
(8, 'Onion Uthappam', 'Thick pancake topped with onion and chilli', 50.00, 'Tiffin', 'Veg', 0, '🫓'),
(8, 'Badam Milk', 'Chilled almond flavoured milk', 40.00, 'Beverage', 'Veg', 0, '🥛');

-- Shop 9: Kaveri Kal Dosa Corner
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(9, 'Kal Dosa (2 pcs)', 'Soft thick dosa made on a stone griddle, served with kara chutney', 45.00, 'Tiffin', 'Veg', 1, '🫓'),
(9, 'Kara Chutney Combo', 'Kal dosa with extra spicy red chutney and sambar', 55.00, 'Tiffin', 'Veg', 0, '🌶️'),
(9, 'Ghee Roast', 'Crispy dosa roasted in ghee', 65.00, 'Tiffin', 'Veg', 0, '🧈'),
(9, 'Podi Idli', 'Mini idlis tossed in gunpowder podi and ghee', 50.00, 'Tiffin', 'Veg', 0, '🥟');

-- Shop 10: Thanjavur Sweets Junction
INSERT INTO foods (shop_id, name, description, price, category, food_type, is_special, icon) VALUES
(10, 'Mixture Combo Pack', 'Assorted savoury mixture, 250g pack', 90.00, 'Snack', 'Veg', 0, '🥨'),
(10, 'Milk Peda', 'Soft milk-based sweet with cardamom', 200.00, 'Sweet', 'Veg', 1, '🍥'),
(10, 'Jigarthanda', 'Chilled Tamil Nadu special milk dessert drink', 60.00, 'Beverage', 'Veg', 0, '🥤'),
(10, 'Kaju Katli', 'Cashew fudge sweet with silver leaf', 350.00, 'Sweet', 'Veg', 0, '💎');
