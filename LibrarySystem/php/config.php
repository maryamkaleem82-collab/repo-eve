<?php
/*
 * Database Configuration File
 * This file connects to MySQL database
 * Modify database credentials as per your setup
 */

// Database connection details
define('DB_HOST', 'localhost');      // Your database host
define('DB_USER', 'root');           // Your MySQL username
define('DB_PASS', '');               // Your MySQL password (leave empty for default)
define('DB_NAME', 'library_system'); // Database name

// Create connection
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Set character set to UTF-8
$conn->set_charset("utf8");

// Error reporting - Set to 0 in production
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Start session if not already started
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
?>
