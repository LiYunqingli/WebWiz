<?php
//设置指定id的题库是否上线

include 'db.php';

$username = $_POST['username'];
$password = $_POST['password'];

$id = $_POST['id'];
$y_n = $_POST['y_n'];

$sql = "SELECT * FROM users WHERE username='$username' AND password='$password' AND rule = 'root'";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) == 1) {
    $sql = "UPDATE all_text SET y_n='$y_n' WHERE id='$id'";
    mysqli_query($conn, $sql);
    $arr = array(
        "code" => 200,
        "msg" => "success"
    );
} else {
    $arr = array(
        "code" => 400,
        "msg" => "not success"
    );
}

echo json_encode($arr);

mysqli_close($conn);