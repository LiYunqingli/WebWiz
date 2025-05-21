<?php

//此脚本将用户作弊的信息保存在数据库中

$username = $_POST['username'];
$id = $_POST['id'];
$type = $_POST['type'];

include '../../../php/db.php';


$sql = "INSERT INTO zuobi value('$username','$id',now(),'$type')";

if(mysqli_query($conn, $sql)){
    $arr = array(
        "code" => 200,
        "msg" => "记录作弊行为成功"
    );
}else{
    $arr = array(
        "code" => 201,
        "msg" => "未知原因：zuobi_to_sql.php err username=$username, id=$id, type=$type"
    );
}

echo json_encode($arr);