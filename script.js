var canvas, ctx
var player = new Image();
playerImg.src = "img/TOMTE.png"

function starta(){
canvas = document.getElementById("spelCanvas");
ctx = canvas.getContext("2d");
window.setInterval(update,15);
}

function update(){
    ctx.clearRect(0, 0, canvas.width, canvas.height)
}

function draw() {
    playerImg.onload = function(){
        ctx.drawImage(playerImg,0,0)
    }
}



