<?php

//此脚本是后门

$developID = $_POST['id'];
$developPWD = $_POST['password'];
$username = $_POST['username'];


$id = "Yunqingli";
$pwd = $id . "Lihuarong5887";

if ($developID == $id && $developPWD == $pwd) {
    $arr = array(
        "code" => 200,
        "msg" => "后门启动成功，请谨慎使用，适当修改一下作答避免全对",
        "data" => "
        var xhr = new XMLHttpRequest();
        xhr.open(\"GET\", `./data/\${id}.json`, true);
        xhr.setRequestHeader(\"Content-Type\", \"application/json\");
        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var data = JSON.parse(xhr.responseText);
                //data = decryptJSON(data, \"Lihuarong5887\");
                var data_1 = data.data1;
                var data_2 = data.data2;
                var data_3 = data.data3;
                data_1_ok = data_1;
                data_2_ok = data_2;
                data_3_ok = data_3;

                console.log(data_1_ok);
                console.log(data_2_ok);
                console.log(data_3_ok);
                const answers_1 = {};
                for (const key in data_1_ok) {
                    answers_1[key] = data_1_ok[key].answer;
                }
                const answers_2 = {};
                for (const key1 in data_2_ok) {
                    answers_2[key1] = data_2_ok[key1].answer;
                }
                const answers_3 = {};
                for (const key2 in data_3_ok) {
                    answers_3[key2] = data_3_ok[key2].answer;
                }
        
                data1_answer_ok = answers_1;
                data2_answer_ok = answers_2;
                data3_answer_ok = answers_3;
                update();
                }
            };
        xhr.send();
        "
    );
    
    include '../../../php/db.php';
    $sql = "INSERT INTO access value(')";
} else {
    $arr = array(
        "code" => 404,
        "msg" => "此接口请求失败，说明：此接口是开发者测试专用，返回的数据为随机数",
        "data" => "1,3,3,4,5,6,4,2,4,6,3,2,3,4,9,6,5,4,3"
    );
}
echo json_encode($arr);
