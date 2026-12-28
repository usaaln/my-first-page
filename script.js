const btn = document.querySelector("button");
btn.addEventListener("click",function(){
    const name =prompt("你叫什么名字？");
    if (name){
        alert("你好，"+ name + "!欢迎来到我的网页🎉")
    }
})

const title = document.querySelector("h1");
let isBlue =true;
title.addEventListener("click",function(){
    title.style.color = isBlue ? "#e74c3c" : "#2c3e50";
    isBlue = !isBlue;
});
