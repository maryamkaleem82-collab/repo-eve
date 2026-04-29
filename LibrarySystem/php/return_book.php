<?php
/*
 * Return Book Handler
 * Allows admin to mark books as returned
 * Updates available quantity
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
    
    $issue_id = isset($data['issue_id']) ? intval($data['issue_id']) : 0;
    $return_date = isset($data['return_date']) ? trim($data['return_date']) : date('Y-m-d');
    
    // Validate input
    if ($issue_id <= 0) {
        $response['message'] = 'Invalid issue ID!';
        echo json_encode($response);
        exit();
    }
    
    // Start transaction
    $conn->begin_transaction();
    
    try {
        // Get book_id from issued_books
        $get_query = "SELECT book_id FROM issued_books WHERE id = ? AND status = 'issued'";
        $get_stmt = $conn->prepare($get_query);
        $get_stmt->bind_param("i", $issue_id);
        $get_stmt->execute();
        $get_result = $get_stmt->get_result();
        
        if ($get_result->num_rows == 0) {
            throw new Exception("Book issue record not found or already returned!");
        }
        
        $record = $get_result->fetch_assoc();
        $book_id = $record['book_id'];
        
        // Update issue record to returned
        $update_query = "UPDATE issued_books SET status = 'returned', return_date = ? WHERE id = ?";
        $update_stmt = $conn->prepare($update_query);
        $update_stmt->bind_param("si", $return_date, $issue_id);
        
        if (!$update_stmt->execute()) {
            throw new Exception("Error updating issue record!");
        }
        
        // Update available quantity
        $quantity_query = "UPDATE books SET available_quantity = available_quantity + 1 WHERE id = ?";
        $quantity_stmt = $conn->prepare($quantity_query);
        $quantity_stmt->bind_param("i", $book_id);
        
        if (!$quantity_stmt->execute()) {
            throw new Exception("Error updating quantity!");
        }
        
        $conn->commit();
        $response['success'] = true;
        $response['message'] = 'Book returned successfully!';
        
    } catch (Exception $e) {
        $conn->rollback();
        $response['message'] = $e->getMessage();
    }
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
