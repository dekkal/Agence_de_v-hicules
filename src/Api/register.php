<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include("config.php");

// Lire le JSON envoyé depuis React
$input = file_get_contents("php://input");
$data = json_decode($input, true); // <-- on décode en tableau associatif

// Vérifier que les champs existent
if (!empty($data['name']) && !empty($data['email']) && !empty($data['password'])) {
    $name = htmlspecialchars($data['name']);
    $email = htmlspecialchars($data['email']);
    $password = password_hash($data['password'], PASSWORD_DEFAULT);

    // Vérifier si l’email existe déjà
    $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $result = $check->get_result();

    if ($result->num_rows > 0) {
        echo json_encode(["status" => "error", "message" => "Email déjà utilisé"]);
    } else {
        $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $name, $email, $password);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Compte créé avec succès"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Erreur SQL"]);
        }
    }
} else {
    echo json_encode(["status" => "error", "message" => "Champs manquants"]);
}
?>
