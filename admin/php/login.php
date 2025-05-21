<?php
include 'db.php';


$username = $_POST["username"];
$password = $_POST["password"];

$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password' AND rule = 'root'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {

    $response = "true";
    if ($_POST["style"] != "no") {
        //向access表中插入数据
        $insertSql = "INSERT INTO kejijie.access (username, time, style) VALUES ('" . $username . "', NOW(), '科技節-admin')";
        $insertStmt = $conn->prepare($insertSql);
        $insertStmt->execute();
    }
    echo $response;
} else {
    $response = "false";
    echo $response;
}

$conn->close();
