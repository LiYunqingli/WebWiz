<?php
//此脚本返回指定用户的账户日志

$username = $_POST['username'];
$password = $_POST['password'];

if (!$username || !$password) {
    $arr = array(
        "code" => 400,
        "msg" => "参数错误",
        "data" => []
    );
} else {
    
    include '../../php/db.php';

    $sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";
    //判断是否有返回值
    $result = mysqli_query($conn, $sql);
    if (mysqli_num_rows($result) == 0) {
        $arr = array(
            "code" => 404,
            "msg" => "用户名或密码错误",
            "data" => []
        );
    } else {
        $sql = "SELECT * FROM access WHERE username = '$username' ORDER BY time DESC";
        $result = mysqli_query($conn, $sql);

        while ($row = mysqli_fetch_assoc($result)) {
            $arr[] = [
                $row['username'],
                $row['time'],
                $row['style']
            ];
        }
        $arr = array(
            "code" => 200,
            "msg" => "成功",
            "data" => $arr
        );
    }
}

echo json_encode($arr);
