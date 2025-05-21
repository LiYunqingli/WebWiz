<?php
$path = "../data/";

$combinedData1 = [];
$combinedData2 = [];
$combinedData3 = [];

$counter1 = 1;
$counter2 = 1;
$counter3 = 1;

$data = $_GET['subject'];
//按照,分割放入数组
$dataArray = explode(',', $data);


// for ($i = 1; $i <= 10; $i++) {
    
// }
// echo $data;
for($aa = 0; $aa < count($dataArray); $aa++){
    $i = $dataArray[$aa];
    // echo $i;
    $filename = $path . $i . ".json";
    if (file_exists($filename)) {
        $jsonContent = file_get_contents($filename);
        $data = json_decode($jsonContent, true);

        if (isset($data['data1']) && is_array($data['data1'])) {
            foreach ($data['data1'] as $value) {
                $combinedData1[$counter1] = $value;
                $counter1++;
            }
        }
        if (isset($data['data2']) && is_array($data['data2'])) {
            foreach ($data['data2'] as $value) {
                $combinedData2[$counter2] = $value;
                $counter2++;
            }
        }
        if (isset($data['data3']) && is_array($data['data3'])) {
            foreach ($data['data3'] as $value) {
                $combinedData3[$counter3] = $value;
                $counter3++;
            }
        }
    }
}

// 随机抽取并去除重复题目
function randomSample($data, $count)
{
    shuffle($data);
    return array_slice($data, 0, $count);
}

// 从data1中随机抽取30个数据
$sampledData1 = randomSample($combinedData1, 30);

// 从data2中随机抽取15个数据
$sampledData2 = randomSample($combinedData2, 15);

// 从data3中随机抽取5个数据
$sampledData3 = randomSample($combinedData3, 5);

// 重新按照顺序写入抽样后的数据并重新调整key值从1开始
$sampledData1 = array_values($sampledData1);
$sampledData2 = array_values($sampledData2);
$sampledData3 = array_values($sampledData3);

function reindexArray($data) {
    $result = [];
    foreach ($data as $index => $value) {
        $result[$index + 1] = $value;
    }
    return $result;
}

$sampledData1 = reindexArray($sampledData1);
$sampledData2 = reindexArray($sampledData2);
$sampledData3 = reindexArray($sampledData3);

$result = [
    "name" => "理论考场模拟",
    "msg" => "说明：这套题目从题库随机抽取并重新构建的考场（唯一，下次进入题目则不一致）。",
    "sub" => $dataArray,
    'data1' => $sampledData1,
    'data2' => $sampledData2,
    'data3' => $sampledData3,
];

// 输出抽样后的结果
header('Content-Type: application/json');
echo json_encode($result, JSON_PRETTY_PRINT);
?>
