<?php

include 'db.php';

$adminusername = $_POST['adminusername'];
$adminpassword = $_POST['adminpassword'];
$username = $_POST['username'];

$sql = "SELECT * FROM users WHERE username = '$adminusername' AND password = '$adminpassword' AND rule = 'root'";


$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $new_password = "Aa123456";
    $sql = "UPDATE users SET password = '$new_password' WHERE username = '$username'";
    $conn->query($sql);
    $arr = array(
        "code" => 200,
        "msg" => "密码修改成功，考生'" . $username ."'的新密码为：Aa123456"
    );
}else{
    $arr = array(
        "code" => 401,
        "msg" => "无法验证您的管理员身份，请重新登录"
    );
}

echo json_encode($arr);