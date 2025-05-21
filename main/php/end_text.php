<?php


include '../../php/db.php';

$username = $_POST['username'];
$password = $_POST['password'];

$sql = "SELECT class from users WHERE username = '$username' AND password = '$password'";
//判断是否有数据返回，如果没有返回false，如果有返回第一行数据
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    $class = mysqli_fetch_assoc($result)['class'];

    $sql = "SELECT * FROM all_text WHERE y_n = 'false' AND class = '$class'";
    $result = mysqli_query($conn, $sql);
    $data = array();
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
    
    $arr = array(
        "code" => 200,
        "msg" => "请求成功",
        "data" => $data
    );

}else{
    $arr = array(
        "code" => 404,
        "msg" => "用户名或者密码错误，或者用户不存在"
    );
}

echo json_encode($arr);



mysqli_close($conn);
