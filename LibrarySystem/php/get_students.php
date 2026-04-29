<?php
/*
 * Get Students Handler
 * Retrieves all students from database
 * Used in admin panel for issue book feature
 */

require_once 'config.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['logged_in']) || $_SESSION['role'] != 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized access!']);
    exit();
}

$response = array('success' => false, 'students' => array());

// Query to get all students
$query = "SELECT id, name, email FROM users WHERE role = 'student' ORDER BY name";

$stmt = $conn->prepare($query);

if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Database error!']);
    exit();
}

$stmt->execute();
$result = $stmt->get_result();

// Fetch all students
if ($result->num_rows > 0) {
    while ($student = $result->fetch_assoc()) {
        $response['students'][] = $student;
    }
    $response['success'] = true;
} else {
    $response['message'] = 'No students found!';
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($response);
?>
