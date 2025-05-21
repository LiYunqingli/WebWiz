<?php

//内测

include '../../php/db.php';

if(!$conn){
    die("数据库连接失败");
}

$username = $_GET['username'];
$subject = $_GET['subject'];

$sql = "INSERT INTO access value('$username',now(),'随机考场内测 sub= $subject')";

mysqli_query($conn,$sql);

mysqli_close($conn);