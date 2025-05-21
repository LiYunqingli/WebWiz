<?php

//此脚本用来判断传入id的考场是否允许作答

$id = $_POST['id'];

include '../../../php/db.php';

$sql = "SELECT * FROM all_text WHERE id = '$id' AND y_n = 'true'";

$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) > 0){
    $arr = array(
        "code" => 200,
        "msg" => "允许进入考场"
    );
}else{
    $arr = array(
        "code" => 400,
        "msg" => "考场id错误或者考场不允许作答"
    );
}
echo json_encode($arr);
mysqli_close($conn);