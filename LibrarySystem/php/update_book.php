<?php
/*
 * Update Book Handler
 * Allows admin to update book details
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
    
    $book_id = isset($data['book_id']) ? intval($data['book_id']) : 0;
    $title = isset($data['title']) ? trim($data['title']) : '';
    $author = isset($data['author']) ? trim($data['author']) : '';
    $quantity = isset($data['quantity']) ? intval($data['quantity']) : 0;
    
    // Validate inputs
    if ($book_id <= 0 || empty($title) || empty($author) || $quantity <= 0) {
        $response['message'] = 'All fields are required!';
        echo json_encode($response);
        exit();
    }
    
    // Update book
    $query = "UPDATE books SET title = ?, author = ?, quantity = ? WHERE id = ?";
    $stmt = $conn->prepare($query);
    
    if (!$stmt) {
        $response['message'] = 'Database error occurred!';
        echo json_encode($response);
        exit();
    }
    
    $stmt->bind_param("ssii", $title, $author, $quantity, $book_id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $response['success'] = true;
            $response['message'] = 'Book updated successfully!';
        } else {
            $response['message'] = 'Book not found or no changes made!';
        }
    } else {
        $response['message'] = 'Error updating book: ' . $stmt->error;
    }
    
    $stmt->close();
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
