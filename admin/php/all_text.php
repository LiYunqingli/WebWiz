<?php

include 'db.php';

$style = $_GET['style'];
$class = $_GET['class'];
if ($style == "true") {
    $sql = "SELECT * FROM all_text WHERE y_n = 'true'";
    if($class != ""){
        $sql = $sql . " AND class = '$class'";
    }
} else {
    $sql = "SELECT * FROM all_text";
    if($class != ""){
        $sql = $sql . " WHERE class = '$class'";
    }
}

$result = mysqli_query($conn, $sql);

$arr = array();

while ($row = mysqli_fetch_assoc($result)) {

    $arr[] = $row;
}
echo json_encode($arr);

mysqli_close($conn);
