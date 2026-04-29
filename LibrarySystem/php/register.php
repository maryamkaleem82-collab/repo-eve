<?php
/*
 * User Registration Handler
 * Allows new students to register in the system
 */

require_once 'config.php';

$response = array('success' => false, 'message' => '');

// Only process POST requests
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    $name = isset($data['name']) ? trim($data['name']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['password']) ? trim($data['password']) : '';
    $confirmPassword = isset($data['confirmPassword']) ? trim($data['confirmPassword']) : '';
    
    // Validate inputs
    if (empty($name) || empty($email) || empty($password) || empty($confirmPassword)) {
        $response['message'] = 'تمام خانے بھریں! (All fields are required!)';
        echo json_encode($response);
        exit();
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'غلط ای میل! (Invalid email format!)';
        echo json_encode($response);
        exit();
    }
    
    // Validate password length
    if (strlen($password) < 6) {
        $response['message'] = 'پاس ورڈ کم از کم 6 حروف ہو! (Password must be at least 6 characters!)';
        echo json_encode($response);
        exit();
    }
    
    // Check if passwords match
    if ($password !== $confirmPassword) {
        $response['message'] = 'پاس ورڈ مماثل نہیں! (Passwords do not match!)';
        echo json_encode($response);
        exit();
    }
    
    // Check if email already exists
    $check_query = "SELECT id FROM users WHERE email = ?";
    $check_stmt = $conn->prepare($check_query);
    $check_stmt->bind_param("s", $email);
    $check_stmt->execute();
    $check_result = $check_stmt->get_result();
    
    if ($check_result->num_rows > 0) {
        $response['message'] = 'یہ ای میل پہلے سے موجود ہے! (This email already exists!)';
        echo json_encode($response);
        $check_stmt->close();
        exit();
    }
    
    $check_stmt->close();
    
    // Insert new user (as student by default)
    $query = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'student')";
    $stmt = $conn->prepare($query);
    
    if (!$stmt) {
        $response['message'] = 'ڈیٹا بیس میں خرابی! (Database error!)';
        echo json_encode($response);
        exit();
    }
    
    $stmt->bind_param("sss", $name, $email, $password);
    
    if ($stmt->execute()) {
        $response['success'] = true;
        $response['message'] = 'رجسٹریشن کامیاب! اب لاگ ان کریں۔ (Registration successful! Please login now.)';
    } else {
        $response['message'] = 'رجسٹریشن میں خرابی! (Error during registration: ' . $stmt->error . ')';
    }
    
    $stmt->close();
}

header('Content-Type: application/json');
echo json_encode($response);
$conn->close();
?>
