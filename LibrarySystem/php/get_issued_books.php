<?php
/*
 * Get Issued Books Handler
 * Retrieves all issued books with student and book details
 * Shows status of each transaction (issued/returned)
 */

require_once 'config.php';

// Check if user is logged in
if (!isset($_SESSION['logged_in'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in!']);
    exit();
}

$response = array('success' => false, 'issued_books' => array());

// Query to get issued books with student and book details
$query = "SELECT ib.id, ib.user_id, ib.book_id, ib.issue_date, ib.return_date, ib.status, 
          u.name as student_name, u.email as student_email, b.title as book_title, b.author as book_author
          FROM issued_books ib
          JOIN users u ON ib.user_id = u.id
          JOIN books b ON ib.book_id = b.id
          ORDER BY ib.created_at DESC";

$stmt = $conn->prepare($query);

if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Database error!']);
    exit();
}

$stmt->execute();
$result = $stmt->get_result();

// Fetch all records
if ($result->num_rows > 0) {
    while ($record = $result->fetch_assoc()) {
        $response['issued_books'][] = $record;
    }
    $response['success'] = true;
} else {
    $response['message'] = 'No issued books found!';
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($response);
?>
