<?php


$servername = "localhost";
$username = "root";          
$password = "";              
$dbname = "location_voitures";  

$conn = new mysqli($servername, $username, $password, $dbname);


if ($conn->connect_error) {
    die(json_encode([
        "status" => "error",
        "message" => "Erreur de connexion à la base de données : " . $conn->connect_error
    ]));
}


?>