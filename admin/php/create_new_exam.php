<?php

//此脚本用来检测传入的考场id是否已近存在或者冲突，如果为false则创建
include 'db.php';


$exam_id = $_POST['text_id'];
$exam_name = $_POST['text_name'];
$admin_username = $_POST['username'];
$admin_password = $_POST['password'];
$sub = $_POST['sub'];
$class = $_POST['class'];

$sql = "SELECT * FROM users WHERE username = '$admin_username' AND password = '$admin_password' AND rule = 'root'";
$result = mysqli_query($conn, $sql);
$num = mysqli_num_rows($result);

if ($num == 0) {
    $arr = array(
        "code" => 401,
        "msg" => "管理员用户名或者密码错误"
    );
} else {
    $sql = "SELECT * FROM all_text WHERE id = '$exam_id'";
    //判断是否有符合条件的数据
    $result = mysqli_query($conn, $sql);
    $num = mysqli_num_rows($result);

    if ($num == 0) {
        $sql = "INSERT INTO all_text VALUES ('$exam_id', '$exam_name', '$class', now(), now(), 'false', 'false')";
        $result = mysqli_query($conn, $sql);
        if ($result) {
            //请求 https://lihuarong.cn:8080/1+x/main/index/php/randomNewJSON.php 并且将返回的json数据保存为$exam_id.json 到../data/ 目录下
            $json_data = file_get_contents("http://43.139.71.160:8080/1+x/main/index/php/randomNewJSONforHigh.php?subject=" . $sub);
            if ($json_data) {
                $file_path = "../../main/index/data/{$exam_id}.json";
                file_put_contents($file_path, $json_data);
                $arr = array(
                    "code" => 200,
                    "msg" => "考场创建成功，请前往 考试管理-所有 中打开次考场",
                    "class" => $class,
                    "sql" => $sql
                );
            } else {
                $arr = array(
                    "code" => 203,
                    "msg" => "无法请求远程数据"
                );
            }
        } else {
            $arr = array(
                "code" => 202,
                "msg" => "无法创建考场，非账户权限错误，无法执行插入数据操作"
            );
        }
    } else {
        $arr = array(
            "code" => 201,
            "msg" => "此id指向的考场已经存在"
        );
    }
}

echo json_encode($arr);

mysqli_close($conn);
