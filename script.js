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

// Skapa rätt bildobjekt
var playerImg = new Image();
playerImg.src = "img/TOMTE.png";

var grinchImg = new Image();
grinchImg.src = "img/grinchen.png";

function starta(){
    c = document.getElementById("spelCanvas");
    ctx = c.getContext("2d");
    window.setInterval(update,5)
}

function update() {

    if(gy > wsp){
        vgy = -1

    }else{
        vgy = 1
    }


    if (gx > adw){
        vgx = -1
    }else{
        vgx = 1
    }

    
    
    wsp += vxl;
    wsp += vxr;
    adw += vyl;
    adw += vyr;

    gy += vgy;
    gx += vgx;

    ctx.clearRect(0, 0, 850, 850);
    if(playerImg.complete){
    ctx.save();
    ctx.drawImage(playerImg, adw, wsp, 200, 200);
    ctx.restore();
    ctx.drawImage(grinchImg, gx, gy, 200, 200);
    ctx.restore();
    }    
}
