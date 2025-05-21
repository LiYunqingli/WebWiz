<?php
// 检查是否有文件上传
if ($_FILES['file']['error'] === UPLOAD_ERR_OK) {
    // 指定文件保存目录
    $uploadDirectory = '../upload/';

    //试卷id
    $id = $_GET['id'];
    $username = $_GET['username'];
    include '../../../php/db.php';
    $sql = "SELECT * FROM uploads WHERE id = '$id'";
    //判断是否有数据返回
    $result = mysqli_query($conn, $sql);
    if (mysqli_num_rows($result) > 0) {
        $sql = "SELECT * FROM all_text WHERE id = '$id' AND ok_y_n = 'true' AND y_n = 'true'";
        $result = mysqli_query($conn, $sql);
        if (!mysqli_num_rows($result) > 0) {
            // 检查目录是否存在，如果不存在则创建
            // if (!file_exists($uploadDirectory)) {
            //     mkdir($uploadDirectory, 0777, true);
            // }

            // 获取上传文件的临时文件名和目标文件名
            $tempFileName = $_FILES['file']['tmp_name'];
            $targetFileName = $uploadDirectory . $id . "_" . basename($_FILES['file']['name']);

            // 将临时文件移动到目标目录
            if (move_uploaded_file($tempFileName, $targetFileName)) {
                $arr = array(
                    "code" => 200,
                    "msg" => "数据包文件上传成功。"
                );
            } else {
                $arr = array(
                    "code" => 201,
                    "msg" => "数据包文件上传失败。（请不要刷新页面或者退出界面，联系技术支持解决）"
                );
            }
        }else{
            $arr = array(
                "code" => 202,
                "msg" => "该试卷已上传数据包文件或考试过期。"
            );
        }
    }
} else {
    $arr = array(
        "code" => 203,
        "msg" => '上传失败：（请不要刷新页面或者退出界面，联系技术支持解决）' . $_FILES['file']['error']
    );
}

echo json_encode($arr);
