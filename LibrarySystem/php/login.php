<?php
/*
 * Login Handler
 * Validates user credentials (email and password)
 * Supports both Admin and Student login
 */

require_once 'config.php';

// Initialize response
$response = array('success' => false, 'message' => '');

// Only process POST requests
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    // Get form data from AJAX request
    $data = json_decode(file_get_contents("php://input"), true);
    
    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['password']) ? trim($data['password']) : '';
    
    // Validate inputs
    if (empty($email) || empty($password)) {
        $response['message'] = 'Email and password are required!';
        echo json_encode($response);
        exit();
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'Invalid email format!';
        echo json_encode($response);
        exit();
    }
    
    // Query to find user
    $query = "SELECT id, name, email, password, role FROM users WHERE email = ?";
    $stmt = $conn->prepare($query);
    
    if (!$stmt) {
        $response['message'] = 'Database error occurred!';
        echo json_encode($response);
        exit();
    }
    
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    // Check if user exists
    if ($result->num_rows == 1) {
        $user = $result->fetch_assoc();
        
        // Simple password validation (In production, use password_hash and password_verify)
        if ($password === $user['password']) {
            
            // Set session variables
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['name'] = $user['name'];
            $_SESSION['email'] = $user['email'];
            $_SESSION['role'] = $user['role'];
            $_SESSION['logged_in'] = true;
            
            $response['success'] = true;
            $response['message'] = 'Login successful!';
            $response['role'] = $user['role'];
            
        } else {
            $response['message'] = 'Invalid password!';
        }
    } else {
        $response['message'] = 'User not found!';
    }
    
    $stmt->close();
}

// Return JSON response
header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
