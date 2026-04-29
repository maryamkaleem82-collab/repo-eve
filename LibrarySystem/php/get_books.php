<?php
/*
 * Get Books Handler
 * Retrieves all books from database
 * Can filter by search term (title or author)
 */

require_once 'config.php';

// Check if user is logged in
if (!isset($_SESSION['logged_in'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in!']);
    exit();
}

$response = array('success' => false, 'books' => array());

// Get search term if provided
$search = isset($_GET['search']) ? trim($_GET['search']) : '';

// Build query
$query = "SELECT id, title, author, quantity, available_quantity FROM books";

if (!empty($search)) {
    $search_term = "%{$search}%";
    $query .= " WHERE title LIKE ? OR author LIKE ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param("ss", $search_term, $search_term);
} else {
    $stmt = $conn->prepare($query);
}

if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Database error!']);
    exit();
}

$stmt->execute();
$result = $stmt->get_result();

// Fetch all books
if ($result->num_rows > 0) {
    while ($book = $result->fetch_assoc()) {
        $response['books'][] = $book;
    }
    $response['success'] = true;
} else {
    $response['message'] = 'No books found!';
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($response);
?>
