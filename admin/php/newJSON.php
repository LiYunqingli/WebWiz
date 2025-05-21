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

// 从data1中随机抽取30个数据
$sampledData1 = [];
if (count($combinedData1) > 30) {
    $randomKeys1 = array_rand($combinedData1, 30);
    foreach ($randomKeys1 as $index => $key) {
        $sampledData1[(string)($index + 1)] = $combinedData1[$key];
    }
} else {
    $counter = 1;
    foreach ($combinedData1 as $value) {
        $sampledData1[(string)$counter] = $value;
        $counter++;
    }
}

// 从data2中随机抽取15个数据
$sampledData2 = [];
if (count($combinedData2) > 15) {
    $randomKeys2 = array_rand($combinedData2, 15);
    foreach ($randomKeys2 as $index => $key) {
        $sampledData2[(string)($index + 1)] = $combinedData2[$key];
    }
} else {
    $counter = 1;
    foreach ($combinedData2 as $value) {
        $sampledData2[(string)$counter] = $value;
        $counter++;
    }
}

// 从data3中随机抽取5个数据
$sampledData3 = [];
if (count($combinedData3) > 5) {
    $randomKeys3 = array_rand($combinedData3, 5);
    foreach ($randomKeys3 as $index => $key) {
        $sampledData3[(string)($index + 1)] = $combinedData3[$key];
    }
} else {
    $counter = 1;
    foreach ($combinedData3 as $value) {
        $sampledData3[(string)$counter] = $value;
        $counter++;
    }
}

// 重新按照顺序写入抽样后的数据
$result = [
    'data1' => $sampledData1,
    'data2' => $sampledData2,
    'data3' => $sampledData3,
];

// 输出抽样后的结果
header('Content-Type: application/json');
echo json_encode($result, JSON_PRETTY_PRINT);
