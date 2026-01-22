<?php
$conn = new mysqli("localhost", "root", "", "portfolio", 3307);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name    = $_POST['name'] ?? '';
$email   = $_POST['email'] ?? '';
$phone   = $_POST['phone'] ?? '';
$subject = $_POST['subject'] ?? '';
$message = $_POST['message'] ?? '';

if ($name && $email && $message) {

    $stmt = $conn->prepare(
        "INSERT INTO contact_message (name, email, phone, subject, message)
         VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->bind_param("sssss", $name, $email, $phone, $subject, $message);

    if ($stmt->execute()) {
        echo "<h2>Message saved successfully!</h2>";
        echo "<a href='index.html'>Go Back</a>";
    } else {
        echo "Insert Error: " . $stmt->error;
    }

    $stmt->close();
} else {
    echo "Form data missing!";
}

$conn->close();
?>
