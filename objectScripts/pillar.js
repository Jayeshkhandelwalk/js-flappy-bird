import { ctx,canvas } from "../scripts/gamerunner.js";
export function PillarMain(){
const pillar = document.getElementById('pillar');
let movement={
    x:canvas.width/3,
    y:canvas.height/2,
    dx:-4,
    dy:0,
}  
function drawpillar(){
    ctx.beginPath();
    ctx.drawImage(pillar, movement.x, movement.y, 50, 50);
    ctx.fill();
}
if(pillar.complete){
    drawpillar();
}
else{
    pillar.addEventListener('load',drawpillar);}
}

    



