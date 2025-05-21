function isWindowMaximized() {
    return window.outerWidth === screen.width && window.outerHeight === screen.height;
}

let urlParams1 = new URLSearchParams(window.location.search); //获取搜索栏的字符串
  let username = urlParams1.get("username");
  let password = urlParams1.get("password");
  let id_yz = urlParams1.get("id");

function checkWindowMaximized() {
    if (isWindowMaximized()) {
        console.log("浏览器窗口已最大化");
    } else {
        console.log("浏览器窗口未最大化");
        let xhr_max = new XMLHttpRequest();
        xhr_max.open("POST", "./php/zuobi_to_sql.php", true);
        xhr_max.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr_max.onreadystatechange = function () {
            if (xhr_max.readyState == 4 && xhr_max.status == 200) {
                var result = JSON.parse(xhr_max.responseText);
                if (result.code == 200) {
                    start_fdsa(result.msg);
                    window.location.href = "./err/checkWindowIsNotMax.html";
                } else {
                    alert("你当前的考试环境检测到作弊，即将刷新网页，点击确定则立即刷新");
                    window.location.reload();
                }
            }
        }
        
        xhr_max.send(`username=${username}&id=${id_yz}&type=noMaxWindow`);
    }
}
checkWindowMaximized();