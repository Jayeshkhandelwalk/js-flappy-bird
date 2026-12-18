import { ctx ,canvas} from "../scripts/gamerunner.js";
import { PillarMain} from "../objectScripts/pillar.js";
export function BirdMain(){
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
    if (e.key ===' ' || e.key ==='ArrowUp'){
        movement.y-= 30;
        console.log("jump")
    }
    });
    function gravity(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    movement.y+=movement.dy;
    drawbird();
    PillarMain();
    requestAnimationFrame(gravity);
}
gravity();}
