<?php

//查询关于id的所有联系人列表

$username = $_POST['username'];
$password = $_POST['password'];

$conn = mysqli_connect("localhost","root","Lihuarong5887","webchat");

$sql = "SELECT * FROM users.class09 WHERE username='$username' AND password='$password'";

//查看是否有返回
$result = mysqli_query($conn,$sql);

if($result->num_rows>0){
    $searchUserAll = "SELECT * FROM paint WHERE username_1 = '$username' OR username_2 = '$username'";
    $result = mysqli_query($conn,$searchUserAll);
    if($result->num_rows>0){
        $arr = array(
            "code" => 200,
            "msg" => "查询成功",
            "data" => $result->fetch_all(MYSQLI_ASSOC)
        );
    }else{
        $arr = array(
            "code" => 200,
            "msg" => "查询成功",
            "data" => "没有数据"
        );
    }
}else{
    $arr = array(
        "code" => 404,
        "msg" => "用户名或者密码错误，无法验证你的身份"
    );
}

echo json_encode($arr);