<?php

$username = $_POST['username'];
$password = $_POST['password'];

$conn = mysqli_connect("localhost", "root", "Lihuarong5887", "users");
//使用公共的用户表

$sql = "SELECT * FROM class09 WHERE username = '$username' AND password = '$password'";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    $arr = array(
        "code" => 200,
        "msg" => "登录webchat成功！"
    );
} else {
    $arr = array(
        "code" => 404,
        "msg" => "用户名或密码错误！登录webchat失败！"
    );
}
echo json_encode($arr);
mysqli_close($conn);