<?php

include '../../../php/db.php';

$username = $_POST['username'];
$password = $_POST['password'];
$id = $_POST['id'];

$sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";

$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    $sql = "SELECT * FROM uploads WHERE username = '$username' AND id = '$id'";
    $result = mysqli_query($conn, $sql);
    if (mysqli_num_rows($result) > 0) {
        //已经提交过了
        $arr = array(
            "code" => 200,
            "msg" => "用户已作答，id=" . $id
        );
    } else {
        $arr = array(
            "code" => 201,
            "msg" => "用户未作答，id=" . $id
        );
    }
} else {
    $arr = array(
        "code" => 404,
        "msg" => "请求的用户不存在或者密码错误"
    );
}

echo json_encode($arr);

mysqli_close($conn);