<?php

$username = $_POST['username'];
$id = $_POST['id'];

include '../../../php/db.php';

$sql = "INSERT INTO uploads value('$username','$id',NOW())";

$result = mysqli_query($conn, $sql);

if ($result) {
    $arr = array(
        "code" => 200,
        "msg" => "更新数据库成功"
    );
} else {
    $arr = array(
        "code" => 201,
        "msg" => "更新数据库失败，错误代码：0x0010，数据库连接失败",
        "err" => mysqli_error($conn)
    );
}

mysqli_close($conn);

echo json_encode($arr);