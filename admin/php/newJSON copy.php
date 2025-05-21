<?php

$path = "../data/";
$combinedData1 = [];
$combinedData2 = [];
$combinedData3 = [];

$counter1 = 1;
$counter2 = 1;
$counter3 = 1;

for ($i = 1; $i <= 10; $i++) {
    $filename = $path . $i . ".json";
    if (file_exists($filename)) {
        $jsonContent = file_get_contents($filename);
        $data = json_decode($jsonContent, true);

        if (isset($data['data1']) && is_array($data['data1'])) {
            foreach ($data['data1'] as $value) {
                $combinedData1[(string)$counter1] = $value;
                $counter1++;
            }
        }
        if (isset($data['data2']) && is_array($data['data2'])) {
            foreach ($data['data2'] as $value) {
                $combinedData2[(string)$counter2] = $value;
                $counter2++;
            }
        }
        if (isset($data['data3']) && is_array($data['data3'])) {
            foreach ($data['data3'] as $value) {
                $combinedData3[(string)$counter3] = $value;
                $counter3++;
            }
        }
    }
}

// 重新按照顺序写入合并后的数据
$result = [
    'data1' => $combinedData1,
    'data2' => $combinedData2,
    'data3' => $combinedData3,
];

// 输出合并后的结果
header('Content-Type: application/json');
echo json_encode($result, JSON_PRETTY_PRINT);
