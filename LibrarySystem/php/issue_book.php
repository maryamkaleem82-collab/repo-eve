<?php
/*
 * Issue Book Handler
 * Allows admin to issue books to students
 * Tracks issue date and return date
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
    
    $user_id = isset($data['user_id']) ? intval($data['user_id']) : 0;
    $book_id = isset($data['book_id']) ? intval($data['book_id']) : 0;
    $issue_date = isset($data['issue_date']) ? trim($data['issue_date']) : '';
    $return_date = isset($data['return_date']) ? trim($data['return_date']) : '';
    
    // Validate inputs
    if ($user_id <= 0 || $book_id <= 0 || empty($issue_date)) {
        $response['message'] = 'All fields are required!';
        echo json_encode($response);
        exit();
    }
    
    // Check if book is available
    $check_query = "SELECT available_quantity FROM books WHERE id = ?";
    $check_stmt = $conn->prepare($check_query);
    $check_stmt->bind_param("i", $book_id);
    $check_stmt->execute();
    $check_result = $check_stmt->get_result();
    
    if ($check_result->num_rows == 0) {
        $response['message'] = 'Book not found!';
        echo json_encode($response);
        exit();
    }
    
    $book = $check_result->fetch_assoc();
    if ($book['available_quantity'] <= 0) {
        $response['message'] = 'Book is not available!';
        echo json_encode($response);
        exit();
    }
    
    $check_stmt->close();
    
    // Start transaction
    $conn->begin_transaction();
    
    try {
        // Insert issue record
        $insert_query = "INSERT INTO issued_books (user_id, book_id, issue_date, return_date, status) VALUES (?, ?, ?, ?, 'issued')";
        $insert_stmt = $conn->prepare($insert_query);
        $insert_stmt->bind_param("iiss", $user_id, $book_id, $issue_date, $return_date);
        
        if (!$insert_stmt->execute()) {
            throw new Exception("Error issuing book!");
        }
        
        // Update available quantity
        $update_query = "UPDATE books SET available_quantity = available_quantity - 1 WHERE id = ?";
        $update_stmt = $conn->prepare($update_query);
        $update_stmt->bind_param("i", $book_id);
        
        if (!$update_stmt->execute()) {
            throw new Exception("Error updating quantity!");
        }
        
        $conn->commit();
        $response['success'] = true;
        $response['message'] = 'Book issued successfully!';
        
    } catch (Exception $e) {
        $conn->rollback();
        $response['message'] = $e->getMessage();
    }
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
