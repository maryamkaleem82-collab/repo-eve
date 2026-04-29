<?php
/*
 * Delete Book Handler
 * Allows admin to delete books from database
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
    
    // Validate input
    if ($book_id <= 0) {
        $response['message'] = 'Invalid book ID!';
        echo json_encode($response);
        exit();
    }
    
    // Delete book
    $query = "DELETE FROM books WHERE id = ?";
    $stmt = $conn->prepare($query);
    
    if (!$stmt) {
        $response['message'] = 'Database error occurred!';
        echo json_encode($response);
        exit();
    }
    
    $stmt->bind_param("i", $book_id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $response['success'] = true;
            $response['message'] = 'Book deleted successfully!';
        } else {
            $response['message'] = 'Book not found!';
        }
    } else {
        $response['message'] = 'Error deleting book: ' . $stmt->error;
    }
    
    $stmt->close();
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
