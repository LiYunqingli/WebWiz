<?php

//此接口是用来新建日志（用户打开了关于闲聊群的页面-微信扫一扫）

$username = $_GET['username'];
if($username == null){
    echo "请先登录";
    exit();
}else if($username == "admin"){
    echo "管理员无需日志";
    exit();
}else if($username == "2210909"){
    echo "特殊用户无需日志";
    exit();
}


include '../../php/db.php';

$sql = "INSERT INTO access values('_$username',now(),'群聊')";
mysqli_query($conn,$sql);
mysqli_close($conn);
