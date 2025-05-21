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
    enterFullScreen();
}

//全屏
function enterFullScreen() {
    if (
        !document.fullscreenElement && // 不在全屏模式下
        !document.mozFullScreenElement &&
        !document.webkitFullscreenElement &&
        !document.msFullscreenElement
    ) {
        // 兼容不同浏览器
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        } else if (document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen(
                Element.ALLOW_KEYBOARD_INPUT
            );
        } else if (document.documentElement.msRequestFullscreen) {
            document.documentElement.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

function escapeHtml(unsafe) {
    var str = unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/&lt;br&gt;/g, "<br>"); // 避免格式化 <br>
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
let username_2 = urlParams.get("username");
let password_2 = urlParams.get("password");
// if (id == null) {
//     start_fdsa(`error，未知的试题id：${id}，默认切换到第一套`);
//     id = 1;
// } else if (id != 1 && id != 2 && id != 3) {
//     start_fdsa(`error，未知的试题id：${id}，默认切换到第一套`);
//     id = 1;
// }
//请求json
var xhr = new XMLHttpRequest();
xhr.open("POST", `./php/return_json_text_id.php`, true);
xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
xhr.onreadystatechange = function () {
    if (xhr.readyState == 4 && xhr.status == 200) {
        var result = JSON.parse(xhr.responseText);
        if (result.code == 200) {
            console.log(result.msg);
            var data = result.data;
            data = JSON.parse(data);
            console.log(data);
            // data = decryptJSON(data, "Lihuarong5887");
            var data_1 = data.data1;
            var data_2 = data.data2;
            var data_3 = data.data3;
            data_1_ok = data_1;
            data_2_ok = data_2;
            data_3_ok = data_3;
            document.querySelector(".tip").innerHTML = data.msg;
            start_x_r();
        } else {
            alert(result.msg);
            window.location.href = "../../";
        }
    }
};
xhr.send(`username=${username_2}&password=${password_2}&id=${id}`);

function start_x_r() {
    //开始渲染画面
    // console.log(data_1_ok);
    // console.log(data_2_ok);
    // console.log(data_3_ok);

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
    show_detail("1", 1);
}

function show_detail(type, id) {
    type_ok = Number(type);
    id_ok = Number(id);
    // console.log(type + " " + id);

    var newID = "";
    if (type == "1") {
        newID = "a_" + id;
    } else if (type == "2") {
        newID = "b_" + id;
    } else if (type == "3") {
        newID = "c_" + id;
    } else {
        start_fdsa(
            "出现异常(请立即联系开发者或者管理员)，异常标示符为：GET NEW ID, FALSE ID: " +
            id
        );
    }

    var newID = document.getElementById(newID).innerText;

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

        //获取真正的题号（打乱顺序的时候，题号id与实际id不符合）

        document.querySelector(".timu").innerHTML = newID + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = update_option("1", id);

        for (var i = 0; i < data.length; i++) {
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (i == answer - 1) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('1','${id}','${
          i + 1
        }');update_color(1,'${i}')" value="${i}"">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('1','${id}','${
          i + 1
        }');update_color(1,'${i}')" value="${i}">${toletter}、${option_save}</div>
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
        document.querySelector(".timu").innerHTML = newID + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = String(update_option("2", id));
        // console.log("fdsfdsajdfkllklklklkklklklk:" + answer)
        var answers = answer.split("");
        for (var i = 0; i < data.length; i++) {
            console.log(answers);
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (answers.includes(String(i + 1))) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('2','${id}','${
          i + 1
        }');update_color(2,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('2','${id}','${
          i + 1
        }');update_color(2,'${i}')" value="${i}">${toletter}、${option_save}</div>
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
        document.querySelector(".timu").innerHTML = newID + "、" + tit;
        var option_shuchu = "";

        function numberToLetter(num) {
            if (num < 1 || num > 26) {
                return "Out of range: " + num;
            }
            return String.fromCharCode(64 + parseInt(num, 10));
        }

        var answer = update_option("3", id);

        for (var i = 0; i < data.length; i++) {
            var toletter = numberToLetter(i + 1);
            var option_save = escapeHtml(data[i]);
            if (i == answer - 1) {
                option_shuchu += `
          <div class="option_detail checked_option" onclick="save_answer('3','${id}','${
          i + 1
        }');update_color(3,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            } else {
                option_shuchu += `
          <div class="option_detail" onclick="save_answer('3','${id}','${
          i + 1
        }');update_color(3,'${i}')" value="${i}">${toletter}、${option_save}</div>
          `;
            }
        }
        document.getElementById("option").innerHTML = option_shuchu + "<p></p>";
    }
    console.log("更新样式");
    //更新当前选中题目的样式
    var selectType; //更改数字type-->字母type
    if (type == 3) {
        selectType = "c_";
    } else if (type == 2) {
        selectType = "b_";
    } else {
        selectType = "a_";
    }

    var options = document.querySelectorAll(".option");
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove("optiontActive"); //清除其它选项的选中状态
    }

    document.querySelector("#" + selectType + id).classList.add("optiontActive"); //更新当前选中的样式
    update();
    document
        .querySelector("#" + selectType + id)
        .classList.remove("optionUserAnswered"); //清除其它选项的选中状态更新当前选中的样式
}

//保存用户选择的答案到数组中
function save_answer(a, b, c) {
    console.log("save answer to: " + a + " " + b + " " + c);
    if (a == "1") {
        // 将答案按照 b:c写入数组 data1_answer_ok
        data1_answer_ok[b] = c;
        local_answer = c;
        console.log(" ");
        console.log(" ");
        console.log("data1_answer_ok: ");
        console.log(data1_answer_ok);
        console.log();
    } else if (a == "2") {
        // 将答案按照 b:c写入数组 data1_answer_ok
        if (data2_answer_ok[b] != undefined) {
            data2_answer_ok[b] = data2_answer_ok[b] + c;
        } else {
            data2_answer_ok[b] = c;
        }

        local_answer += c;
        console.log(" ");
        console.log(" ");
        console.log("data2_answer_ok: ");
        console.log(data1_answer_ok);
        console.log();
    } else if (a == "3") {
        // 将答案按照 b:c写入数组 data1_answer_ok
        data3_answer_ok[b] = c;
        local_answer = c;
        console.log(" ");
        console.log(" ");
        console.log("data3_answer_ok: ");
        console.log(data1_answer_ok);
        console.log();
    }
}

//更新已经作答的左侧序号的颜色为绿色
function update() {
    for (let key in data1_answer_ok) {
        if (data1_answer_ok.hasOwnProperty(key) && data1_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document
                .querySelector("#_1 #a_" + key)
                .classList.add("optionUserAnswered");
            // console.log("fdsa")
        }
    }
    for (let key in data2_answer_ok) {
        if (data2_answer_ok.hasOwnProperty(key) && data2_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document
                .querySelector("#_2 #b_" + key)
                .classList.add("optionUserAnswered");
            // console.log("fdsa")
        }
    }
    for (let key in data3_answer_ok) {
        if (data3_answer_ok.hasOwnProperty(key) && data3_answer_ok[key] != "") {
            // console.log(key);
            // console.log(data1_answer_ok[key]);
            document
                .querySelector("#_3 #c_" + key)
                .classList.add("optionUserAnswered");
            // console.log("fdsa")
        }
    }
}

//返回当前题目的正确答案
function update_option(type, id) {
    if (type == "1") {
        return data1_answer_ok[id];
    } else if (type == "2") {
        return data2_answer_ok[id];
    } else if (type == "3") {
        return data3_answer_ok[id];
    } else {
        console.log("error");
    }
}

//更新选项的样式
function update_color(type, index) {
    if (type != 2) {
        document
            .querySelectorAll(".option_detail")[index].classList.add("checked_option");
        // 除了index，其他应用卸载样式checked_option
        for (
            let i = 0; i < document.querySelectorAll(".option_detail").length; i++
        ) {
            if (i != index) {
                document
                    .querySelectorAll(".option_detail")[i].classList.remove("checked_option");
            }
        }
    } else {
        document
            .querySelectorAll(".option_detail")[index].classList.add("checked_option");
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
        var nowEleId = Number(document.getElementById("c_" + id_ok).innerHTML);
        if (nowEleId == length) {
            start_fdsa("已经是最后一题了");
            return;
        }
    } else {
        return;
    }

    var allEle;
    var numToZimu = "";
    if (type_ok == "1") {
        allEle = document.querySelectorAll("#_1 .option");
        numToZimu = "a_";
    } else if (type_ok == "2") {
        allEle = document.querySelectorAll("#_2 .option");
        numToZimu = "b_";
    } else if (type_ok == "3") {
        allEle = document.querySelectorAll("#_3 .option");
        numToZimu = "c_";
    } else {
        start_fdsa(
            "error，报错code：function update_down() err , not type_ok != 1 or 2 or 3"
        );
        return;
    }
    console.log(length);
    // if (Number(id_ok) == length) {
    //     show_detail(type_ok + 1, 1);
    // } else {
        var nowNum = Number(document.getElementById(numToZimu + id_ok).innerHTML);
        if(nowNum == length){
            start_fdsa("已经是这部分的最后一题了")
        }else{
            console.log("nowNum = " + nowNum);
            console.log("ele = " + allEle[nowNum]);
            console.log(allEle)
            allEle[nowNum].click();
        }
    //     show_detail(type_ok, id_ok + 1);
    // }
}

//上一题
function update_up() {
    if (type_ok == 1) {
        var length = Object.keys(data_1_ok).length;
        var nowEleId = Number(document.getElementById("a_" + id_ok).innerHTML);
        if (nowEleId == 1) {
            start_fdsa("已经是最后一题了");
            return;
        }
    } else if (type_ok == 2) {
        var length = Object.keys(data_2_ok).length;
    } else if (type_ok == 3) {
        var length = Object.keys(data_3_ok).length;
    } else {
        return;
    }


    var allEle;
    var numToZimu = "";
    if (type_ok == "1") {
        allEle = document.querySelectorAll("#_1 .option");
        numToZimu = "a_";
    } else if (type_ok == "2") {
        allEle = document.querySelectorAll("#_2 .option");
        numToZimu = "b_";
    } else if (type_ok == "3") {
        allEle = document.querySelectorAll("#_3 .option");
        numToZimu = "c_";
    } else {
        start_fdsa(
            "error，报错code：function update_down() err , not type_ok != 1 or 2 or 3"
        );
        return;
    }
    console.log(length);
    // if (Number(id_ok) == length) {
    //     show_detail(type_ok + 1, 1);
    // } else {
        var nowNum = Number(document.getElementById(numToZimu + id_ok).innerHTML);
        if(nowNum == 1){
            start_fdsa("已经是这部分的第一题了")
            console.log("当前值为：" + nowNum);
        }else{
            console.log("nowNum = " + (nowNum - 2));
            console.log("ele = " + allEle[nowNum - 2]);
            console.log(allEle)
            allEle[nowNum - 2].click();
            console.log("运行过")
        }
    //     show_detail(type_ok, id_ok + 1);
    // }
}
var SHOW_ANSWER_PANDUAN = false;
//判定对错   没写完
function show_answer() {
    //萝北，气不气，气不气，代码没了
    start_fdsa("禁止查看答案");
}

//快捷键
document.addEventListener("keydown", function (event) {
    if (event.key === "a" || event.key === "A") {
        //a
        update_up();
    } else if (event.key === "d" || event.key === "D") {
        //d
        update_down();
    } else if (event.key === "s" || event.key === "S") {
        //s
        show_answer();
    } else if (event.key === "c" || event.key === "C") {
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
        console.log("现在的值为：" + data1_answer_ok[id_ok]);
    } else if (type_ok == 2) {
        data2_answer_ok[id_ok] = "";
        console.log("现在的值为：" + data2_answer_ok[id_ok]);
    } else if (type_ok == 3) {
        data3_answer_ok[id_ok] = "";
        console.log("现在的值为：" + data3_answer_ok[id_ok]);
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
            return;
        }
    }
    var length2 = Object.keys(data_2_ok).length;
    for (var i = 1; i <= length2; i++) {
        if (data2_answer_ok[i] == undefined || data2_answer_ok[i] == "") {
            start_fdsa("多选题第" + i + "题未作答");
            return;
        }
    }
    var length3 = Object.keys(data_3_ok).length;
    for (var i = 1; i <= length3; i++) {
        if (data3_answer_ok[i] == undefined || data3_answer_ok[i] == "") {
            start_fdsa("判断题第" + i + "题未作答");
            return;
        }
    }

    if (style == "true") {
        //此时是提交答案到服务器校验（安全，考试模式）
        //获取现在的时间年月日时间
        var date = new Date();
        var year = date.getFullYear();
        var month = date.getMonth() + 1;
        var day = date.getDate();
        var hour = date.getHours();
        var minute = date.getMinutes();
        var second = date.getSeconds();
        var time =
            year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;

        //新建一个数组，用于存放所有答案
        var arr = {
            id: id,
            msg: "用户已经作答完成的答案，未校验",
            username: username,
            time: time,
            data: {
                data1: data1_answer_ok,
                data2: data2_answer_ok,
                data3: data3_answer_ok,
            },
        };
        arr = encryptJSON(arr, "Lihuarong5887");
        uploadJSON(arr, `${username}.json`);
        // downloadJSON(arr, `${username}.json`);
    } else {
        //此时是用户浏览器本地校验答案正确性（不安全，练习模式）
        //data_1_ok
        //校验data_1_ok[key].answer的值是否等于data1_answer_ok[key]

        var shuchu_score = "";
        var num = 0;
        shuchu_score += "<h3>单选题</h3><div class='score_all'>";
        for (var key in data_1_ok) {
            if (data_1_ok[key].answer != data1_answer_ok[key]) {
                //获取#option的第id项
                // console.log("第" + key + "题错误");
                shuchu_score += `<div class="answerCheckWrong">${key}</div>`;
            } else {
                // console.log("第" + key + "题正确");
                shuchu_score += `<div class="answerCheckTrue">${key}</div>`;
                num += 2;
            }
        }
        var length1 = Object.keys(data_1_ok).length;

        console.log("第一部分得分:" + num);
        shuchu_score += `</div>单选题共${length1}题，答对${
      num / 2
    }题，得分：${num}，正确率：${((num / 2 / length1) * 100).toFixed(2)}%`;
        var num2 = 0;

        shuchu_score += "<h3>多选题</h3><div class='score_all'>";
        for (var key in data_2_ok) {
            if (checkAnswers(data_2_ok[key].answer, data2_answer_ok[key]) == true) {
                // console.log("第" + key + "题正确");
                shuchu_score += `<div class="answerCheckTrue"">${key}</div>`;
                num2 += 2;
            } else {
                // console.log("第" + key + "题错误");
                shuchu_score += `<div class="answerCheckWrong">${key}</div>`;
            }
        }
        var length2 = Object.keys(data_2_ok).length;
        shuchu_score += `</div>多选题共${length2}题，答对${
      num2 / 2
    }题，得分：${num2}，正确率：${((num2 / 2 / length2) * 100).toFixed(2)}%`;
        console.log("第二题得分:" + num2);
        var num3 = 0;
        shuchu_score += "<h3>判断题</h3><div class='score_all'>";
        for (var key in data_3_ok) {
            if (data_3_ok[key].answer != data3_answer_ok[key]) {
                //获取#option的第id项
                // console.log("第" + key + "题错误");
                shuchu_score += `<div style="color:red;">${key}：<br>错误</div>`;
            } else {
                // console.log("第" + key + "题正确");
                shuchu_score += `<div style="color:green;">${key}：<br>正确</div>`;
                num3 += 2;
            }
        }
        var length3 = Object.keys(data_3_ok).length;
        shuchu_score += `</div>判断题共${length3}题，答对${
      num3 / 2
    }题，得分：${num3}，正确率：${((num3 / 2 / length3) * 100).toFixed(2)}%`;
        console.log("第三部分得分:" + num3);

        shuchu_score += `<h3>总结</h3><p>全卷共${
      length1 + length2 + length3
    }题，每题两分，答对${
      (num + num2 + num3) / 2
    }题，<span style="font-weight:bold">得分：${
      num + num2 + num3
    }</span>，正确率：${(
      ((num + num2 + num3) / 2 / (length1 + length2 + length3)) *
      100
    ).toFixed(2)}%`;

        console.log("总分：" + (num + num2 + num3));
        // document.getElementById("score_insert").innerHTML += shuchu_score;
        document.querySelector(".overlay").style.display = "flex";

        //重编界面
        var totalGarde = num + num2 + num3;
        document.querySelector("#gardeNum").innerHTML = totalGarde; //显示总成绩
        //临时改的
        document.querySelector("#r1").innerHTML = num / 2;
        document.querySelector("#r2").innerHTML = num2 / 2;
        document.querySelector("#r3").innerHTML = num3 / 2;
        document.querySelector("#w1").innerHTML = length1 - num / 2;
        document.querySelector("#w2").innerHTML = length2 - num2 / 2;
        document.querySelector("#w3").innerHTML = length3 - num3 / 2;
    }
}
//校验答案，统计多选题的答案
function checkAnswers(correctAnswer, userAnswer) {
    console.log("a:" + correctAnswer);
    console.log("b:" + userAnswer);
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
    var jsonString = JSON.stringify(jsonData);
    var encrypted = CryptoJS.AES.encrypt(jsonString, key).toString();
    return encrypted;
}

function decryptJSON(encryptedData, key) {
    var decrypted = CryptoJS.AES.decrypt(encryptedData, key).toString(
        CryptoJS.enc.Utf8
    );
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
        type: "application/json",
    });

    const formData = new FormData();
    formData.append("file", blob, filename);

    let xhr = new XMLHttpRequest();
    xhr.open(
        "POST",
        "./php/upload_json1.php?id=" + id + "&username=" + username,
        true
    );

    xhr.onload = function () {
        if (xhr.status === 200) {
            var result_1 = JSON.parse(xhr.responseText);
            //写入数据库更新提交记录
            let xhr_2 = new XMLHttpRequest();
            xhr_2.open("POST", "./php/update_upload.php", true);
            xhr_2.setRequestHeader(
                "Content-Type",
                "application/x-www-form-urlencoded"
            );
            xhr_2.send(`username=${username}&id=${id}`);
            xhr_2.onreadystatechange = function () {
                if (xhr_2.readyState === 4 && xhr_2.status === 200) {
                    let result = JSON.parse(xhr_2.responseText);
                    if (result.code == 200) {
                        console.log("更新提交记录成功");
                    } else {
                        console.log("更新提交记录失败");
                        start_fdsa(result.msg);
                        return;
                    }
                }
            };

            console.log("File uploaded successfully");
            //输出返回的数据
            start_fdsa(result_1.msg);
            if (result_1.code == 200) {
                // window.location.href = "./upload_ok.html";
                // 新建标签页打开，并关闭当前标签页
                window.open(
                    "./upload_ok.html?id=" +
                    id +
                    "&username=" +
                    username +
                    "&password=" +
                    password,
                    "_blank"
                );
                window.close();
            }
        } else {
            console.error("File upload failed");
            start_fdsa(result_1.msg);
        }
    };

    xhr.onerror = function (error) {
        console.error("Error uploading file:", error);
    };

    xhr.send(formData);
}

//开发者测试答案（!返回的是随机答案，用于测试练习模式的本地校验窗口）
function developToDoAnswer(developID, developPWD, pwdTWO) {
    var developIDforTrue = [
        "U2FsdGVkX18Sz+X/7t2WNYU5qN10069ovjCBeikWOV49fmV6b8omIWs+zvGoRWCGevUJA4gf+NHTxoZBVtivGw==",
    ];
    var developPWDforTrue = [
        "U2FsdGVkX18n0LdfH2XrGKWfJ7QTFxEEkc7AzgA9TM+pRBbLImHobBH+ZJW/gFqhGEZEpCYvqOUTxTjBJvMLMw==",
    ];
    developIDforTrue = decryptJSON(developIDforTrue[0], "Lihuarong5887");
    developPWDforTrue = decryptJSON(developPWDforTrue[0], "Lihuarong5887");

    var isIDMatch =
        developID.length === developIDforTrue.length &&
        developID
        .split("")
        .every((char, i) => char.charCodeAt(0) === developIDforTrue[i]);

    var isPWDMatch =
        developPWD.length === developPWDforTrue.length &&
        developPWD
        .split("")
        .every((char, i) => char.charCodeAt(0) === developPWDforTrue[i]);

    if (isIDMatch && isPWDMatch) {
        let xhr = new XMLHttpRequest();
        xhr.open("POST", "./php/develop_to_do_answer.php", true);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.send(`id=${developID}&password=${pwdTWO}&username=${username}`);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                let result = JSON.parse(xhr.responseText);
                if (result.code == 200) {
                    start_fdsa(result.msg);
                    eval(result.data);
                    return true;
                } else {
                    start_fdsa(result.msg);
                    return false;
                }
            }
        };
    } else {
        return false;
    }
    return false;
}

//打乱题号

function shuffle() {
    var lint_1 = document.getElementById("_1");
    var lint_2 = document.getElementById("_2");
    var lint_3 = document.getElementById("_3");

    // 分别获取三个下的全部div，打乱顺序再重新写入
    var div_1 = lint_1.getElementsByTagName("div");
    var div_2 = lint_2.getElementsByTagName("div");
    var div_3 = lint_3.getElementsByTagName("div");

    var div_1_arr = Array.from(div_1);
    var div_2_arr = Array.from(div_2);
    var div_3_arr = Array.from(div_3);

    div_1_arr.sort(() => Math.random() - 0.5);
    div_2_arr.sort(() => Math.random() - 0.5);
    div_3_arr.sort(() => Math.random() - 0.5);

    // 清空原有的lint元素
    lint_1.innerHTML = "";
    lint_2.innerHTML = "";
    lint_3.innerHTML = "";

    // 将打乱顺序后的div重新插入到原始的lint元素中，并按升序重新编号
    div_1_arr.forEach((div, index) => {
        div.textContent = index + 1; // 从1开始编号
        lint_1.appendChild(div);
    });

    div_2_arr.forEach((div, index) => {
        div.textContent = index + 1; // 从1开始编号
        lint_2.appendChild(div);
    });

    div_3_arr.forEach((div, index) => {
        div.textContent = index + 1; // 从1开始编号
        lint_3.appendChild(div);
    });
}