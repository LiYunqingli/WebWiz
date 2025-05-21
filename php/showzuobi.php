<?php

//查看作弊名单

include "db.php";

$sql = "SELECT * FROM zuobi";

$result = mysqli_query($conn,$sql);
$data = array();
while($row = mysqli_fetch_assoc($result)){
    
    $data[] = $row;
}
$arr = array(
    "code" => 200,
    "msg" => "成功",
    "data" => $data
);

echo json_encode($arr);
mysqli_close($conn);