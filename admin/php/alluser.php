<?php

include 'db.php';

$class = $_GET['class'];

$sql = "SELECT username, name FROM users WHERE rule != 'root' AND class = '$class' ORDER BY username DESC";

$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $arr[] = $row;
    }
    $arr = array(
        "code" => 200,
        "msg" => "请求成功",
        "data" => $arr
    );
}else{
    $arr = array(
        "code" => 404,
        "msg" => "请求成功，但是数据库的数据为空，请先添加考生",
        "data" => []
    );
}

echo json_encode($arr);