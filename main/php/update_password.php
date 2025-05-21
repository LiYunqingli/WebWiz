<?php

$username = $_POST['username'];
$password = $_POST['old_password'];
$new_password = $_POST['new_password'];


include '../../php/db.php';

$sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) == 1) {
    $sql = "UPDATE users SET password='$new_password' WHERE username='$username'";
    mysqli_query($conn, $sql);
    $arr = array(
        "code" => 200,
        "msg" => "密码修改成功，请刷新网页，否则无法生效"
    );
} else {
    $arr = array(
        "code" => 400,
        "msg" => "密码修改失败，请检查用户名和密码是否正确"
    );
}

echo json_encode($arr);

mysqli_close($conn);

?>