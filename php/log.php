<?php
include 'db.php';

$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";

$result = mysqli_query($conn, $sql);

$row = mysqli_fetch_assoc($result);

if ($row) {

    $sql = "INSERT INTO access_user_all (username, ip, msg, time, link) VALUES ('$username', '$ip', '$msg', NOW(), '$link')";
    $result = mysqli_query($conn, $sql);
    if ($result) {
        $arr = array(
            "code" => 200,
            "msg" => "用户名和密码校验成功，日志写入成功"
        );
    } else {
        $arr = array(
            "code" => 201,
            "msg" => "用户名和密码校验成功，日志写入失败"
        );
    }
} else {
    $arr = array(
        "code" => 404,
        "msg" => "用户名和密码校验失败，无权限写入日志"
    );
}

echo json_encode($arr);

mysqli_close($conn);
