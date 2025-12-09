addEventListener("keydown", function(e){
    if (e.code == 'KeyD') vyl = 5;
    if (e.code == 'KeyA') vyr = -5;
    if (e.code == 'KeyS') vxl = 5;
    if (e.code == 'KeyW') vxr = -5;
})

addEventListener("keyup", function(e){
    if (e.code == 'KeyD') vyl = 0;
    if (e.code == 'KeyA') vyr = 0;
    if (e.code == 'KeyS') vxl = 0;
    if (e.code == 'KeyW') vxr = 0;

})