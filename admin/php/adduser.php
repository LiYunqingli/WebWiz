<?php
include 'db.php';

$username = $_POST["username"];
$password = $_POST["password"];
$name = $_POST["name"];
$class = $_POST["class"];
$admin_username = $_POST["admin_username"];
$admin_password = $_POST["admin_password"];

if (isset($_POST["admin_username"]) && isset($_POST["admin_password"]) && isset($_POST["username"]) && isset($_POST["password"]) && isset($_POST["name"]) && isset($_POST["class"])) {
    $sql = "SELECT * FROM users WHERE username = '$admin_username' AND password = '$admin_password' AND rule = 'root'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $sql = "SELECT * FROM users WHERE username = '$username'";
        $result = $conn->query($sql);

        if ($result->num_rows > 0) {
            $arr = array(
                "code" => 202,
                "msg" => "考生号'" . $username . "'指向的账户已存在"
            );
        } else {
            $sql = "INSERT INTO users value('$username','$password','$name', '$class','pt')";
            $result = $conn->query($sql);

            if ($result === TRUE) {
                $arr = array(
                    "code" => 200,
                    "msg" => "新建考生成功，考生号：" . $username . " 姓名：" . $name . " 初始密码：" . $password
                );
            } else {
                $arr = array(
                    "code" => 201,
                    "msg" => "创建考生失败，无法将数据传输至数据库"
                );
            }

        }
    } else {
        $arr = array(
            "code" => "403",
            "msg" => "权限不足，管理员身份校验失败"
        );
    }

} else {
    $arr = array(
        "code" => "404",
        "msg" => "缺少参数"
    );
}



$conn->close();
echo json_encode($arr);
