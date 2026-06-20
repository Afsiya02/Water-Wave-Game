const game=document.getElementById("game");
const player=document.getElementById("player");

let y=500;
let velocity=0;
let gravity=0.5;
let jumpPower=-10;

let speed=4;
let score=0;
let playing=true;

function jump(){
velocity=jumpPower;
}

document.addEventListener("mousedown",jump);
document.addEventListener("touchstart",jump,{passive:true});
document.addEventListener("keydown",e=>{
if(e.code==="Space") jump();
});

function gameLoop(){

if(!playing)return;

velocity+=gravity;
y+=velocity;

if(y>500){
y=500;
velocity=0;
}

if(y<0){
y=0;
}

player.style.top=y+"px";

score++;

document.getElementById("score").innerText=score;

if(score%500===0){
speed+=0.5;
document.getElementById("speed").innerText=speed.toFixed(1);
}

requestAnimationFrame(gameLoop);

}

const obstacleTypes=["🪨","🦈","💣"];

function spawnObstacle(){

if(!playing)return;

const obs=document.createElement("div");

obs.className="obstacle";

obs.innerHTML=
obstacleTypes[
Math.floor(Math.random()*3)
];

let x=450;

obs.style.left=x+"px";
obs.style.top=(450+Math.random()*100)+"px";

game.appendChild(obs);

function move(){

if(!playing)return;

x-=speed;

obs.style.left=x+"px";

const pRect=player.getBoundingClientRect();
const oRect=obs.getBoundingClientRect();

if(
pRect.left<oRect.right &&
pRect.right>oRect.left &&
pRect.top<oRect.bottom &&
pRect.bottom>oRect.top
){
gameOver();
return;
}

if(x>-80){

requestAnimationFrame(move);

}else{

obs.remove();

}

}

move();

setTimeout(
spawnObstacle,
1200
);

}

function gameOver(){

playing=false;

document.getElementById("finalScore").innerHTML=
"Distance : "+score+"m";

document.getElementById("gameover").style.display="flex";

}

spawnObstacle();
gameLoop();
