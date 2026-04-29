<?php
/*
 * Main Index File - Redirects to Login
 */

// Start session
session_start();

// Check if user is already logged in
if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] == true) {
    // Redirect to dashboard if already logged in
    header("Location: dashboard.html");
    exit();
} else {
    // Redirect to login page
    header("Location: login.html");
    exit();
}
?>
