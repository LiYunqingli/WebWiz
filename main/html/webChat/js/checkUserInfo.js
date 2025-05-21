let urlParams = new URLSearchParams(window.location.search);
var username = urlParams.get("username");
var password = urlParams.get("password");

let xhr = new XMLHttpRequest();
xhr.open("POST", "./php/login.php");
xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
xhr.send(`username=${username}&password=${password}`);
xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
        let result = JSON.parse(xhr.responseText);
        if (result.code == 200) {
            console.log("this username and password id yes！");
        } else {
            alert(result.msg);
            window.location.href = "./login.html";
        }
    }
};