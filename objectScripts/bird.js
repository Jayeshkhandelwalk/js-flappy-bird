const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const bird = document.getElementById('bird');
let movement={
    x:canvas.width/3,
    y:canvas.height/2,
    dx:0,
    dy:2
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

    
    document.querySelector('body').addEventListener('keydown',(e)=>{
    if (e.key ===' '){
        movement.y-= 30;
    }
    else if(e.key ==='ArrowUp'){
        movement.y-= 30;
    
    }});
    function gravity(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    movement.y+=movement.dy;
    drawbird();
    requestAnimationFrame(gravity);
}
gravity();
