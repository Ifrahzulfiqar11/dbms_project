CREATE DATABASE  IF NOT EXISTS `real_estate_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `real_estate_db`;
-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: real_estate_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `user_details`
--

DROP TABLE IF EXISTS `user_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_details` (
  `email` varchar(100) NOT NULL,
  `user_name` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_details`
--

LOCK TABLES `user_details` WRITE;
/*!40000 ALTER TABLE `user_details` DISABLE KEYS */;
INSERT INTO `user_details` VALUES ('dkim@email.com','David Kim','d758ea41c94db919f71bba64c84b4963e57273da174c5a1be8a2657d157f1911'),('emily.r@email.com','Emily Rodriguez','d7b0b582e344a59bb572c8841792c001682c6bf87e89e926dc7e17f7d8d5e7e6'),('jwilliams@email.com','Jessica Williams','5caa097f4b7fa0d224bcfaf8833fe66bedf639de6e3d79d079650ffb967c799d'),('mchen@email.com','Michael Chen','5d87e5a962bf30a3867682e66614caf773db040b0798f973af169ac013de823b'),('sarah.j@email.com','Sarah Johnson','45659a6a0dea045d9b64ea1e252f0e4a0d681c63afc71f38848616444ab6c021');
/*!40000 ALTER TABLE `user_details` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-23 16:37:54

SELECT * FROM real_estate_db.user_details;

ALTER TABLE real_estate_db.user_details 
ADD COLUMN contact_no varchar(20) DEFAULT NULL;

UPDATE real_estate_db.user_details SET contact_no = '123-456-7890' WHERE email = 'sarah.j@email.com';
UPDATE real_estate_db.user_details SET contact_no = '123-456-7891' WHERE email = 'mchen@email.com';
UPDATE real_estate_db.user_details SET contact_no = '123-456-7892' WHERE email = 'emily.r@email.com';
UPDATE real_estate_db.user_details SET contact_no = '123-456-7893' WHERE email = 'dkim@email.com';
UPDATE real_estate_db.user_details SET contact_no = '123-456-7894' WHERE email = 'jwilliams@email.com';

