use real_estate_db;
CREATE TABLE ROLE (
role_id VARCHAR(10) PRIMARY KEY,
role_name VARCHAR(50) NOT NULL);

Insert into Role Values(1,'Admin'),(2,'User');
select * from role;

CREATE TABLE CITY (
zipcode VARCHAR(10) PRIMARY KEY,
city VARCHAR(50) NOT NULL);

INSERT INTO CITY (zipcode, city) VALUES
('74000', 'Karachi'),
('54000', 'Lahore'),
('46000', 'Islamabad'),
('25000', 'Peshawar'),
('90000', 'Quetta');

select * from city;

CREATE TABLE LOCATION (
location_id VARCHAR(10) PRIMARY KEY,
area VARCHAR(100),
address VARCHAR(255),
zipcode VARCHAR(10),
CONSTRAINT fk_location_zip FOREIGN KEY (zipcode) REFERENCES CITY(zipcode));

INSERT INTO LOCATION (location_id, area, address, zipcode) VALUES
(1, 'Clifton', 'Block 5 Clifton Road', '74000'),
(2, 'Gulshan', 'Block 13 Main University Road', '74000'),
(3, 'DHA', 'Phase 5 DHA Lahore', '54000'),
(4, 'F-7', 'Street 10 F-7 Markaz', '46000'),
(5, 'Hayatabad', 'Sector D Phase 3', '25000');

select * from location;

CREATE TABLE USER_DETAILS (
email VARCHAR(100) PRIMARY KEY,
user_name VARCHAR(100) NOT NULL,
password VARCHAR(255) NOT NULL);

INSERT INTO USER_DETAILS (email, user_name, password) VALUES
('sarah.j@email.com', 'Sarah Johnson', SHA2('Whiskers@123', 256)),
('mchen@email.com', 'Michael Chen', SHA2('Mittens@456', 256)),
('emily.r@email.com', 'Emily Rodriguez', SHA2('Shadow@789', 256)),
('dkim@email.com', 'David Kim', SHA2('Luna@321', 256)),
('jwilliams@email.com', 'Jessica Williams', SHA2('Simba@654', 256));

select * from user_details;

CREATE TABLE USERS (
user_id VARCHAR(10) PRIMARY KEY,
email VARCHAR(100) NOT NULL,
role_id VARCHAR(10) NOT NULL,
CONSTRAINT fk_user_email 
FOREIGN KEY (email) REFERENCES USER_DETAILS(email),
CONSTRAINT fk_user_role
FOREIGN KEY (role_id) REFERENCES ROLE(role_id));

INSERT INTO Users (user_id, email, role_id) VALUES
(3001, 'sarah.j@email.com', 2),
(3002, 'mchen@email.com', 2),
(3003, 'emily.r@email.com', 2),
(3004, 'dkim@email.com', 2),
(3005, 'jwilliams@email.com', 2);

select * from users;

CREATE TABLE PROPERTY (
property_id VARCHAR(10) PRIMARY KEY,
property_type VARCHAR(50),
area_size VARCHAR(50),
title VARCHAR(100),
user_id VARCHAR(10) NOT NULL,
location_id VARCHAR(10) NOT NULL,
status VARCHAR(20),
property_feedback TEXT,
price DECIMAL(10,2),
CONSTRAINT fk_prop_user FOREIGN KEY (user_id) REFERENCES USERS(user_id),
CONSTRAINT fk_prop_location FOREIGN KEY (location_id) REFERENCES LOCATION(location_id));

INSERT INTO PROPERTY 
(property_id, property_type, area_size, title, user_id, location_id, status, property_feedback, price)
VALUES
(101, 'Apartment', 1200, 'Modern Downtown Apartment', 3001, 1, 'Available', 'Approved', 450000),
(102, 'House', 2500, 'Spacious Family House', 3002, 2, 'Available', 'Approved', 680000),
(103, 'Villa', 4000, 'Luxury Beachfront Villa', 3003, 3, 'Available', 'Approved', 1250000),
(104, 'Condo', 900, 'Cozy Studio Condo', 3004, 4, 'Sold', 'Approved', 280000),
(105, 'House', 3000, 'Elegant Victorian Home', 3001, 5, 'Available', 'Approved', 820000),
(106, 'House', 2700, 'Contemporary Suburban House', 3002, 2, 'Available', 'Pending', 595000);

select * from PROPERTY;


CREATE TABLE LISTING (
listing_id VARCHAR(10) PRIMARY KEY,
listing_date DATE,
listing_status VARCHAR(20),
property_id VARCHAR(10) NOT NULL,
CONSTRAINT fk_listing_prop FOREIGN KEY (property_id) REFERENCES PROPERTY(property_id));

INSERT INTO LISTING (listing_id, listing_date, listing_status, property_id) VALUES
('L001', '2024-01-10', 'Active', '101'),
('L002', '2024-01-12', 'Active', '102'),
('L003', '2024-01-15', 'Active', '103'),
('L004', '2024-01-18', 'Closed', '104'),
('L005', '2024-01-20', 'Active', '105'),
('L006', '2024-01-22', 'Pending', '106');

CREATE TABLE TRANSACTIONS (
transaction_id VARCHAR(10) PRIMARY KEY,
transaction_date DATE,
amount DECIMAL(10,2),
user_id VARCHAR(10) NOT NULL,
property_id VARCHAR(10) NOT NULL,
CONSTRAINT fk_trans_user FOREIGN KEY (user_id) REFERENCES USERS(user_id),
CONSTRAINT fk_trans_prop FOREIGN KEY (property_id) REFERENCES PROPERTY(property_id));

INSERT INTO TRANSACTIONS 
(transaction_id, transaction_date, amount, user_id, property_id) VALUES
('T001', '2024-02-15', 280000.00, '3001', '104');

CREATE TABLE CONTACT_NO (
user_id VARCHAR(10) NOT NULL,
contact_no VARCHAR(20) NOT NULL,
PRIMARY KEY (user_id, contact_no),
CONSTRAINT fk_contact_user FOREIGN KEY (user_id) REFERENCES USERS(user_id));

INSERT INTO CONTACT_NO (user_id, contact_no) VALUES
('3001', '+1 555-0123'),
('3002', '+1 555-0124'),
('3003', '+1 555-0125'),
('3004', '+1 555-0126'),
('3005', '+1 555-0127');










