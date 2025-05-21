<?php

//此脚本是用来返回考试的json数据的，其中相关操作是去除原本的json数据中的answer字段，避免作弊

//path = ../data/

$username = $_POST['username'];
$password = $_POST['password'];

$id = $_POST['id'];

include '../../../php/db.php';

$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";

$result = mysqli_query($conn, $sql);

if ($result->num_rows == 0) {
    $arr = array(
        "code" => 404,
        "msg" => "用户名或者密码错误"
    );
} else {
    $local_path = "../data";
    $path = $local_path . "/" . $id . ".json";

    $json_str = file_get_contents($path);
    $json_arr = json_decode($json_str, true);

    foreach ($json_arr['data1'] as &$item) {
        unset($item['answer']);
    }

    foreach ($json_arr['data2'] as &$item) {
        unset($item['answer']);
    }

    foreach ($json_arr['data3'] as &$item) {
        unset($item['answer']);
    }

    $json_str = json_encode($json_arr);

    // 如果需要保存更改到文件中，可以取消下面一行的注释
    // file_put_contents($path, $json_str);

    $arr = array(
        "code" => 200,
        "msg" => "success",
        "data" => $json_str
    );
    // $arr = $json_arr;
}

echo json_encode($arr);
