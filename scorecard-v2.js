// "Get my score": retro ASCII score card
(function(){
const ARTS=[
{title:"The Deadline Monster",art:String.raw`
                 __
                / _)   RAWR!
       _.----._/ /     DEADLINES
      /         /      FEAR ME
   __/ (  | (  |
  /__.-'|_|--|_|
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~`},
{title:"Notification Invader",art:String.raw`
          .--.
         ( !! )
      .---'  '---.
    .'  ()    ()  '.
   /   __________   \
  |   |  NEW MSG |   |
   \  '----------'  /
    '-.__________.-'
     /\/\      /\/\
     *  PING  *  PING  *`},
{title:"Hard Hat Hank",art:String.raw`
          _______
        _/_[###]_\_
          ( o   o )    SHIP IT!
           \  -  /
         ___'---'___
        /  | [##] |  \
       |   |______|   |
           /  ||  \
        __/   ||   \__
       [___]      [___]`},
{title:"Robo-Designer 3000",art:String.raw`
       _____
      | o o |   BEEP BOOP
      |  -  |   KERNING
    .-'-----'-.  DETECTED
   /| [] [] [] |\
  ' |  _____   | '
    | |_____|  |
    '----------'
      |_|  |_|`},
{title:"The Golden Pixel",art:String.raw`
     ___________
    '._==_==_=_.'
    .-\:      /-.
   | (|: #1   |) |
    '-|:.     |-'
      \::.    /
       '::. .'
         ) (
       _.' '._
      '-------'`},
{title:"Grumpy UX Cat",art:String.raw`
     /\_____/\
    /  o   o  \     NEEDS MORE
   ( ==  ^  == )    WHITESPACE.
    )         (
   (           )
  ( (  )   (  ) )
 (__(__)___(__)__)`},
{title:"Barista Bot",art:String.raw`
      (  )   (   )  )
       ) (   )  (  (
       ( )  (    ) )
      _____________
     <_____________> ___
     |             |/ _ \
     |   COFFEE    | | | |
     |    FIRST    |_| | |
     |             |\___/
     \_____________/
   ~~~~~~~~~~~~~~~~~~~~~`},
{title:"Release Rocket",art:String.raw`
        /\
       /  \
      | () |     TO PROD!
      |    |     NO TESTS,
      |    |     NO FEAR.
     /| [] |\
    /_|____|_\
       /||\
      * || *
       *  *`},
{title:"Ghost of Unsaved Files",art:String.raw`
      .-----.
    .'       '.      BOO!
   /   O   O   \     YOUR FILE
  |      o      |    WASN'T SAVED.
  |             |
  |             |
  '.^.^.^.^.^.^.'`},
{title:"Little Green Stakeholder",art:String.raw`
      .-"""""-.
     /  _   _  \     TAKE ME TO
    |  (o) (o)  |    YOUR PRODUCT
     \    ^    /     MANAGER.
      '.  -  .'
    ___/'---'\___
   /  |  [] []  | \
      |_________|
       /_/   \_\ `},
{title:"Scope Creep Bomb",art:String.raw`
               *
              /
         ____/
       .'    '.      SCOPE
      /  .--.  \     CREEP
     |  (    )  |    DETECTED!
      \  '--'  /
       '.____.'`},
{title:"Skull of Legacy Code",art:String.raw`
      .-------.
    .'         '.     LEGACY
   /   _     _   \    CODE
   |  (X)   (X)  |    LIVES
   |      ^      |    FOREVER.
    \  |#|#|#|  /
     '-._____.-'`},
{title:"Good Boy Reviewer",art:String.raw`
   /^\      /^\
  /   \____/   \      WOOF!
 |   o      o   |     LOOKS GOOD
  \      Y     /      TO ME.
   '.   \_/  .'
     '------'
    /|      |\ `},
{title:"The Floppy Elder",art:String.raw`
   ___________________
  | |  _________  | o |
  | | |         | |   |
  | | |  SAVE   | |   |
  | | | EARLY & | |   |
  | | |  OFTEN  | |   |
  | |_|_________|_|   |
  |    _________      |
  |   |   ||    |     |
  |___|___||____|_____|`},
{title:"Flex Box",art:String.raw`
         _____
        ( o o )         FLEX
  .--.   \ = /   .--.   BOX
 ( @  )-'     '-(  @ )  MASTER
  '--'  |     |  '--'
        |_____|
        /  |  \
       /___|___\ `},
{title:"Night Owl",art:String.raw`
      _...._
    .'   .-'     ,_,     NIGHT
   /   .'       (O,O)    OWL
  |   (         (   )    MODE
   \   '.       -"-"-    ON.
    '._  '-._
       '---'`},
{title:"Friday Cruiser",art:String.raw`
       ____________
  ___//   ||       \\___   VROOM
 |  _     ||    _       |  TO THE
 '-(_)----------(_)-----'  WEEKEND!
~~~~~~~~~~~~~~~~~~~~~~~~~~`},
{title:"Big Team Heart",art:String.raw`
   .-""-.  .-""-.
  /      \/      \      LOVE
  |              |      THIS
   \            /       TEAM.
    '.        .'
      '.    .'
        '..'`},
{title:"Deep Dive Whale",art:String.raw`
                   __   __
        .-------.   \ \_/ /     SPLASH!
      .'  o      '-._\   /      DEEP DIVE
     (     ___.-'    '-'        COMPLETE.
      '---'
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~`},
{title:"Sprint Bunny",art:String.raw`
      (\   /)
       \\ //         HOP TO IT!
      ( o.o )        NEXT SPRINT
      (> * <)        STARTS NOW.
     (")__(")`},
{title:"Grumpy Bear",art:String.raw`
    .--.         .--.
   (  ( .-'''-. )  )      GRRR...
    '-/         \-'       WHO MOVED
     |  o     o  |        MY BUTTON?
     |    .-.    |
      \  ( Y )  /
       '._'-'_.'`},
{title:"Snooze Bear",art:String.raw`
      _   _
     ( '-' )___________      zZz
     /  -.-  \         '\    FIVE MORE
    ( (_^_)   )  ___     )   MINUTES...
     '-.___.-'--'   '---'
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~`},
{title:"Night Shift Bat",art:String.raw`
   /\                 /\
  /  \'._   ,--.  _.'/  \      NIGHT
 /  _ '._'-( oo )-'_.' _ \     SHIFT
/.-' '-._ \ '--' / _.-' '-.\   HERO.
          '-.__.-'`},
{title:"Blub the Fish",art:String.raw`
       ___
   _.-'   '-._    o         BLUB.
 <'  o         >==<  o      NO MEETINGS
   '-._   _.-'     o        UNDERWATER.
       '''`},
{title:"Moo-ver and Shaker",art:String.raw`
    (\_.-""-._/)
     \ o    o /        MOO!
     |  .--.  |        SHIP IT OR
     | ( oo ) |        MOOVE ON.
      \ '--' /
       '----'`},
{title:"Disco Bears",art:String.raw`
    (o.o)      (o.o)
   \( ' )/    \( ' )/      PARTY
     ) (        ) (        TIME!
    /   \      /   \
  ~~~~~~~~~~~~~~~~~~~~~`},
{title:"Penguin in a Suit",art:String.raw`
       .---.
      / o o \        ALWAYS
      \  v  /        DRESSED FOR
     /'-----'\       THE CLIENT
    | |     | |      CALL.
     \|_____|/
      _/   \_`},
{title:"Octo-Tasker",art:String.raw`
       .-"""-.
      /  o o  \      8 ARMS,
     |    ^    |     8 OPEN
      \  '-'  /      TABS.
   .-'/|/|\|\|'-.
  (_/ / / \ \ \_)`},
{title:"Turbo Snail",art:String.raw`
           @@@@
          @    @
    ______@ @@ @     ZOOM.
   / o  o  \@@@      (TECHNICALLY.)
  '----------'
  ~~~~~~~~~~~~~~~~~~`},
{title:"Wise Old Turtle",art:String.raw`
         ______
       /\/\/\/\/\       SLOW AND
   ___/\/\/\/\/\/\      STEADY
  ( o  ____________)    SHIPS THE
   '-'  |_|    |_|      FEATURE.`},
{title:"Office Cactus",art:String.raw`
        _
   _   | |   _       DON'T TOUCH
  | |  | |  | |      MY DESK
  | |__| |__| |      SETUP.
   \__     __/
      |   |
   ___|___|___
   \_________/`},
{title:"Pizza Party Slice",art:String.raw`
   ____________
   \  o   . o /      PIZZA IS
    \ .  o   /       A VALID
     \  o . /        TEAM
      \  . /         BUILDING
       \  /          STRATEGY.
        \/`},
{title:"Debug Dragon",art:String.raw`
          __/\__
     ~~  (  o o )>    I EAT
    ~~~~  \ ^^ /      BUGS FOR
     ~~ /'----'\      BREAKFAST.
       / /|  |\ \
      '-' '--' '-'`},
{title:"Rainbow Pony",art:String.raw`
        ,/|
      ,'  '.    ~*~       EVERY
     / o   _\  ~*~*~      PIXEL IS
    (     (_    ~*~       MAGIC.
     \   ,-'
      | |   |
      |_|   |_|`}
];
const LINES=[
  "Certified professional at looking busy in meetings.",
  "Your camera was off. Your skills were not.",
  "Achievement unlocked: survived another 'quick sync'.",
  "Pixel perfect. Unlike the last handoff.",
  "Ctrl+Z can't undo this level of greatness.",
  "You played so hard, Figma auto-saved out of respect.",
  "Officially more productive than the meeting you skipped.",
  "Your design system is called 'winning'.",
  "This score has been approved by the Department of Vibes.",
  "Ready for 2027. Mostly. After coffee."
];
let artI=-1,lineI=-1;
const pick=(n,cur)=>{let i;do{i=Math.floor(Math.random()*n);}while(n>1&&i===cur);return i;};
const fmt=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

// All opened/played games, highest points first; ties go to the most recently opened game.
// Opening a game counts as 1 point; no games opened = a single "0 points" line.
const GAMES={puzzle:"Icon Jigsaw",shooter:"Notification Invaders",racer:"Deadline Drive"};
function scores(){
  const pz=JSON.parse(localStorage.getItem("pz_best")||"null"),inv=+localStorage.getItem("inv_best")||0,race=+localStorage.getItem("race_best")||0;
  // Jigsaw points: 100 per piece plus a speed bonus
  const played={puzzle:pz?pz.n*pz.n*100+Math.max(0,600-Math.floor(pz.ms/1000)):0,shooter:inv,racer:race};
  const c=Object.keys(GAMES).map(k=>{const opened=+localStorage.getItem("opened_"+k)||0;
    return {pts:played[k]||(opened?1:0),opened,game:GAMES[k]};}).filter(x=>x.pts>0);
  if(!c.length)return [{pts:0,game:""}];
  c.sort((a,b)=>b.pts-a.pts||b.opened-a.opened);
  // Only list games with real points; if none yet, show just the latest opened game at 1 point
  const real=c.filter(x=>x.pts>1);
  return real.length?real:[c[0]];
}
const ptsText=s=>`${s.pts.toLocaleString("en")} ${s.pts===1?"point":"points"}`;
let cur=null;
function render(){
  const a=ARTS[artI];cur=cur||scores();
  const head=document.getElementById("sc-head");head.textContent="";
  cur.forEach(s=>{const row=document.createElement("div");row.textContent=ptsText(s)+(s.game?" ":"");
    if(s.game){const g=document.createElement("b");g.textContent=s.game;row.appendChild(g);}head.appendChild(row);});
  // Drop the leading blank line and the indent shared by every line
  const lines=a.art.replace(/^\n/,"").split("\n").map(l=>l.replace(/\s+$/,""));
  const indent=Math.min(...lines.filter(l=>l).map(l=>l.match(/^ */)[0].length));
  document.getElementById("sc-pre").textContent=lines.map(l=>l.slice(indent)).join("\n");
  document.getElementById("sc-line").textContent=`${a.title}: ${LINES[lineI]}`;
}

const css=document.createElement("style");css.textContent=`
.tb-right{display:flex;gap:12px;align-items:center}
.score-btn{padding:6px 14px;font-size:15px;background:var(--hot);color:#fff}
#sc-back{position:fixed;inset:0;z-index:100;background:rgba(22,22,29,.55);display:none;align-items:center;justify-content:center;backdrop-filter:blur(3px)}
#sc-back.on{display:flex;animation:in .25s ease}
#sc-frame{width:min(880px,90vw);height:min(760px,90vh);min-width:300px;background:#fff;border:4px solid var(--ink);border-radius:20px;box-shadow:12px 12px 0 var(--ink);
  display:flex;flex-direction:column;overflow:hidden}
#sc-frame .bar{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:4px solid var(--ink);background:var(--lime);font-family:var(--mono);font-weight:700}
#sc-frame .bar .dots{display:flex;gap:6px}#sc-frame .bar .dots i{width:12px;height:12px;border-radius:50%;border:2px solid var(--ink);background:#fff}
#sc-frame .bar .dots i:first-child{background:var(--hot)}
#sc-frame .bar span{flex:1;text-align:center}
#sc-frame .bar button{border:2px solid var(--ink);background:#fff;border-radius:8px;font-weight:700;cursor:pointer;padding:2px 9px}
#sc-scr{flex:1;min-height:0;overflow:auto;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;
  background:#fff}
#sc-pre{margin:0;font-family:var(--mono);font-weight:700;font-size:clamp(13px,1.5vw,19px);line-height:1.25;color:var(--ink);white-space:pre}
#sc-line{font-family:var(--display);font-size:clamp(16px,1.8vw,22px);text-align:center;max-width:40ch;margin:0}
#sc-head{font-family:var(--mono);font-size:clamp(15px,1.7vw,20px);text-align:center;margin:0;display:flex;flex-direction:column;align-items:center;gap:4px}
#sc-foot{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:center;padding:12px 14px;border-top:4px solid var(--ink);background:#fff}
#sc-foot input{font-family:var(--mono);font-size:14px;padding:8px 10px;border:3px solid var(--ink);border-radius:10px;width:180px}
#sc-foot .btn{padding:8px 14px;font-size:15px}
@media print{#sc-back{position:static;background:none}#sc-frame{width:auto;height:auto;box-shadow:none}#sc-foot,.bar button{display:none}}`;
document.head.appendChild(css);
const back=document.createElement("div");back.id="sc-back";back.innerHTML=`
<div id="sc-frame" role="dialog" aria-label="Your score card">
  <div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>SCORECARD.EXE</span><button id="sc-x" title="Close">✕</button></div>
  <div id="sc-scr"><p id="sc-head"></p><pre id="sc-pre"></pre><p id="sc-line"></p></div>
  <div id="sc-foot">
    <button class="btn" id="sc-re">🎲 Regenerate</button>
    <button class="btn go" id="sc-copy">📋 Copy to clipboard</button>
  </div>
</div>`;
document.body.appendChild(back);

let prevActive="home";
function open(){prevActive=window.ACTIVE==="modal"?prevActive:window.ACTIVE;window.ACTIVE="modal";cur=null;
  artI=pick(ARTS.length,artI);lineI=pick(LINES.length,lineI);render();back.classList.add("on");}
function close(){back.classList.remove("on");window.ACTIVE=prevActive;}
document.getElementById("scoreBtn").onclick=open;
window.openScore=open;
document.addEventListener("click",e=>{if(e.target.closest("[data-score]"))open();});
document.getElementById("sc-x").onclick=close;
back.addEventListener("click",e=>{if(e.target===back)close();});
addEventListener("keydown",e=>{if(e.key==="Escape"&&back.classList.contains("on"))close();});
// Regenerate steps through the graphics and sentences in order, so everyone can see them all
document.getElementById("sc-re").onclick=()=>{artI=(artI+1)%ARTS.length;lineI=(lineI+1)%LINES.length;render();};
document.getElementById("sc-copy").onclick=async()=>{
  const art=document.getElementById("sc-pre").textContent,line=document.getElementById("sc-line").textContent,b=document.getElementById("sc-copy");
  const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  // One plain message with simple line breaks (like Shift+Enter in Teams), no code block.
  // Spaces become non-breaking so the graphic keeps its shape; a fixed-width font is requested where the app allows it.
  const keep=s=>esc(s).replace(/ /g,"&nbsp;");
  const rows=[...cur.map(s=>esc(ptsText(s))+(s.game?` <b>${esc(s.game)}</b>`:"")),"",...art.split("\n").map(keep),"",esc(line)];
  const html=`<div style="font-family:Consolas,'Courier New',Menlo,monospace">${rows.join("<br>")}</div>`;
  const plain=[...cur.map(s=>ptsText(s)+(s.game?" "+s.game:"")),"",art,"",line].join("\n");
  try{await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([html],{type:"text/html"}),"text/plain":new Blob([plain],{type:"text/plain"})})]);}
  catch(err){try{await navigator.clipboard.writeText(plain);}catch(e2){const t=document.createElement("textarea");t.value=plain;document.body.appendChild(t);t.select();document.execCommand("copy");t.remove();}}
  b.textContent="✅ Copied!";setTimeout(()=>b.textContent="📋 Copy to clipboard",1800);
};
})();
