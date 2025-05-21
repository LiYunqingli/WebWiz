<?php

include 'db.php';

$sql = "SELECT * FROM all_bank ORDER BY id";

$result = mysqli_query($conn,$sql);

$arr = array();

while($row = mysqli_fetch_assoc($result)){
    $arr[] = $row;
}

echo json_encode($arr);