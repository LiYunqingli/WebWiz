<?php

include 'db.php';
//获取班级的列表
$sql = "SELECT class FROM classlist";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $classList[] = $row["class"];
    }
    $arr = array(
        "code" => 200,
        "msg" => "请求成功",
        "data" => $classList
    );
} else {
    $arr = array(
        "code" => 500,
        "msg" => "您还没创建班级，请创建一个班级之后再创建新的用户！"
    );
}
echo json_encode($arr);

$conn->close();