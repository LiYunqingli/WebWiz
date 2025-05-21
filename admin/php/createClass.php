<?php
header('Content-Type: application/json');

include 'db.php';

// 获取请求数据
$className = isset($_POST['className']) ? trim($_POST['className']) : '';

// 校验班级名称
if (empty($className)) {
    echo json_encode(['code' => 400, 'msg' => '班级名称不能为空']);
    exit;
}

// 检查班级名称是否已存在
$checkSql = "SELECT COUNT(*) as count FROM classlist WHERE class = '$className'";
$result = $conn->query($checkSql);
$row = $result->fetch_assoc();

if ($row['count'] > 0) {
    echo json_encode(['code' => 409, 'msg' => '班级名称已存在']);
    exit;
}

// 插入班级
$sql = "INSERT INTO classlist (class) VALUES ('$className')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(['code' => 200, 'msg' => '班级创建成功']);
} else {
    echo json_encode(['code' => 500, 'msg' => '班级创建失败: ' . $conn->error]);
}

$conn->close();
?>
