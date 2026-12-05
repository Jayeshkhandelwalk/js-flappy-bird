const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const bird = document.getElementById('bird');
let movement={
    x:canvas.width/3,
    y:canvas.height/2,
    dx:0,
    dy:5
}  
function drawbird(){
ctx.beginPath();
ctx.drawImage(bird, movement.x, movement.y, 50, 50);
ctx.fill();
}
if(bird.complete){
    drawbird();
}
else{
    bird.addEventListener('load',drawbird);}