<?php

include 'db.php';

$adminusername = $_POST['adminusername'];
$adminpassword = $_POST['adminpassword'];
$username = $_POST['username'];

$sql = "SELECT * FROM users WHERE username = '$adminusername' AND password = '$adminpassword' AND rule = 'root'";


$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $sql = "DELETE FROM users WHERE username = '$username'";
    $result = $conn->query($sql);
    $arr = array(
        "code" => 200,
        "msg" => "考生'" . $username ."'删除成功，若需要恢复该考生，请前往增加考生页面重新添加。"
    );
}else{
    $arr = array(
        "code" => 401,
        "msg" => "无法验证您的管理员身份，请重新登录"
    );
}

echo json_encode($arr);