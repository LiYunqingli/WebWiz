window.onload = function () {
    stop_load();
  };
  
  function start_load(){
    var loader = document.getElementById("loader");
    var overlay = document.getElementById("overlay");
    
    overlay.classList.remove('fade-out');
    loader.style.display = "block";
    overlay.style.display = "block";
  }

  function stop_load(){
    var loader = document.getElementById("loader");
    var overlay = document.getElementById("overlay");
    
    setTimeout(function () {
      overlay.classList.add('fade-out');
      setTimeout(function () {
        loader.style.display = "none";
        overlay.style.display = "none";
      }, 500); // 延时1秒后隐藏遮罩层
    }, 500);
  }