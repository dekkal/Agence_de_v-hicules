<?php
// Autoriser les requêtes depuis le front-end React
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");
header("Content-Type: application/json; charset=UTF-8");

include("config.php");

// Lire les données JSON envoyées depuis le front-end React
$data = json_decode(file_get_contents("php://input"));


if (
    empty($data->name) ||
    empty($data->email) ||
    empty($data->phone) ||
    empty($data->duree) ||
    empty($data->type) ||
    empty($data->dateDebut)
) {
    echo json_encode([
        "status" => "error",
        "message" => "Tous les champs sont obligatoires."
    ]);
    exit;
}


$stmt = $conn->prepare("
    INSERT INTO reservations (name, email, phone, duree, type, date_debut)
    VALUES (?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "ssssss",
    $data->name,
    $data->email,
    $data->phone,
    $data->duree,
    $data->type,
    $data->dateDebut
);

// 🧾 Exécution
if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Réservation enregistrée avec succès."
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Erreur lors de l'ajout de la réservation : " . $stmt->error
    ]);
}

$stmt->close();
$conn->close();
?>
