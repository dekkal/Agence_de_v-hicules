<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

$input = json_decode(file_get_contents("php://input"), true);
$jours = isset($input['jours']) ? (int)$input['jours'] : 0;

$total = 0;
$remise = 0;
$net = 0;

if ($jours >= 1 && $jours <= 3) {
    $total = $jours * 3200;
    $remise = $jours * 100;
} elseif ($jours >= 4 && $jours <= 6) {
    $total = $jours * 3100;
    $remise = $jours * 100;
} elseif ($jours >= 7 && $jours <= 12) {
    $total = $jours * 3000;
    $remise = $jours * 100;
} elseif ($jours >= 13) {
    $total = $jours * 2800;
    $remise = $jours * 150;
}

$net = $total - $remise;

echo json_encode([
    "total" => $total,
    "remise" => $remise,
    "net" => $net,
    "message" => $jours > 0 ? "Calcul effectué avec succès ✅" : "Veuillez entrer un nombre valide ⚠️"
]);
?>
