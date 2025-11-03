<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include ("config.php");

// Lire les données JSON envoyées depuis React
$data = json_decode(file_get_contents("php://input"));

if (
    isset($data->name) &&
    isset($data->email) &&
    isset($data->phone) &&
    isset($data->subject) &&
    isset($data->message)
) {
    $name = $data->name;
    $email = $data->email;
    $phone = $data->phone;
    $subject = $data->subject;
    $message = $data->message;

    $sql = "INSERT INTO contact (name, email, phone, subject, message)
            VALUES ('$name', '$email', '$phone', '$subject', '$message')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Message envoyé avec succès"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Erreur d'insertion"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Champs manquants"]);
}

$conn->close();
?>
