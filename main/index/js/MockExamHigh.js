/*开发者声明

---------------

开发者：李华荣（YQL）
时间：24/04/12 最后一次合并代码到主分支
联系方式：168278282@qq.com
主页：https://lihuarong.cn:8080/

本项目已经开源至github，开源地址：https://github.com/LiYunqingli/ 的answer项目

项目遵循GPL(GNU General Public License)V3开源协议：
1.自由使用：任何人都有权以任何目的运行、研究、分享和修改软件。
2.修改公开：如果您修改了程序，您有责任在修改的作品上保留原始许可证，提供许可证的文本，并标明您进行了修改。
3.源代码公开：如果您分发了修改后的程序，则必须提供源代码或者提供获取源代码的方法，并且必须以GPL 3.0 的许可证进行分发。
4.免责声明：软件是按照“现状”提供的，没有任何明示或暗示的担保。
5.版权声明：您必须在所有的副本和衍生作品中保留原始的版权声明。
6.许可证的复制：您必须复制或者包含一份GPL 3.0 许可证的副本，无论是单独分发还是与其他的软件一同分发。

$-请勿删除本声明-$

---------------

请尊重开发者的劳动成果，不要私自修改署名信息*/

/* 如果用到本项目的任何代码，请标明出处以及开发者。*/
function start() {
    document.querySelector(".main").style.display = "flex";
    document.querySelector(".kaishi").style.display = "none";
}

//全屏
function enterFullScreen() {
    start();
    var element = document.documentElement;

    if (element.requestFullscreen) {
        element.requestFullscreen().catch(error => {
            console.error('Failed to enter fullscreen:', error);
        });
    } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen().catch(error => {
            console.error('Failed to enter fullscreen:', error);
        });
    } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen().catch(error => {
            console.error('Failed to enter fullscreen:', error);
        });
    } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen().catch(error => {
            console.error('Failed to enter fullscreen:', error);
        });
    }
}

function escapeHtml(unsafe) {
    var str = unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/&lt;br&gt;/g, "<br>") // 避免格式化 <br>
    // console.log(str);
    return str;
}


//定义全局json数据包
var data_1_ok, data_2_ok, data_3_ok;

//定义当前显示的题目数据包
var title_ok, options_ok, answer_ok;

var local_answer;

var data1_answer_ok = {};
var data2_answer_ok = {};
var data3_answer_ok = {};

var type_ok, id_ok;

//获取url的参数id
let urlParams = new URLSearchParams(window.location.search); //获取搜索栏的字符串
let id = urlParams.get("id");
let subject = urlParams.get("subject");
// if (id == null) {
//     start_fdsa(`error，未知的试题id：${id}，默认切换到第一套`);
//     id = 1;
// } else if (id != 1 && id != 2 && id != 3) {
//     start_fdsa(`error，未知的试题id：${id}，默认切换到第一套`);
//     id = 1;
// }
//请求json
var xhr = new XMLHttpRequest();
xhr.open("GET", `./php/randomNewJSONforHigh.php?subject=${subject}`, true);
xhr.setRequestHeader("Content-Type", "application/x-www-mn-urlencoded");
xhr.onreadystatechange = function () {
    if (xhr.readyState == 4 && xhr.status == 200) {
        var data = JSON.parse(xhr.responseText);
        // data = decryptJSON(data, "Lihuarong5887");
        var data_1 = data.data1;
        var data_2 = data.data2;
        var data_3 = data.data3;
        data_1_ok = data_1;
        data_2_ok = data_2;
        data_3_ok = data_3;
        document.querySelector(".tip").innerHTML = data.msg;
        start_x_r();
    }
};
xhr.send();

function start_x_r() {
    //开始渲染画面
    console.log(data_1_ok);
    console.log(data_2_ok);
    console.log(data_3_ok);

    var shuchu1 = "";
    var shuchu2 = "";
    var shuchu3 = "";
    for (let key in data_1_ok) {
        if (data_1_ok.hasOwnProperty(key)) {
            // console.log(key);
            // console.log(data_1_ok[key]);
            shuchu1 += `
              <div class="option" onclick="show_detail('1','${key}')" id="a_${key}">${key}</div>
              `;
        }
    }
    for (let key in data_2_ok) {
        if (data_2_ok.hasOwnProperty(key)) {
            // console.log(key);
            // console.log(data_1_ok[key]);
            shuchu2 += `
              <div class="option" onclick="show_detail('2','${key}')" id="b_${key}">${key}</div>
              `;
        }
    }
    for (let key in data_3_ok) {
        if (data_3_ok.hasOwnProperty(key)) {
            // console.log(key);
            // console.log(data_1_ok[key]);
            shuchu3 += `
              <div class="option" onclick="show_detail('3','${key}')" id="c_${key}">${key}</div>
              `;
        }
    }
    document.getElementById("_1").innerHTML = shuchu1;
    document.getElementById("_2").innerHTML = shuchu2;
    document.getElementById("_3").innerHTML = shuchu3;
    show_detail('1', 1)
}

function show_detail(type, id) {
    type_ok = Number(type);
    id_ok = Number(id);
    // console.log(type + " " + id);
    if (type == "1") {
        var tit = data_1_ok[id].title;
        var data = data_1_ok[id].options;
        var answer = data_1_ok[id].answer;
        title_ok = tit;
        options_ok = data;
        answer_ok = answer;
        // console.log(data);
        tit = escapeHtml(tit);
        // console.log("格式化：" + tit);
        document.querySelector(".timu").innerHTML = id + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = update_option('1', id);

        for (var i = 0; i < data.length; i++) {
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (i == answer - 1) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('1','${id}','${i+1}');update_color(1,'${i}')" value="${i}"">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('1','${id}','${i+1}');update_color(1,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            }
        }
        document.getElementById("option").innerHTML = option_shuchu + "<p></p>";

    } else if (type == "2") {
        var tit = data_2_ok[id].title;
        var data = data_2_ok[id].options;
        var answer = data_2_ok[id].answer;
        title_ok = tit;
        options_ok = data;
        answer_ok = answer;
        // console.log(data);
        tit = escapeHtml(tit);
        // console.log("格式化：" + tit);
        document.querySelector(".timu").innerHTML = id + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = String(update_option('2', id));
        // console.log("fdsfdsajdfkllklklklkklklklk:" + answer)
        var answers = answer.split('');
        for (var i = 0; i < data.length; i++) {
            console.log(answers)
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (answers.includes(String(i + 1))) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('2','${id}','${i+1}');update_color(2,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('2','${id}','${i+1}');update_color(2,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
                console.log("判断为false");
            }
        }
        document.getElementById("option").innerHTML = option_shuchu + "<p></p>";
    } else if (type == "3") {
        var tit = data_3_ok[id].title;
        var data = data_3_ok[id].options;
        var answer = data_3_ok[id].answer;
        title_ok = tit;
        options_ok = data;
        answer_ok = answer;
        console.log(data);
        tit = escapeHtml(tit);
        console.log("格式化：" + tit);
        document.querySelector(".timu").innerHTML = id + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = update_option('3', id);

        for (var i = 0; i < data.length; i++) {
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (i == answer - 1) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('3','${id}','${i+1}');update_color(3,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('3','${id}','${i+1}');update_color(3,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            }
        }
        document.getElementById("option").innerHTML = option_shuchu + "<p></p>";
    }
    console.log("更新样式")
    //更新当前选中题目的样式
    var selectType //更改数字type-->字母type 
    if (type == 3) {
        selectType = "c_"
    } else if (type == 2) {
        selectType = "b_"
    } else {
        selectType = "a_"
    }


    var options = document.querySelectorAll(".option");
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove("optiontActive"); //清除其它选项的选中状态
    }

    document.querySelector("#" + selectType + id).classList.add("optiontActive"); //更新当前选中的样式
    update();
    document.querySelector("#" + selectType + id).classList.remove("optionUserAnswered"); //清除其它选项的选中状态更新当前选中的样式

}

//保存用户选择的答案到数组中
function save_answer(a, b, c) {
    console.log("save answer to: " + a + " " + b + " " + c);
    if (a == '1') {
        // 将答案按照 b:c写入数组 data1_answer_ok
        data1_answer_ok[b] = c;
        local_answer = c;
        console.log(" ")
        console.log(" ")
        console.log("data1_answer_ok: ")
        console.log(data1_answer_ok);
        console.log()

    } else if (a == '2') {
        // 将答案按照 b:c写入数组 data1_answer_ok
        if (data2_answer_ok[b] != undefined) {
            data2_answer_ok[b] = data2_answer_ok[b] + c;
        } else {
            data2_answer_ok[b] = c;
        }

        local_answer += c;
        console.log(" ")
        console.log(" ")
        console.log("data2_answer_ok: ")
        console.log(data1_answer_ok);
        console.log()
    } else if (a == '3') {
        // 将答案按照 b:c写入数组 data1_answer_ok
        data3_answer_ok[b] = c;
        local_answer = c;
        console.log(" ")
        console.log(" ")
        console.log("data3_answer_ok: ")
        console.log(data1_answer_ok);
        console.log()
    }
}

//更新已经作答的左侧序号的颜色为绿色
function update() {
    for (let key in data1_answer_ok) {
        if (data1_answer_ok.hasOwnProperty(key) && data1_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document.querySelector("#_1 #a_" + key).classList.add("optionUserAnswered")
            console.log("fdsa")
        }
    }
    for (let key in data2_answer_ok) {
        if (data2_answer_ok.hasOwnProperty(key) && data2_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document.querySelector("#_2 #b_" + key).classList.add("optionUserAnswered")
            console.log("fdsa")
        }
    }
    for (let key in data3_answer_ok) {
        if (data3_answer_ok.hasOwnProperty(key) && data3_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document.querySelector("#_3 #c_" + key).classList.add("optionUserAnswered")
            console.log("fdsa")
        }
    }
}

//返回当前题目的正确答案
function update_option(type, id) {
    if (type == '1') {
        return data1_answer_ok[id];
    } else if (type == '2') {
        return data2_answer_ok[id];
    } else if (type == '3') {
        return data3_answer_ok[id];
    } else {
        console.log("error");
    }
}

//更新选项的样式
function update_color(type, index) {
    if (type != 2) {
        document.querySelectorAll(".option_detail")[index].classList.add("checked_option");
        // 除了index，其他应用卸载样式checked_option
        for (let i = 0; i < document.querySelectorAll(".option_detail").length; i++) {
            if (i != index) {
                document.querySelectorAll(".option_detail")[i].classList.remove("checked_option");
            }
        }
    } else {
        document.querySelectorAll(".option_detail")[index].classList.add("checked_option");
    }
}

//下一题
function update_down() {
    if (type_ok == 1) {
        var length = Object.keys(data_1_ok).length;
    } else if (type_ok == 2) {
        var length = Object.keys(data_2_ok).length;
    } else if (type_ok == 3) {
        var length = Object.keys(data_3_ok).length;
        if (id_ok == length) {
            start_fdsa("已经是最后一题了");
            return;
        }
    } else {
        return;
    }
    console.log(length);
    if (Number(id_ok) == length) {
        show_detail(type_ok + 1, 1);
    } else {
        show_detail(type_ok, id_ok + 1);
    }
}

//上一题
function update_up() {
    if (type_ok == 1) {
        var length = Object.keys(data_1_ok).length;
        if (id_ok == 1) {
            start_fdsa("已经是第一题了");
            return;
        }
    } else if (type_ok == 2) {
        var length = Object.keys(data_2_ok).length;
    } else if (type_ok == 3) {
        var length = Object.keys(data_3_ok).length;
    } else {
        return;
    }
    console.log(length);
    if (Number(id_ok) == 1) {
        show_detail(type_ok - 1, 1);
    } else {
        show_detail(type_ok, id_ok - 1);
    }
}
var SHOW_ANSWER_PANDUAN = false;
//判定对错   没写完
function show_answer() {
    if (SHOW_ANSWER_PANDUAN == false) {
        //让你在这里发颠（😀） 
        start_fdsa("虽然这是练习，但是我还是提醒一句，查看答案不如自己认真思考一下喔😀，坚持下去说不定你也上岸了。起码得对得起开发者的😓💧")
        SHOW_ANSWER_PANDUAN = true;
    }
    //获取chcked_option的value,如果没有则则返回输出consol.log()
    var answer = document.querySelectorAll(".checked_option");
    // 判断是否有获取到值
    if (answer.length > 0) {
        for (var i = 0; i < answer.length; i++) {
            var answer_value = answer[i].getAttribute("value");
            console.log(Number(answer_value) + 1);
            console.log(answer_ok);
            var answer_ok_s = answer_ok.split('');
            if (answer_ok_s.includes(String(Number(answer_value) + 1))) {
                answer[i].style.backgroundColor = "#00800091";
                console.log("正确");
            }
            //  else {
            //     //获取#option的第id项
            //     document.querySelectorAll(".option_detail")[Number(answer_value) - 1].style.backgroundColor = "#ff000091";
            //     console.log("错误");
            // }

            function numberToLetter(num) {
                if (num < 1 || num > 26) {
                    return "Out of range: " + num;
                }
                return String.fromCharCode(64 + parseInt(num, 10));
            }

            //给#option最后增加p标签，并且将answer_ok 的值赋给p标签的innerHTML
            // document.querySelector("#option p").innerHTML = "正确答案：" + numberToLetter(answer_ok);
            var shuchu_answer = "正确答案：";
            for (var j = 0; j < answer_ok_s.length; j++) {
                shuchu_answer += numberToLetter(answer_ok_s[j]) + " ";
            }
            document.querySelector("#option p").innerHTML = shuchu_answer;
        }

        //单独写一个循环来判断错误的选项
        var option_all = document.querySelectorAll(".checked_option");
        for (var i = 0; i < option_all.length; i++) {
            var answer_value = answer[i].getAttribute("value");
            var answer_ok_s = answer_ok.split('');
            if (answer_ok_s.includes(String(Number(answer_value) + 1)) == false) {
                answer[i].style.backgroundColor = "#ff000091";
                console.log("错误");
            }
        }
        // var answer_ok_s = answer_ok.split('');
        // for (var j = 0; j < answer_ok_s.length; j++) {
        //     var local_answer_s = local_answer.split('');
        //     for (var i = 0; i < local_answer_s.length; i++) {
        //         if (local_answer_s[i] != answer_ok_s[j]) {
        //             document.querySelectorAll(".option_detail")[Number(local_answer_s[i]) - 1].innerHTML += "（未选择）";
        //         }else{
        //             break
        //         }
        //     }
        // }

        var answer_ok_s = answer_ok.split('');
        var local_answer_s = local_answer.split('');

        // 使用 filter 方法筛选出 local_answer_s 中存在但 answer_ok_s 中不存在的元素
        var missingElements = answer_ok_s.filter(function (element) {
            return local_answer_s.indexOf(element) === -1;
        });
        console.log("存在于 local_answer_s 中但不存在于 answer_ok_s 中的元素:", missingElements);
        var checked = false;
        if (checked) {
            for (var i = 0; i < missingElements.length; i++) {
                document.querySelectorAll(".option_detail")[Number(missingElements[i]) - 1].innerHTML += "<span style='font-weight:bold;color:red;'>（未选择）</span>";
                checked = true;
            }
        } else {}

    } else {
        start_fdsa("亲，你还没有选择答案呢！你这不是为难我嘛👉👈");
    }

}

//快捷键
document.addEventListener('keydown', function (event) {
    if (event.key === 'a' || event.key === 'A') {
        //a
        update_up();
    } else if (event.key === 'd' || event.key === 'D') {
        //d 
        update_down();
    } else if (event.key === 's' || event.key === 'S') {
        //s
        show_answer();
    } else if (event.key === 'c' || event.key === 'C') {
        //c
        clear_ans();
    }
});

//清空当前选项的作答
function clear_ans() {
    type_ok = type_ok;
    id_ok = id_ok;
    if (type_ok == 1) {
        data1_answer_ok[id_ok] = "";
        console.log("现在的值为：" + data1_answer_ok[id_ok])
    } else if (type_ok == 2) {
        data2_answer_ok[id_ok] = "";
        console.log("现在的值为：" + data2_answer_ok[id_ok])
    } else if (type_ok == 3) {
        data3_answer_ok[id_ok] = "";
        console.log("现在的值为：" + data3_answer_ok[id_ok])
    } else {
        start_fdsa("未知的异常，您的作答数据结构可能已近出现问题");
    }
    show_detail(type_ok, id_ok);
}



function tijiao() {
    //判断是否有未完成的题目
    var length1 = Object.keys(data_1_ok).length;
    for (var i = 1; i <= length1; i++) {
        if (data1_answer_ok[i] == undefined || data1_answer_ok[i] == "") {
            start_fdsa("单选题第" + i + "题未作答");
            return
        }
    }
    var length2 = Object.keys(data_2_ok).length;
    for (var i = 1; i <= length2; i++) {
        if (data2_answer_ok[i] == undefined || data2_answer_ok[i] == "") {
            start_fdsa("多选题第" + i + "题未作答");
            return
        }
    }
    var length3 = Object.keys(data_3_ok).length;
    for (var i = 1; i <= length3; i++) {
        if (data3_answer_ok[i] == undefined || data3_answer_ok[i] == "") {
            start_fdsa("判断题第" + i + "题未作答");
            return
        }
    }

    if (style == "true") { //此时是提交答案到服务器校验（安全，考试模式）
        //获取现在的时间年月日时间
        var date = new Date();
        var year = date.getFullYear();
        var month = date.getMonth() + 1;
        var day = date.getDate();
        var hour = date.getHours();
        var minute = date.getMinutes();
        var second = date.getSeconds();
        var time = year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;

        //新建一个数组，用于存放所有答案
        var arr = {
            "id": id,
            "msg": "用户已经作答完成的答案，未校验",
            "username": username,
            "time": time,
            "data": {
                "data1": data1_answer_ok,
                "data2": data2_answer_ok,
                "data3": data3_answer_ok
            }
        };
        arr = encryptJSON(arr, "Lihuarong5887");
        uploadJSON(arr, `${username}.json`);
        downloadJSON(arr, `${username}.json`);

    } else { //此时是用户浏览器本地校验答案正确性（不安全，练习模式）
        //data_1_ok
        //校验data_1_ok[key].answer的值是否等于data1_answer_ok[key]

        //定向三个展示批改后的选项盒子 OP = outPut 
        var OPOne = document.getElementById("answerCheckedOnce");
        var OPTwo = document.getElementById("answerCheckedMore");
        var OPTfalse = document.getElementById("answerCheckedTFalse");
        //重置盒子内的内容
        OPOne.innerHTML = "";
        OPTwo.innerHTML = "";
        OPTfalse.innerHTML = "";

        // var shuchu_score = "";
        var num = 0;
        // shuchu_score += "<h3>单选题</h3>"
        for (var key in data_1_ok) {
            if (data_1_ok[key].answer != data1_answer_ok[key]) {
                //获取#option的第id项
                // console.log("第" + key + "题错误");
                OPOne.innerHTML += `<div class="answerCheckWrong answerChecked">${key}</div>`;
            } else {
                // console.log("第" + key + "题正确");
                OPOne.innerHTML += `<div class="answerCheckRight answerChecked">${key}</div>`;
                num += 2;
            }
        }
        var length1 = Object.keys(data_1_ok).length;

        // console.log("第一部分得分:" + num);
        // shuchu_score += `</div>单选题共${length1}题，答对${num/2}题，得分：${num}，正确率：${(num/2/length1 * 100).toFixed(2)}%`;
        var num2 = 0;

        // shuchu_score += "<h3>多选题</h3><br />"
        for (var key in data_2_ok) {
            if (checkAnswers(data_2_ok[key].answer, data2_answer_ok[key]) == true) {
                // console.log("第" + key + "题正确");
                OPTwo.innerHTML += `<div class="answerCheckRight answerChecked">${key}</div>`;
                num2 += 2;
            } else {
                // console.log("第" + key + "题错误");
                OPTwo.innerHTML += `<div class="answerCheckWrong answerChecked">${key}</div>`;
            }
        }
        var length2 = Object.keys(data_2_ok).length;
        // shuchu_score += `</div>多选题共${length2}题，答对${num2/2}题，得分：${num2}，正确率：${(num2/2/length2 * 100).toFixed(2)}%`;
        // console.log("第二题得分:" + num2);
        var num3 = 0;
        // shuchu_score += "<h3>判断题</h3>" 
        for (var key in data_3_ok) {
            if (data_3_ok[key].answer != data3_answer_ok[key]) {
                //获取#option的第id项
                // console.log("第" + key + "题错误");
                OPTfalse.innerHTML += `<div class=" answerCheckWrong answerChecked">${key}</div>`;
            } else {
                // console.log("第" + key + "题正确");
                OPTfalse.innerHTML += `<div class="answerCheckRight answerChecked">${key}</div>`;
                num3 += 2;
            }
        }
        var length3 = Object.keys(data_3_ok).length;
        // shuchu_score += `</div>判断题共${length3}题，答对${num3/2}题，得分：${num3}，正确率：${(num3/2/length3 * 100).toFixed(2)}%`;
        // console.log("第三部分得分:" + num3);

        // shuchu_score += `<h3>总结</h3><p>全卷共${length1 + length2 + length3}题，每题两分，答对${(num + num2 + num3)/2}题，<span style="font-weight:bold">得分：${num + num2 + num3}</span>，正确率：${((num + num2 + num3)/2/(length1 + length2 + length3) * 100).toFixed(2)}%`;

        // console.log("总分：" + (num + num2 + num3));
        document.querySelector(".overlay").style.display = "flex"; 


        //重编界面 
        //界面需要用的数据
        var totalGarde = num + num2 + num3;
        var totalQuestion = length1 + length2 + length3;
        var rightQuestion = (num + num2 + num3) / 2;
        var rightPercent = ((num + num2 + num3)/2/(length1 + length2 + length3) * 100).toFixed(2)
        document.querySelector("#gardeNum").innerHTML = totalGarde; //显示总成绩     
        //临时改的,显示正确及错误的题目数量
        document.querySelector("#r1").innerHTML = num / 2
        document.querySelector("#r2").innerHTML = num2 / 2
        document.querySelector("#r3").innerHTML = num3 / 2
        document.querySelector("#w1").innerHTML = length1 - num / 2
        document.querySelector("#w2").innerHTML = length2 - num2 / 2
        document.querySelector("#w3").innerHTML = length3 - num3 / 2
        //正确率，总题数等批注信息
        var tipBox = document.querySelector(".FuckTipFFFFFF")
        tipBox.innerHTML = `
            共 ${totalQuestion}题&nbsp;&nbsp;&nbsp;&nbsp;
            答对${rightQuestion}题&nbsp;&nbsp;&nbsp;&nbsp;
            正确率: ${rightPercent}%
        `
        
    }

}
//校验答案，统计多选题的答案
function checkAnswers(correctAnswer, userAnswer) {
    console.log("a:" + correctAnswer);
    console.log("b:" + userAnswer)
    // 确保两个字符串长度相同
    if (correctAnswer.length !== userAnswer.length) {
        return false; // 长度不同，用户没有全部做对
    }

    // 逐个比较每个选项
    for (let i = 0; i < correctAnswer.length; i++) {
        // 如果用户答案的当前字符不在正确答案中，则返回 false
        if (userAnswer.indexOf(correctAnswer[i]) === -1) {
            return false;
        }
    }


    // 如果所有选项都匹配，则用户全部做对
    return true;
}

//加解密
function encryptJSON(jsonData, key) {
    // 将JSON对象转换为字符串
    var jsonString = JSON.stringify(jsonData);
    // 使用AES加密算法加密JSON字符串
    var encrypted = CryptoJS.AES.encrypt(jsonString, key).toString();
    return encrypted;
}

function decryptJSON(encryptedData, key) {
    // 使用AES解密算法解密数据
    var decrypted = CryptoJS.AES.decrypt(encryptedData, key).toString(CryptoJS.enc.Utf8);
    // 将解密后的字符串转换为JSON对象
    var jsonData = JSON.parse(decrypted);
    return jsonData;
}

//保存答案的文件
// function downloadJSON(array, filename) {
//     const json = JSON.stringify(array);
//     const blob = new Blob([json], {
//         type: 'application/json'
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = filename;
//     document.body.appendChild(a);
//     a.click();
//     URL.revokeObjectURL(url);
//     document.body.removeChild(a);
// }

// function uploadJSON(array, filename) {
//     const json = JSON.stringify(array);
//     const blob = new Blob([json], {
//         type: 'application/json'
//     });

//     const formData = new FormData();
//     formData.append('file', blob, filename);

//     fetch('./php/upload_json1.php', {
//             method: 'POST',
//             body: formData
//         })
//         .then(response => {
//             if (response.ok) {
//                 console.log('File uploaded successfully');
//                 //输出返回的数据
//                 start_fdsa(response.text());
//             } else {
//                 console.error('File upload failed');
//                 start_fdsa(response.text());
//             }
//         })
//         .catch(error => {
//             console.error('Error uploading file:', error);
//         });
// }

function uploadJSON(array, filename) {
    const json = JSON.stringify(array);
    const blob = new Blob([json], {
        type: 'application/json'
    });

    const formData = new FormData();
    formData.append('file', blob, filename);

    let xhr = new XMLHttpRequest();
    xhr.open('POST', './php/upload_json1.php?id=' + id + "&username=" + username, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            var result_1 = JSON.parse(xhr.responseText);
            //写入数据库更新提交记录
            let xhr_2 = new XMLHttpRequest();
            xhr_2.open('POST', './php/update_upload.php', true);
            xhr_2.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
            xhr_2.send(`username=${username}&id=${id}`);
            xhr_2.onreadystatechange = function () {
                if (xhr_2.readyState === 4 && xhr_2.status === 200) {
                    let result = JSON.parse(xhr_2.responseText);
                    if (result.code == 200) {
                        console.log("更新提交记录成功");
                    } else {
                        console.log("更新提交记录失败");
                        start_fdsa(result.msg);
                        return
                    }
                }
            };



            console.log('File uploaded successfully');
            //输出返回的数据
            start_fdsa(result_1.msg);
            if (result_1.code == 200) {
                // window.location.href = "./upload_ok.html";
                // 新建标签页打开，并关闭当前标签页
                window.open('./upload_ok.html', '_blank');
                window.close();
            }
        } else {
            console.error('File upload failed');
            start_fdsa(result_1.msg);
        }
    };

    xhr.onerror = function (error) {
        console.error('Error uploading file:', error);
    };

    xhr.send(formData);
}
//开发者测试函数（仅第二套题目可用。并且此答案是错误的）
function DevelopTest() {
    console.log(1111)
    var data_answer_ok = {};
    for(var i in data_1_ok){
        data1_answer_ok[i] = data_1_ok[i].answer
        console.log(1)
    }
    for(var i in data_2_ok){
        data2_answer_ok[i] = data_2_ok[i].answer
        console.log(2)
    }
    for(var i in data_3_ok){
        data3_answer_ok[i] = data_3_ok[i].answer
        console.log(3)
    }
    console.log(data_answer_ok,data2_answer_ok,data3_answer_ok)
    update();
    return true;
}