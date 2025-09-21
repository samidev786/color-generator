var switchBtn = document.getElementById("switch");
var color = "";
var charIdx;
var colorChars = "";
var selectedArr = [];
var timerId;
var speed;
var colorCode = [
    ["A","B","C","D","E","F"],
    [0,1,2,3,4,5,6,7,8,9]
]


const changeFunc = ()=>{
    colorChars = ""
    for(var i=0;i<6;i++){
        var rdIdx = Math.floor(Math.random() * 2);
        selectedArr = colorCode[rdIdx]
        charIdx = Math.floor(Math.random() *selectedArr.length)
        colorChars += selectedArr[charIdx]; 
    }
    color = `#${colorChars}`;
    document.body.style.backgroundColor = color;
    var codeShower = document.getElementById("code");
codeShower.innerText = color;
    
}

switchBtn.addEventListener("click",changeFunc)

var animateBtn = document.getElementById("animate");
animateBtn.addEventListener("click",()=>{
    speed = document.getElementById("speed").value;
    clearInterval(timerId)
    timerId = setInterval(changeFunc,speed)
})
var stopBtn = document.getElementById("stop") 

stopBtn.addEventListener("click",()=>{
    clearInterval(timerId)
})


