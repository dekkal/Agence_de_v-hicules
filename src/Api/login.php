<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include("config.php");

// Lire le JSON envoyé depuis React
$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!empty($data['email']) && !empty($data['password'])) {
    $email = htmlspecialchars($data['email']);
    $password = $data['password'];

    // Vérifier si l’utilisateur existe
    $stmt = $conn->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();

        // Vérifier le mot de passe haché
        if (password_verify($password, $user['password'])) {
            echo json_encode([
                "status" => "success",
                "message" => "Connexion réussie",
                "user" => [
                    "id" => $user["id"],
                    "name" => $user["name"],
                    "email" => $user["email"]
                ]
            ]);
        } else {
            echo json_encode(["status" => "error", "message" => "Mot de passe incorrect"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Aucun compte trouvé avec cet email"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Champs manquants"]);
}
?>
