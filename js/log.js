//添加日志
//获取url
var url = window.location.href;
//获取url的文档地址（去除参数）
var docUrl = window.location.href.split('?')[0].toLowerCase();
//如果docURL结尾是index.html则去掉
if (docUrl.endsWith("index.html")) {
    docUrl = docUrl.substring(0, docUrl.length - 10);
}

// const 