// Shared: hand-drawn app-style icons + 10 minute session timer
const ICONS = ["chat","camera","music","mail","map","play","notes","cloud","bag","cal","photos","pad","gear","heart","pen","bolt"];
const ICON_BG = {chat:"#3ddc97",camera:"#ff4d6d",music:"#16161d",mail:"#3a86ff",map:"#b8f15a",play:"#ff3b30",notes:"#ffbe0b",
  cloud:"#5ac8fa",bag:"#ff8c42",cal:"#ffffff",photos:"#ffffff",pad:"#8338ec",gear:"#8e8e93",heart:"#ff2d55",pen:"#ff6b6b",bolt:"#ffd60a"};

function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}

function drawIcon(c,type,x,y,s){
  c.save(); c.translate(x,y);
  rr(c,0,0,s,s,s*.23);
  if(type==="camera"){const g=c.createLinearGradient(0,s,s,0);g.addColorStop(0,"#ffbe0b");g.addColorStop(.5,"#ff4d6d");g.addColorStop(1,"#8338ec");c.fillStyle=g;}
  else c.fillStyle=ICON_BG[type]||"#ccc";
  c.fill(); c.lineWidth=Math.max(2,s*.04); c.strokeStyle="#16161d"; c.stroke();
  const m=s/2, W="#fff"; c.fillStyle=W; c.strokeStyle=W; c.lineWidth=s*.07; c.lineCap="round"; c.lineJoin="round";
  switch(type){
    case "chat": c.beginPath();c.ellipse(m,m*.95,s*.3,s*.25,0,0,7);c.fill();c.beginPath();c.moveTo(s*.3,s*.65);c.lineTo(s*.22,s*.8);c.lineTo(s*.42,s*.7);c.fill();break;
    case "camera": rr(c,s*.22,s*.22,s*.56,s*.56,s*.16);c.stroke();c.beginPath();c.arc(m,m,s*.13,0,7);c.stroke();c.beginPath();c.arc(s*.67,s*.33,s*.03,0,7);c.fill();break;
    case "music": c.strokeStyle="#3ddc97";for(let i=0;i<3;i++){c.beginPath();c.arc(m,s*.85,s*(.18+i*.13),Math.PI*1.25,Math.PI*1.75);c.stroke();}break;
    case "mail": rr(c,s*.2,s*.3,s*.6,s*.42,s*.05);c.fill();c.strokeStyle="#3a86ff";c.lineWidth=s*.05;c.beginPath();c.moveTo(s*.22,s*.33);c.lineTo(m,s*.53);c.lineTo(s*.78,s*.33);c.stroke();break;
    case "map": c.fillStyle="#ff4d6d";c.beginPath();c.arc(m,s*.42,s*.17,Math.PI,0);c.lineTo(m,s*.8);c.closePath();c.fill();c.fillStyle=W;c.beginPath();c.arc(m,s*.42,s*.07,0,7);c.fill();break;
    case "play": rr(c,s*.18,s*.28,s*.64,s*.44,s*.12);c.fill();c.fillStyle="#ff3b30";c.beginPath();c.moveTo(s*.44,s*.38);c.lineTo(s*.62,m);c.lineTo(s*.44,s*.62);c.fill();break;
    case "notes": c.fillStyle=W;c.fillRect(s*.12,s*.38,s*.76,s*.5);c.strokeStyle="#ccc";c.lineWidth=s*.03;for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*.2,s*(.52+i*.12));c.lineTo(s*.8,s*(.52+i*.12));c.stroke();}break;
    case "cloud": c.beginPath();c.arc(s*.38,s*.55,s*.15,0,7);c.arc(s*.55,s*.45,s*.19,0,7);c.arc(s*.68,s*.58,s*.13,0,7);c.fill();c.fillRect(s*.3,s*.55,s*.4,s*.16);break;
    case "bag": rr(c,s*.24,s*.38,s*.52,s*.42,s*.06);c.fill();c.lineWidth=s*.06;c.beginPath();c.arc(m,s*.38,s*.12,Math.PI,0);c.stroke();break;
    case "cal": c.fillStyle="#ff3b30";c.font=`700 ${s*.16}px Avenir Next,sans-serif`;c.textAlign="center";c.fillText("FRI",m,s*.3);c.fillStyle="#16161d";c.font=`700 ${s*.42}px Avenir Next,sans-serif`;c.fillText("13",m,s*.74);break;
    case "photos": ["#ff4d6d","#ffbe0b","#3ddc97","#3a86ff","#8338ec","#ff8c42"].forEach((col,i)=>{c.save();c.translate(m,m);c.rotate(i*Math.PI/3);c.fillStyle=col;c.globalAlpha=.85;c.beginPath();c.ellipse(0,-s*.17,s*.09,s*.17,0,0,7);c.fill();c.restore();});break;
    case "pad": rr(c,s*.16,s*.36,s*.68,s*.32,s*.16);c.fill();c.fillStyle="#8338ec";c.fillRect(s*.27,s*.49,s*.14,s*.05);c.fillRect(s*.315,s*.445,s*.05,s*.14);c.beginPath();c.arc(s*.66,s*.47,s*.035,0,7);c.arc(s*.73,s*.56,s*.035,0,7);c.fill();break;
    case "gear": c.save();c.translate(m,m);for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(-s*.05,-s*.32,s*.1,s*.14);}c.beginPath();c.arc(0,0,s*.22,0,7);c.fill();c.fillStyle="#8e8e93";c.beginPath();c.arc(0,0,s*.09,0,7);c.fill();c.restore();break;
    case "heart": c.beginPath();c.moveTo(m,s*.76);c.bezierCurveTo(s*.1,s*.48,s*.28,s*.18,m,s*.36);c.bezierCurveTo(s*.72,s*.18,s*.9,s*.48,m,s*.76);c.fill();break;
    case "pen": c.save();c.translate(m,m);c.rotate(-Math.PI/4);c.fillRect(-s*.07,-s*.3,s*.14,s*.46);c.beginPath();c.moveTo(-s*.07,s*.16);c.lineTo(s*.07,s*.16);c.lineTo(0,s*.3);c.fill();c.restore();break;
    case "bolt": c.fillStyle="#16161d";c.beginPath();c.moveTo(s*.56,s*.14);c.lineTo(s*.28,s*.56);c.lineTo(s*.48,s*.56);c.lineTo(s*.42,s*.86);c.lineTo(s*.72,s*.42);c.lineTo(s*.52,s*.42);c.closePath();c.fill();break;
  }
  c.restore();
}

// Shared 10 minute session timer (starts on first visit, kept across games)
(function(){
  const el=document.getElementById("timer"); if(!el) return;
  const LEN=10*60*1000;
  let start=+localStorage.getItem("arcade_start");
  if(!start||Date.now()-start>LEN+5*60*1000){start=Date.now();localStorage.setItem("arcade_start",start);}
  let wasRunning=false;
  function tick(){
    const left=Math.max(0,LEN-(Date.now()-start)), mm=Math.floor(left/60000), ss=Math.floor(left/1000)%60;
    el.textContent = left>0 ? `⏱ ${mm}:${String(ss).padStart(2,"0")}` : "⏰ Time's up!";
    el.classList.toggle("low",left<60000);
    // When the clock runs out during this visit, pop up the score card
    if(left>0)wasRunning=true;
    else if(wasRunning){wasRunning=false;if(window.openScore)window.openScore();}
  }
  tick(); setInterval(tick,1000);
  el.title="Click to restart the 10 minute clock";
  el.style.cursor="pointer";
  el.onclick=()=>{start=Date.now();localStorage.setItem("arcade_start",start);tick();};
})();
