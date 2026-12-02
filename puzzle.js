// Icon Jigsaw
window.initPuzzle = function(){
const W=480,H=360,stage=document.getElementById("pz-stage"),$=id=>document.getElementById(id);
let N=3,scale=1,placed=0,t0=0,timerId=null,img="",z=10;

function montage(){
  const cv=document.createElement("canvas");cv.width=W*2;cv.height=H*2;const c=cv.getContext("2d");c.scale(2,2);
  const cols=["#ff4d6d","#3a86ff","#b8f15a","#8338ec","#3ddc97","#ff8c42"];
  for(let i=0;i<6;i++){c.fillStyle=cols[i];c.fillRect((i%3)*160,Math.floor(i/3)*180,160,180);}
  c.fillStyle="rgba(255,255,255,.18)";for(let x=0;x<W;x+=16)for(let y=0;y<H;y+=16){c.beginPath();c.arc(x,y,1.6,0,7);c.fill();}
  ["chat","camera","music","mail","map","play","notes","cloud","bag","cal","photos","pad"].forEach((t,i)=>{
    const x=22+(i%4)*118,y=22+Math.floor(i/4)*112;c.save();c.translate(x+44,y+44);c.rotate(((i*37)%11-5)/40);drawIcon(c,t,-40,-40,80);c.restore();});
  c.save();c.translate(360,345);c.rotate(-.06);c.fillStyle="#fff";c.fillRect(-10,-22,120,30);c.strokeStyle="#16161d";c.lineWidth=2;c.strokeRect(-10,-22,120,30);
  c.font="700 20px Rockwell,Georgia,serif";c.fillStyle="#16161d";c.fillText("SHIP IT ✦",0,0);c.restore();
  return cv.toDataURL();
}
const fmt=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

function build(n){
  N=n;placed=0;stage.querySelectorAll(".piece").forEach(p=>p.remove());
  const pw=W/n,ph=H/n,pieces=[];
  for(let r=0;r<n;r++)for(let k=0;k<n;k++){
    const d=document.createElement("div");d.className="piece";
    Object.assign(d.style,{width:pw+"px",height:ph+"px",backgroundImage:`url(${img})`,backgroundSize:`${W}px ${H}px`,backgroundPosition:`-${k*pw}px -${r*ph}px`});
    d.dataset.tx=24+k*pw;d.dataset.ty=40+r*ph;pieces.push(d);
  }
  pieces.sort(()=>Math.random()-.5).forEach(d=>{
    d.style.left=(530+Math.random()*(400-pw))+"px";d.style.top=(40+Math.random()*(380-ph))+"px";
    d.style.transform=`rotate(${(Math.random()-.5)*14}deg)`;stage.appendChild(d);drag(d);
  });
  $("pz-pc").textContent=`0 / ${n*n}`;$("pz-win").classList.add("hide");setPts(0);
  clearInterval(timerId);t0=Date.now();timerId=setInterval(()=>{$("pz-tm").textContent="⏱ "+fmt(Date.now()-t0)},500);
}
function drag(d){
  d.addEventListener("pointerdown",e=>{
    // Ignore finished pieces and a second press while this piece is already being dragged
    if(d.classList.contains("done")||d.dataset.dragging)return;
    d.dataset.dragging="1";
    e.preventDefault();d.setPointerCapture(e.pointerId);d.classList.add("drag");d.style.zIndex=++z;d.style.transform="rotate(0)";
    const sx=e.clientX/scale-parseFloat(d.style.left),sy=e.clientY/scale-parseFloat(d.style.top);
    const mv=ev=>{d.style.left=(ev.clientX/scale-sx)+"px";d.style.top=(ev.clientY/scale-sy)+"px";};
    const end=()=>{d.classList.remove("drag");delete d.dataset.dragging;
      d.removeEventListener("pointermove",mv);d.removeEventListener("pointerup",up);d.removeEventListener("pointercancel",end);};
    const up=()=>{end();
      const dx=parseFloat(d.style.left)-d.dataset.tx,dy=parseFloat(d.style.top)-d.dataset.ty;
      if(Math.hypot(dx,dy)<Math.max(18,W/N*.3)){d.style.left=d.dataset.tx+"px";d.style.top=d.dataset.ty+"px";d.classList.add("done");d.style.zIndex=1;
        placed++;$("pz-pc").textContent=`${placed} / ${N*N}`;setPts(placed*100);if(placed===N*N)win();}};
    d.addEventListener("pointermove",mv);d.addEventListener("pointerup",up);d.addEventListener("pointercancel",end);
  });
}
let winTimer=null;
function win(){clearInterval(timerId);const ms=Date.now()-t0,prev=JSON.parse(localStorage.getItem("pz_best")||"null");
  // Points: 100 per piece plus up to 600 speed bonus (1 per second under 10 minutes)
  const pts=p=>p.n*p.n*100+Math.max(0,600-Math.floor(p.ms/1000)),now={n:N,ms};
  if(!prev||pts(now)>pts(prev))localStorage.setItem("pz_best",JSON.stringify(now));
  setPts(pts(now));
  $("pz-winTxt").textContent=`${pts(now).toLocaleString("en")} points! ${N}×${N} solved in ${fmt(ms)}. Brag about it in the chat!`;
  $("pz-next").textContent=N<6?"Next level →":"Play again ↺";
  clearTimeout(winTimer);winTimer=setTimeout(()=>$("pz-win").classList.remove("hide"),400);}
const setPts=p=>$("pz-pts").textContent=`★ ${p.toLocaleString("en")} POINTS`;
function pick(n){clearTimeout(winTimer);document.querySelectorAll("#pz-lvls [data-n]").forEach(b=>b.classList.toggle("on",+b.dataset.n===n));build(n);}
document.querySelectorAll("#pz-lvls [data-n]").forEach(b=>b.onclick=()=>pick(+b.dataset.n));
// Next level: one step up from the level that was just solved (6×6 starts over at 6×6)
$("pz-next").onclick=e=>{e.preventDefault();e.stopPropagation();pick(Math.min(6,N+1));};
const ghost=$("pz-ghost"),peek=$("pz-peek");
peek.onpointerdown=()=>ghost.style.opacity=.85;peek.onpointerup=peek.onpointerleave=()=>ghost.style.opacity=.12;
function resize(){const fb=$("pz-fit"),w=fb.clientWidth||960;scale=Math.min(1.25,w/960);stage.style.transform=`scale(${scale})`;fb.style.height=440*scale+"px";}
addEventListener("resize",resize);
img=montage();ghost.style.backgroundImage=`url(${img})`;
window.resizePuzzle=resize;resize();build(3);
};
