<?php

include '../../../php/db.php';

$username = $_GET['username'];

$sql = "SELECT name FROM users WHERE username = '$username'";

$result = mysqli_query($conn, $sql);

$row = mysqli_fetch_assoc($result);

$name = $row['name'];

echo $name;
