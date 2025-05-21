<?php

include 'db.php';

$style = $_GET['style'];

if ($style == "true") {
    $sql = "SELECT * FROM all_text WHERE y_n = 'true'";
} else {
    $sql = "SELECT * FROM all_text";
}

$result = mysqli_query($conn, $sql);

$arr = array();

while ($row = mysqli_fetch_assoc($result)) {

    $arr[] = $row;
}

echo json_encode($arr);

mysqli_close($conn);
