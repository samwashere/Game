// Deadline Drive
window.initRacer = function(){
const $=id=>document.getElementById(id),cv=$("rc-cv"),c=cv.getContext("2d"),W=720,H=440;
const SEG=200,ROADW=2000,CAMH=1000,DEPTH=0.84,PZ=CAMH*DEPTH,DRAW=160,MAXS=SEG*60;
const sprites={};ICONS.forEach(t=>{const o=document.createElement("canvas");o.width=o.height=64;drawIcon(o.getContext("2d"),t,2,2,60);sprites[t]=o;});
const bug=(()=>{const o=document.createElement("canvas");o.width=o.height=64;const g=o.getContext("2d");
  g.fillStyle="#16161d";for(let i=0;i<3;i++)g.fillRect(6,22+i*12,52,4);g.fillStyle="#e2483d";g.beginPath();g.ellipse(32,36,20,24,0,0,7);g.fill();
  g.fillStyle="#16161d";g.fillRect(31,14,2,46);g.beginPath();g.arc(32,12,10,0,7);g.fill();g.fillStyle="#fff";g.fillRect(26,9,4,4);g.fillRect(34,9,4,4);return o;})();

let segs=[],pos=0,speed=0,px=0,state="menu",timeLeft=30,dist=0,bg={far:0,mid:0,near:0},flash=null,mX=null;const keys={};
function build(){segs=[];let ic=0;
  const add=(n,curve)=>{for(let i=0;i<n;i++){const s={curve};
    if(segs.length>40&&segs.length%14===0){s.item={kind:Math.random()<.6?"icon":"bug",t:ICONS[ic++%ICONS.length],off:Math.random()*1.4-.7};}segs.push(s);}};
  for(let k=0;k<12;k++){add(50,0);add(60,(Math.random()<.5?-1:1)*(2+Math.random()*4));add(30,0);add(50,(Math.random()<.5?-1:1)*(1+Math.random()*3));}
}
function reset(){build();pos=0;speed=0;px=0;timeLeft=30;dist=0;flash=null;}

function update(dt){
  const sp=speed/MAXS,base=Math.floor(pos/SEG)%segs.length,seg=segs[base];
  if(state==="play"){
    if(keys.ArrowLeft)px-=dt*2.2*Math.min(1,sp+.2); if(keys.ArrowRight)px+=dt*2.2*Math.min(1,sp+.2);
    if(mX!==null){if(mX<W*.42)px-=dt*2.2*Math.min(1,sp+.2);else if(mX>W*.58)px+=dt*2.2*Math.min(1,sp+.2);}
    px-=dt*sp*sp*seg.curve*0.18;
    speed+=keys[" "]?-MAXS*dt*1.4:MAXS*dt*0.35;
    if(Math.abs(px)>1.05)speed-=MAXS*dt*1.1;
    px=Math.max(-2.2,Math.min(2.2,px));speed=Math.max(0,Math.min(MAXS*(1+dist/30000),speed));
    timeLeft-=dt;dist+=speed*dt/100;
    for(let n=0;n<3;n++){const s=segs[(base+n)%segs.length];
      if(s.item&&!s.item.taken&&Math.abs(px-s.item.off)<.28){s.item.taken=true;
        if(s.item.kind==="icon"){timeLeft+=3;flash={t:"+3s ✦",c:"#3ddc97",l:40};}else{timeLeft-=5;speed*=.45;flash={t:"BUG! −5s",c:"#e2483d",l:50};}}}
    if(timeLeft<=0){timeLeft=0;state="over";const best=Math.max(+localStorage.getItem("race_best")||0,Math.floor(dist));localStorage.setItem("race_best",best);
      showOv("Deadline hit ⏰",`You scored ${Math.floor(dist).toLocaleString("en")} points before the release went out. Best: ${best.toLocaleString("en")} points. Grab your score 👇`,"Drive again ↺");}
  } else speed*=.96;
  pos=(pos+speed*dt)%(segs.length*SEG);
  bg.far+=seg.curve*sp*dt*.02;bg.mid+=seg.curve*sp*dt*.05;bg.near+=seg.curve*sp*dt*.1;
  if(flash&&--flash.l<=0)flash=null;
  $("rc-t").textContent="⏳ "+Math.ceil(timeLeft);$("rc-d").textContent=`★ ${Math.floor(dist).toLocaleString("en")} POINTS`;$("rc-s").textContent=Math.floor(sp*240)+" km/h";
}
function layer(off,col,amp,freq,yb,step){c.fillStyle=col;c.beginPath();c.moveTo(0,H);
  for(let x=0;x<=W;x+=step){const wx=x+off*W;c.lineTo(x,yb-Math.abs(Math.sin(wx/freq))*amp-Math.sin(wx/(freq*2.7))*amp*.4);}c.lineTo(W,H);c.fill();}
function skyline(off){for(let i=-1;i<14;i++){const x=((i*64-off*W*1.3)%(W+64)+W+64)%(W+64)-64,h=30+((i*53)%5)*14;
  c.fillStyle="#16161d";c.fillRect(x,H*.5-h,34,h);c.fillStyle="#ffbe0b";for(let r=0;r<h/12-1;r++)c.fillRect(x+8,H*.5-h+6+r*12,18,4);}}
function quad(x1,y1,w1,x2,y2,w2,col){c.fillStyle=col;c.beginPath();c.moveTo(x1-w1,y1);c.lineTo(x2-w2,y2);c.lineTo(x2+w2,y2);c.lineTo(x1+w1,y1);c.closePath();c.fill();}
function draw(){
  const g=c.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,"#ff8fab");g.addColorStop(.6,"#ffc8a2");g.addColorStop(1,"#ffe5b4");c.fillStyle=g;c.fillRect(0,0,W,H);
  const sunX=((W/2-bg.far*40)%W+W)%W;c.fillStyle="#ffbe0b";c.beginPath();c.arc(sunX,H*.42,62,0,7);c.fill();
  c.fillStyle="#ffe5b4";for(let i=0;i<5;i++)c.fillRect(sunX-70,H*.36+i*12,140,4);
  layer(bg.far,"#8338ec",70,90,H*.5,8);skyline(bg.mid);layer(bg.near,"#ff4d6d",26,60,H*.5+4,6);
  c.fillStyle="#3ddc97";c.fillRect(0,H*.5,W,H*.5);
  const base=Math.floor(pos/SEG),frac=(pos%SEG)/SEG;let x=0,dx=-segs[base%segs.length].curve*frac,maxy=H;const proj=[];
  for(let n=0;n<DRAW;n++){const s=segs[(base+n)%segs.length],z1=PZ+(n-frac)*SEG,z2=z1+SEG;
    const k1=DEPTH/z1,k2=DEPTH/z2,x1=x,x2=x+dx;x+=dx;dx+=s.curve;
    const p1={x:W/2+k1*(x1-px*ROADW)*W/2,y:H/2+k1*CAMH*H/2,w:k1*ROADW*W/2},p2={x:W/2+k2*(x2-px*ROADW)*W/2,y:H/2+k2*CAMH*H/2,w:k2*ROADW*W/2};
    proj.push({s,p:p1});
    if(p2.y>=maxy)continue;
    const alt=Math.floor((base+n)/3)%2;
    c.fillStyle=alt?"#34c98a":"#3ddc97";c.fillRect(0,p2.y,W,p1.y-p2.y+1);
    quad(p1.x,p1.y,p1.w*1.15,p2.x,p2.y,p2.w*1.15,alt?"#ffffff":"#e2483d");
    quad(p1.x,p1.y,p1.w,p2.x,p2.y,p2.w,alt?"#5b5b6e":"#626277");
    if(alt)quad(p1.x,p1.y,p1.w*.03,p2.x,p2.y,p2.w*.03,"#ffffff");
    maxy=p2.y;}
  for(let n=proj.length-1;n>=0;n--){const {s,p}=proj[n];if(!s.item||s.item.taken)continue;
    const size=p.w*.34;if(size>2)c.drawImage(s.item.kind==="icon"?sprites[s.item.t]:bug,p.x+s.item.off*p.w-size/2,p.y-size,size,size);}
  car();
  if(flash){c.globalAlpha=Math.min(1,flash.l/20);c.font="700 34px Rockwell,Georgia,serif";c.textAlign="center";c.fillStyle="#16161d";c.fillText(flash.t,W/2+3,H*.36+3);c.fillStyle=flash.c;c.fillText(flash.t,W/2,H*.36);c.globalAlpha=1;}
}
function car(){const lean=(keys.ArrowLeft?-1:keys.ArrowRight?1:0)*(speed>0?1:0),b=speed>0?Math.sin(Date.now()/60):0;
  c.save();c.translate(W/2,H-26+b*.6);c.rotate(lean*.05);
  c.fillStyle="rgba(0,0,0,.25)";c.fillRect(-60,4,120,10);
  c.fillStyle="#16161d";c.fillRect(-58,-20,24,26);c.fillRect(34,-20,24,26);
  c.fillStyle="#ff4d6d";c.fillRect(-48,-38,96,34);c.fillStyle="#e2483d";c.fillRect(-48,-10,96,8);
  c.fillStyle="#3a86ff";c.fillRect(-32,-60,64,24);c.fillStyle="#cfe6f2";c.fillRect(-26,-56,52,14);
  c.fillStyle="#ffbe0b";c.fillRect(-44,-30,14,8);c.fillRect(30,-30,14,8);
  c.fillStyle="#16161d";c.fillRect(-56,-48,112,6);c.fillStyle="#fff";c.font="700 10px Menlo";c.textAlign="center";c.fillText("SHIP IT",0,-15);c.restore();}

let last=performance.now();
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;if(window.ACTIVE==="racer"){update(dt);draw();}if(state==="play")(window.LIVE_SCORE=window.LIVE_SCORE||{}).racer=Math.floor(dist);requestAnimationFrame(loop);}
const ov=$("rc-ov");
function showOv(t,p,b){$("rc-ovT").textContent=t;$("rc-ovP").textContent=p;$("rc-start").textContent=b;ov.classList.remove("hide");$("rc-score").classList.remove("hide-btn");}
function start(){reset();state="play";ov.classList.add("hide");}
$("rc-start").onclick=start;
addEventListener("keydown",e=>{if(window.ACTIVE!=="racer")return;if(e.key.startsWith("Arrow")||e.key===" ")e.preventDefault();keys[e.key]=true;
  if(state!=="play"&&(e.key===" "||e.key==="Enter"))start();});
addEventListener("keyup",e=>keys[e.key]=false);
[["rc-tL","ArrowLeft"],["rc-tR","ArrowRight"],["rc-tB"," "]].forEach(([id,k])=>{const b=$(id);b.onpointerdown=()=>{keys[k]=true;if(state!=="play")start();};b.onpointerup=b.onpointerleave=()=>keys[k]=false;});
reset();requestAnimationFrame(loop);
cv.addEventListener('mousemove',e=>{if(window.ACTIVE!=='racer')return;const r=cv.getBoundingClientRect();mX=(e.clientX-r.left)*(W/r.width);});
cv.addEventListener('mouseleave',()=>{mX=null;keys[' ']=false;});
cv.addEventListener('mousedown',()=>{if(window.ACTIVE!=='racer')return;if(state!=='play'){start();return;}keys[' ']=true;});
cv.addEventListener('mouseup',()=>keys[' ']=false);
};
