<?php
/*
 * Add Book Handler
 * Allows admin to add new books to database
 * Only accessible by admin
 */

require_once 'config.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['logged_in']) || $_SESSION['role'] != 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized access!']);
    exit();
}

$response = array('success' => false, 'message' => '');

// Only process POST requests
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    $title = isset($data['title']) ? trim($data['title']) : '';
    $author = isset($data['author']) ? trim($data['author']) : '';
    $quantity = isset($data['quantity']) ? intval($data['quantity']) : 0;
    
    // Validate inputs
    if (empty($title) || empty($author) || $quantity <= 0) {
        $response['message'] = 'All fields are required! Quantity must be greater than 0.';
        echo json_encode($response);
        exit();
    }
    
    // Insert into database
    $query = "INSERT INTO books (title, author, quantity, available_quantity) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($query);
    
    if (!$stmt) {
        $response['message'] = 'Database error occurred!';
        echo json_encode($response);
        exit();
    }
    
    $stmt->bind_param("ssii", $title, $author, $quantity, $quantity);
    
    if ($stmt->execute()) {
        $response['success'] = true;
        $response['message'] = 'Book added successfully!';
    } else {
        $response['message'] = 'Error adding book: ' . $stmt->error;
    }
    
    $stmt->close();
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
