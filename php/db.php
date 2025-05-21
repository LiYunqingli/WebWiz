<?php

$username = "root";
$password = "Lihuarong5887";
$host = "localhost";
$dbname = "kejijie";

$conn = new mysqli($host, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}