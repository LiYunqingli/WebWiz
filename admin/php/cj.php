<?php

include 'db.php';


$id = $_GET['id'];

$sql = "SELECT username FROM users WHERE rule = 'pt'";

// 初始化响应数组
$response = ["code" => 500, "msg" => "error", "data" => []];

// 判断是否有返回值
if ($result_outer = mysqli_query($conn, $sql)) {
    // 获取全部返回值
    $data = []; // 初始化空数组
    while ($row_outer = mysqli_fetch_assoc($result_outer)) {
        $sql_inner = "SELECT username, id, MAX(time) AS latest_time FROM uploads WHERE username = '" . $row_outer['username'] . "' AND id='$id' GROUP BY username, id";

        if ($result_inner = mysqli_query($conn, $sql_inner)) {
            if (mysqli_num_rows($result_inner) > 0) {
                while ($row_inner = mysqli_fetch_assoc($result_inner)) {
                    // 处理数据
                    $data[] = $row_inner; // 将数据添加到数组中
                }
            }
        } else {
            $response["code"] = 500; // 查询执行失败，设置状态码为 500
            $response["msg"] = "查询执行失败：" . $sql_inner;
            echo json_encode($response);
            mysqli_close($conn);
            exit(); // 终止脚本执行
        }
    }
    // 查询成功，设置状态码为 200，并返回数据
    $response["code"] = 200;
    $response["msg"] = "success";
    $response["data"] = $data;
} else {
    // 外部查询执行失败，设置状态码为 500
    $response["code"] = 500;
    $response["msg"] = "外部查询执行失败：" . $sql;
}

// 输出 JSON 响应
echo json_encode($response);

mysqli_close($conn);
