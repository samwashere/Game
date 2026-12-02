// Notification Invaders
window.initShooter = function(){
const $=id=>document.getElementById(id),cv=$("sh-cv"),c=cv.getContext("2d"),W=720,H=480;
const sprites={};ICONS.forEach(t=>{const o=document.createElement("canvas");o.width=o.height=40;drawIcon(o.getContext("2d"),t,2,2,36);sprites[t]=o;});
const keys={};let state="menu",score=0,lives=3,wave=1,player,bullets,enemies,eb,parts,stars,dir,shake=0,cool=0,best=+localStorage.getItem("inv_best")||0,quip=null,mX=null;
const QUIPS=["New message!","Update available","Accept cookies?","3 new likes","Rate us ★★★★★","You've been mentioned","Your trial ends soon"];

function reset(){score=0;lives=3;wave=1;player={x:W/2,inv:0};parts=[];stars=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()*2+.5}));spawn();}
function spawn(){bullets=[];eb=[];dir=1;enemies=[];const rows=Math.min(5,2+wave);
  for(let r=0;r<rows;r++)for(let k=0;k<9;k++)enemies.push({x:80+k*62,y:50+r*48,t:ICONS[(r*3+k)%ICONS.length],hp:r===0&&wave>2?2:1});
  quip={txt:"WAVE "+wave+" · "+QUIPS[(wave-1)%QUIPS.length],life:120};}
function hud(){$("sh-s").textContent=`★ ${score.toLocaleString("en")} POINTS`;$("sh-l").textContent="❤️".repeat(lives)||"💀";$("sh-w").textContent="WAVE "+wave;}
function boom(x,y,col,n=16){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*7,vy:(Math.random()-.5)*7,l:30,col});}

function update(){
  stars.forEach(s=>{s.y+=s.s;if(s.y>H){s.y=0;s.x=Math.random()*W;}});
  if(state!=="play")return;
  if(keys.ArrowLeft)player.x-=6; if(keys.ArrowRight)player.x+=6;
  if(mX!==null){if(mX<player.x-5)player.x=Math.max(mX,player.x-6);else if(mX>player.x+5)player.x=Math.min(mX,player.x+6);}
  player.x=Math.max(24,Math.min(W-24,player.x));
  if(cool>0)cool--; if(keys[" "]&&cool===0){bullets.push({x:player.x,y:H-60});cool=12;}
  bullets.forEach(b=>b.y-=9); bullets=bullets.filter(b=>b.y>-10);
  const sp=.6+wave*.35+(1-enemies.length/45)*1.6; let edge=false;
  enemies.forEach(e=>{e.x+=sp*dir;if(e.x<24||e.x>W-24)edge=true;});
  if(edge){dir*=-1;enemies.forEach(e=>e.y+=16);}
  if(Math.random()<.012+wave*.006&&enemies.length){const e=enemies[Math.floor(Math.random()*enemies.length)];eb.push({x:e.x,y:e.y+18});}
  eb.forEach(b=>b.y+=3.4+wave*.3); eb=eb.filter(b=>b.y<H+10);
  bullets.forEach(b=>enemies.forEach(e=>{if(!b.dead&&!e.dead&&Math.abs(b.x-e.x)<19&&Math.abs(b.y-e.y)<19){b.dead=true;e.hp--;
    if(e.hp<=0){e.dead=true;score+=10*wave;boom(e.x,e.y,ICON_BG[e.t]==="#ffffff"?"#ff4d6d":ICON_BG[e.t]);}else boom(e.x,e.y,"#fff",5);}}));
  bullets=bullets.filter(b=>!b.dead); enemies=enemies.filter(e=>!e.dead);
  if(player.inv>0)player.inv--;
  eb.forEach(b=>{if(player.inv===0&&Math.abs(b.x-player.x)<20&&b.y>H-62&&b.y<H-28){b.y=H+99;hit();}});
  if(state==="play"&&enemies.some(e=>e.y>H-80)){lives=1;hit();}
  if(state==="play"&&!enemies.length){wave++;score+=100;spawn();}
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.94;p.vy*=.94;p.l--;});parts=parts.filter(p=>p.l>0);
  if(quip&&--quip.life<=0)quip=null; if(shake>0)shake--; hud();
}
function hit(){if(state!=="play")return;lives=Math.max(0,lives-1);shake=14;player.inv=90;boom(player.x,H-44,"#b8f15a",26);
  if(lives===0){state="over";best=Math.max(best,score);localStorage.setItem("inv_best",best);
    showOv("Inbox overflow 💥",`You scored ${score.toLocaleString("en")} points and reached wave ${wave}. Best: ${best.toLocaleString("en")} points. Grab your score 👇`,"Play again ↺");}}

function draw(){
  c.save(); if(shake)c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  c.fillStyle="#1b1b3a";c.fillRect(-20,-20,W+40,H+40);
  stars.forEach(s=>{c.fillStyle=s.s>1.8?"#b8f15a":"#8b8bd6";c.fillRect(s.x,s.y,s.s,s.s*2);});
  c.fillStyle="#2a2a55";for(let x=0;x<W;x+=24)c.fillRect(x,H-18,12,4);
  enemies.forEach(e=>{const bob=Math.sin(Date.now()/200+e.x)*2;c.drawImage(sprites[e.t],e.x-20,e.y-20+bob);
    if(e.hp>1){c.fillStyle="#ff3b30";c.beginPath();c.arc(e.x+16,e.y-16+bob,8,0,7);c.fill();c.fillStyle="#fff";c.font="700 10px Menlo";c.textAlign="center";c.fillText("2",e.x+16,e.y-12+bob);}});
  eb.forEach(b=>{c.fillStyle="#ff4d6d";c.fillRect(b.x-3,b.y-6,6,12);c.fillStyle="#fff";c.fillRect(b.x-1,b.y-6,2,4);});
  c.fillStyle="#b8f15a";bullets.forEach(b=>c.fillRect(b.x-2,b.y-8,4,14));
  if(state!=="over"&&(player.inv===0||Math.floor(player.inv/5)%2)){const x=player.x,y=H-44;
    c.fillStyle="#b8f15a";c.fillRect(x-4,y-20,8,12);c.beginPath();c.moveTo(x,y-10);c.lineTo(x-24,y+14);c.lineTo(x+24,y+14);c.closePath();c.fill();
    c.fillStyle="#16161d";c.fillRect(x-3,y-2,6,6);c.fillStyle="#ffbe0b";c.fillRect(x-14,y+14,6,4+Math.random()*6);c.fillRect(x+8,y+14,6,4+Math.random()*6);}
  parts.forEach(p=>{c.globalAlpha=p.l/30;c.fillStyle=p.col;c.fillRect(p.x,p.y,4,4);});c.globalAlpha=1;
  if(quip){c.globalAlpha=Math.min(1,quip.life/30);c.font="700 16px Menlo";c.textAlign="center";
    const w=c.measureText(quip.txt).width+28;c.fillStyle="#fff";c.fillRect(W/2-w/2,H/2-20,w,36);c.fillStyle="#16161d";c.fillText(quip.txt,W/2,H/2+4);c.globalAlpha=1;}
  c.restore();
}
function loop(){if(window.ACTIVE==="shooter"){update();draw();}if(state==="play")(window.LIVE_SCORE=window.LIVE_SCORE||{}).shooter=score;requestAnimationFrame(loop);}

const ov=$("sh-ov");
function showOv(t,p,b){$("sh-ovT").textContent=t;$("sh-ovP").textContent=p;$("sh-start").textContent=b;ov.classList.remove("hide");$("sh-score").classList.remove("hide-btn");}
function start(){reset();state="play";ov.classList.add("hide");hud();}
$("sh-start").onclick=start;
addEventListener("keydown",e=>{if(window.ACTIVE!=="shooter")return;
  if(["ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();keys[e.key]=true;
  if(state!=="play"&&(e.key===" "||e.key==="Enter"))start();});
addEventListener("keyup",e=>keys[e.key]=false);
[["sh-tL","ArrowLeft"],["sh-tR","ArrowRight"],["sh-tF"," "]].forEach(([id,k])=>{const b=$(id);
  b.onpointerdown=()=>{keys[k]=true;if(state!=="play")start();};b.onpointerup=b.onpointerleave=()=>keys[k]=false;});
reset();loop();
cv.addEventListener('mousemove',e=>{if(window.ACTIVE!=='shooter')return;const r=cv.getBoundingClientRect();mX=(e.clientX-r.left)*(W/r.width);});
cv.addEventListener('mouseleave',()=>mX=null);
cv.addEventListener('click',()=>{if(window.ACTIVE!=='shooter')return;if(state!=='play'){start();return;}if(cool===0){bullets.push({x:player.x,y:H-60});cool=12;}});
};
