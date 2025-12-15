var canvas, ctx;
var spelare = 400;
var wsp = 340;
var adw = 340;
var vxl = 0;
var vxr = 0;
var vyl = 0;
var vyr = 0;
var gx = 100;
var gy = 100;
var vgx = 0;
var vgy = 0;
var gameOver = false;
var gameLoop;

var hitbox_bredd = 50;  
var hitbox_height = 100; 

var hitbox_x = (200 - hitbox_bredd) / 2;
var hitbox_y = 0;

var startTid;       
var elapsedTime = 0;  
var speedMultiplier = 0.2;


// Skapa rätt bildobjekt
var playerImg = new Image();
playerImg.src = "img/TOMTE.png";

var grinchImg = new Image();
grinchImg.src = "img/grinchen.png";

function starta(){
    c = document.getElementById("spelCanvas");
    ctx = c.getContext("2d");
    startTid = Date.now();
    gameLoop = setInterval(update,5)
}

function update() {
    elapsedTime = (Date.now() - startTid) / 1000;

    if (gameOver) return;


    if(gy > wsp){
        vgy = -1 + (elapsedTime * speedMultiplier * -1)

    }else{
        vgy = 1 + (elapsedTime * speedMultiplier)
    }


    if (gx > adw){
        vgx = -1 + (elapsedTime * speedMultiplier * -1)
    }else{
        vgx = 1 + (elapsedTime * speedMultiplier)
    }



    wsp += vxl;
    wsp += vxr;
    adw += vyl;
    adw += vyr;

    gy += vgy;
    gx += vgx;

    var playerHX = adw + hitbox_x;
var playerHY = wsp + hitbox_y;

var grinchHX = gx + hitbox_x;
var grinchHY = gy + hitbox_y;

if (collision(
    playerHX, playerHY, hitbox_bredd, hitbox_height,
    grinchHX, grinchHY, hitbox_bredd, hitbox_height
)) {
    clearInterval(gameLoop);

    setTimeout(() => {
        location.reload(); // restart game
    }, 300);
}




    ctx.clearRect(0, 0, 850, 850);
    if(playerImg.complete){
    ctx.save();
    ctx.drawImage(playerImg, adw, wsp, 200, 200);
    ctx.restore();
    ctx.drawImage(grinchImg, gx, gy, 200, 200);
    ctx.restore();
    }    
}



function collision(x1, y1, w1, h1, x2, y2, w2, h2) {
    return (
        x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2
    );
}