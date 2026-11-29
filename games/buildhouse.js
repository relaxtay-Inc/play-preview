import{kidsBrand as uy}from"../kidscolors.js";import{kidsBrand as tf}from"../kidscolors.js";function ef(n,t,e){let i="rp:little:mute",s=null,r=()=>localStorage.getItem(i)==="1",o=()=>{if(!s)try{s=new(window.AudioContext||window.webkitAudioContext)}catch{}return s&&s.state==="suspended"&&s.resume(),s};function a(A,S,b,B,I,U){let D=o();if(!D)return;let E=D.currentTime+(U||0),M=D.createOscillator(),P=D.createGain();M.type=B||"sine",M.frequency.setValueAtTime(A,E),S&&M.frequency.exponentialRampToValueAtTime(S,E+b),P.gain.setValueAtTime(1e-4,E),P.gain.exponentialRampToValueAtTime(I||.18,E+.012),P.gain.exponentialRampToValueAtTime(1e-4,E+b),M.connect(P).connect(D.destination),M.start(E),M.stop(E+b+.02)}function l(A,S,b,B){let I=o();if(!I)return;let U=I.currentTime+(B||0),D=Math.floor(I.sampleRate*A),E=I.createBuffer(1,D,I.sampleRate),M=E.getChannelData(0);for(let nt=0;nt<D;nt++)M[nt]=(Math.random()*2-1)*Math.pow(1-nt/D,2);let P=I.createBufferSource();P.buffer=E;let Y=I.createBiquadFilter();Y.type="lowpass",Y.frequency.value=b||900;let X=I.createGain();X.gain.value=S||.25,P.connect(Y).connect(X).connect(I.destination),P.start(U)}let c={click:()=>a(900,600,.06,"triangle",.12),pop:()=>a(520,880,.09,"sine",.16),snap:()=>{a(1400,900,.035,"square",.06),a(700,500,.05,"triangle",.1,.01)},thud:()=>{a(140,60,.18,"sine",.28),l(.12,.18,400)},beep:()=>{a(660,0,.12,"square",.07),a(660,0,.12,"square",.07,.16)},horn:()=>{a(330,0,.35,"sawtooth",.05),a(415,0,.35,"sawtooth",.04)},chime:()=>{[784,988,1175].forEach((A,S)=>a(A,0,.5,"sine",.1,S*.09))},whoosh:()=>l(.45,.18,1600),splash:()=>{l(.6,.22,2200),a(500,200,.3,"sine",.05)}},h=A=>{if(!(r()||!c[A]))try{c[A]()}catch{}},d=document.createElement("style");d.textContent=`
  .${t}-root{position:relative;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517}
  .${t}-root *{-webkit-tap-highlight-color:transparent}
  .${t}-bar{display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
  .${t}-btn{min-width:72px;min-height:72px;border-radius:20px;border:0;background:#eef7f8;color:#014b54;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:800 12px Manrope,system-ui,sans-serif;padding:6px 10px;cursor:pointer;box-shadow:0 2px 0 #b3dde2;touch-action:manipulation}
  .${t}-btn svg{width:32px;height:32px}.${t}-btn:active{transform:translateY(2px);box-shadow:none}
  .${t}-btn.on{background:#017785;color:#fff;box-shadow:0 2px 0 #014b54}.${t}-btn.dk{background:#0d1517;color:#fff;box-shadow:0 2px 0 #555}
  .${t}-sp{flex:1}
  .${t}-ov{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);border-radius:22px;padding:16px}
  .${t}-card{background:#fff;border-radius:26px;padding:26px 22px 22px;max-width:440px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)}
  .${t}-card img{height:30px;margin-bottom:10px}.${t}-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:34px;margin:4px 0 6px;color:#014b54}
  .${t}-card p{margin:0 0 16px;font-size:16px;color:#3c4a4d}.${t}-card .ic{width:110px;height:110px;margin:4px auto 6px}
  .${t}-go{width:150px;height:150px;border-radius:50%;border:0;background:#017785;color:#fff;box-shadow:0 6px 0 #014b54;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
  .${t}-go svg{width:70px;height:70px}.${t}-go:active{transform:translateY(4px);box-shadow:0 2px 0 #014b54}
  .${t}-tag{display:block;margin-top:10px;font:800 13px Manrope,sans-serif;color:#5d6b6e;letter-spacing:.02em}${tf()?"":`
  /* colour-20261108: playful full-colour start card + toy buttons */
  .${t}-ov{background:linear-gradient(135deg,rgba(255,82,82,.62),rgba(255,193,7,.58) 30%,rgba(76,175,80,.58) 55%,rgba(33,150,243,.62) 78%,rgba(156,39,176,.62))}
  .${t}-card{position:relative;overflow:hidden}
  .${t}-card>*{position:relative}
  .${t}-card::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 7% 14%,#ff5252 0 7px,transparent 8px),radial-gradient(circle at 93% 12%,#ffc107 0 9px,transparent 10px),radial-gradient(circle at 12% 86%,#2196f3 0 8px,transparent 9px),radial-gradient(circle at 89% 82%,#4caf50 0 8px,transparent 9px),radial-gradient(circle at 96% 48%,#e040fb 0 5px,transparent 6px),radial-gradient(circle at 4% 50%,#ff9800 0 5px,transparent 6px),radial-gradient(circle at 26% 6%,#00bcd4 0 4px,transparent 5px),radial-gradient(circle at 72% 95%,#ff4081 0 5px,transparent 6px),radial-gradient(circle at 80% 30%,#8bc34a 0 4px,transparent 5px),radial-gradient(circle at 20% 34%,#ffeb3b 0 4px,transparent 5px)}
  .${t}-card::after{content:'';position:absolute;left:0;right:0;top:0;height:9px;background:linear-gradient(90deg,#f44336,#ff9800,#ffc107,#4caf50,#2196f3,#9c27b0)}
  .${t}-go{margin:12px 0 8px;background:radial-gradient(circle at 35% 30%,#ff8a80,#f44336 58%,#d32f2f);box-shadow:0 6px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${t}-go:active{box-shadow:0 2px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${t}-tag{color:#7e57c2}
  .${t}-bar .${t}-btn:nth-child(2){--b:#d7f5d3;--f:#1d6b25;--s:#a5dd9d;--B:#2e9d3a;--S:#1d6b25;--F:#fff}
  .${t}-bar .${t}-btn:nth-child(3){--b:#fff1b8;--f:#7a4b00;--s:#f2cf5b;--B:#ffc107;--S:#c79100;--F:#3d2800}
  .${t}-bar .${t}-btn:nth-child(4){--b:#d4ebff;--f:#0b4f8a;--s:#9ccaf3;--B:#1e88e5;--S:#0b4f8a;--F:#fff}
  .${t}-bar .${t}-btn:nth-child(5){--b:#ffd6e3;--f:#9b1d4a;--s:#f5a3bd;--B:#e91e63;--S:#9b1d4a;--F:#fff}
  .${t}-bar .${t}-btn:nth-child(6){--b:#e8dcff;--f:#4f2a99;--s:#c3acf5;--B:#7e57c2;--S:#4f2a99;--F:#fff}
  .${t}-bar .${t}-btn:nth-child(7){--b:#ffe0c2;--f:#8a3b00;--s:#f6b98a;--B:#ef6c00;--S:#8a3b00;--F:#fff}
  .${t}-bar .${t}-btn:nth-child(8){--b:#d3f4f7;--f:#00606b;--s:#93dbe3;--B:#00acc1;--S:#00606b;--F:#fff}
  .${t}-bar .${t}-btn[data-k=snd]{--b:#eef7f8;--f:#014b54;--s:#b3dde2}
  .${t}-bar .${t}-btn:not(.dk){background:var(--b,#eef7f8);color:var(--f,#014b54);box-shadow:0 2px 0 var(--s,#b3dde2)}
  .${t}-bar .${t}-btn.on:not(.dk){background:var(--B,#017785);color:var(--F,#fff);box-shadow:0 2px 0 var(--S,#014b54)}
  .${t}-bar .${t}-btn:active{box-shadow:none}`}`;let f={home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/></svg>',snd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>'},u=document.createElement("div");u.className=t+"-root",u.innerHTML=`<div class="${t}-bar"><button class="${t}-btn" data-k="home" aria-label="Done">${f.home}<span>Done</span></button><span class="${t}-sp"></span><button class="${t}-btn" data-k="snd" aria-label="Sound on or off">${r()?f.mute:f.snd}<span>${r()?"Sound off":"Sound"}</span></button></div>
  <div class="${t}-ov"><div class="${t}-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="ic">${e.icon||""}</div><h3>${e.title}</h3><p>${e.blurb||""}</p><button class="${t}-go" aria-label="Play">${f.play}</button><span class="${t}-tag">Just for fun \xB7 no score</span></div></div>`,n.appendChild(d),n.appendChild(u);let x=u.querySelector("."+t+"-bar"),v=u.querySelector("."+t+"-ov"),m=x.querySelector("[data-k=snd]");x.querySelector("[data-k=home]").addEventListener("click",()=>{h("click"),location.hash="#/"}),m.addEventListener("click",()=>{localStorage.setItem(i,r()?"0":"1"),m.innerHTML=(r()?f.mute:f.snd)+`<span>${r()?"Sound off":"Sound"}</span>`,h("click")}),v.querySelector("."+t+"-go").addEventListener("click",()=>{o(),v.style.display="none",h("chime"),e.onStart&&e.onStart()});function p(A){let S=document.createElement("button");return S.className=t+"-btn"+(A.dark?" dk":""),S.dataset.k=A.k,S.setAttribute("aria-label",A.label),S.innerHTML=(A.icon||"")+`<span>${A.label}</span>`,S.addEventListener("click",b=>{h("click"),A.on&&A.on(b,S)}),x.insertBefore(S,x.querySelector("."+t+"-sp")),S}return{root:u,bar:x,ov:v,sfx:h,muted:r,button:p,ac:o,destroy(){try{s&&s.close()}catch{}}}}var gi=!0,nf={red:["#e53935","#b71c1c","#ef9a9a","#ffebee"],orange:["#fb8c00","#e65100","#ffcc80","#fff3e0"],yellow:["#fbc02d","#c77800","#fff176","#fffde7"],green:["#43a047","#1b5e20","#a5d6a7","#e8f5e9"],blue:["#1e88e5","#0d47a1","#90caf9","#e3f2fd"],purple:["#8e24aa","#4a148c","#ce93d8","#f3e5f5"],pink:["#ec407a","#ad1457","#f8bbd0","#fce4ec"],sky:["#039be5","#01579b","#81d4fa","#e1f5fe"]},yy=Object.keys(nf);function yu(n,t){return!gi||!t?n:n.replace(/#017785|#014b54|#b3dde2|#d9eef0|#7cc2ca|#bfe3e8|#eef7f8|#1a8f9c/gi,e=>({"#017785":t[0],"#014b54":t[1],"#b3dde2":t[2],"#d9eef0":t[3],"#7cc2ca":t[2],"#bfe3e8":t[3],"#eef7f8":t[3],"#1a8f9c":t[0]})[e.toLowerCase()])}var sf=[["#ffffff","White"],["#eef7f8","Mist"],["#d9eef0","Sky"],["#b3dde2","Sea"],["#7cc2ca","Lagoon"],["#f3e7cd","Sand"],["#e7e2d8","Stone"],["#d5dadb","Grey"],["#5d6b6e","Slate"]],vu=[["#ffffff","White"],["#fff8e1","Cream"],["#fde2e4","Pink"],["#ffe5cc","Peach"],["#fff6b3","Lemon"],["#dcf5dc","Mint"],["#d6ecff","Sky"],["#e9ddff","Lilac"],["#d9eef0","Mist"],["#e53935","Red"],["#fb8c00","Orange"],["#fdd835","Yellow"],["#43a047","Green"],["#1e88e5","Blue"],["#8e24aa","Purple"],["#ec407a","Hot pink"],["#f3e7cd","Sand"],["#d5dadb","Grey"]],rf=[["#c8a97e","Wood"],["#8f6f4e","Dark wood"],["#e7e2d8","Tile"],["#b3dde2","Teal tile"],["#d5dadb","Grey"],["#ecdcb8","Carpet"]],bu=[["#c8a97e","Wood"],["#8f6f4e","Dark wood"],["#e7e2d8","Tile"],["#ecdcb8","Carpet"],["#f48fb1","Pink rug"],["#64b5f6","Blue rug"],["#81c784","Green rug"],["#ffe082","Yellow tile"],["#ce93d8","Purple rug"]],of=[["#017785","Teal"],["#014b54","Dark teal"],["#7cc2ca","Sea"],["#d9eef0","Mist"],["#ffffff","White"],["#d5dadb","Light grey"],["#8a9497","Grey"],["#0d1517","Black"],["#ecdcb8","Sand"]],_u=[["#e53935","Red"],["#fb8c00","Orange"],["#fdd835","Yellow"],["#43a047","Green"],["#1e88e5","Blue"],["#8e24aa","Purple"],["#ec407a","Pink"],["#ffffff","White"],["#fde2e4","Soft pink"],["#fff6b3","Lemon"],["#dcf5dc","Mint"],["#d6ecff","Sky"],["#e9ddff","Lilac"],["#ffe5cc","Peach"],["#017785","Teal"],["#8a9497","Grey"],["#0d1517","Black"],["#ecdcb8","Sand"]],Mu=sf,wu=rf,af=of;function lf(){gi=!tf(),Mu=gi?vu:sf,wu=gi?bu:rf,af=gi?_u:of}var Su=`
  .bh-tabs .bh-tab:nth-child(7n+1){background:#ffe3e1;color:#9b1c18;box-shadow:0 2px 0 #f5b3ae}.bh-tabs .bh-tab:nth-child(7n+2){background:#ffe6cc;color:#8a3b00;box-shadow:0 2px 0 #f6b98a}.bh-tabs .bh-tab:nth-child(7n+3){background:#fff1b8;color:#7a4b00;box-shadow:0 2px 0 #f2cf5b}.bh-tabs .bh-tab:nth-child(7n+4){background:#d7f5d3;color:#1d6b25;box-shadow:0 2px 0 #a5dd9d}.bh-tabs .bh-tab:nth-child(7n+5){background:#d4ebff;color:#0b4f8a;box-shadow:0 2px 0 #9ccaf3}.bh-tabs .bh-tab:nth-child(7n+6){background:#e8dcff;color:#4f2a99;box-shadow:0 2px 0 #c3acf5}.bh-tabs .bh-tab:nth-child(7n){background:#ffd6e3;color:#9b1d4a;box-shadow:0 2px 0 #f5a3bd}
  .bh-tabs .bh-tab.on{box-shadow:0 0 0 4px #ff9800,0 3px 0 #c66900;filter:saturate(1.25)}
  .bh-it{box-shadow:0 0 0 2px #ffe7b0,0 3px 0 #ffd27a}.bh-it.on,.bh-it.sw.on{box-shadow:0 0 0 4px #ff9800,0 3px 0 #ffd27a}
  @keyframes bhHint{50%{transform:translateY(-6px);box-shadow:0 0 0 4px #ff9800,0 8px 16px rgba(255,152,0,.35)}}
  .bh-trash.show{box-shadow:0 0 0 4px #ff9800}
  .bh-wrap{background:#fff3d6;box-shadow:inset 0 0 0 2px #ffe7b0}
  .bh-new{border-color:#ffb74d;color:#e65100}.bh-cfb.y{background:#43a047}.bh-toast{background:#43a047}
  .bh-full{background:linear-gradient(135deg,rgba(255,82,82,.42),rgba(255,193,7,.38) 35%,rgba(76,175,80,.38) 65%,rgba(33,150,243,.42))}
  .bh-gc,.bh-pl{background:#fff4dc}
  .dh-root:not(.bh-narrow) .bh-strip.dh-items-strip.dh-paint{max-height:252px}
  .dh-root:not(.bh-narrow) .bh-strip.dh-items-strip.dh-paint .bh-it{flex:0 0 calc((100% - 64px)/9);min-width:0;min-height:76px;gap:1px}
  .bh-strip.dh-paint .bh-it.sw i{width:40px;height:40px}.bh-strip.dh-paint .bh-it.fsw i{height:20px!important;margin-top:12px!important}`,Yh="rp:buildhouse:saved",Zh=6,be=560,bn=120,Ti=100,Ue=500,Xa=[70,190,810,930];function si(n,t){let e=parseInt(n.slice(1),16),i=e>>16,s=e>>8&255,r=e&255,o=a=>Math.max(0,Math.min(255,Math.round(t<0?a*(1+t):a+(255-a)*t)));return"#"+[o(i),o(s),o(r)].map(a=>a.toString(16).padStart(2,"0")).join("")}function Ns(n){return{plot:n||"beach",floors:0,wide:!1,roof:null,door:null,wins:[],chimney:!1,pool:!1,palms:[],fence:!1,sign:!1,night:!1,col:gi?{floor:["#fff6b3","#d6ecff","#fde2e4"],roof:"#e53935",door:"#1e88e5",trim:"#0d1517",chimney:"#fb8c00",fence:"#ffffff"}:{floor:["#ffffff","#ffffff","#ffffff"],roof:"#017785",door:"#014b54",trim:"#0d1517",chimney:"#8a9497",fence:"#ffffff"}}}var Fs=n=>n.wide?[-2,-1,0,1,2]:[-1,0,1],Za=n=>Fs(n).length*Ti+20,qa=n=>be-n.floors*bn,Ya=n=>Math.min(170,Za(n)*.42);function Eu(n,t){let e=Za(n),i=Ue-e/2,s=Ue+e/2,r=qa(n);if(n.roof==="pointed"){let o=e/2+30;return r-Ya(n)*(1-Math.abs(t-Ue)/o)}if(n.roof==="flat")return r-26;if(n.roof==="rounded"){let o=e/2+10,a=Math.min(130,e*.34);return r-a*Math.sqrt(Math.max(0,1-((t-Ue)/o)**2))}if(n.roof==="tiled"){let o=r-110;return t>s-40?o+110*(t-(s-40))/75:t<i+40?o+110*(i+40-t)/75:o}return r}function xo(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}var Jh={desert:"Desert",beach:"Beach",lake:"Lake",garden:"Garden"};function cf(n,t,e){let i=t?["#081d26","#123845"]:{desert:["#cfe6ea","#f6efe2"],beach:["#bfe3e8","#f2f9fa"],lake:["#c7e4e8","#f1f8f8"],garden:["#c9e6ea","#f4faf7"]}[n],s={desert:"#e8d6ae",beach:"#efe0bf",lake:"#c8dcb4",garden:"#c6ddb0"}[n],r=`<defs><linearGradient id="${e}sky" x1="0" y1="-900" x2="0" y2="${be}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${i[0]}"/><stop offset="1" stop-color="${i[1]}"/></linearGradient>
  <linearGradient id="${e}sea" x1="0" y1="430" x2="0" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5fb3bd"/><stop offset="1" stop-color="#a9dbe0"/></linearGradient></defs>
  <rect x="-2000" y="-1600" width="5000" height="${be+1600}" fill="url(#${e}sky)"/>`;if(t){let o=xo(7),a="";for(let l=0;l<170;l++){let c=l>110,h=c?-1500+o()*4e3:-150+o()*1300,d=c?-1500+o()*1100:-420+o()*820;a+=`<circle cx="${h.toFixed(0)}" cy="${d.toFixed(0)}" r="${(1.2+o()*2.4).toFixed(1)}" fill="#fff" opacity="${(.45+o()*.55).toFixed(2)}"/>`}r+=`<g class="bh-stars">${a}</g><g><circle cx="740" cy="130" r="84" fill="#fdf6dc" opacity=".07"/><mask id="${e}mm"><rect x="610" y="0" width="260" height="260" fill="#fff"/><circle cx="764" cy="112" r="40" fill="#000"/></mask><circle cx="740" cy="130" r="46" fill="#fdf6dc" mask="url(#${e}mm)"/></g>`}else r+='<circle cx="760" cy="130" r="95" fill="#fff8e4" opacity=".55"/><circle cx="760" cy="130" r="56" fill="#fff6dc"/>';if(n==="desert")r+=`<path d="M-1600 500 L-1100 380 L-900 420 L-700 330 L-420 470 L-200 360 L60 440 L240 300 L470 450 L700 350 L880 430 L1080 320 L1350 460 L1600 360 L2000 440 L2600 380 V${be} H-1600Z" fill="#dcc29a"/>
    <path d="M-1600 520 Q-1200 470 -800 515 T0 505 T800 512 T1600 500 T2600 510 V${be} H-1600Z" fill="#e3cca3"/>`,[[-60,480,1],[130,470,.8],[380,500,.6],[690,486,.9],[960,470,.75],[-380,495,.7],[1240,490,.8],[1500,480,.9]].forEach(([o,a,l])=>{r+=`<g transform="translate(${o} ${a}) scale(${l})" fill="#8ca595"><rect x="-9" y="-80" width="18" height="84" rx="9"/><path d="M-9 -34 h-16 a8 8 0 0 1 -8 -8 v-22 a7 7 0 0 1 14 0 v14 h10z"/><path d="M9 -48 h14 v-14 a7 7 0 0 1 14 0 v20 a8 8 0 0 1 -8 8 h-20z"/></g>`});else if(n==="beach"){r+=`<rect x="-2000" y="440" width="5000" height="120" fill="url(#${e}sea)"/>`;for(let o=0;o<4;o++){let a=462+o*26;r+=`<path d="M-2000 ${a} ${Array.from({length:60},(l,c)=>"q 42 -8 84 0").join(" ")}" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" transform="translate(${o%2*40} 0)"/>`}r+=`<g transform="translate(240 448)"><path d="M0 0 h56 l-10 12 h-36z" fill="#fff"/><path d="M28 -2 V-46 L52 -6z" fill="#fff"/><path d="M26 -40 L8 -6 H26z" fill="#d9eef0"/></g>
    <path d="M-2000 548 Q-1400 528 -800 546 T400 542 T1600 546 T3000 540 V${be+4} H-2000Z" fill="#f3e6c8"/>`}else if(n==="lake")r+=`<path d="M-1800 470 Q-1300 330 -800 440 Q-400 360 0 430 Q300 340 640 420 Q960 330 1300 430 Q1800 360 2600 450 V520 H-1800Z" fill="#a9c7b0"/>
    <path d="M-1800 500 Q-1000 430 -200 490 Q500 440 1200 488 Q2000 440 2600 495 V520 H-1800Z" fill="#91b79f"/>
    <rect x="-2000" y="500" width="5000" height="56" fill="#9fd1d7"/><path d="M-2000 512 H3000 M-2000 530 H3000" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="40 30"/>`,[-700,-420,-150,60,260,720,940,1180,1460].forEach((o,a)=>{let l=70+a*37%40;r+=`<path d="M${o} ${500-l} l-26 ${l} h52z" fill="${a%2?"#4f8a73":"#5e9a80"}"/><rect x="${o-4}" y="498" width="8" height="8" fill="#6f6152"/>`}),r+=`<path d="M-2000 552 Q-1000 540 0 552 T2000 550 T3000 552 V${be+4} H-2000Z" fill="${s}"/>`;else{r+='<path d="M-1800 480 Q-1200 410 -600 470 Q0 400 600 465 Q1200 405 1800 470 Q2300 430 2600 470 V540 H-1800Z" fill="#b5d3ad"/>',[-760,-520,-260,-30,180,620,840,1060,1300,1560].forEach((a,l)=>{let c=40+l*13%24;r+=`<rect x="${a-6}" y="470" width="12" height="70" fill="#8a7a64"/><circle cx="${a}" cy="${470-c*.5}" r="${c}" fill="${l%2?"#7fae84":"#6c9f78"}"/>`}),r+='<rect x="-2000" y="520" width="5000" height="40" rx="18" fill="#7fae84"/>';let o=xo(3);for(let a=0;a<90;a++){let l=-1600+o()*4e3;r+=`<circle cx="${l.toFixed(0)}" cy="${(522+o()*30).toFixed(0)}" r="6" fill="${["#ffffff","#f3e6c8","#d9eef0","#f2d7dc"][a%4]}"/>`}}if(r+=`<rect x="-2000" y="${be}" width="5000" height="900" fill="${s}"/>`,n==="beach"||n==="desert"){let o=xo(11);for(let a=0;a<70;a++)r+=`<circle cx="${(-1500+o()*4e3).toFixed(0)}" cy="${(be+10+o()*200).toFixed(0)}" r="${(1.5+o()*2.5).toFixed(1)}" fill="#c9b48c" opacity=".5"/>`}else{let o=xo(13);for(let a=0;a<90;a++){let l=-1500+o()*4e3,c=be+14+o()*200;r+=`<path d="M${l.toFixed(0)} ${c.toFixed(0)} l4 -12 l4 12" stroke="#9cbf88" stroke-width="3" fill="none"/>`}}return r}function Tu(n,t,e,i){return`<g ${i} transform="translate(${n} ${t}) scale(${e||1})"><ellipse cx="6" cy="4" rx="46" ry="10" fill="#000" opacity=".12"/><path d="M0 0 C 4 -70 -6 -140 22 -210" stroke="#a88f6c" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 0 C 4 -70 -6 -140 22 -210" stroke="#8d7556" stroke-width="20" fill="none" stroke-dasharray="4 16"/>
  <g fill="#4f9478" transform="translate(22 -212)"><path d="M0 0 C -30 -40 -80 -30 -110 10 C -70 -10 -40 -6 0 0z"/><path d="M0 0 C 30 -44 84 -36 112 6 C 72 -12 40 -8 0 0z"/><path d="M0 0 C -14 -50 10 -78 40 -84 C 20 -60 12 -36 0 0z" fill="#3f8166"/><path d="M0 0 C -50 -6 -86 24 -92 66 C -66 30 -40 12 0 0z" fill="#3f8166"/><path d="M0 0 C 50 -4 90 26 94 70 C 66 34 40 14 0 0z"/><circle cx="-8" cy="8" r="9" fill="#8d7556"/><circle cx="8" cy="10" r="9" fill="#7a6448"/></g></g>`}function Au(n,t,e,i,s,r){return`<g ${r}><rect x="${n-e/2-6}" y="${t-i/2-6}" width="${e+12}" height="${i+12}" rx="5" fill="${s.col.trim}"/><rect x="${n-e/2}" y="${t-i/2}" width="${e}" height="${i}" rx="2" fill="#cfe8ec"/><path d="M${n-e/2} ${t-i/2+i*.55} L${n+e/2} ${t-i/2+2}" stroke="#fff" stroke-width="7" opacity=".6"/><path d="M${n} ${t-i/2} V${t+i/2} M${n-e/2} ${t} H${n+e/2}" stroke="${s.col.trim}" stroke-width="5"/><rect x="${n-e/2-12}" y="${t+i/2+4}" width="${e+24}" height="9" rx="3" fill="${si(s.col.trim==="#ffffff"?"#d5dadb":s.col.trim,.15)}"/></g>`}var jh=(n,t,e,i)=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" rx="6" fill="#fff"/><image href="/play-preview/img/logo.png" x="${n+8}" y="${t+i/2-(e-16)*120/476/2}" width="${e-16}" height="${(e-16)*120/476}"/>`;function yo(n,t){t=t||{};let e=t.u||"bh",i=t.hide||"",s=t.pop||"",r=!!t.live,o=f=>(r?`data-p="${f}"`:"")+(s===f?' class="bh-pop"':"")+(i===f?' style="display:none"':""),a=cf(n.plot,n.night,e),l=Za(n),c=Ue-l/2,h=Ue+l/2,d=qa(n);if(n.fence){let f="";for(let u=-1500;u<2500;u+=36)u>c-30&&u<h+4||(f+=`<path d="M${u} ${be+4} v-58 l12 -14 l12 14 v58z"/>`);a+=`<g ${o("fence")} fill="${n.col.fence}" stroke="${si(n.col.fence==="#ffffff"?"#b8c0c2":n.col.fence,-.25)}" stroke-width="2"><rect x="-1500" y="${be-44}" width="${c-20+1500}" height="9"/><rect x="${h}" y="${be-44}" width="3000" height="9"/><rect x="-1500" y="${be-18}" width="${c-20+1500}" height="9"/><rect x="${h}" y="${be-18}" width="3000" height="9"/>${f}</g>`}if(n.floors===0)r&&(a+=`<g data-p="lot" class="bh-lot"><rect x="${c}" y="${be-bn}" width="${l}" height="${bn}" rx="10" fill="#fff" fill-opacity=".35" stroke="${gi?"#ff9800":"#017785"}" stroke-width="5" stroke-dasharray="18 12"/><circle cx="${Ue}" cy="${be-bn/2}" r="34" fill="${gi?"#ff9800":"#017785"}"/><path d="M${Ue-16} ${be-bn/2} h32 M${Ue} ${be-bn/2-16} v32" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`);else{if(a+=`<ellipse cx="${Ue+20}" cy="${be+6}" rx="${l/2+60}" ry="16" fill="#000" opacity=".13"/>`,n.door!==null){let f=Ue+n.door*Ti;a+=`<path d="M${f-32} ${be} L${f+32} ${be} L${f+70} 760 L${f-70} 760z" fill="#e7e2d8" opacity=".9"/>`}if(n.chimney){let f=h-62,u=Eu(n,f),x=n.col.chimney;a+=`<g ${o("chimney")}>${r?`<g class="bh-smoke"><circle cx="${f}" cy="${u-96}" r="12" fill="#fff" opacity=".7"/><circle cx="${f+10}" cy="${u-122}" r="16" fill="#fff" opacity=".55"/><circle cx="${f+24}" cy="${u-152}" r="20" fill="#fff" opacity=".4"/></g>`:""}<rect x="${f-22}" y="${u-76}" width="44" height="${n.roof?100:76}" fill="${x}" stroke="${si(x,-.3)}" stroke-width="3"/><rect x="${f-30}" y="${u-88}" width="60" height="16" rx="3" fill="${si(x,-.2)}"/><path d="M${f-22} ${u-50} h44 M${f-22} ${u-26} h44 M${f} ${u-72} v22 M${f-10} ${u-50} v24 M${f+12} ${u-50} v24" stroke="${si(x,-.3)}" stroke-width="2" opacity=".6"/></g>`}for(let f=0;f<n.floors;f++){let u=be-(f+1)*bn,x=n.col.floor[f]||"#ffffff";a+=`<g ${o("floor"+f)}><rect x="${c}" y="${u}" width="${l}" height="${bn}" fill="${x}" stroke="${si(x,-.22)}" stroke-width="2.5"/><rect x="${c}" y="${u}" width="${l}" height="${bn}" fill="url(#${e}wsh)"/><rect x="${c-6}" y="${u+bn-10}" width="${l+12}" height="10" fill="${si(x,-.12)}"/>${f===n.floors-1?`<rect x="${c-8}" y="${u-6}" width="${l+16}" height="10" rx="3" fill="${si(x,-.18)}"/>`:""}</g>`}if(a+=`<rect x="${c-10}" y="${be-12}" width="${l+20}" height="16" rx="3" fill="#9aa3a5"/>`,a+=`<defs><linearGradient id="${e}wsh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".07"/></linearGradient></defs>`,n.wins.forEach(f=>{let[u,x]=f.split(",").map(Number);u>=n.floors||!Fs(n).includes(x)||(a+=Au(Ue+x*Ti,be-u*bn-bn/2-(u===0?4:0),52,60,n,o("w"+f)))}),n.door!==null){let f=Ue+n.door*Ti,u=n.col.door;a+=`<g ${o("door")}><rect x="${f-40}" y="${be-104}" width="80" height="104" rx="38" fill="${n.col.trim}"/><rect x="${f-32}" y="${be-96}" width="64" height="96" rx="31" fill="${u}"/><rect x="${f-22}" y="${be-80}" width="44" height="30" rx="14" fill="${si(u,.25)}"/><circle cx="${f+18}" cy="${be-40}" r="6" fill="#f3e6c8"/><rect x="${f-46}" y="${be-4}" width="92" height="10" rx="3" fill="#b8c0c2"/></g>`}if(n.roof){let f=n.col.roof,u=si(f,-.3),x=si(f,.18),v="";if(n.roof==="pointed"){let m=Ya(n);v=`<path d="M${c-30} ${d+6} L${Ue} ${d-m} L${h+30} ${d+6}z" fill="${f}" stroke="${u}" stroke-width="5" stroke-linejoin="round"/><path d="M${c-10} ${d-4} L${Ue} ${d-m+22}" stroke="${x}" stroke-width="6" opacity=".7"/><circle cx="${Ue}" cy="${d-m*.42}" r="19" fill="${n.col.trim}"/><circle cx="${Ue}" cy="${d-m*.42}" r="13" fill="#cfe8ec"/>`}else if(n.roof==="flat")v=`<rect x="${c-22}" y="${d-30}" width="${l+44}" height="34" rx="4" fill="${f}" stroke="${u}" stroke-width="4"/><rect x="${c-22}" y="${d-30}" width="${l+44}" height="9" fill="${x}" opacity=".7"/><path d="M${c-10} ${d-30} v-28 M${h+10} ${d-30} v-28 M${c-10} ${d-52} H${h+10}" stroke="${u}" stroke-width="5" fill="none"/><path d="M${h-70} ${d-30} v-62" stroke="#5d6b6e" stroke-width="4"/><path d="M${h-120} ${d-88} Q${h-70} ${d-128} ${h-20} ${d-88}z" fill="#fff" stroke="${u}" stroke-width="3"/>`;else if(n.roof==="rounded"){let m=l/2+10,p=Math.min(130,l*.34);v=`<path d="M${Ue-m} ${d+4} A ${m} ${p} 0 0 1 ${Ue+m} ${d+4}z" fill="${f}" stroke="${u}" stroke-width="5"/><path d="M${Ue-m*.72} ${d} A ${m*.72} ${p*.7} 0 0 1 ${Ue+m*.72} ${d}" stroke="${x}" stroke-width="5" fill="none" opacity=".7"/><path d="M${Ue-m*.4} ${d} A ${m*.4} ${p*.4} 0 0 1 ${Ue+m*.4} ${d}" stroke="${u}" stroke-width="4" fill="none" opacity=".45"/>`}else{let m=d-110,p=`M${c-35} ${d+6} L${c+40} ${m} L${h-40} ${m} L${h+35} ${d+6}z`,A="";for(let S=m+22;S<d;S+=22)A+=`<path d="M${c-60} ${S} H${h+60}" stroke="${u}" stroke-width="3"/>`;for(let S=m;S<d;S+=22)for(let b=c-60+(S-m)/22%2*14;b<h+60;b+=28)A+=`<path d="M${b} ${S+2} q14 22 28 0" stroke="${u}" stroke-width="2" fill="none" opacity=".55"/>`;v=`<clipPath id="${e}tc"><path d="${p}"/></clipPath><path d="${p}" fill="${f}"/><g clip-path="url(#${e}tc)">${A}</g><path d="${p}" fill="none" stroke="${u}" stroke-width="5" stroke-linejoin="round"/>`}a+=`<g ${o("roof")}>${v}</g>`}}if(n.pool&&(a+=`<g ${o("pool")}><rect x="552" y="598" width="332" height="104" rx="34" fill="#f4f1ea" stroke="#c9c3b6" stroke-width="3"/><rect x="566" y="610" width="304" height="80" rx="26" fill="url(#${e}pw)"/><path d="M590 640 q20 -10 40 0 t40 0 M700 664 q20 -10 40 0 t40 0 M760 628 q16 -8 32 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M846 600 v40 M862 600 v40 M846 612 h16 M846 628 h16" stroke="#8a9497" stroke-width="5" stroke-linecap="round"/><defs><linearGradient id="${e}pw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ad3da"/><stop offset="1" stop-color="#2f9fac"/></linearGradient></defs></g>`),n.sign&&(a+=`<g ${o("sign")}><rect x="242" y="640" width="12" height="62" fill="#8d7556"/><rect x="346" y="640" width="12" height="62" fill="#8d7556"/><rect x="214" y="578" width="172" height="76" rx="10" fill="#017785"/>${jh(222,586,156,60)}</g>`),n.palms.slice().sort((f,u)=>f-u).forEach(f=>{a+=Tu(Xa[f],610,.95,o("palm"+f))}),n.night){if(a+=`<rect x="-2000" y="-1600" width="5000" height="2600" fill="#06202b" opacity=".42" style="pointer-events:none"/><g style="pointer-events:none"><defs><filter id="${e}gl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="14"/></filter></defs>`,n.floors){if(n.wins.forEach(f=>{let[u,x]=f.split(",").map(Number);if(u>=n.floors||!Fs(n).includes(x))return;let v=Ue+x*Ti,m=be-u*bn-bn/2-(u===0?4:0);a+=`<rect x="${v-40}" y="${m-44}" width="80" height="88" fill="#ffc860" opacity=".55" filter="url(#${e}gl)"/><rect x="${v-26}" y="${m-30}" width="24" height="28" fill="#ffd98a"/><rect x="${v+2}" y="${m-30}" width="24" height="28" fill="#ffd98a"/><rect x="${v-26}" y="${m+2}" width="24" height="28" fill="#ffcf6e"/><rect x="${v+2}" y="${m+2}" width="24" height="28" fill="#ffcf6e"/>`}),n.roof==="pointed"){let f=Ya(n),u=qa(n);a+=`<circle cx="${Ue}" cy="${u-f*.42}" r="13" fill="#ffd98a"/>`}if(n.door!==null){let f=Ue+n.door*Ti;a+=`<circle cx="${f+54}" cy="${be-82}" r="30" fill="#ffd27a" opacity=".6" filter="url(#${e}gl)"/><rect x="${f+47}" y="${be-92}" width="14" height="18" rx="4" fill="#ffe2a0"/><rect x="${f-22}" y="${be-80}" width="44" height="30" rx="14" fill="#ffd98a" opacity=".85"/>`}}n.pool&&(a+=`<rect x="560" y="604" width="316" height="92" rx="30" fill="#6ff0f6" opacity=".55" filter="url(#${e}gl)"/><rect x="566" y="610" width="304" height="80" rx="26" fill="#55dbe6" opacity=".75"/><path d="M590 640 q20 -10 40 0 t40 0 M700 664 q20 -10 40 0 t40 0" stroke="#e8feff" stroke-width="4" fill="none" stroke-linecap="round"/>`),n.sign&&(a+=`<circle cx="300" cy="616" r="70" fill="#ffe7a8" opacity=".35" filter="url(#${e}gl)"/>${jh(222,586,156,60)}`),a+="</g>"}return a}var Qh={wall:'<rect x="8" y="22" width="48" height="34" rx="3" fill="#fff" stroke="#014b54" stroke-width="3"/><path d="M8 33h48M8 44h48M22 22v11M40 22v11M30 33v11M16 44v12M46 44v12" stroke="#b3dde2" stroke-width="2.5"/><circle cx="48" cy="14" r="11" fill="#017785"/><path d="M43 14h10M48 9v10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>',wide:'<rect x="4" y="24" width="56" height="30" rx="3" fill="#fff" stroke="#014b54" stroke-width="3"/><path d="M2 24 L32 8 L62 24z" fill="#017785"/><path d="M14 39h36M14 39l6-5M14 39l6 5M50 39l-6-5M50 39l-6 5" stroke="#017785" stroke-width="3.2" stroke-linecap="round" fill="none"/>',narrow:'<rect x="18" y="24" width="28" height="30" rx="3" fill="#fff" stroke="#014b54" stroke-width="3"/><path d="M14 24 L32 10 L50 24z" fill="#017785"/><path d="M4 39h10l-4-4M4 39l6 4M60 39H50l4-4M50 39l4 4" stroke="#017785" stroke-width="3" stroke-linecap="round" fill="none"/>',pointed:'<path d="M4 46 L32 12 L60 46z" fill="#017785" stroke="#014b54" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="46" width="40" height="10" fill="#fff" stroke="#b3dde2" stroke-width="2"/>',flat:'<rect x="4" y="30" width="56" height="14" rx="2" fill="#017785" stroke="#014b54" stroke-width="3"/><path d="M8 30V18M56 30V18M8 20h48" stroke="#014b54" stroke-width="3"/><rect x="10" y="44" width="44" height="12" fill="#fff" stroke="#b3dde2" stroke-width="2"/>',rounded:'<path d="M4 46 A28 30 0 0 1 60 46z" fill="#017785" stroke="#014b54" stroke-width="3"/><path d="M16 44 A16 16 0 0 1 48 44" stroke="#7cc2ca" stroke-width="3" fill="none"/><rect x="10" y="46" width="44" height="10" fill="#fff" stroke="#b3dde2" stroke-width="2"/>',tiled:'<path d="M2 48 L16 18 H48 L62 48z" fill="#017785" stroke="#014b54" stroke-width="3" stroke-linejoin="round"/><path d="M10 28 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 M6 38 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0" stroke="#014b54" stroke-width="2" fill="none"/>',door:'<rect x="16" y="6" width="32" height="54" rx="15" fill="#014b54"/><rect x="21" y="11" width="22" height="49" rx="11" fill="#017785"/><circle cx="38" cy="38" r="3" fill="#f3e6c8"/>',window:'<rect x="8" y="8" width="48" height="44" rx="4" fill="#0d1517"/><rect x="13" y="13" width="38" height="34" fill="#cfe8ec"/><path d="M32 13v34M13 30h38" stroke="#0d1517" stroke-width="4"/><rect x="4" y="52" width="56" height="7" rx="2" fill="#8a9497"/>',chimney:'<circle cx="40" cy="12" r="6" fill="#d5dadb"/><circle cx="48" cy="5" r="4" fill="#d5dadb"/><rect x="18" y="20" width="26" height="40" fill="#8a9497" stroke="#5d6b6e" stroke-width="3"/><rect x="14" y="16" width="34" height="9" rx="2" fill="#5d6b6e"/>',pool:'<rect x="4" y="16" width="56" height="36" rx="14" fill="#f4f1ea" stroke="#c9c3b6" stroke-width="2"/><rect x="9" y="21" width="46" height="26" rx="10" fill="#3aa7b4"/><path d="M14 32 q6 -4 12 0 t12 0 t12 0" stroke="#fff" stroke-width="3" fill="none"/>',palm:'<path d="M30 60 C 32 44 28 30 36 18" stroke="#a88f6c" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#4f9478"><path d="M36 18 C 26 6 12 10 4 22 C 16 16 26 16 36 18z"/><path d="M36 18 C 46 6 58 8 62 22 C 52 15 44 15 36 18z"/><path d="M36 18 C 34 6 40 0 50 0 C 42 6 40 12 36 18z"/><path d="M36 18 C 22 18 14 28 14 40 C 20 30 28 24 36 18z"/><path d="M36 18 C 50 18 58 28 58 40 C 52 30 44 24 36 18z"/></g>',fence:'<g fill="#fff" stroke="#5d6b6e" stroke-width="2.4"><rect x="2" y="26" width="60" height="7"/><rect x="2" y="44" width="60" height="7"/><path d="M6 60V22l6-8 6 8v38zM24 60V22l6-8 6 8v38zM42 60V22l6-8 6 8v38z"/></g>',sign:'<rect x="14" y="40" width="5" height="22" fill="#8d7556"/><rect x="45" y="40" width="5" height="22" fill="#8d7556"/><rect x="4" y="12" width="56" height="32" rx="6" fill="#017785"/><rect x="8" y="16" width="48" height="24" rx="4" fill="#fff"/><path d="M24 34V22h7a4 4 0 0 1 0 8h-7M30 30l6 4" stroke="#017785" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},Wa=(n,t)=>`<svg viewBox="0 0 64 64" width="${t||52}" height="${t||52}" aria-hidden="true">${yu(Qh[n],nf[["red","blue","green","orange","purple","pink","sky"][Object.keys(Qh).indexOf(n)%7]])}</svg>`,nn={save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" fill-opacity=".18"/><path d="M9.5 11.5l2 2 3.5-4"/></svg>',gal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l4.5-4L12 10v8H3z"/><path d="M12 10l4.5-4L21 10v8h-9"/><path d="M6.5 18v-3h2v3M15.5 18v-3h2v3"/></svg>',plot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="8.5" r="1.6"/></svg>',house:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><rect x="10" y="13" width="4" height="7"/></svg>',yard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 21c0-5 0-9 2-13"/><path d="M12 8C10 4 6 4 3 7c3-1 6-1 9 1zM12 8c2-4 6-4 9-1-3-1-6-1-9 1zM12 8c-3 0-6 3-6 6 2-3 4-4 6-6zM12 8c3 0 6 3 6 6-2-3-4-4-6-6z"/><path d="M3 21h18"/></svg>',paint:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="15" height="7" rx="2"/><path d="M18 6.5h2.5V12l-8 1.5V16"/><rect x="10.5" y="16" width="4" height="5.5" rx="1"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path class="lid" d="M9 7V4.5h6V7"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/></svg>',ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',no:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'},Ru=`
  .bh-wrap{position:relative;border-radius:22px;overflow:hidden;background:#d9eef0;box-shadow:inset 0 0 0 2px #d9eef0}
  .bh-wrap svg.bh-scene{display:block;width:100%;height:100%}
  .bh-ovb{position:absolute;z-index:3;width:76px;height:76px;border-radius:24px;border:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font:800 12px Manrope,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.18)}
  .bh-ovb svg{width:34px;height:34px}
  .bh-night{top:10px;right:10px;background:#0d1517;color:#fdf6dc}.bh-night.n{background:#fff8e4;color:#b07d12}
  .bh-trash{left:10px;top:10px;background:rgba(255,255,255,.88);color:#3c4a4d;transition:transform .15s,background .15s}
  .bh-trash.hot{transform:scale(1.18);background:#fff;color:#c0392b}.bh-trash.hot .lid{transform:translate(-2px,-3px) rotate(-14deg);transform-origin:9px 7px}
  .bh-trash.show{box-shadow:0 0 0 4px #017785}
  .bh-tray{margin-top:10px}
  .bh-tabs{display:flex;gap:6px;margin-bottom:8px}
  .bh-tab{flex:1;min-height:72px;min-width:72px;border:0;border-radius:18px;background:#eef7f8;color:#014b54;display:flex;align-items:center;justify-content:center;gap:8px;font:800 14px Manrope,sans-serif;cursor:pointer;box-shadow:0 2px 0 #b3dde2}
  .bh-tab svg{width:30px;height:30px}.bh-tab.on{background:#017785;color:#fff;box-shadow:0 2px 0 #014b54}
  .bh-narrow .bh-tab{flex-direction:column;gap:1px;font-size:12px}
  .bh-strip{display:flex;gap:8px;overflow:hidden;position:relative;padding:2px 2px 6px}
  .bh-it{flex:1 1 0;min-width:80px;max-width:150px;min-height:96px;border:0;border-radius:18px;background:#fff;box-shadow:0 0 0 2px #d9eef0,0 3px 0 #d9eef0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:800 12px Manrope,sans-serif;color:#014b54;cursor:pointer;padding:4px}
  .bh-it:active{transform:translateY(2px)}
  .bh-it.plot{max-width:none;padding:6px}.bh-it.plot svg{width:100%;height:64px;border-radius:12px}
  .bh-it.sw i{display:block;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 3px rgba(13,21,23,.18)}
  .bh-it.sw.on{box-shadow:0 0 0 4px #017785,0 3px 0 #d9eef0}.bh-it.sw.on i{box-shadow:inset 0 0 0 3px rgba(13,21,23,.18),0 0 0 4px #fff,0 0 0 7px #0d1517}
  .bh-it.on{box-shadow:0 0 0 4px #017785}
  .bh-it.hint{animation:bhHint 1.1s ease-in-out infinite}
  @keyframes bhHint{50%{transform:translateY(-6px);box-shadow:0 0 0 4px #017785,0 8px 16px rgba(1,119,133,.35)}}
  .bh-narrow .bh-it{flex:0 0 84px;min-width:84px;min-height:84px}.bh-narrow .bh-it svg{width:44px;height:44px}.bh-narrow .bh-it.plot{flex:0 0 130px}
  .bh-ghost{position:fixed;left:0;top:0;z-index:999;pointer-events:none;width:84px;height:84px;border-radius:22px;background:rgba(255,255,255,.92);box-shadow:0 10px 26px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;transition:opacity .2s}
  .bh-ghost svg{width:64px;height:64px}
  .bh-pop{animation:bhPop .45s cubic-bezier(.3,1.6,.5,1);transform-box:fill-box;transform-origin:50% 100%}
  @keyframes bhPop{0%{transform:scale(.4)}100%{transform:scale(1)}}
  .bh-lot{animation:bhLot 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
  @keyframes bhLot{50%{transform:scale(1.04)}}
  .bh-smoke circle{animation:bhSm 3s linear infinite;transform-box:fill-box}.bh-smoke circle:nth-child(2){animation-delay:-1s}.bh-smoke circle:nth-child(3){animation-delay:-2s}
  @keyframes bhSm{0%{transform:translate(0,30px) scale(.5);opacity:0}30%{opacity:.8}100%{transform:translate(18px,-40px) scale(1.3);opacity:0}}
  .bh-paint [data-p]{cursor:crosshair}
  .bh-full{position:absolute;inset:0;z-index:15;background:rgba(1,75,84,.6);border-radius:22px;display:flex;align-items:center;justify-content:center;padding:14px}
  .bh-panel{background:#fff;border-radius:26px;padding:16px;width:100%;max-width:720px;max-height:100%;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.25)}
  .bh-panel h3 .bh-x{flex:none}.bh-narrow .bh-panel h3{font-size:22px}.bh-narrow .bh-panel h3>svg{display:none}.bh-narrow .bh-panel{padding:12px}.bh-narrow .bh-gal{gap:10px}.bh-narrow .bh-gc .del{width:72px;height:72px;right:-12px;top:-12px;background:none;box-shadow:none}.bh-narrow .bh-gc .del::before{content:'';position:absolute;inset:12px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2)}.bh-narrow .bh-gc .del svg{position:relative;width:26px;height:26px}.bh-narrow .bh-gc .cf{gap:6px}.bh-narrow .bh-gc .cf .bh-cfb{width:64px;height:64px}.bh-panel h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;color:#014b54;margin:0 0 12px;display:flex;align-items:center;gap:10px}
  .bh-panel h3 .sp{flex:1}
  .bh-x{width:72px;height:72px;border-radius:22px;border:0;background:#eef7f8;color:#014b54;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;font:800 12px Manrope,sans-serif;cursor:pointer}
  .bh-x svg{width:30px;height:30px}
  .bh-plots{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .bh-pl{border:0;border-radius:20px;background:#eef7f8;padding:8px;cursor:pointer;font:800 16px Manrope,sans-serif;color:#014b54;display:flex;flex-direction:column;gap:6px;align-items:stretch}
  .bh-pl svg{width:100%;aspect-ratio:1.6;border-radius:14px;display:block}
  .bh-pl:active{transform:scale(.97)}
  .bh-gal{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .bh-narrow .bh-gal{grid-template-columns:1fr 1fr}
  .bh-gc{position:relative;border-radius:18px;background:#eef7f8;padding:6px;min-height:80px}
  .bh-gc .th{display:block;width:100%;border:0;padding:0;background:none;cursor:pointer;border-radius:14px;overflow:hidden}
  .bh-gc .th svg{display:block;width:100%;aspect-ratio:920/626}
  .bh-gc .del{position:absolute;right:-6px;top:-6px;width:72px;height:72px;border-radius:50%;border:0;background:#fff;color:#3c4a4d;box-shadow:0 3px 10px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;cursor:pointer}
  .bh-gc .del svg{width:32px;height:32px}
  .bh-gc .cf{position:absolute;inset:0;border-radius:18px;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;gap:12px}
  .bh-cfb{width:76px;height:76px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.15)}
  .bh-cfb svg{width:38px;height:38px}.bh-cfb.y{background:#017785;color:#fff}.bh-cfb.r{background:#c0392b;color:#fff}.bh-cfb.n{background:#eef7f8;color:#014b54}
  .bh-new{border:3px dashed #7cc2ca;background:#fff;border-radius:18px;color:#017785;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:800 14px Manrope,sans-serif;cursor:pointer;min-height:110px}
  .bh-new svg{width:40px;height:40px}
  .bh-rep{display:flex;align-items:center;justify-content:center;gap:12px;margin:6px 0 16px}
  .bh-rep .t{width:42%;border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px #d9eef0}.bh-rep .t svg{display:block;width:100%;aspect-ratio:920/626}
  .bh-rep>svg{width:40px;height:40px;color:#017785;flex:none}
  .bh-btns{display:flex;justify-content:center;gap:24px}
  .bh-fly{position:fixed;z-index:999;pointer-events:none;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.3);transition:all .7s cubic-bezier(.5,0,.3,1)}
  .bh-fly svg{display:block;width:100%;height:100%}
  .bh-toast{position:absolute;left:50%;top:40%;z-index:6;transform:translate(-50%,-50%) scale(.6);opacity:0;background:#017785;color:#fff;width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:all .3s;pointer-events:none}
  .bh-toast svg{width:54px;height:54px}.bh-toast.on{opacity:1;transform:translate(-50%,-50%) scale(1)}`;function hf(n,t,e,i){let s="bh",r=e.root,o=Ns("beach"),a=null,l="house",c=null,h="",d="",f=!1,u=document.createElement("style");u.textContent=Ru+(gi?Su:""),n.appendChild(u);let x=document.createElement("div");x.innerHTML=`<div class="bh-wrap"><svg class="bh-scene" xmlns="http://www.w3.org/2000/svg"></svg><button class="bh-ovb bh-night" aria-label="Day or night"></button><button class="bh-ovb bh-trash" aria-label="Trash">${nn.trash}<span>Trash</span></button><div class="bh-toast">${nn.ok}</div></div>
  <div class="bh-tray"><div class="bh-tabs"></div><div class="bh-strip"></div></div>`,r.appendChild(x);let v=x.querySelector(".bh-wrap"),m=x.querySelector("svg.bh-scene"),p=x.querySelector(".bh-night"),A=x.querySelector(".bh-trash"),S=x.querySelector(".bh-toast"),b=x.querySelector(".bh-tabs"),B=x.querySelector(".bh-strip"),I=e.button({k:"save",icon:nn.save,label:"Save",on:()=>ut()}),U=e.button({k:"gal",icon:nn.gal,label:"My houses",on:()=>Bt()}),D=[0,40,1e3,680],E=!1,M=()=>{if(E){let L=document.querySelector("header.top"),V=L&&getComputedStyle(L).position==="sticky"?L.offsetHeight:0,tt=r.getBoundingClientRect().top+window.scrollY;window.scrollTo(0,Math.max(0,tt-V-8))}};function P(){let L=r.clientWidth||360;r.classList.toggle("bh-narrow",L<600);let V=v.getBoundingClientRect().top+window.scrollY,tt=x.querySelector(".bh-tray").offsetHeight,et=document.querySelector(".tabbar"),Rt=et&&getComputedStyle(et).display!=="none"?et.offsetHeight:0,Ct=Math.round(window.innerHeight-Rt-V-tt-16);E=!1;let fe=document.querySelector("header.top"),N=fe&&getComputedStyle(fe).position==="sticky"?fe.offsetHeight:0;if(Ct<300){let gt=r.getBoundingClientRect().top+window.scrollY;Ct=Math.round(window.innerHeight-Rt-N-(V-gt)-8-tt-14),E=!0}Ct=Math.max(200,Math.min(Ct,900,Math.round(L*(L<600?1.02:1.25)))),v.style.height=Ct+"px";let Ut=L/Ct,st=1e3/680;if(Ut<st){let gt=Math.max(880,Math.min(1e3,Ut*900)),Lt=gt/Ut;D=[500-gt/2,720-Lt,gt,Lt]}else{let gt=680*Ut;D=[500-gt/2,40,gt,680]}m.setAttribute("viewBox",D.map(gt=>gt.toFixed(1)).join(" "))}function Y(){m.innerHTML=yo(o,{u:"bhL",live:!0,pop:h,hide:d}),h="",p.classList.toggle("n",o.night),p.innerHTML=o.night?nn.sun+"<span>Day</span>":nn.moon+"<span>Night</span>",v.classList.toggle("bh-paint",!!c);let L=B.querySelector("[data-a=wide]");L&&(L.innerHTML=Wa(o.wide?"narrow":"wide")+`<span>${o.wide?"Smaller":"Wider"}</span>`)}let X=()=>{let L=[],V=tt=>[1,0,2][Math.abs(tt)];for(let tt=0;tt<o.floors;tt++)for(let et of Fs(o)){let Rt=tt+","+et;!o.wins.includes(Rt)&&!(tt===0&&o.door===et)&&L.push(Rt)}return L.sort((tt,et)=>{let[Rt,Ct]=tt.split(",").map(Number),[fe,N]=et.split(",").map(Number);return V(Ct)-V(N)||Rt-fe||Ct-N})},nt=L=>{let[V,tt]=L.split(",").map(Number);return[Ue+tt*Ti,be-V*bn-bn/2]},pt=(L,V,tt,et)=>L.slice().sort((Rt,Ct)=>{let[fe,N]=et(Rt),[Ut,st]=et(Ct);return Math.hypot(fe-V,N-tt)-Math.hypot(Ut-V,st-tt)})[0];function lt(){return o.floors?!1:(o.floors=1,!0)}function mt(L,V){let tt=!0,et=L;if(L==="wall")o.floors<3?(o.floors++,o.col.floor[o.floors-1]=o.col.floor[o.floors-2]||o.col.floor[0],et="floor"+(o.floors-1)):tt=!1;else if(L==="wide")o.wide=!o.wide,o.wide||(o.wins=o.wins.filter(Rt=>Math.abs(+Rt.split(",")[1])<2),o.door!==null&&Math.abs(o.door)>1&&(o.door=Math.sign(o.door),o.wins=o.wins.filter(Rt=>Rt!=="0,"+o.door))),o.floors||(o.floors=1),et="floor0";else if(["pointed","flat","rounded","tiled"].includes(L))lt(),o.roof=L,et="roof";else if(L==="door"){let Rt=lt();if(o.door!==null&&!V)tt=Rt;else{let Ct=Fs(o),fe;V?fe=pt(Ct,V[0],V[1],N=>[Ue+N*Ti,be-50]):fe=Ct.slice().sort((N,Ut)=>Math.abs(N)-Math.abs(Ut)).find(N=>!o.wins.includes("0,"+N)),fe===void 0&&(fe=0),o.wins=o.wins.filter(N=>N!=="0,"+fe),o.door=fe}et="door"}else if(L==="window"){lt();let Rt=X();if(!Rt.length&&o.floors<3&&!V&&(o.floors++,o.col.floor[o.floors-1]=o.col.floor[o.floors-2],Rt=X()),!Rt.length)tt=!1;else{let Ct=V?pt(Rt,V[0],V[1],nt):Rt[0];o.wins.push(Ct),et="w"+Ct}}else if(L==="chimney")lt(),o.chimney&&(tt=!1),o.chimney=!0;else if(L==="pool")o.pool&&(tt=!1),o.pool=!0;else if(L==="fence")o.fence&&(tt=!1),o.fence=!0;else if(L==="sign")o.sign&&(tt=!1),o.sign=!0;else if(L==="palm"){let Rt=[0,3,1,2].filter(Ct=>!o.palms.includes(Ct));if(!Rt.length)tt=!1;else{let Ct=V?pt(Rt,V[0],V[1],fe=>[Xa[fe],520]):Rt[0];o.palms.push(Ct),et="palm"+Ct}}return tt?(h=et,e.sfx(L==="pool"?"splash":"snap"),f||(f=!0,B.querySelectorAll(".hint").forEach(Rt=>Rt.classList.remove("hint")))):e.sfx("thud"),Y(),tt}function it(L){L.startsWith("floor")?o.floors>0&&(o.floors--,o.wins=o.wins.filter(V=>+V.split(",")[0]<o.floors),o.floors||(o.door=null,o.roof=null,o.chimney=!1,o.wins=[])):L==="roof"?o.roof=null:L==="door"?o.door=null:L==="chimney"?o.chimney=!1:L==="pool"?o.pool=!1:L==="fence"?o.fence=!1:L==="sign"?o.sign=!1:L.startsWith("palm")?o.palms=o.palms.filter(V=>V!==+L.slice(4)):L.startsWith("w")&&(o.wins=o.wins.filter(V=>V!==L.slice(1))),e.sfx("whoosh"),Y()}function It(L,V){if(L.startsWith("w")){let tt=L.slice(1);o.wins=o.wins.filter(Ct=>Ct!==tt);let et=X(),Rt=pt(et,V[0],V[1],nt)||tt;o.wins.push(Rt),h="w"+Rt}else if(L==="door"){let tt=pt(Fs(o),V[0],V[1],et=>[Ue+et*Ti,be-50]);o.wins=o.wins.filter(et=>et!=="0,"+tt),o.door=tt,h="door"}else if(L.startsWith("palm")){let tt=+L.slice(4),et=[0,1,2,3].filter(Ct=>Ct===tt||!o.palms.includes(Ct)),Rt=pt(et,V[0],V[1],Ct=>[Xa[Ct],520]);o.palms=o.palms.filter(Ct=>Ct!==tt),o.palms.push(Rt),h="palm"+Rt}else h=L;e.sfx("snap"),Y()}function Nt(L,V){if(L.startsWith("floor"))o.col.floor[+L.slice(5)]=V;else if(L==="roof")o.col.roof=V;else if(L==="door")o.col.door=V;else if(L.startsWith("w"))o.col.trim=V;else if(L==="chimney")o.col.chimney=V;else if(L==="fence")o.col.fence=V;else return!1;return h=L.startsWith("w")?"":L,e.sfx("pop"),Y(),!0}let J=[["plot",nn.plot,"Plot"],["house",nn.house,"House"],["yard",nn.yard,"Yard"],["paint",nn.paint,"Paint"]],K={house:[["wall","Wall"],["wide","Wider"],["pointed","Pointed"],["flat","Flat"],["rounded","Round"],["tiled","Tiles"],["door","Door"],["window","Window"],["chimney","Chimney"]],yard:[["pool","Pool"],["palm","Palm tree"],["fence","Fence"],["sign","Sign"]]};function Wt(L){return`<svg viewBox="0 280 1000 440" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${cf(L,!1,"pm"+L)}</svg>`}function W(L){l=L,c=L==="paint"?c:null,b.querySelectorAll(".bh-tab").forEach(tt=>tt.classList.toggle("on",tt.dataset.t===L));let V="";L==="plot"?V=Object.entries(Jh).map(([tt,et])=>`<button class="bh-it plot${o.plot===tt?" on":""}" data-plot="${tt}">${Wt(tt)}<span>${et}</span></button>`).join(""):L==="paint"?V=af.map(([tt,et])=>`<button class="bh-it sw${c===tt?" on":""}" data-sw="${tt}" aria-label="${et}"><i style="background:${tt}"></i><span>${et}</span></button>`).join(""):V=K[L].map(([tt,et])=>`<button class="bh-it${!f&&tt==="wall"?" hint":""}" data-a="${tt}">${Wa(tt)}<span>${et}</span></button>`).join(""),B.innerHTML=V,B.scrollLeft=0,Y()}b.innerHTML=J.map(([L,V,tt])=>`<button class="bh-tab" data-t="${L}">${V}<span>${tt}</span></button>`).join(""),b.addEventListener("click",L=>{let V=L.target.closest(".bh-tab");V&&(e.sfx("click"),W(V.dataset.t))}),p.addEventListener("click",()=>{o.night=!o.night,e.sfx(o.night?"chime":"whoosh"),Y()});let Q=null,At=document.createElement("div");At.className="bh-ghost",At.style.display="none",document.body.appendChild(At);let St=(L,V)=>{let tt=m.getScreenCTM();if(!tt)return[500,400];let et=m.createSVGPoint();et.x=L,et.y=V;let Rt=et.matrixTransform(tt.inverse());return[Rt.x,Rt.y]},Ft=(L,V,tt,et)=>{let Rt=L.getBoundingClientRect();return et=et||0,V>=Rt.left-et&&V<=Rt.right+et&&tt>=Rt.top-et&&tt<=Rt.bottom+et},ne=L=>L.startsWith("floor")?"wall":L.startsWith("w")?"window":L.startsWith("palm")?"palm":L==="roof"?o.roof||"pointed":L;function zt(L,V,tt){At.innerHTML=Wa(L,64),At.style.display="flex",At.style.opacity=1,ie(V,tt)}function ie(L,V){At.style.transform=`translate(${L-42}px,${V-60}px) scale(1.05)`,Q&&Q.mode==="part"&&A.classList.toggle("hot",Ft(A,L,V,24))}function H(L){window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",C),window.removeEventListener("pointercancel",C),At.style.display="none",A.classList.remove("hot","show")}function ft(L){if(!Q||L.pointerId!==Q.id)return;let V=L.clientX-Q.x0,tt=L.clientY-Q.y0;if(Q.mode==="pending"){if(Math.hypot(V,tt)<10)return;if(Q.src==="tray")B.scrollWidth>B.clientWidth+4&&Math.abs(V)>Math.abs(tt)*1.2?(Q.mode="scroll",Q.sl=B.scrollLeft):Q.kind?(Q.mode="item",zt(Q.kind==="wide"?o.wide?"narrow":"wide":Q.kind,L.clientX,L.clientY)):(Q.mode="scroll",Q.sl=B.scrollLeft);else if(Q.src==="part"){if(c||Q.part==="lot"){Q.mode="none";return}Q.mode="part",d=Q.part,Y(),A.classList.add("show"),zt(ne(Q.part),L.clientX,L.clientY),e.sfx("click")}else Q.mode="none"}Q.mode==="scroll"?B.scrollLeft=Q.sl-V:(Q.mode==="item"||Q.mode==="part")&&ie(L.clientX,L.clientY)}function C(L){if(!Q||L.pointerId!==Q.id)return;let V=Q;Q=null,H(L);let tt=L.clientX,et=L.clientY;if(V.mode==="pending"&&L.type==="pointerup"){V.src==="tray"?V.kind?mt(V.kind):V.plot?(o.plot=V.plot,e.sfx("pop"),W("plot")):V.sw&&(c=c===V.sw?null:V.sw,e.sfx("click"),W("paint")):V.src==="part"?V.part==="lot"?mt("wall"):c?Nt(V.part,c):(h=V.part,e.sfx("pop"),Y()):V.src==="scene"&&c&&e.sfx("click");return}V.mode==="item"?Ft(v,tt,et)?mt(V.kind,St(tt,et)):e.sfx("click"):V.mode==="part"&&(d="",Ft(A,tt,et,24)?it(V.part):Ft(v,tt,et)?It(V.part,St(tt,et)):(h=V.part,Y()))}function Dt(L,V){if(!Q){Q=Object.assign({id:L.pointerId,x0:L.clientX,y0:L.clientY,mode:"pending"},V);try{L.target.setPointerCapture&&L.target.releasePointerCapture&&L.target.releasePointerCapture(L.pointerId)}catch{}window.addEventListener("pointermove",ft),window.addEventListener("pointerup",C),window.addEventListener("pointercancel",C)}}B.addEventListener("pointerdown",L=>{let V=L.target.closest(".bh-it");L.preventDefault(),Dt(L,{src:"tray",kind:V&&V.dataset.a,plot:V&&V.dataset.plot,sw:V&&V.dataset.sw})}),m.addEventListener("pointerdown",L=>{L.preventDefault();let V=L.target.closest("[data-p]");V?Dt(L,{src:"part",part:V.dataset.p}):Dt(L,{src:"scene"})});let dt=L=>{L.cancelable&&L.preventDefault()};r.addEventListener("touchmove",dt,{passive:!1});let vt=()=>{try{let L=JSON.parse(localStorage.getItem(Yh)||"[]");return Array.isArray(L)?L:[]}catch{return[]}},yt=L=>{try{return localStorage.setItem(Yh,JSON.stringify(L)),!0}catch{return!1}},Ot=L=>JSON.parse(JSON.stringify(L)),Et=0,R=L=>`<svg viewBox="40 100 920 626" xmlns="http://www.w3.org/2000/svg">${yo(L,{u:"bhT"+Et++})}</svg>`,y=null,z=()=>{y&&(y.remove(),y=null)};function ct(L){return z(),y=document.createElement("div"),y.className="bh-full",y.innerHTML=`<div class="bh-panel">${L}</div>`,r.appendChild(y),y.addEventListener("pointerdown",V=>V.stopPropagation()),y}function xt(){let L=v.getBoundingClientRect(),V=U.getBoundingClientRect(),tt=document.createElement("div");tt.className="bh-fly",tt.innerHTML=R(o);let et=Math.min(260,L.width*.5);Object.assign(tt.style,{left:L.left+L.width/2-et/2+"px",top:L.top+L.height/2-et*.34+"px",width:et+"px",height:et*.68+"px"}),document.body.appendChild(tt),requestAnimationFrame(()=>requestAnimationFrame(()=>Object.assign(tt.style,{left:V.left+"px",top:V.top+"px",width:V.width+"px",height:V.height*.68+"px",opacity:.3}))),setTimeout(()=>tt.remove(),800),S.classList.add("on"),setTimeout(()=>S.classList.remove("on"),900)}function ut(L){if(!o.floors)return e.sfx("thud"),mt("wall"),"empty";let V=vt(),tt=a?V.findIndex(et=>et.id===a):-1;return tt>=0?(V[tt].house=Ot(o),V[tt].t=Date.now(),yt(V),e.sfx("chime"),xt(),"updated"):V.length>=Zh&&!L?(Qt(),"ask"):(V.length>=Zh&&(V.sort((et,Rt)=>et.c-Rt.c),V.shift()),a="h"+Date.now().toString(36)+Math.floor(Math.random()*1e4),V.push({id:a,c:Date.now(),t:Date.now(),house:Ot(o)}),yt(V),e.sfx("chime"),xt(),"saved")}function Qt(){let V=vt().sort((et,Rt)=>et.c-Rt.c)[0],tt=ct(`<div class="bh-rep"><div class="t">${R(V.house)}</div>${nn.arrow}<div class="t">${R(o)}</div></div><div class="bh-btns"><button class="bh-cfb n" data-k="no" aria-label="Keep it">${nn.no}</button><button class="bh-cfb y" data-k="yes" aria-label="Swap it">${nn.ok}</button></div>`);tt.querySelector("[data-k=no]").onclick=()=>{e.sfx("click"),z()},tt.querySelector("[data-k=yes]").onclick=()=>{z(),ut(!0)}}function Bt(){let L=vt().sort((tt,et)=>tt.c-et.c),V=ct(`<h3>${nn.gal.replace("<svg",'<svg width="34" height="34" style="color:#017785"')}<span>My houses</span><span class="sp"></span><button class="bh-x" data-k="new" aria-label="New house">${nn.plus}<span>New</span></button><button class="bh-x" data-k="x" aria-label="Back">${nn.back}<span>Back</span></button></h3><div class="bh-gal">${L.map(tt=>`<div class="bh-gc" data-id="${tt.id}"><button class="th" aria-label="Open house">${R(tt.house)}</button><button class="del" aria-label="Delete">${nn.trash}</button></div>`).join("")}</div>`);V.querySelector("[data-k=x]").onclick=()=>{e.sfx("click"),z()},V.querySelector("[data-k=new]").onclick=()=>{e.sfx("pop"),z(),pe()},V.querySelectorAll(".bh-gc").forEach(tt=>{let et=tt.dataset.id;tt.querySelector(".th").onclick=()=>{let Rt=vt().find(Ct=>Ct.id===et);Rt&&(o=Object.assign(Ns(),Ot(Rt.house)),a=et,e.sfx("chime"),z(),W("house"))},tt.querySelector(".del").onclick=()=>{e.sfx("click");let Rt=document.createElement("div");Rt.className="cf",Rt.innerHTML=`<button class="bh-cfb n" aria-label="Keep">${nn.no}</button><button class="bh-cfb r" aria-label="Delete">${nn.trash}</button>`,tt.appendChild(Rt),Rt.children[0].onclick=()=>{e.sfx("click"),Rt.remove()},Rt.children[1].onclick=()=>{yt(vt().filter(Ct=>Ct.id!==et)),a===et&&(a=null),e.sfx("whoosh"),tt.remove()}}})}function Ht(L){let V=ct(`<h3><span>Pick a spot</span><span class="sp"></span>${L?"":`<button class="bh-x" data-k="x" aria-label="Back">${nn.back}<span>Back</span></button>`}</h3><div class="bh-plots">${Object.entries(Jh).map(([et,Rt])=>`<button class="bh-pl" data-plot="${et}">${Wt(et)}<span>${Rt}</span></button>`).join("")}</div>`),tt=V.querySelector("[data-k=x]");tt&&(tt.onclick=()=>{e.sfx("click"),z()}),V.querySelectorAll(".bh-pl").forEach(et=>et.onclick=()=>{o.plot=et.dataset.plot,e.sfx("pop"),z(),W("house")})}function pe(){o=Ns(o.plot),a=null,f=!1,W("house"),Ht(!1)}let Tt=new ResizeObserver(()=>P());return Tt.observe(r),window.addEventListener("resize",P),W("house"),P(),Y(),i.onStart=()=>{P(),M(),Ht(!0)},n._buildhouse={get state(){return{H:o,curId:a,tab:l,brush:c,saved:vt()}},place:mt,removePart:it,movePart:It,paintPart:Nt,save:ut,openGallery:Bt,pickPlot:Ht,newHouse:pe,setTab:W,layout:P,fit:M,setNight:L=>{o.night=!!L,Y()},setPlot:L=>{o.plot=L,Y()},setBrush:L=>{W("paint"),c=L,W("paint")},load:L=>{let V=vt().find(tt=>tt.id===L);V&&(o=Object.assign(Ns(),Ot(V.house)),a=L,Y())},closeFull:z,svg:()=>m},{destroy(){Tt.disconnect(),window.removeEventListener("resize",P),r.removeEventListener("touchmove",dt),At.remove(),H()}}}var mi=["#f1d3b8","#d7a983","#9c6b4a","#6b4a33"],F=(n,t,e,i,s,r,o)=>`<rect x="${n}" y="${t}" width="${e}" height="${i}"${r?` rx="${r}"`:""} fill="${s}"${o?" "+o:""}/>`,Pt=(n,t,e,i,s)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${i}"${s?" "+s:""}/>`,we=(n,t,e,i,s,r)=>`<ellipse cx="${n}" cy="${t}" rx="${e}" ry="${i}" fill="${s}"${r?" "+r:""}/>`,Yt=(n,t,e)=>`<path d="${n}" fill="${t}"${e?" "+e:""}/>`,vn="#c8a97e",Pe="#a8865c",ve="#017785",Ze="#014b54",gn="#b3dde2",sn="#d9eef0",ce="#0d1517",le="#8a9497",de="#d5dadb",Pn="#ecdcb8",Kh=(n,t,e)=>`<circle class="onv" cx="${n}" cy="${t}" r="${e}" fill="#ffd98a" opacity=".45" filter="url(#dhGl)"/>`;function as(n){let t=n.h,e=t*.14,i=-t+e,s=t*.3;return`<g class="bd2">${n.long?Yt(`M${-e*1.1} ${i} q0 ${e*2.6} ${e*.3} ${e*2.6} h${e*1.6} q${e*.3} 0 ${e*.3} ${-e*2.6}z`,n.hair):""}
  ${F(-s*.42,-t*.36,s*.34,t*.36,n.bot,4)}${F(s*.08,-t*.36,s*.34,t*.36,n.bot,4)}${F(-s*.48,-t*.37,s*.44,5,ce,2)}${F(s*.04,-t*.37,s*.44,0,ce)}
  ${F(-s/2,-t*.72,s,t*.4,n.top,s*.25)}<g class="arm">${F(s*.38,-t*.7,s*.24,t*.32,n.top,6)}${Pt(s*.5,-t*.38,s*.14,n.sk)}</g>${F(-s*.62,-t*.7,s*.24,t*.32,n.top,6)}${Pt(-s*.5,-t*.38,s*.14,n.sk)}
  ${Pt(0,i,e,n.sk)}${Yt(`M${-e} ${i} a${e} ${e} 0 0 1 ${e*2} 0 q${-e*.4} ${-e*.5} ${-e} ${-e*.4} q${-e*.6} ${-e*.05} ${-e} ${e*.4}z`,n.hair)}${n.bun?Pt(0,i-e*1.05,e*.45,n.hair):""}
  ${Pt(-e*.38,i+e*.05,e*.12,ce)}${Pt(e*.38,i+e*.05,e*.12,ce)}<path d="M${-e*.35} ${i+e*.45} q${e*.35} ${e*.3} ${e*.7} 0" stroke="${ce}" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${n.glasses?`<g fill="none" stroke="${ce}" stroke-width="2">${Pt(-e*.38,i+e*.05,e*.3,"none",`stroke="${ce}"`)}${Pt(e*.38,i+e*.05,e*.3,"none",`stroke="${ce}"`)}</g>`:""}${n.beard?Yt(`M${-e*.8} ${i+e*.3} q${e*.8} ${e*1.3} ${e*1.6} 0 q${-e*.8} ${e*.4} ${-e*1.6} 0z`,n.hair):""}</g>`}var Cu=[["sofa","living","Sofa",170,74,"big",.52,"bounce",()=>F(-85,-58,170,34,ve,14)+F(-78,-40,156,22,Ze,6)+F(-88,-46,22,42,Ze,9)+F(66,-46,22,42,Ze,9)+F(-74,-40,70,18,ve,6)+F(4,-40,70,18,ve,6)+F(-80,-6,8,6,Pe)+F(72,-6,8,6,Pe)+Pt(-50,-48,9,sn)+Pt(50,-48,9,sn)],["armchair","living","Armchair",84,70,"big",.5,"bounce",()=>F(-36,-64,72,34,gn,14)+F(-30,-36,60,22,sn,6)+F(-42,-44,18,40,ve,8)+F(24,-44,18,40,ve,8)+F(-36,-6,7,6,Pe)+F(29,-6,7,6,Pe)],["coffeetbl","living","Coffee table",110,34,"big",1,"bounce",()=>F(-55,-34,110,10,vn,4)+F(-48,-24,8,24,Pe)+F(40,-24,8,24,Pe)+F(-40,-16,80,4,Pe)],["tv","living","TV",110,96,"big",0,"tv",()=>F(-50,-32,100,32,vn,4)+F(-40,-24,32,14,Pe,3)+F(8,-24,32,14,Pe,3)+F(-6,-40,12,8,ce)+F(-55,-96,110,60,ce,6)+`<rect class="dh-scr" x="-49" y="-90" width="98" height="48" rx="3" fill="#25343a"/><g class="onv">${Yt("M-40 -48 l20 -22 l14 14 l10 -10 l22 18z","#e9f6f7")}${Pt(28,-76,7,"#fff6dc")}</g>`],["floorlamp","living","Lamp",46,150,"big",0,"lamp",()=>Kh(0,-132,60)+we(0,-2,18,5,le)+F(-3,-122,6,120,le)+Yt("M-22 -116 L-14 -150 H14 L22 -116z","#fff",`stroke="${de}" stroke-width="2"`)+'<path class="onv" d="M-22 -116 L-14 -150 H14 L22 -116z" fill="#ffe7a8"/>'],["rug","living","Rug",180,16,"flat",0,"bounce",()=>we(0,-6,90,12,gn)+we(0,-6,74,8,sn)+we(0,-6,50,5,gn)],["bookshelf","living","Books",90,140,"big",1,"bounce",()=>F(-45,-140,90,140,Pe,4)+F(-39,-134,78,128,vn)+[-134,-92,-50].map(n=>F(-39,n+38,78,5,Pe)+[0,1,2,3,4,5].map(t=>F(-36+t*12,n+8+t%3*3,10,30-t%3*3,[ve,ce,sn,Ze,Pn,le][(t+n)%6<0?(t+6+n%6)%6:(t+n)%6],2)).join("")).join("")],["bigplant","living","Plant",60,100,"big",0,"sway",()=>`<g class="sw">${Yt("M0 -40 C -40 -60 -30 -96 -6 -100 C -14 -80 -10 -60 0 -40z","#4f9478")}${Yt("M0 -40 C 40 -64 34 -98 10 -100 C 14 -80 10 -60 0 -40z","#3f8166")}${Yt("M0 -40 C -30 -40 -40 -66 -30 -80 C -22 -64 -12 -52 0 -40z","#5ea586")}${Yt("M0 -40 C 30 -40 40 -62 32 -78 C 22 -62 12 -52 0 -40z","#5ea586")}</g>`+Yt("M-22 -42 H22 L16 0 H-16z","#fff",`stroke="${de}" stroke-width="2"`)+F(-24,-46,48,8,sn,3)],["fireplace","living","Fireplace",120,110,"big",1,"fire",()=>F(-60,-110,120,14,de,3)+F(-52,-96,104,96,"#fff",0,`stroke="${de}" stroke-width="3"`)+Yt("M-34 0 V-56 A34 30 0 0 1 34 -56 V0z","#2b3437")+`<g class="onv fl2">${Yt("M-18 -4 C -24 -26 -8 -30 -10 -50 C 4 -38 12 -30 6 -4z","#f2a93b")}${Yt("M2 -4 C -2 -20 10 -26 12 -40 C 22 -26 22 -14 16 -4z","#f6c76a")}</g>`+F(-26,-8,52,8,Pe,3)],["frame","living","Picture",70,56,"wall",0,"bounce",()=>F(-35,-56,70,56,vn,4)+F(-29,-50,58,44,"#e9f6f7")+Yt("M-29 -6 L-12 -26 L0 -14 L12 -30 L29 -6z",ve)+Pt(16,-40,5,"#fff6dc")],["clock","living","Clock",50,50,"wall",0,"clock",()=>Pt(0,-25,25,Ze)+Pt(0,-25,20,"#fff")+`<g class="hand">${F(-1.5,-42,3,17,ce,1)}</g>`+F(-1.5,-27,12,3,ce,1)+Pt(0,-25,3,ce)],["radio","living","Music",56,40,"small",1,"music",()=>F(-28,-38,56,36,ve,8)+Pt(-12,-20,10,Ze)+Pt(-12,-20,5,ce)+F(4,-30,18,6,sn,2)+F(4,-20,18,4,sn,2)+F(-20,-46,40,4,le,2)+`<g class="actv nts">${Yt("M10 -58 v-16 l10 -3 v14","none",`stroke="${Ze}" stroke-width="3"`)}${Pt(8,-58,4,Ze)}${Pt(18,-61,4,Ze)}</g>`],["fridge","kitchen","Fridge",70,150,"big",1,"fridge",()=>F(-35,-150,70,150,"#fff",8,`stroke="${de}" stroke-width="3"`)+F(-35,-98,70,3,de)+`<g class="offv">${F(22,-140,5,30,le,2)}${F(22,-88,5,40,le,2)}</g><g class="onv">${F(-31,-146,62,142,"#eef7f8",5)}${F(-31,-110,62,3,de)}${F(-31,-66,62,3,de)}${Pt(-14,-122,8,"#e79a6b")}${F(4,-132,12,22,sn,3)}${F(-20,-96,34,26,Pn,4)}${F(-24,-60,14,22,gn,3)}${Pt(10,-48,9,"#9cc97e")}${F(-50,-150,16,150,"#fff",6,`stroke="${de}" stroke-width="2"`)}</g>`],["stove","kitchen","Stove",80,82,"big",1,"stove",()=>F(-40,-82,80,82,"#fff",4,`stroke="${de}" stroke-width="3"`)+F(-40,-86,80,8,le,3)+F(-30,-60,60,40,"#2b3437",4)+F(-26,-56,52,4,le)+Pt(-24,-70,4,ce)+Pt(-10,-70,4,ce)+Pt(10,-70,4,ce)+Pt(24,-70,4,ce)+`<g class="onv">${Yt("M-26 -86 q4 -12 8 0z M-12 -86 q4 -14 8 0z M14 -86 q4 -12 8 0z","#f2a93b")}${we(0,-44,24,14,"#f2a93b",'opacity=".25"')}</g>`+F(-30,-102,30,16,le,3)+F(-34,-104,38,4,"#5d6b6e",2)+`<g class="onv stm">${Pt(-14,-112,5,"#fff",'opacity=".8"')}${Pt(-8,-122,7,"#fff",'opacity=".6"')}</g>`],["sinkctr","kitchen","Sink",120,82,"big",1,"sink",()=>F(-60,-78,120,78,ve,4)+F(-62,-84,124,8,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(-54,-70,50,62,Ze,3)+F(4,-70,50,62,Ze,3)+F(-12,-46,6,14,de,2)+F(14,-46,6,14,de,2)+Yt("M-6 -84 v-22 h20 v8","none",`stroke="${le}" stroke-width="5" stroke-linecap="round"`)+`<g class="actv drp">${F(12,-96,4,12,"#7cc2ca",2)}</g>`],["table","kitchen","Table",140,62,"big",1,"bounce",()=>F(-70,-62,140,10,vn,4)+F(-62,-52,9,52,Pe)+F(53,-52,9,52,Pe)],["chair","kitchen","Chair",44,84,"big",.5,"bounce",()=>F(-20,-84,8,84,Pe,3)+F(-20,-84,36,8,Pe,3)+F(-20,-46,40,8,vn,3)+F(12,-40,7,40,Pe,2)+F(-14,-66,22,4,Pe)],["highchair","kitchen","High chair",50,96,"big",.62,"bounce",()=>Yt("M-22 0 L-12 -56 M22 0 L12 -56","none",`stroke="${le}" stroke-width="5"`)+F(-20,-62,40,8,"#fff",3)+F(-20,-96,8,40,"#fff",3)+F(-20,-78,44,6,gn,3)+F(-16,-74,32,4,le)],["wallshelf","kitchen","Shelf",110,46,"wall",1,"bounce",()=>F(-55,-8,110,8,Pe,2)+F(-46,-36,18,28,"#fff",4,`stroke="${de}" stroke-width="2"`)+F(-22,-30,16,22,ve,3)+Pt(14,-16,8,sn)+F(28,-40,14,32,Pn,3)],["toaster","kitchen","Toaster",46,34,"small",1,"toast",()=>F(-22,-32,44,32,de,10)+F(-14,-34,10,4,ce)+F(4,-34,10,4,ce)+F(16,-20,8,4,le,2)+`<g class="actv tst">${F(-14,-46,10,14,Pn,3)}${F(4,-48,10,16,Pn,3)}</g>`],["washer","kitchen","Washer",72,82,"big",1,"washer",()=>F(-36,-82,72,82,"#fff",6,`stroke="${de}" stroke-width="3"`)+F(-30,-76,30,8,de,2)+Pt(22,-72,4,ve)+Pt(0,-36,24,le)+Pt(0,-36,18,"#bfe3e8")+`<g class="spin">${Yt("M-12 -38 q6 -10 12 0 t12 0","none",'stroke="#fff" stroke-width="4"')}${Pt(6,-28,4,"#fff")}</g>`],["stool","kitchen","Stool",40,60,"big",1,"bounce",()=>we(0,-58,20,6,ve)+F(-3,-54,6,50,le)+we(0,-2,14,4,le)+we(0,-26,12,3,le)],["bigbed","bed","Big bed",190,82,"big",.55,"bounce",()=>F(-95,-82,16,82,Pe,5)+F(79,-56,14,56,Pe,5)+F(-82,-44,166,30,"#fff",6)+F(-30,-48,116,34,ve,8)+F(-76,-60,40,16,sn,8)+F(-82,-16,166,10,vn)+F(-30,-48,116,6,Ze,3)],["bunkbed","bed","Bunk bed",120,150,"big",.3,"bounce",()=>F(-60,-150,9,150,Pe,3)+F(51,-150,9,150,Pe,3)+F(-52,-100,104,10,vn)+F(-52,-24,104,10,vn)+F(-52,-114,104,14,gn,5)+F(-52,-38,104,14,sn,5)+F(-46,-122,30,10,"#fff",5)+F(-46,-46,30,10,"#fff",5)+Yt("M30 -100 V-24 M44 -100 V-24 M30 -80 H44 M30 -60 H44 M30 -40 H44","none",`stroke="${Pe}" stroke-width="4"`)],["crib","bed","Crib",110,96,"big",.35,"crib",()=>F(-55,-96,8,96,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(47,-96,8,96,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(-48,-30,96,12,gn,4)+[-36,-24,-12,0,12,24,36].map(n=>F(n-2,-76,4,46,"#fff",2,`stroke="${de}" stroke-width="1"`)).join("")+F(-48,-80,96,6,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(-4,-132,4,52,le)+`<g class="mob">${F(-30,-132,60,3,le)}${Pt(-28,-118,7,ve)}${Yt("M-4 -126 l6 12 l-12 0z",Pn)}${Pt(28,-118,7,sn,`stroke="${gn}"`)}</g>`],["nightstand","bed","Nightstand",50,52,"big",1,"bounce",()=>F(-25,-52,50,52,vn,4)+F(-20,-44,40,18,Pe,3)+F(-20,-22,40,18,Pe,3)+Pt(0,-35,3,Pn)+Pt(0,-13,3,Pn)],["tablelamp","bed","Lamp",40,56,"small",0,"lamp",()=>Kh(0,-40,40)+we(0,-3,12,4,Ze)+F(-2,-30,4,28,Ze)+Yt("M-18 -26 L-10 -56 H10 L18 -26z","#fff",`stroke="${de}" stroke-width="2"`)+'<path class="onv" d="M-18 -26 L-10 -56 H10 L18 -26z" fill="#ffe7a8"/>'],["wardrobe","bed","Wardrobe",100,160,"big",1,"fridge",()=>F(-50,-160,100,160,vn,5)+F(-44,-152,42,140,Pe,3)+F(2,-152,42,140,Pe,3)+`<g class="offv">${F(-8,-90,4,20,Pn,2)}${F(6,-90,4,20,Pn,2)}</g><g class="onv">${F(-44,-152,88,140,"#5d4a33",3)}${F(-40,-140,80,3,le)}${Yt("M-30 -137 h20 l4 50 h-28z",ve)}${Yt("M-4 -137 h20 l4 60 h-28z",sn)}${Yt("M20 -137 h16 l2 44 h-20z",ce)}</g>`],["dresser","bed","Dresser",96,70,"big",1,"bounce",()=>F(-48,-70,96,70,"#fff",5,`stroke="${de}" stroke-width="3"`)+[-62,-42,-22].map(n=>F(-40,n,80,16,sn,3)+F(-6,n+6,12,4,le,2)).join("")+F(-40,-6,8,6,le)+F(32,-6,8,6,le)],["mirror","bed","Mirror",50,80,"wall",0,"shine",()=>we(0,-40,25,40,vn)+we(0,-40,19,33,"#d9eef0")+'<path class="actv shn" d="M-8 -60 l14 -6 l-6 20 z" fill="#fff"/>'+Yt("M-10 -58 l10 -6","none",'stroke="#fff" stroke-width="4" stroke-linecap="round"')],["desk","bed","Desk",110,66,"big",1,"bounce",()=>F(-55,-66,110,8,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(-50,-58,8,58,le)+F(10,-58,40,58,"#fff",3,`stroke="${de}" stroke-width="2"`)+F(16,-50,28,14,sn,2)+F(16,-30,28,14,sn,2)],["laptop","bed","Laptop",50,34,"small",0,"tv",()=>F(-25,-6,50,6,le,2)+F(-20,-34,40,28,ce,3)+`<rect class="dh-scr" x="-17" y="-31" width="34" height="22" rx="2" fill="#25343a"/><g class="onv">${F(-13,-27,18,4,"#fff",2)}${F(-13,-20,26,3,gn,1)}${F(-13,-15,22,3,gn,1)}</g>`],["bathtub","bath","Bath",170,70,"big",.5,"bath",()=>F(-85,-56,170,46,"#fff",20,`stroke="${de}" stroke-width="3"`)+F(-82,-58,164,8,"#bfe3e8",4)+F(-70,-10,10,10,le,3)+F(60,-10,10,10,le,3)+Yt("M70 -56 v-26 h-16","none",`stroke="${le}" stroke-width="5" stroke-linecap="round"`)+`<g class="onv bub">${[[-60,-62,12],[-40,-70,16],[-16,-64,13],[8,-72,17],[30,-64,12],[48,-70,14],[-26,-80,9],[20,-84,10]].map(([n,t,e])=>Pt(n,t,e,"#fff",`stroke="${gn}" stroke-width="2"`)).join("")}</g>`],["toilet","bath","Toilet",56,80,"big",.5,"flush",()=>F(-24,-80,48,32,"#fff",6,`stroke="${de}" stroke-width="3"`)+F(-10,-76,16,5,le,2)+Yt("M-26 -46 H26 Q26 -18 8 -14 L10 0 H-10 L-8 -14 Q-26 -18 -26 -46z","#fff",`stroke="${de}" stroke-width="3"`)+F(-28,-50,56,6,"#eef7f8",3)+`<g class="actv swl">${Yt("M-14 -40 a14 6 0 1 0 28 0 a10 4 0 1 0 -20 0","none",'stroke="#7cc2ca" stroke-width="3"')}</g>`],["vanity","bath","Wash basin",90,132,"big",0,"sink",()=>F(-45,-66,90,66,ve,4)+F(-40,-58,38,52,Ze,3)+F(2,-58,38,52,Ze,3)+F(-48,-72,96,8,"#fff",3,`stroke="${de}" stroke-width="2"`)+we(0,-72,26,5,"#bfe3e8")+Yt("M0 -72 v-14 h10","none",`stroke="${le}" stroke-width="4" stroke-linecap="round"`)+we(0,-112,26,20,vn)+we(0,-112,21,15,"#d9eef0")+`<g class="actv drp">${F(8,-84,3,10,"#7cc2ca",2)}</g>`],["shower","bath","Shower",80,170,"big",0,"shower",()=>F(-40,-6,80,6,de,2)+F(30,-170,5,164,le,2)+Yt("M32 -168 h-26 v10","none",`stroke="${le}" stroke-width="5"`)+we(6,-156,14,5,le)+`<g class="onv shw">${[-4,2,8,14].map((n,t)=>F(n-2,-146+t*3,3,120,"#7cc2ca",2,'opacity=".6"')).join("")}</g>`+F(-40,-140,6,134,"#b3dde2",2,'opacity=".7"')],["towels","bath","Towels",70,60,"wall",0,"bounce",()=>F(-35,-60,70,6,le,3)+F(-28,-56,26,50,gn,4)+F(2,-56,26,42,"#fff",4,`stroke="${de}" stroke-width="2"`)+F(-28,-20,26,4,ve)],["duck","bath","Duck",34,30,"small",0,"squeak",()=>we(0,-10,16,10,"#f6d36b")+Pt(8,-22,8,"#f6d36b")+Yt("M15 -22 l8 2 l-8 3z","#e79a6b")+Pt(10,-24,1.8,ce)],["basket","bath","Basket",54,46,"big",1,"bounce",()=>Yt("M-24 -40 H24 L20 0 H-20z",vn)+Yt("M-22 -30 H22 M-21 -18 H21 M-20 -8 H20","none",`stroke="${Pe}" stroke-width="3"`)+F(-18,-50,20,12,gn,5)+F(0,-48,18,10,"#fff",5)],["mom","people","Mom",46,110,"small",0,"wave",()=>as({h:110,sk:mi[1],hair:"#4a3426",top:ve,bot:Ze,long:1})],["dad","people","Dad",50,120,"small",0,"wave",()=>as({h:120,sk:mi[0],hair:"#2b2b2b",top:"#fff",bot:ce,beard:1})],["girl","people","Girl",36,78,"small",0,"wave",()=>as({h:78,sk:mi[2],hair:"#2b2b2b",top:sn,bot:ve,bun:1})],["boy","people","Boy",36,80,"small",0,"wave",()=>as({h:80,sk:mi[0],hair:"#8a6a44",top:Ze,bot:le})],["teen","people","Big sister",42,100,"small",0,"wave",()=>as({h:100,sk:mi[3],hair:ce,top:Pn,bot:Ze,long:1})],["baby","people","Baby",34,36,"small",0,"giggle",()=>we(0,-12,15,12,"#fff",`stroke="${de}" stroke-width="2"`)+Pt(0,-26,11,mi[1])+Yt("M-9 -30 q9 -10 18 0","none",'stroke="#4a3426" stroke-width="3"')+Pt(-4,-27,1.6,ce)+Pt(4,-27,1.6,ce)+`<path d="M-4 -21 q4 3 8 0" stroke="${ce}" stroke-width="1.6" fill="none"/>`+Pt(-12,-12,4,mi[1])+Pt(12,-12,4,mi[1])],["grandma","people","Grandma",46,104,"small",0,"wave",()=>as({h:104,sk:mi[0],hair:"#c9cfd1",top:"#e3d6f0",bot:le,bun:1,glasses:1})],["grandpa","people","Grandpa",48,112,"small",0,"wave",()=>as({h:112,sk:mi[2],hair:"#dfe3e4",top:gn,bot:"#5d6b6e",glasses:1,beard:1})],["dog","people","Dog",70,50,"small",0,"wag",()=>`<g class="tail">${Yt("M-28 -34 q-14 -10 -10 -24","none",'stroke="#c79a62" stroke-width="7" stroke-linecap="round"')}</g>`+we(-2,-26,30,15,"#c79a62")+F(-24,-18,8,18,"#c79a62",4)+F(10,-18,8,18,"#c79a62",4)+Pt(24,-38,14,"#c79a62")+we(28,-50,6,9,"#8d6a3f")+we(36,-34,7,5,"#d8b483")+Pt(38,-36,2.5,ce)+Pt(26,-42,2.2,ce)+F(12,-30,12,4,ve,2)],["cat","people","Cat",56,50,"small",0,"meow",()=>`<g class="tail">${Yt("M-22 -14 q-18 -6 -14 -34","none",`stroke="${le}" stroke-width="6" stroke-linecap="round"`)}</g>`+we(-2,-14,22,13,le)+Pt(16,-32,12,le)+Yt("M8 -42 l2 -12 l7 8z M18 -44 l6 -10 l3 12z",le)+Pt(12,-33,2,ce)+Pt(21,-33,2,ce)+Yt("M15 -28 l2 2 l2 -2","none",`stroke="${ce}" stroke-width="1.5"`)],["fish","people","Fish bowl",50,50,"small",0,"bounce",()=>Pt(0,-24,24,"#d9eef0",`stroke="${gn}" stroke-width="3"`)+F(-16,-46,32,6,gn,3)+`<g class="swim">${we(-2,-22,9,6,"#f2a93b")}${Yt("M6 -22 l8 -6 v12z","#f2a93b")}</g>`+Pt(-8,-26,1.8,ce)],["fruit","fun","Fruit",44,28,"small",0,"yum",()=>we(0,-6,22,7,"#fff",`stroke="${de}" stroke-width="2"`)+Pt(-10,-14,8,"#e79a6b")+Pt(4,-16,8,"#9cc97e")+Pt(14,-12,7,"#f6d36b")+Yt("M4 -24 q2 -4 5 -4","none",'stroke="#4f9478" stroke-width="2"')],["cake","fun","Cake",50,46,"small",0,"candle",()=>we(0,-2,26,4,"#fff",`stroke="${de}" stroke-width="2"`)+F(-20,-30,40,28,Pn,5)+F(-20,-30,40,9,"#fff",5)+F(-2,-42,4,12,ve,1)+`<g class="onv">${Yt("M0 -52 q5 6 0 10 q-5 -4 0 -10z","#f2a93b")}</g>`],["pizza","fun","Pizza",48,16,"small",0,"yum",()=>we(0,-6,24,7,"#e3b16e")+we(0,-7,20,5,"#f2c97a")+Pt(-8,-7,3,"#d9786a")+Pt(6,-8,3,"#d9786a")+Pt(0,-5,2.5,"#4f9478")],["juice","fun","Juice",26,40,"small",0,"yum",()=>Yt("M-11 -36 H11 L9 0 H-9z","#fff",`stroke="${de}" stroke-width="2"`)+Yt("M-10 -26 H10 L9 -2 H-9z","#f6c76a")+F(2,-46,3,18,ve,1)],["blocks","fun","Blocks",50,46,"small",0,"tumble",()=>F(-24,-22,22,22,ve,3)+F(2,-22,22,22,Pn,3)+F(-11,-44,22,22,"#fff",3,`stroke="${de}" stroke-width="2"`)+`<text x="0" y="-27" font-size="16" font-weight="800" text-anchor="middle" fill="${ve}" font-family="Manrope,sans-serif">R</text>`],["teddy","fun","Teddy",44,50,"small",0,"heart",()=>Pt(-14,-40,7,"#c79a62")+Pt(14,-40,7,"#c79a62")+Pt(0,-32,14,"#c79a62")+we(0,-12,16,14,"#c79a62")+we(0,-12,9,8,"#e6c79a")+we(0,-27,6,4,"#e6c79a")+Pt(-5,-35,2,ce)+Pt(5,-35,2,ce)+Pt(-16,-2,6,"#c79a62")+Pt(16,-2,6,"#c79a62")+'<path class="actv hrt" d="M0 -58 c-6 -8 -16 0 0 10 c16 -10 6 -18 0 -10z" fill="#e79a9a"/>'],["ball","fun","Ball",36,36,"small",0,"ballb",()=>Pt(0,-18,18,"#fff",`stroke="${de}" stroke-width="2"`)+Yt("M-18 -18 a18 18 0 0 1 18 -18 v18z",ve)+Yt("M18 -18 a18 18 0 0 1 -18 18 v-18z",ve)],["rocker","fun","Rocking horse",80,70,"big",0,"rock",()=>`<g class="rk">${Yt("M-40 -4 Q0 12 40 -4","none",`stroke="${Pe}" stroke-width="6" stroke-linecap="round"`)}${Yt("M-22 -4 L-16 -30 M22 -4 L16 -30","none",`stroke="${Pe}" stroke-width="5"`)}${we(0,-36,26,12,"#fff",`stroke="${de}" stroke-width="2"`)}${Yt("M18 -40 L30 -64 L40 -58 L30 -38z","#fff",`stroke="${de}" stroke-width="2"`)}${Yt("M22 -56 q-6 10 -8 18","none",`stroke="${ve}" stroke-width="5"`)}${Pt(34,-58,2,ce)}${Yt("M-24 -40 q-12 4 -10 18","none",`stroke="${ve}" stroke-width="5"`)}${F(-8,-48,16,6,ve,3)}</g>`],["toycar","fun","Toy car",56,30,"small",0,"beep",()=>F(-26,-22,52,14,ve,6)+Yt("M-14 -22 l6 -10 h16 l6 10z",sn)+Pt(-14,-6,6,ce)+Pt(14,-6,6,ce)+Pt(-14,-6,2.5,de)+Pt(14,-6,2.5,de)],["float","yard","Pool float",80,24,"small",0,"bob",()=>we(0,-10,40,12,"#fff")+we(0,-10,22,6,"#bfe3e8")+Yt("M-40 -10 a40 12 0 0 1 20 -10 v6 a22 6 0 0 0 -8 4z M40 -10 a40 12 0 0 1 -20 10 v-6 a22 6 0 0 0 8 -4z",ve)],["umbrella","yard","Umbrella",120,150,"big",0,"bounce",()=>F(-3,-140,6,140,le)+Yt("M-60 -110 Q0 -170 60 -110 Q45 -118 30 -110 Q15 -120 0 -110 Q-15 -120 -30 -110 Q-45 -118 -60 -110z",ve)+Yt("M-30 -110 Q-20 -150 0 -146 Q-10 -130 -15 -112z","#fff",'opacity=".9"')+Yt("M15 -112 Q10 -140 0 -146 Q24 -148 30 -110z","#fff",'opacity=".9"')+we(0,-2,16,4,le)],["lounger","yard","Sun bed",150,54,"big",.55,"bounce",()=>Yt("M-70 -30 L40 -30 L66 -54 L74 -48 L50 -22 H-70z","#fff",`stroke="${de}" stroke-width="2"`)+Yt("M-66 -34 H38 L60 -54","none",`stroke="${ve}" stroke-width="6" stroke-linejoin="round"`)+F(-64,-22,6,22,le)+F(36,-22,6,22,le)+F(-74,-36,22,8,sn,4)],["grill","yard","BBQ",70,90,"big",1,"stove",()=>Yt("M-30 -62 H30 Q30 -36 0 -34 Q-30 -36 -30 -62z",ce)+F(-34,-66,68,6,le,2)+Yt("M-20 -36 L-28 0 M20 -36 L28 0 M0 -34 V0","none",`stroke="${le}" stroke-width="4"`)+F(-14,-72,10,6,"#c27a5a",3)+F(4,-72,12,6,"#c27a5a",3)+`<g class="onv stm">${Pt(-6,-84,6,"#fff",'opacity=".7"')}${Pt(4,-96,8,"#fff",'opacity=".5"')}</g>`],["flower","yard","Flowers",34,50,"small",0,"sway",()=>`<g class="sw">${Yt("M0 -16 V-40 M0 -26 q-8 -2 -10 -8 M0 -30 q8 -2 10 -8","none",'stroke="#4f9478" stroke-width="3"')}${Pt(0,-42,7,"#fff")}${Pt(0,-42,3,"#f6d36b")}${Pt(-10,-36,5,gn)}${Pt(10,-40,5,"#f2d7dc")}</g>`+Yt("M-12 -16 H12 L9 0 H-9z",ve)],["books","fun","Books",44,30,"small",0,"bounce",()=>F(-20,-10,40,10,ve,2)+F(-18,-20,36,10,Pn,2)+F(-16,-30,34,10,ce,2)+F(-14,-27,2,4,"#fff")],["car","yard","Car",170,70,"big",0,"beep",()=>Yt("M-82 -18 V-36 Q-80 -44 -60 -46 L-36 -66 H30 L56 -46 Q80 -44 84 -32 V-18z",ve)+Yt("M-30 -60 H-2 V-46 H-48z M4 -60 H26 L44 -46 H4z","#d9eef0")+F(-84,-22,168,8,Ze,4)+Pt(-48,-14,15,ce)+Pt(48,-14,15,ce)+Pt(-48,-14,6,de)+Pt(48,-14,6,de)+F(70,-38,12,6,"#fff6dc",3)+`<g class="actv">${Pt(84,-35,14,"#fff6dc",'opacity=".6"')}</g>`],["bike","yard","Bike",90,56,"big",0,"bell",()=>`<g fill="none" stroke="${ce}" stroke-width="4">${Pt(-26,-18,18,"none",`stroke="${ce}" stroke-width="4"`)}${Pt(26,-18,18,"none",`stroke="${ce}" stroke-width="4"`)}</g>`+Yt("M-26 -18 L-6 -42 L18 -42 L26 -18 M-6 -42 L2 -18 L18 -42 M-10 -48 H0 M18 -42 L14 -52 H24","none",`stroke="${ve}" stroke-width="5" stroke-linejoin="round"`)],["guitar","fun","Guitar",34,90,"small",0,"strum",()=>F(-3,-90,6,46,Pe,2)+F(-6,-94,12,10,ce,3)+Pt(0,-30,15,vn)+Pt(0,-12,17,vn)+Pt(0,-24,5,"#5d4a33")+Yt("M-1 -90 V-8 M1 -90 V-8","none",'stroke="#fff" stroke-width=".8"')],["swing","yard","Slide",120,100,"big",0,"whee",()=>Yt("M-50 0 V-100 M-26 0 V-100 M-50 -60 H-26 M-50 -30 H-26 M-50 -86 H-26","none",`stroke="${le}" stroke-width="5"`)+Yt("M-26 -96 Q20 -90 60 -4 L48 0 Q12 -76 -26 -82z",ve)+F(-54,-104,32,8,Ze,3)],["sandbox","yard","Sand pail",40,40,"small",0,"bounce",()=>Yt("M-16 -30 H16 L12 0 H-12z",ve)+we(0,-30,16,4,Ze)+Yt("M-16 -30 q16 -24 32 0","none",`stroke="${le}" stroke-width="3"`)+we(0,-31,13,3,Pn)]];var vy=Object.fromEntries(Cu.map(n=>[n[0],{id:n[0],t:n[1],n:n[2],w:n[3],h:n[4],k:n[5],s:n[6],a:n[7],d:n[8]}]));var ff=()=>gi;var ih="170";var Iu=0,df=1,Pu=2;var Md=1,Lu=2,Li=3,Ki=0,Bn=1,Vn=2,Ji=0,tr=1,bs=2,uf=3,pf=4,ku=5,ms=100,Du=101,Uu=102,Nu=103,Fu=104,Bu=200,Ou=201,zu=202,Hu=203,Pl=204,Ll=205,Vu=206,Gu=207,$u=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,kl=0,Dl=1,Ul=2,sr=3,Nl=4,Fl=5,Bl=6,Ol=7,sh=0,ju=1,Qu=2,ji=0,Ku=1,tp=2,ep=3,np=4,ip=5,sp=6,rp=7;var wd=300,rr=301,or=302,zl=303,Hl=304,Ta=306,Vr=1e3,ys=1001,Vl=1002,ci=1003,op=1004;var vo=1005;var yi=1006,Ja=1007;var vs=1008;var Fi=1009,Sd=1010,Ed=1011,Gr=1012,rh=1013,_s=1014,Di=1015,eo=1016,oh=1017,ah=1018,ar=1020,Td=35902,Ad=1021,Rd=1022,li=1023,Cd=1024,Id=1025,er=1026,lr=1027,Pd=1028,lh=1029,Ld=1030,ch=1031;var hh=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Gl=35840,$l=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37808,jl=37809,Ql=37810,Kl=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,Jo=36492,hc=36494,fc=36495,kd=36283,dc=36284,uc=36285,pc=36286;var jo=2300,mc=2301,ja=2302,mf=2400,gf=2401,xf=2402;var ap=3200,lp=3201;var Dd=0,cp=1,Zi="",wn="srgb",gr="srgb-linear",Aa="linear",Oe="srgb";var Bs=7680;var yf=519,hp=512,fp=513,dp=514,Ud=515,up=516,pp=517,mp=518,gp=519,vf=35044;var bf="300 es",Ui=2e3,Qo=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,gc=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function xn(n,t,e){return Math.max(t,Math.min(e,n))}function xp(n,t){return(n%t+t)%t}function Ka(n,t,e){return(1-e)*n+e*t}function Pr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],x=i[8],v=s[0],m=s[3],p=s[6],A=s[1],S=s[4],b=s[7],B=s[2],I=s[5],U=s[8];return r[0]=o*v+a*A+l*B,r[3]=o*m+a*S+l*I,r[6]=o*p+a*b+l*U,r[1]=c*v+h*A+d*B,r[4]=c*m+h*S+d*I,r[7]=c*p+h*b+d*U,r[2]=f*v+u*A+x*B,r[5]=f*m+u*S+x*I,r[8]=f*p+u*b+x*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,x=e*d+i*f+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tl.makeScale(t,e)),this}rotate(t){return this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new me;function Nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yp(){let n=Ko("canvas");return n.style.display="block",n}var _f={};function Fr(n){n in _f||(_f[n]=!0,console.warn(n))}function vp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function bp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _p(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ae={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mf=[.64,.33,.3,.6,.15,.06],wf=[.2126,.7152,.0722],Sf=[.3127,.329],Ef=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[gr]:{primaries:Mf,whitePoint:Sf,transfer:Aa,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:wf,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:Mf,whitePoint:Sf,transfer:Oe,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:wf,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var Os,xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=Ko("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wp=0,Gn=class n extends ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ys,s=ys,r=yi,o=vs,a=li,l=Fi,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=xr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=wd;Gn.DEFAULT_ANISOTROPY=1;var ze=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(u+1)/2,B=(p+1)/2,I=(h+f)/4,U=(d+v)/4,D=(x+m)/4;return S>b&&S>B?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=I/i,r=U/i):b>B?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=I/s,r=D/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=U/r,s=D/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(d-v)/A,this.z=(f-h)/A,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends ts{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=x,t[e+3]=v;return}if(d!==v||l!==f||c!==u||h!==x){let m=1-a,p=l*f+c*u+h*x+d*v,A=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let B=Math.sqrt(S),I=Math.atan2(B,p*A);m=Math.sin(m*I)/B,a=Math.sin(a*I)/B}let b=a*A;if(l=l*m+f*b,c=c*m+u*b,h=h*m+x*b,d=d*m+v*b,m===1-a){let B=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=B,c*=B,h*=B,d*=B}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+h*d+l*u-c*f,t[e+1]=l*x+h*f+c*d-a*u,t[e+2]=c*x+h*u+a*f-l*d,t[e+3]=h*x-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"YXZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"ZXY":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"ZYX":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"YZX":this._x=f*h*d+c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d-f*u*x;break;case"XZY":this._x=f*h*d-c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d+f*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new k,Af=new es,Sn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),_o.subVectors(this.max,Lr),zs.subVectors(t.a,Lr),Hs.subVectors(t.b,Lr),Vs.subVectors(t.c,Lr),Gi.subVectors(Hs,zs),$i.subVectors(Vs,Hs),ls.subVectors(zs,Vs);let e=[0,-Gi.z,Gi.y,0,-$i.z,$i.y,0,-ls.z,ls.y,Gi.z,0,-Gi.x,$i.z,0,-$i.x,ls.z,0,-ls.x,-Gi.y,Gi.x,0,-$i.y,$i.x,0,-ls.y,ls.x,0];return!il(e,zs,Hs,Vs,_o)||(e=[1,0,0,0,1,0,0,0,1],!il(e,zs,Hs,Vs,_o))?!1:(Mo.crossVectors(Gi,$i),e=[Mo.x,Mo.y,Mo.z],il(e,zs,Hs,Vs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ai=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,bo=new Sn,zs=new k,Hs=new k,Vs=new k,Gi=new k,$i=new k,ls=new k,Lr=new k,_o=new k,Mo=new k,cs=new k;function il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Sp=new Sn,kr=new k,sl=new k,cr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(sl)),this.expandByPoint(kr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new k,rl=new k,wo=new k,Wi=new k,ol=new k,So=new k,al=new k,Ms=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Wi.dot(this.direction),l=-Wi.dot(wo),c=Wi.lengthSq(),h=Math.abs(1-o*o),d,f,u,x;if(h>0)if(d=o*l-a,f=o*a-l,x=r*h,d>=0)if(f>=-x)if(f<=x){let v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rl).addScaledVector(wo,f),u}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,s,r){ol.subVectors(e,t),So.subVectors(i,t),al.crossVectors(ol,So);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(So.crossVectors(Wi,So));if(l<0)return null;let c=a*this.direction.dot(ol.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,x,v,m)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,x=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+x*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=x+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,x=c*h,v=c*d;e[0]=f+v*a,e[4]=x*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-x,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,x=c*h,v=c*d;e[0]=f-v*a,e[4]=-o*d,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,x=a*h,v=a*d;e[0]=l*h,e[4]=x*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=v-f*d,e[8]=x*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+x,e[10]=f-v*d}else if(t.order==="XZY"){let f=o*l,u=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-x,e[2]=x*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Xi.crossVectors(i,zn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Xi.crossVectors(i,zn)),Xi.normalize(),Eo.crossVectors(zn,Xi),s[0]=Xi.x,s[4]=Eo.x,s[8]=zn.x,s[1]=Xi.y,s[5]=Eo.y,s[9]=zn.y,s[2]=Xi.z,s[6]=Eo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],x=i[2],v=i[6],m=i[10],p=i[14],A=i[3],S=i[7],b=i[11],B=i[15],I=s[0],U=s[4],D=s[8],E=s[12],M=s[1],P=s[5],Y=s[9],X=s[13],nt=s[2],pt=s[6],lt=s[10],mt=s[14],it=s[3],It=s[7],Nt=s[11],J=s[15];return r[0]=o*I+a*M+l*nt+c*it,r[4]=o*U+a*P+l*pt+c*It,r[8]=o*D+a*Y+l*lt+c*Nt,r[12]=o*E+a*X+l*mt+c*J,r[1]=h*I+d*M+f*nt+u*it,r[5]=h*U+d*P+f*pt+u*It,r[9]=h*D+d*Y+f*lt+u*Nt,r[13]=h*E+d*X+f*mt+u*J,r[2]=x*I+v*M+m*nt+p*it,r[6]=x*U+v*P+m*pt+p*It,r[10]=x*D+v*Y+m*lt+p*Nt,r[14]=x*E+v*X+m*mt+p*J,r[3]=A*I+S*M+b*nt+B*it,r[7]=A*U+S*P+b*pt+B*It,r[11]=A*D+S*Y+b*lt+B*Nt,r[15]=A*E+S*X+b*mt+B*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+v*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+m*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],x=t[12],v=t[13],m=t[14],p=t[15],A=d*m*c-v*f*c+v*l*u-a*m*u-d*l*p+a*f*p,S=x*f*c-h*m*c-x*l*u+o*m*u+h*l*p-o*f*p,b=h*v*c-x*d*c+x*a*u-o*v*u-h*a*p+o*d*p,B=x*d*l-h*v*l-x*a*f+o*v*f+h*a*m-o*d*m,I=e*A+i*S+s*b+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=A*U,t[1]=(v*f*r-d*m*r-v*s*u+i*m*u+d*s*p-i*f*p)*U,t[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*p+i*l*p)*U,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*U,t[4]=S*U,t[5]=(h*m*r-x*f*r+x*s*u-e*m*u-h*s*p+e*f*p)*U,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*U,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*U,t[8]=b*U,t[9]=(x*d*r-h*v*r-x*i*u+e*v*u+h*i*p-e*d*p)*U,t[10]=(o*v*r-x*a*r+x*i*c-e*v*c-o*i*p+e*a*p)*U,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*U,t[12]=B*U,t[13]=(h*v*s-x*d*s+x*i*f-e*v*f-h*i*m+e*d*m)*U,t[14]=(x*a*s-o*v*s-x*i*l+e*v*l+o*i*m-e*a*m)*U,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,x=r*d,v=o*h,m=o*d,p=a*d,A=l*c,S=l*h,b=l*d,B=i.x,I=i.y,U=i.z;return s[0]=(1-(v+p))*B,s[1]=(u+b)*B,s[2]=(x-S)*B,s[3]=0,s[4]=(u-b)*I,s[5]=(1-(f+p))*I,s[6]=(m+A)*I,s[7]=0,s[8]=(x+S)*U,s[9]=(m-A)*U,s[10]=(1-(f+v))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let c=1/r,h=1/o,d=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ui){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),u,x;if(a===Ui)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ui){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),f=(e+t)*c,u=(i+s)*h,x,v;if(a===Ui)x=(o+r)*d,v=-2*d;else if(a===Qo)x=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new k,oi=new Ve,Ep=new k(0,0,0),Tp=new k(1,1,1),Xi=new k,Eo=new k,zn=new k,Rf=new Ve,Cf=new es,vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,If=new k,$s=new es,Ci=new Ve,To=new k,Dr=new k,Rp=new k,Cp=new es,Pf=new k(1,0,0),Lf=new k(0,1,0),kf=new k(0,0,1),Df={type:"added"},Ip={type:"removed"},Ws={type:"childadded",child:null},ll={type:"childremoved",child:null},En=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new vi,i=new es,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new me}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Dr,To,this.up):Ci.lookAt(To,Dr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ci),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};En.DEFAULT_UP=new k(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new k,Ii=new k,cl=new k,Pi=new k,Xs=new k,qs=new k,Uf=new k,hl=new k,fl=new k,dl=new k,ul=new ze,pl=new ze,ml=new ze,gs=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),Ii.subVectors(i,e),cl.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Ii),l=ai.dot(cl),c=Ii.dot(Ii),h=Ii.dot(cl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-u-x,x,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ul.setScalar(0),pl.setScalar(0),ml.setScalar(0),ul.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),Ii.subVectors(t,e),ai.cross(Ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ai.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,i),qs.subVectors(r,i),hl.subVectors(t,i);let l=Xs.dot(hl),c=qs.dot(hl);if(l<=0&&c<=0)return e.copy(i);fl.subVectors(t,s);let h=Xs.dot(fl),d=qs.dot(fl);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Xs,o);dl.subVectors(t,r);let u=Xs.dot(dl),x=qs.dot(dl);if(x>=0&&u<=x)return e.copy(r);let v=u*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(qs,a);let m=h*x-u*d;if(m<=0&&d-h>=0&&u-x>=0)return Uf.subVectors(r,s),a=(d-h)/(d-h+(u-x)),e.copy(s).addScaledVector(Uf,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=xp(t,1),e=xn(e,0,1),i=xn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let i=Fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Ae.fromWorkingColorSpace(Mn.copy(this),t),Math.round(xn(Mn.r*255,0,255))*65536+Math.round(xn(Mn.g*255,0,255))*256+Math.round(xn(Mn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=wn){Ae.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Ao);let i=Ka(qi.h,Ao.h,e),s=Ka(qi.s,Ao.s,e),r=Ka(qi.l,Ao.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new xe;xe.NAMES=Fd;var Pp=0,ns=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=xr(),this.name="",this.blending=tr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends ns{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new k,Ro=new kt,pn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vf,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vf&&(t.usage=this.usage),t}};var na=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ia=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lp=0,Yn=new Ve,xl=new En,Ys=new k,Hn=new Sn,Ur=new Sn,un=new k,Je=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Hn.min,Ur.min),Hn.expandByPoint(un),un.addVectors(Hn.max,Ur.max),Hn.expandByPoint(un)):(Hn.expandByPoint(Ur.min),Hn.expandByPoint(Ur.max))}Hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),un.add(Ys)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new k,l[D]=new k;let c=new k,h=new k,d=new k,f=new kt,u=new kt,x=new kt,v=new k,m=new k;function p(D,E,M){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),f.fromBufferAttribute(r,D),u.fromBufferAttribute(r,E),x.fromBufferAttribute(r,M),h.sub(c),d.sub(c),u.sub(f),x.sub(f);let P=1/(u.x*x.y-x.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(P),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-x.x).multiplyScalar(P),a[D].add(v),a[E].add(v),a[M].add(v),l[D].add(m),l[E].add(m),l[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,E=A.length;D<E;++D){let M=A[D],P=M.start,Y=M.count;for(let X=P,nt=P+Y;X<nt;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new k,b=new k,B=new k,I=new k;function U(D){B.fromBufferAttribute(s,D),I.copy(B);let E=a[D];S.copy(E),S.sub(B.multiplyScalar(B.dot(E))).normalize(),b.crossVectors(I,E);let P=b.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,P)}for(let D=0,E=A.length;D<E;++D){let M=A[D],P=M.start,Y=M.count;for(let X=P,nt=P+Y;X<nt;X+=3)U(t.getX(X+0)),U(t.getX(X+1)),U(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let f=0,u=t.count;f<u;f+=3){let x=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let p=0;p<h;p++)f[x++]=c[u++]}return new pn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nf=new Ve,hs=new Ms,Co=new cr,Ff=new k,Io=new k,Po=new k,Lo=new k,yl=new k,ko=new k,Bf=new k,Do=new k,Kt=class extends En{constructor(t=new Je,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(yl.fromBufferAttribute(d,t),o?ko.addScaledVector(yl,h):ko.addScaledVector(yl.sub(e),h))}e.add(ko)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Co.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Co,Ff)===null||hs.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Nf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],A=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=A,B=S;b<B;b+=3){let I=a.getX(b),U=a.getX(b+1),D=a.getX(b+2);s=Uo(this,p,t,i,c,h,d,I,U,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=x,p=v;m<p;m+=3){let A=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Uo(this,o,t,i,c,h,d,A,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],A=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=A,B=S;b<B;b+=3){let I=b,U=b+1,D=b+2;s=Uo(this,p,t,i,c,h,d,I,U,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=x,p=v;m<p;m+=3){let A=m,S=m+1,b=m+2;s=Uo(this,o,t,i,c,h,d,A,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kp(n,t,e,i,s,r,o,a){let l;if(t.side===Bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function Uo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Io),n.getVertexPosition(l,Po),n.getVertexPosition(c,Lo);let h=kp(n,t,e,i,Io,Po,Lo,Bf);if(h){let d=new k;gs.getBarycoord(Bf,Io,Po,Lo,d),s&&(h.uv=gs.getInterpolatedAttribute(s,a,l,c,d,new kt)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,l,c,d,new kt)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};gs.getNormal(Io,Po,Lo,f.normal),h.face=f,h.barycoord=d}return h}var fi=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function x(v,m,p,A,S,b,B,I,U,D,E){let M=b/U,P=B/D,Y=b/2,X=B/2,nt=I/2,pt=U+1,lt=D+1,mt=0,it=0,It=new k;for(let Nt=0;Nt<lt;Nt++){let J=Nt*P-X;for(let K=0;K<pt;K++){let Wt=K*M-Y;It[v]=Wt*A,It[m]=J*S,It[p]=nt,c.push(It.x,It.y,It.z),It[v]=0,It[m]=0,It[p]=I>0?1:-1,h.push(It.x,It.y,It.z),d.push(K/U),d.push(1-Nt/D),mt+=1}}for(let Nt=0;Nt<D;Nt++)for(let J=0;J<U;J++){let K=f+J+pt*Nt,Wt=f+J+pt*(Nt+1),W=f+(J+1)+pt*(Nt+1),Q=f+(J+1)+pt*Nt;l.push(K,Wt,Q),l.push(Wt,W,Q),it+=6}a.addGroup(u,it,E),u+=it,f+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Up={clone:hr,merge:Ln},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends ns{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},sa=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new k,Of=new kt,zf=new kt,yn=class extends sa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Of,zf),e.subVectors(zf,Of)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,bc=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new yn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new yn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new yn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new yn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ra=class extends Gn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fi(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=yi),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},vl=new k,Bp=new k,Op=new me,ki=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vl.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new cr,No=new k,Wr=class{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],x=s[9],v=s[10],m=s[11],p=s[12],A=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,m-u,b-p).normalize(),i[1].setComponents(l+r,f+c,m+u,b+p).normalize(),i[2].setComponents(l+o,f+h,m+x,b+A).normalize(),i[3].setComponents(l-o,f-h,m-x,b-A).normalize(),i[4].setComponents(l-a,f-d,m-v,b-S).normalize(),e===Ui)i[5].setComponents(l+a,f+d,m+v,b+S).normalize();else if(e===Qo)i[5].setComponents(a,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Od(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,x)=>u.start-x.start);let f=0;for(let u=1;u<d.length;u++){let x=d[f],v=d[u];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,x=d.length;u<x;u++){let v=d[u];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fr=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let A=p*f-o;for(let S=0;S<c;S++){let b=S*d-r;x.push(b,-A,0),v.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let S=A+c*p,b=A+c*(p+1),B=A+1+c*(p+1),I=A+1+c*p;u.push(S,b,I),u.push(b,B,I)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,h0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,d0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,k0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Em=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Um=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ym=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:Hp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:$p,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:Kp,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:u0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:b0,envmap_pars_fragment:_0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:k0,envmap_vertex:w0,fog_vertex:S0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:B0,lights_physical_pars_fragment:O0,lights_fragment_begin:z0,lights_fragment_maps:H0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:K0,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:um,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:ym,dithering_pars_fragment:vm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:wm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Em,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:km,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Bm,worldpos_vertex:Om,background_vert:zm,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:$m,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:Km,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:ug,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:xg,sprite_vert:yg,sprite_frag:vg},Vt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},xi={basic:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Ln([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Ln([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Ln([Vt.points,Vt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Ln([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Ln([Vt.common,Vt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Ln([Vt.sprite,Vt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Ln([Vt.common,Vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Ln([Vt.lights,Vt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};xi.physical={uniforms:Ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Fo={r:0,b:0,g:0},ds=new vi,bg=new Ve;function _g(n,t,e,i,s,r,o){let a=new xe(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function x(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function v(A){let S=!1,b=x(A);b===null?p(a,l):b&&b.isColor&&(p(b,1),S=!0);let B=n.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,S){let b=x(S);b&&(b.isCubeTexture||b.mapping===Ta)?(h===void 0&&(h=new Kt(new fi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:hr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(S.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(ds)),h.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Oe,(d!==b||f!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,u=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Kt(new fr(2,2),new bi({name:"BackgroundMaterial",uniforms:hr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,S){A.getRGB(Fo,Bd(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:v,addToRenderList:m}}function Mg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,P,Y,X,nt){let pt=!1,lt=d(X,Y,P);r!==lt&&(r=lt,c(r.object)),pt=u(M,X,Y,nt),pt&&x(M,X,Y,nt),nt!==null&&t.update(nt,n.ELEMENT_ARRAY_BUFFER),(pt||o)&&(o=!1,b(M,P,Y,X),nt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,P,Y){let X=Y.wireframe===!0,nt=i[M.id];nt===void 0&&(nt={},i[M.id]=nt);let pt=nt[P.id];pt===void 0&&(pt={},nt[P.id]=pt);let lt=pt[X];return lt===void 0&&(lt=f(l()),pt[X]=lt),lt}function f(M){let P=[],Y=[],X=[];for(let nt=0;nt<e;nt++)P[nt]=0,Y[nt]=0,X[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:Y,attributeDivisors:X,object:M,attributes:{},index:null}}function u(M,P,Y,X){let nt=r.attributes,pt=P.attributes,lt=0,mt=Y.getAttributes();for(let it in mt)if(mt[it].location>=0){let Nt=nt[it],J=pt[it];if(J===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),Nt===void 0||Nt.attribute!==J||J&&Nt.data!==J.data)return!0;lt++}return r.attributesNum!==lt||r.index!==X}function x(M,P,Y,X){let nt={},pt=P.attributes,lt=0,mt=Y.getAttributes();for(let it in mt)if(mt[it].location>=0){let Nt=pt[it];Nt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(Nt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(Nt=M.instanceColor));let J={};J.attribute=Nt,Nt&&Nt.data&&(J.data=Nt.data),nt[it]=J,lt++}r.attributes=nt,r.attributesNum=lt,r.index=X}function v(){let M=r.newAttributes;for(let P=0,Y=M.length;P<Y;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let Y=r.newAttributes,X=r.enabledAttributes,nt=r.attributeDivisors;Y[M]=1,X[M]===0&&(n.enableVertexAttribArray(M),X[M]=1),nt[M]!==P&&(n.vertexAttribDivisor(M,P),nt[M]=P)}function A(){let M=r.newAttributes,P=r.enabledAttributes;for(let Y=0,X=P.length;Y<X;Y++)P[Y]!==M[Y]&&(n.disableVertexAttribArray(Y),P[Y]=0)}function S(M,P,Y,X,nt,pt,lt){lt===!0?n.vertexAttribIPointer(M,P,Y,nt,pt):n.vertexAttribPointer(M,P,Y,X,nt,pt)}function b(M,P,Y,X){v();let nt=X.attributes,pt=Y.getAttributes(),lt=P.defaultAttributeValues;for(let mt in pt){let it=pt[mt];if(it.location>=0){let It=nt[mt];if(It===void 0&&(mt==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),mt==="instanceColor"&&M.instanceColor&&(It=M.instanceColor)),It!==void 0){let Nt=It.normalized,J=It.itemSize,K=t.get(It);if(K===void 0)continue;let Wt=K.buffer,W=K.type,Q=K.bytesPerElement,At=W===n.INT||W===n.UNSIGNED_INT||It.gpuType===rh;if(It.isInterleavedBufferAttribute){let St=It.data,Ft=St.stride,ne=It.offset;if(St.isInstancedInterleavedBuffer){for(let zt=0;zt<it.locationSize;zt++)p(it.location+zt,St.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<it.locationSize;zt++)m(it.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let zt=0;zt<it.locationSize;zt++)S(it.location+zt,J/it.locationSize,W,Nt,Ft*Q,(ne+J/it.locationSize*zt)*Q,At)}else{if(It.isInstancedBufferAttribute){for(let St=0;St<it.locationSize;St++)p(it.location+St,It.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let St=0;St<it.locationSize;St++)m(it.location+St);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let St=0;St<it.locationSize;St++)S(it.location+St,J/it.locationSize,W,Nt,J*Q,J/it.locationSize*St*Q,At)}}else if(lt!==void 0){let Nt=lt[mt];if(Nt!==void 0)switch(Nt.length){case 2:n.vertexAttrib2fv(it.location,Nt);break;case 3:n.vertexAttrib3fv(it.location,Nt);break;case 4:n.vertexAttrib4fv(it.location,Nt);break;default:n.vertexAttrib1fv(it.location,Nt)}}}}A()}function B(){D();for(let M in i){let P=i[M];for(let Y in P){let X=P[Y];for(let nt in X)h(X[nt].object),delete X[nt];delete P[Y]}delete i[M]}}function I(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let Y in P){let X=P[Y];for(let nt in X)h(X[nt].object),delete X[nt];delete P[Y]}delete i[M.id]}function U(M){for(let P in i){let Y=i[P];if(Y[M.id]===void 0)continue;let X=Y[M.id];for(let nt in X)h(X[nt].object),delete X[nt];delete Y[M.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function wg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let x=0;x<d;x++)u+=h[x];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v]*f[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==li&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let D=U===eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Fi&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Di&&!D)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:B,maxSamples:I}}function Eg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ki,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let A=r?0:i,S=A*4,b=p.clippingState||null;l.value=b,b=h(x,f,S,u);for(let B=0;B!==S;++B)b[B]=e[B];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,x){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=u+v*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,b=u;S!==v;++S,b+=4)o.copy(d[S]).applyMatrix4(A,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Tg(n){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=rr:a===Hl&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _c(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var oa=class extends sa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,Hf=[.125,.215,.35,.446,.526,.582],xs=20,bl=new oa,Vf=new xe,_l=null,Ml=0,wl=0,Sl=!1,ps=(1+Math.sqrt(5))/2,js=1/ps,Gf=[new k(-ps,js,0),new k(ps,js,0),new k(-js,0,ps),new k(js,0,ps),new k(0,ps,-js),new k(0,ps,js),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,Ml,wl),this._renderer.xr.enabled=Sl,t.scissorTest=!1,Bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:eo,format:li,colorSpace:gr,depthBuffer:!1},s=$f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Rg(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,bl)}_sceneToCubeUV(t,e,i,s){let a=new yn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Vf),h.toneMapping=ji,h.autoClear=!1;let u=new Tn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),x=new Kt(new fi,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(Vf),v=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):A===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;Bo(s,A*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,bl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gf[(s-r-1)%Gf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Kt(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*xs-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],A=0;for(let U=0;U<xs;++U){let D=U/v,E=Math.exp(-D*D/2);p.push(E),U===0?A+=E:U<m&&(A+=2*E)}for(let U=0;U<p.length;U++)p[U]=p[U]/A;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=x,f.mipInt.value=S-i;let b=this._sizeLods[s],B=3*b*(s>S-Qs?s-S+Qs:0),I=4*(this._cubeSize-b);Bo(e,B,I,3*b,2*b),l.setRenderTarget(e),l.render(d,bl)}};function Ag(n){let t=[],e=[],i=[],s=n,r=n-Qs+1+Hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Qs?l=Hf[o-n+Qs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,x=6,v=3,m=2,p=1,A=new Float32Array(v*x*u),S=new Float32Array(m*x*u),b=new Float32Array(p*x*u);for(let I=0;I<u;I++){let U=I%3*2/3-1,D=I>2?0:-1,E=[U,D,0,U+2/3,D,0,U+2/3,D+1,0,U,D,0,U+2/3,D+1,0,U,D+1,0];A.set(E,v*x*I),S.set(f,m*x*I);let M=[I,I,I,I,I,I];b.set(M,p*x*I)}let B=new Je;B.setAttribute("position",new pn(A,v)),B.setAttribute("uv",new pn(S,m)),B.setAttribute("faceIndex",new pn(b,p)),t.push(B),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $f(n,t,e){let i=new hi(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rg(n,t,e){let i=new Float32Array(xs),s=new k(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Wf(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Xf(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function fh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Cg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===zl||l===Hl,h=l===rr||l===or;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new aa(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new aa(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pg(n,t,e,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let v=f.morphAttributes[x];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let x in f)t.update(f[x],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let x in u){let v=u[x];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,x=d.attributes.position,v=0;if(u!==null){let A=u.array;v=u.version;for(let S=0,b=A.length;S<b;S+=3){let B=A[S+0],I=A[S+1],U=A[S+2];f.push(B,I,I,U,U,B)}}else if(x!==void 0){let A=x.array;v=x.version;for(let S=0,b=A.length/3-1;S<b;S+=3){let B=S+0,I=S+1,U=S+2;f.push(B,I,I,U,U,B)}}else return;let m=new(Nd(f)?ia:na)(f,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Lg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,x){x!==0&&(n.drawElementsInstanced(i,u,r,f*o,x),e.update(u,i,x))}function h(f,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=u[p];e.update(m,i,1)}function d(f,u,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,v,0,x);let p=0;for(let A=0;A<x;A++)p+=u[A]*v[A];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function kg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dg(n,t,e){let i=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let E=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;u===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,B=1;b>t.maxTextureSize&&(B=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let I=new Float32Array(b*B*4*d),U=new ea(I,b,B,d);U.type=Di,U.needsUpdate=!0;let D=S*4;for(let M=0;M<d;M++){let P=m[M],Y=p[M],X=A[M],nt=b*B*4*M;for(let pt=0;pt<P.count;pt++){let lt=pt*D;u===!0&&(s.fromBufferAttribute(P,pt),I[nt+lt+0]=s.x,I[nt+lt+1]=s.y,I[nt+lt+2]=s.z,I[nt+lt+3]=0),x===!0&&(s.fromBufferAttribute(Y,pt),I[nt+lt+4]=s.x,I[nt+lt+5]=s.y,I[nt+lt+6]=s.z,I[nt+lt+7]=0),v===!0&&(s.fromBufferAttribute(X,pt),I[nt+lt+8]=s.x,I[nt+lt+9]=s.y,I[nt+lt+10]=s.z,I[nt+lt+11]=X.itemSize===4?s.w:1)}}f={count:d,texture:U,size:new kt(b,B)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let x=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ug(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var la=class extends Gn{constructor(t,e,i,s,r,o,a,l,c,h=er){if(h!==er&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===er&&(i=_s),i===void 0&&h===lr&&(i=ar),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zd=new Gn,qf=new la(1,1),Hd=new ea,Vd=new vc,Gd=new ra,Yf=[],Zf=[],Jf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ra(n,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),an(e,i)}}function Hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),an(e,i)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),an(e,i)}}function Gg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=Ud,r=qf):r=zd,e.setTexture2D(t||r,s)}function Qg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vd,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hd,s)}function ex(n){switch(n){case 5126:return Ng;case 35664:return Fg;case 35665:return Bg;case 35666:return Og;case 35674:return zg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return $g;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(n,t){n.uniform1fv(this.addr,t)}function ix(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function sx(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function rx(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function ox(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ax(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lx(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cx(n,t){n.uniform1iv(this.addr,t)}function hx(n,t){n.uniform2iv(this.addr,t)}function fx(n,t){n.uniform3iv(this.addr,t)}function dx(n,t){n.uniform4iv(this.addr,t)}function ux(n,t){n.uniform1uiv(this.addr,t)}function px(n,t){n.uniform2uiv(this.addr,t)}function mx(n,t){n.uniform3uiv(this.addr,t)}function gx(n,t){n.uniform4uiv(this.addr,t)}function xx(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zd,r[o])}function yx(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function vx(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gd,r[o])}function bx(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function _x(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return ux;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return bx}}var Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function Kf(n,t){n.seq.push(t),n.map[t.id]=t}function Mx(n,t,e){let i=n.name,s=i.length;for(El.lastIndex=0;;){let r=El.exec(i),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kf(e,c===void 0?new Mc(a,n,t):new wc(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Sc(a),Kf(e,d)),e=d}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wx=37297,Sx=0;function Ex(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ed=new me;function Tx(n){Ae._getMatrix(ed,Ae.workingColorSpace,n);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ex(n.getShaderSource(t),o)}else return s}function Ax(n,t){let e=Tx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rx(n,t){let e;switch(t){case Ku:e="Linear";break;case tp:e="Reinhard";break;case ep:e="Cineon";break;case np:e="ACESFilmic";break;case sp:e="AgX";break;case rp:e="Neutral";break;case ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new k;function Cx(){Ae.getLuminanceCoefficients(Oo);let n=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Px(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Br(n){return n!==""}function id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(kx,Ux)}var Dx=new Map;function Ux(n,t){let e=ge[t];if(e===void 0){let i=Dx.get(t);if(i!==void 0)e=ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(Nx,Fx)}function Fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Ox(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function Hx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function Vx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Gx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Bx(e),c=Ox(e),h=zx(e),d=Hx(e),f=Vx(e),u=Ix(e),x=Px(r),v=s.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ge.tonemapping_pars_fragment:"",e.toneMapping!==ji?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Ax("linearToOutputTexel",e.outputColorSpace),Cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Ec(o),o=id(o,e),o=sd(o,e),a=Ec(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+m+o,b=A+p+a,B=td(s,s.VERTEX_SHADER,S),I=td(s,s.FRAGMENT_SHADER,b);s.attachShader(v,B),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(P){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(B).trim(),nt=s.getShaderInfoLog(I).trim(),pt=!0,lt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,B,I);else{let mt=nd(s,B,"vertex"),it=nd(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+mt+`
`+it)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||nt==="")&&(lt=!1);lt&&(P.diagnostics={runnable:pt,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(B),s.deleteShader(I),D=new ir(s,v),E=Lx(s,v)}let D;this.getUniforms=function(){return D===void 0&&U(this),D};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,wx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=B,this.fragmentShader=I,this}var $x=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ac(t),e.set(t,i)),i}},Ac=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Wx(n,t,e,i,s,r,o){let a=new $r,l=new Tc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,P,Y,X){let nt=Y.fog,pt=X.geometry,lt=E.isMeshStandardMaterial?Y.environment:null,mt=(E.isMeshStandardMaterial?e:t).get(E.envMap||lt),it=mt&&mt.mapping===Ta?mt.image.height:null,It=x[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));let Nt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,J=Nt!==void 0?Nt.length:0,K=0;pt.morphAttributes.position!==void 0&&(K=1),pt.morphAttributes.normal!==void 0&&(K=2),pt.morphAttributes.color!==void 0&&(K=3);let Wt,W,Q,At;if(It){let Le=xi[It];Wt=Le.vertexShader,W=Le.fragmentShader}else Wt=E.vertexShader,W=E.fragmentShader,l.update(E),Q=l.getVertexShaderID(E),At=l.getFragmentShaderID(E);let St=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),ne=X.isInstancedMesh===!0,zt=X.isBatchedMesh===!0,ie=!!E.map,H=!!E.matcap,ft=!!mt,C=!!E.aoMap,Dt=!!E.lightMap,dt=!!E.bumpMap,vt=!!E.normalMap,yt=!!E.displacementMap,Ot=!!E.emissiveMap,Et=!!E.metalnessMap,R=!!E.roughnessMap,y=E.anisotropy>0,z=E.clearcoat>0,ct=E.dispersion>0,xt=E.iridescence>0,ut=E.sheen>0,Qt=E.transmission>0,Bt=y&&!!E.anisotropyMap,Ht=z&&!!E.clearcoatMap,pe=z&&!!E.clearcoatNormalMap,Tt=z&&!!E.clearcoatRoughnessMap,L=xt&&!!E.iridescenceMap,V=xt&&!!E.iridescenceThicknessMap,tt=ut&&!!E.sheenColorMap,et=ut&&!!E.sheenRoughnessMap,Rt=!!E.specularMap,Ct=!!E.specularColorMap,fe=!!E.specularIntensityMap,N=Qt&&!!E.transmissionMap,Ut=Qt&&!!E.thicknessMap,st=!!E.gradientMap,gt=!!E.alphaMap,Lt=E.alphaTest>0,Gt=!!E.alphaHash,re=!!E.extensions,We=ji;E.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(We=n.toneMapping);let cn={shaderID:It,shaderType:E.type,shaderName:E.name,vertexShader:Wt,fragmentShader:W,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:At,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:zt,batchingColor:zt&&X._colorsTexture!==null,instancing:ne,instancingColor:ne&&X.instanceColor!==null,instancingMorph:ne&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:gr,alphaToCoverage:!!E.alphaToCoverage,map:ie,matcap:H,envMap:ft,envMapMode:ft&&mt.mapping,envMapCubeUVHeight:it,aoMap:C,lightMap:Dt,bumpMap:dt,normalMap:vt,displacementMap:f&&yt,emissiveMap:Ot,normalMapObjectSpace:vt&&E.normalMapType===cp,normalMapTangentSpace:vt&&E.normalMapType===Dd,metalnessMap:Et,roughnessMap:R,anisotropy:y,anisotropyMap:Bt,clearcoat:z,clearcoatMap:Ht,clearcoatNormalMap:pe,clearcoatRoughnessMap:Tt,dispersion:ct,iridescence:xt,iridescenceMap:L,iridescenceThicknessMap:V,sheen:ut,sheenColorMap:tt,sheenRoughnessMap:et,specularMap:Rt,specularColorMap:Ct,specularIntensityMap:fe,transmission:Qt,transmissionMap:N,thicknessMap:Ut,gradientMap:st,opaque:E.transparent===!1&&E.blending===tr&&E.alphaToCoverage===!1,alphaMap:gt,alphaTest:Lt,alphaHash:Gt,combine:E.combine,mapUv:ie&&v(E.map.channel),aoMapUv:C&&v(E.aoMap.channel),lightMapUv:Dt&&v(E.lightMap.channel),bumpMapUv:dt&&v(E.bumpMap.channel),normalMapUv:vt&&v(E.normalMap.channel),displacementMapUv:yt&&v(E.displacementMap.channel),emissiveMapUv:Ot&&v(E.emissiveMap.channel),metalnessMapUv:Et&&v(E.metalnessMap.channel),roughnessMapUv:R&&v(E.roughnessMap.channel),anisotropyMapUv:Bt&&v(E.anisotropyMap.channel),clearcoatMapUv:Ht&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:L&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:V&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:et&&v(E.sheenRoughnessMap.channel),specularMapUv:Rt&&v(E.specularMap.channel),specularColorMapUv:Ct&&v(E.specularColorMap.channel),specularIntensityMapUv:fe&&v(E.specularIntensityMap.channel),transmissionMapUv:N&&v(E.transmissionMap.channel),thicknessMapUv:Ut&&v(E.thicknessMap.channel),alphaMapUv:gt&&v(E.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(vt||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!pt.attributes.uv&&(ie||gt),fog:!!nt,useFog:E.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ft,skinning:X.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:ie&&E.map.isVideoTexture===!0&&Ae.getTransfer(E.map.colorSpace)===Oe,decodeVideoTextureEmissive:Ot&&E.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(E.emissiveMap.colorSpace)===Oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vn,flipSided:E.side===Bn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:re&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&E.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(A(M,E),S(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function A(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function S(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function b(E){let M=x[E.type],P;if(M){let Y=xi[M];P=Up.clone(Y.uniforms)}else P=E.uniforms;return P}function B(E,M){let P;for(let Y=0,X=h.length;Y<X;Y++){let nt=h[Y];if(nt.cacheKey===M){P=nt,++P.usedTimes;break}}return P===void 0&&(P=new Gx(n,M,E,r),h.push(P)),P}function I(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function U(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:B,releaseProgram:I,releaseShaderCache:U,programs:h,dispose:D}}function Xx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function qx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ld(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,x,v,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:x,renderOrder:d.renderOrder,z:v,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,f,u,x,v,m){let p=o(d,f,u,x,v,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,x,v,m){let p=o(d,f,u,x,v,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||qx),i.length>1&&i.sort(f||ad),s.length>1&&s.sort(f||ad)}function h(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ld,n.set(i,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new xe};break;case"SpotLight":e={position:new k,direction:new k,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Jx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jx=0;function Qx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Kx(n){let t=new Zx,e=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Ve,o=new Ve;function a(c){let h=0,d=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let u=0,x=0,v=0,m=0,p=0,A=0,S=0,b=0,B=0,I=0,U=0;c.sort(Qx);for(let E=0,M=c.length;E<M;E++){let P=c[E],Y=P.color,X=P.intensity,nt=P.distance,pt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=Y.r*X,d+=Y.g*X,f+=Y.b*X;else if(P.isLightProbe){for(let lt=0;lt<9;lt++)i.probe[lt].addScaledVector(P.sh.coefficients[lt],X);U++}else if(P.isDirectionalLight){let lt=t.get(P);if(lt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let mt=P.shadow,it=e.get(P);it.shadowIntensity=mt.intensity,it.shadowBias=mt.bias,it.shadowNormalBias=mt.normalBias,it.shadowRadius=mt.radius,it.shadowMapSize=mt.mapSize,i.directionalShadow[u]=it,i.directionalShadowMap[u]=pt,i.directionalShadowMatrix[u]=P.shadow.matrix,A++}i.directional[u]=lt,u++}else if(P.isSpotLight){let lt=t.get(P);lt.position.setFromMatrixPosition(P.matrixWorld),lt.color.copy(Y).multiplyScalar(X),lt.distance=nt,lt.coneCos=Math.cos(P.angle),lt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),lt.decay=P.decay,i.spot[v]=lt;let mt=P.shadow;if(P.map&&(i.spotLightMap[B]=P.map,B++,mt.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=mt.matrix,P.castShadow){let it=e.get(P);it.shadowIntensity=mt.intensity,it.shadowBias=mt.bias,it.shadowNormalBias=mt.normalBias,it.shadowRadius=mt.radius,it.shadowMapSize=mt.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=pt,b++}v++}else if(P.isRectAreaLight){let lt=t.get(P);lt.color.copy(Y).multiplyScalar(X),lt.halfWidth.set(P.width*.5,0,0),lt.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=lt,m++}else if(P.isPointLight){let lt=t.get(P);if(lt.color.copy(P.color).multiplyScalar(P.intensity),lt.distance=P.distance,lt.decay=P.decay,P.castShadow){let mt=P.shadow,it=e.get(P);it.shadowIntensity=mt.intensity,it.shadowBias=mt.bias,it.shadowNormalBias=mt.normalBias,it.shadowRadius=mt.radius,it.shadowMapSize=mt.mapSize,it.shadowCameraNear=mt.camera.near,it.shadowCameraFar=mt.camera.far,i.pointShadow[x]=it,i.pointShadowMap[x]=pt,i.pointShadowMatrix[x]=P.shadow.matrix,S++}i.point[x]=lt,x++}else if(P.isHemisphereLight){let lt=t.get(P);lt.skyColor.copy(P.color).multiplyScalar(X),lt.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[p]=lt,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==u||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==A||D.numPointShadows!==S||D.numSpotShadows!==b||D.numSpotMaps!==B||D.numLightProbes!==U)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+B-I,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=U,D.directionalLength=u,D.pointLength=x,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=A,D.numPointShadows=S,D.numSpotShadows=b,D.numSpotMaps=B,D.numLightProbes=U,i.version=jx++)}function l(c,h){let d=0,f=0,u=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let S=c[p];if(S.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(S.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(S.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=i.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function cd(n){let t=new Kx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cd(n),t.set(s,[a])):r>=o.length?(a=new cd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rc=class extends ns{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends ns{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function i1(n,t,e){let i=new Wr,s=new kt,r=new kt,o=new ze,a=new Rc({depthPacking:lp}),l=new Cc,c={},h=e.maxTextureSize,d={[Ki]:Bn,[Bn]:Ki,[Vn]:Vn},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let x=new Je;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(I,U,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let E=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ji),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=p!==Li&&this.type===Li,nt=p===Li&&this.type!==Li;for(let pt=0,lt=I.length;pt<lt;pt++){let mt=I[pt],it=mt.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let It=it.getFrameExtents();if(s.multiply(It),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/It.x),s.x=r.x*It.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/It.y),s.y=r.y*It.y,it.mapSize.y=r.y)),it.map===null||X===!0||nt===!0){let J=this.type!==Li?{minFilter:ci,magFilter:ci}:{};it.map!==null&&it.map.dispose(),it.map=new hi(s.x,s.y,J),it.map.texture.name=mt.name+".shadowMap",it.camera.updateProjectionMatrix()}n.setRenderTarget(it.map),n.clear();let Nt=it.getViewportCount();for(let J=0;J<Nt;J++){let K=it.getViewport(J);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),Y.viewport(o),it.updateMatrices(mt,J),i=it.getFrustum(),b(U,D,it.camera,mt,this.type)}it.isPointLightShadow!==!0&&this.type===Li&&A(it,D),it.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,P)};function A(I,U){let D=t.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(U,null,D,f,v,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(U,null,D,u,v,null)}function S(I,U,D,E){let M=null,P=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)M=P;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let Y=M.uuid,X=U.uuid,nt=c[Y];nt===void 0&&(nt={},c[Y]=nt);let pt=nt[X];pt===void 0&&(pt=M.clone(),nt[X]=pt,U.addEventListener("dispose",B)),M=pt}if(M.visible=U.visible,M.wireframe=U.wireframe,E===Li?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:d[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=n.properties.get(M);Y.light=D}return M}function b(I,U,D,E,M){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Li)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);let X=t.update(I),nt=I.material;if(Array.isArray(nt)){let pt=X.groups;for(let lt=0,mt=pt.length;lt<mt;lt++){let it=pt[lt],It=nt[it.materialIndex];if(It&&It.visible){let Nt=S(I,It,E,M);I.onBeforeShadow(n,I,U,D,X,Nt,it),n.renderBufferDirect(D,null,X,Nt,I,it),I.onAfterShadow(n,I,U,D,X,Nt,it)}}}else if(nt.visible){let pt=S(I,nt,E,M);I.onBeforeShadow(n,I,U,D,X,pt,null),n.renderBufferDirect(D,null,X,pt,I,null),I.onAfterShadow(n,I,U,D,X,pt,null)}}let Y=I.children;for(let X=0,nt=Y.length;X<nt;X++)b(Y[X],U,D,E,M)}function B(I){I.target.removeEventListener("dispose",B);for(let D in c){let E=c[D],M=I.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var s1={[kl]:Dl,[Ul]:Bl,[Nl]:Ol,[sr]:Fl,[Dl]:kl,[Bl]:Ul,[Ol]:Nl,[Fl]:sr};function r1(n,t){function e(){let N=!1,Ut=new ze,st=null,gt=new ze(0,0,0,0);return{setMask:function(Lt){st!==Lt&&!N&&(n.colorMask(Lt,Lt,Lt,Lt),st=Lt)},setLocked:function(Lt){N=Lt},setClear:function(Lt,Gt,re,We,cn){cn===!0&&(Lt*=We,Gt*=We,re*=We),Ut.set(Lt,Gt,re,We),gt.equals(Ut)===!1&&(n.clearColor(Lt,Gt,re,We),gt.copy(Ut))},reset:function(){N=!1,st=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,Ut=!1,st=null,gt=null,Lt=null;return{setReversed:function(Gt){if(Ut!==Gt){let re=t.get("EXT_clip_control");Ut?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let We=Lt;Lt=null,this.setClear(We)}Ut=Gt},getReversed:function(){return Ut},setTest:function(Gt){Gt?St(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(Gt){st!==Gt&&!N&&(n.depthMask(Gt),st=Gt)},setFunc:function(Gt){if(Ut&&(Gt=s1[Gt]),gt!==Gt){switch(Gt){case kl:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Gt}},setLocked:function(Gt){N=Gt},setClear:function(Gt){Lt!==Gt&&(Ut&&(Gt=1-Gt),n.clearDepth(Gt),Lt=Gt)},reset:function(){N=!1,st=null,gt=null,Lt=null,Ut=!1}}}function s(){let N=!1,Ut=null,st=null,gt=null,Lt=null,Gt=null,re=null,We=null,cn=null;return{setTest:function(Le){N||(Le?St(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Le){Ut!==Le&&!N&&(n.stencilMask(Le),Ut=Le)},setFunc:function(Le,Cn,Kn){(st!==Le||gt!==Cn||Lt!==Kn)&&(n.stencilFunc(Le,Cn,Kn),st=Le,gt=Cn,Lt=Kn)},setOp:function(Le,Cn,Kn){(Gt!==Le||re!==Cn||We!==Kn)&&(n.stencilOp(Le,Cn,Kn),Gt=Le,re=Cn,We=Kn)},setLocked:function(Le){N=Le},setClear:function(Le){cn!==Le&&(n.clearStencil(Le),cn=Le)},reset:function(){N=!1,Ut=null,st=null,gt=null,Lt=null,Gt=null,re=null,We=null,cn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],x=null,v=!1,m=null,p=null,A=null,S=null,b=null,B=null,I=null,U=new xe(0,0,0),D=0,E=!1,M=null,P=null,Y=null,X=null,nt=null,pt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,mt=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(it)[1]),lt=mt>=1):it.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),lt=mt>=2);let It=null,Nt={},J=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),Wt=new ze().fromArray(J),W=new ze().fromArray(K);function Q(N,Ut,st,gt){let Lt=new Uint8Array(4),Gt=n.createTexture();n.bindTexture(N,Gt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<st;re++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Ut,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(Ut+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Gt}let At={};At[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(sr),dt(!1),vt(df),St(n.CULL_FACE),C(Ji);function St(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ne(N,Ut){return d[N]!==Ut?(n.bindFramebuffer(N,Ut),d[N]=Ut,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ut),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ut),!0):!1}function zt(N,Ut){let st=u,gt=!1;if(N){st=f.get(Ut),st===void 0&&(st=[],f.set(Ut,st));let Lt=N.textures;if(st.length!==Lt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Gt=0,re=Lt.length;Gt<re;Gt++)st[Gt]=n.COLOR_ATTACHMENT0+Gt;st.length=Lt.length,gt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,gt=!0);gt&&n.drawBuffers(st)}function ie(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let H={[ms]:n.FUNC_ADD,[Du]:n.FUNC_SUBTRACT,[Uu]:n.FUNC_REVERSE_SUBTRACT};H[Nu]=n.MIN,H[Fu]=n.MAX;let ft={[Bu]:n.ZERO,[Ou]:n.ONE,[zu]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[$u]:n.DST_COLOR,[Vu]:n.DST_ALPHA,[Hu]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Gu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[Zu]:n.CONSTANT_ALPHA,[Ju]:n.ONE_MINUS_CONSTANT_ALPHA};function C(N,Ut,st,gt,Lt,Gt,re,We,cn,Le){if(N===Ji){v===!0&&(Ft(n.BLEND),v=!1);return}if(v===!1&&(St(n.BLEND),v=!0),N!==ku){if(N!==m||Le!==E){if((p!==ms||b!==ms)&&(n.blendEquation(n.FUNC_ADD),p=ms,b=ms),Le)switch(N){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}A=null,S=null,B=null,I=null,U.set(0,0,0),D=0,m=N,E=Le}return}Lt=Lt||Ut,Gt=Gt||st,re=re||gt,(Ut!==p||Lt!==b)&&(n.blendEquationSeparate(H[Ut],H[Lt]),p=Ut,b=Lt),(st!==A||gt!==S||Gt!==B||re!==I)&&(n.blendFuncSeparate(ft[st],ft[gt],ft[Gt],ft[re]),A=st,S=gt,B=Gt,I=re),(We.equals(U)===!1||cn!==D)&&(n.blendColor(We.r,We.g,We.b,cn),U.copy(We),D=cn),m=N,E=!1}function Dt(N,Ut){N.side===Vn?Ft(n.CULL_FACE):St(n.CULL_FACE);let st=N.side===Bn;Ut&&(st=!st),dt(st),N.blending===tr&&N.transparent===!1?C(Ji):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;a.setTest(gt),gt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function vt(N){N!==Iu?(St(n.CULL_FACE),N!==P&&(N===df?n.cullFace(n.BACK):N===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),P=N}function yt(N){N!==Y&&(lt&&n.lineWidth(N),Y=N)}function Ot(N,Ut,st){N?(St(n.POLYGON_OFFSET_FILL),(X!==Ut||nt!==st)&&(n.polygonOffset(Ut,st),X=Ut,nt=st)):Ft(n.POLYGON_OFFSET_FILL)}function Et(N){N?St(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function R(N){N===void 0&&(N=n.TEXTURE0+pt-1),It!==N&&(n.activeTexture(N),It=N)}function y(N,Ut,st){st===void 0&&(It===null?st=n.TEXTURE0+pt-1:st=It);let gt=Nt[st];gt===void 0&&(gt={type:void 0,texture:void 0},Nt[st]=gt),(gt.type!==N||gt.texture!==Ut)&&(It!==st&&(n.activeTexture(st),It=st),n.bindTexture(N,Ut||At[N]),gt.type=N,gt.texture=Ut)}function z(){let N=Nt[It];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function L(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(N){Wt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function et(N){W.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function Rt(N,Ut){let st=c.get(Ut);st===void 0&&(st=new WeakMap,c.set(Ut,st));let gt=st.get(N);gt===void 0&&(gt=n.getUniformBlockIndex(Ut,N.name),st.set(N,gt))}function Ct(N,Ut){let gt=c.get(Ut).get(N);l.get(Ut)!==gt&&(n.uniformBlockBinding(Ut,gt,N.__bindingPointIndex),l.set(Ut,gt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},It=null,Nt={},d={},f=new WeakMap,u=[],x=null,v=!1,m=null,p=null,A=null,S=null,b=null,B=null,I=null,U=new xe(0,0,0),D=0,E=!1,M=null,P=null,Y=null,X=null,nt=null,Wt.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Ft,bindFramebuffer:ne,drawBuffers:zt,useProgram:ie,setBlending:C,setMaterial:Dt,setFlipSided:dt,setCullFace:vt,setLineWidth:yt,setPolygonOffset:Ot,setScissorTest:Et,activeTexture:R,bindTexture:y,unbindTexture:z,compressedTexImage2D:ct,compressedTexImage3D:xt,texImage2D:L,texImage3D:V,updateUBOMapping:Rt,uniformBlockBinding:Ct,texStorage2D:pe,texStorage3D:Tt,texSubImage2D:ut,texSubImage3D:Qt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:tt,viewport:et,reset:fe}}function hd(n,t,e,i){let s=o1(i);switch(e){case Ad:return n*t;case Cd:return n*t;case Id:return n*t*2;case Pd:return n*t/s.components*s.byteLength;case lh:return n*t/s.components*s.byteLength;case Ld:return n*t*2/s.components*s.byteLength;case ch:return n*t*2/s.components*s.byteLength;case Rd:return n*t*3/s.components*s.byteLength;case li:return n*t*4/s.components*s.byteLength;case hh:return n*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Xl:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Wl:return Math.max(n,8)*Math.max(t,8)/2;case ql:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jo:case hc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kd:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(n){switch(n){case Fi:case Sd:return{byteLength:1,components:1};case Gr:case Ed:case eo:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case _s:case rh:case Di:return{byteLength:4,components:1};case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function a1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return u?new OffscreenCanvas(R,y):Ko("canvas")}function v(R,y,z){let ct=1,xt=Et(R);if((xt.width>z||xt.height>z)&&(ct=z/Math.max(xt.width,xt.height)),ct<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(ct*xt.width),Qt=Math.floor(ct*xt.height);d===void 0&&(d=x(ut,Qt));let Bt=y?x(ut,Qt):d;return Bt.width=ut,Bt.height=Qt,Bt.getContext("2d").drawImage(R,0,0,ut,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ut+"x"+Qt+")."),Bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,y,z,ct,xt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut=y;if(y===n.RED&&(z===n.FLOAT&&(ut=n.R32F),z===n.HALF_FLOAT&&(ut=n.R16F),z===n.UNSIGNED_BYTE&&(ut=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ut=n.R8UI),z===n.UNSIGNED_SHORT&&(ut=n.R16UI),z===n.UNSIGNED_INT&&(ut=n.R32UI),z===n.BYTE&&(ut=n.R8I),z===n.SHORT&&(ut=n.R16I),z===n.INT&&(ut=n.R32I)),y===n.RG&&(z===n.FLOAT&&(ut=n.RG32F),z===n.HALF_FLOAT&&(ut=n.RG16F),z===n.UNSIGNED_BYTE&&(ut=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ut=n.RG8UI),z===n.UNSIGNED_SHORT&&(ut=n.RG16UI),z===n.UNSIGNED_INT&&(ut=n.RG32UI),z===n.BYTE&&(ut=n.RG8I),z===n.SHORT&&(ut=n.RG16I),z===n.INT&&(ut=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),z===n.UNSIGNED_INT&&(ut=n.RGB32UI),z===n.BYTE&&(ut=n.RGB8I),z===n.SHORT&&(ut=n.RGB16I),z===n.INT&&(ut=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),z===n.UNSIGNED_INT&&(ut=n.RGBA32UI),z===n.BYTE&&(ut=n.RGBA8I),z===n.SHORT&&(ut=n.RGBA16I),z===n.INT&&(ut=n.RGBA32I)),y===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),y===n.RGBA){let Qt=xt?Aa:Ae.getTransfer(ct);z===n.FLOAT&&(ut=n.RGBA32F),z===n.HALF_FLOAT&&(ut=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ut=Qt===Oe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(R,y){let z;return R?y===null||y===_s||y===ar?z=n.DEPTH24_STENCIL8:y===Di?z=n.DEPTH32F_STENCIL8:y===Gr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_s||y===ar?z=n.DEPTH_COMPONENT24:y===Di?z=n.DEPTH_COMPONENT32F:y===Gr&&(z=n.DEPTH_COMPONENT16),z}function B(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ci&&R.minFilter!==yi?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){let y=R.target;y.removeEventListener("dispose",I),D(y),y.isVideoTexture&&h.delete(y)}function U(R){let y=R.target;y.removeEventListener("dispose",U),M(y)}function D(R){let y=i.get(R);if(y.__webglInit===void 0)return;let z=R.source,ct=f.get(z);if(ct){let xt=ct[y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&E(R),Object.keys(ct).length===0&&f.delete(z)}i.remove(R)}function E(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let z=R.source,ct=f.get(z);delete ct[y.__cacheKey],o.memory.textures--}function M(R){let y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(y.__webglFramebuffer[ct]))for(let xt=0;xt<y.__webglFramebuffer[ct].length;xt++)n.deleteFramebuffer(y.__webglFramebuffer[ct][xt]);else n.deleteFramebuffer(y.__webglFramebuffer[ct]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ct])}else{if(Array.isArray(y.__webglFramebuffer))for(let ct=0;ct<y.__webglFramebuffer.length;ct++)n.deleteFramebuffer(y.__webglFramebuffer[ct]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ct=0;ct<y.__webglColorRenderbuffer.length;ct++)y.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ct]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=R.textures;for(let ct=0,xt=z.length;ct<xt;ct++){let ut=i.get(z[ct]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(z[ct])}i.remove(R)}let P=0;function Y(){P=0}function X(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function nt(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function pt(R,y){let z=i.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let ct=R.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,R,y);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function lt(R,y){let z=i.get(R);if(R.version>0&&z.__version!==R.version){W(z,R,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function mt(R,y){let z=i.get(R);if(R.version>0&&z.__version!==R.version){W(z,R,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function it(R,y){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Q(z,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let It={[Vr]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},Nt={[ci]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Ja]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},J={[hp]:n.NEVER,[gp]:n.ALWAYS,[fp]:n.LESS,[Ud]:n.LEQUAL,[dp]:n.EQUAL,[mp]:n.GEQUAL,[up]:n.GREATER,[pp]:n.NOTEQUAL};function K(R,y){if(y.type===Di&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yi||y.magFilter===Ja||y.magFilter===vo||y.magFilter===vs||y.minFilter===yi||y.minFilter===Ja||y.minFilter===vo||y.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,It[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,It[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,It[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Nt[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Nt[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,J[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ci||y.minFilter!==vo&&y.minFilter!==vs||y.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",I));let ct=y.source,xt=f.get(ct);xt===void 0&&(xt={},f.set(ct,xt));let ut=nt(y);if(ut!==R.__cacheKey){xt[ut]===void 0&&(xt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),xt[ut].usedTimes++;let Qt=xt[R.__cacheKey];Qt!==void 0&&(xt[R.__cacheKey].usedTimes--,Qt.usedTimes===0&&E(y)),R.__cacheKey=ut,R.__webglTexture=xt[ut].texture}return z}function W(R,y,z){let ct=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ct=n.TEXTURE_3D);let xt=Wt(R,y),ut=y.source;e.bindTexture(ct,R.__webglTexture,n.TEXTURE0+z);let Qt=i.get(ut);if(ut.version!==Qt.__version||xt===!0){e.activeTexture(n.TEXTURE0+z);let Bt=Ae.getPrimaries(Ae.workingColorSpace),Ht=y.colorSpace===Zi?null:Ae.getPrimaries(y.colorSpace),pe=y.colorSpace===Zi||Bt===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Tt=v(y.image,!1,s.maxTextureSize);Tt=Ot(y,Tt);let L=r.convert(y.format,y.colorSpace),V=r.convert(y.type),tt=S(y.internalFormat,L,V,y.colorSpace,y.isVideoTexture);K(ct,y);let et,Rt=y.mipmaps,Ct=y.isVideoTexture!==!0,fe=Qt.__version===void 0||xt===!0,N=ut.dataReady,Ut=B(y,Tt);if(y.isDepthTexture)tt=b(y.format===lr,y.type),fe&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,tt,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,tt,Tt.width,Tt.height,0,L,V,null));else if(y.isDataTexture)if(Rt.length>0){Ct&&fe&&e.texStorage2D(n.TEXTURE_2D,Ut,tt,Rt[0].width,Rt[0].height);for(let st=0,gt=Rt.length;st<gt;st++)et=Rt[st],Ct?N&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,et.width,et.height,L,V,et.data):e.texImage2D(n.TEXTURE_2D,st,tt,et.width,et.height,0,L,V,et.data);y.generateMipmaps=!1}else Ct?(fe&&e.texStorage2D(n.TEXTURE_2D,Ut,tt,Tt.width,Tt.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt.width,Tt.height,L,V,Tt.data)):e.texImage2D(n.TEXTURE_2D,0,tt,Tt.width,Tt.height,0,L,V,Tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ct&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,tt,Rt[0].width,Rt[0].height,Tt.depth);for(let st=0,gt=Rt.length;st<gt;st++)if(et=Rt[st],y.format!==li)if(L!==null)if(Ct){if(N)if(y.layerUpdates.size>0){let Lt=hd(et.width,et.height,y.format,y.type);for(let Gt of y.layerUpdates){let re=et.data.subarray(Gt*Lt/et.data.BYTES_PER_ELEMENT,(Gt+1)*Lt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Gt,et.width,et.height,1,L,re)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,et.width,et.height,Tt.depth,L,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,tt,et.width,et.height,Tt.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,et.width,et.height,Tt.depth,L,V,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,tt,et.width,et.height,Tt.depth,0,L,V,et.data)}else{Ct&&fe&&e.texStorage2D(n.TEXTURE_2D,Ut,tt,Rt[0].width,Rt[0].height);for(let st=0,gt=Rt.length;st<gt;st++)et=Rt[st],y.format!==li?L!==null?Ct?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,et.width,et.height,L,et.data):e.compressedTexImage2D(n.TEXTURE_2D,st,tt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?N&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,et.width,et.height,L,V,et.data):e.texImage2D(n.TEXTURE_2D,st,tt,et.width,et.height,0,L,V,et.data)}else if(y.isDataArrayTexture)if(Ct){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,tt,Tt.width,Tt.height,Tt.depth),N)if(y.layerUpdates.size>0){let st=hd(Tt.width,Tt.height,y.format,y.type);for(let gt of y.layerUpdates){let Lt=Tt.data.subarray(gt*st/Tt.data.BYTES_PER_ELEMENT,(gt+1)*st/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,Tt.width,Tt.height,1,L,V,Lt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,L,V,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Tt.width,Tt.height,Tt.depth,0,L,V,Tt.data);else if(y.isData3DTexture)Ct?(fe&&e.texStorage3D(n.TEXTURE_3D,Ut,tt,Tt.width,Tt.height,Tt.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,L,V,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,tt,Tt.width,Tt.height,Tt.depth,0,L,V,Tt.data);else if(y.isFramebufferTexture){if(fe)if(Ct)e.texStorage2D(n.TEXTURE_2D,Ut,tt,Tt.width,Tt.height);else{let st=Tt.width,gt=Tt.height;for(let Lt=0;Lt<Ut;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,tt,st,gt,0,L,V,null),st>>=1,gt>>=1}}else if(Rt.length>0){if(Ct&&fe){let st=Et(Rt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,tt,st.width,st.height)}for(let st=0,gt=Rt.length;st<gt;st++)et=Rt[st],Ct?N&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,L,V,et):e.texImage2D(n.TEXTURE_2D,st,tt,L,V,et);y.generateMipmaps=!1}else if(Ct){if(fe){let st=Et(Tt);e.texStorage2D(n.TEXTURE_2D,Ut,tt,st.width,st.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,L,V,Tt)}else e.texImage2D(n.TEXTURE_2D,0,tt,L,V,Tt);m(y)&&p(ct),Qt.__version=ut.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Q(R,y,z){if(y.image.length!==6)return;let ct=Wt(R,y),xt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let ut=i.get(xt);if(xt.version!==ut.__version||ct===!0){e.activeTexture(n.TEXTURE0+z);let Qt=Ae.getPrimaries(Ae.workingColorSpace),Bt=y.colorSpace===Zi?null:Ae.getPrimaries(y.colorSpace),Ht=y.colorSpace===Zi||Qt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let pe=y.isCompressedTexture||y.image[0].isCompressedTexture,Tt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let gt=0;gt<6;gt++)!pe&&!Tt?L[gt]=v(y.image[gt],!0,s.maxCubemapSize):L[gt]=Tt?y.image[gt].image:y.image[gt],L[gt]=Ot(y,L[gt]);let V=L[0],tt=r.convert(y.format,y.colorSpace),et=r.convert(y.type),Rt=S(y.internalFormat,tt,et,y.colorSpace),Ct=y.isVideoTexture!==!0,fe=ut.__version===void 0||ct===!0,N=xt.dataReady,Ut=B(y,V);K(n.TEXTURE_CUBE_MAP,y);let st;if(pe){Ct&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Rt,V.width,V.height);for(let gt=0;gt<6;gt++){st=L[gt].mipmaps;for(let Lt=0;Lt<st.length;Lt++){let Gt=st[Lt];y.format!==li?tt!==null?Ct?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt,0,0,Gt.width,Gt.height,tt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt,Rt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt,0,0,Gt.width,Gt.height,tt,et,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt,Rt,Gt.width,Gt.height,0,tt,et,Gt.data)}}}else{if(st=y.mipmaps,Ct&&fe){st.length>0&&Ut++;let gt=Et(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Rt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Tt){Ct?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,L[gt].width,L[gt].height,tt,et,L[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Rt,L[gt].width,L[gt].height,0,tt,et,L[gt].data);for(let Lt=0;Lt<st.length;Lt++){let re=st[Lt].image[gt].image;Ct?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt+1,0,0,re.width,re.height,tt,et,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt+1,Rt,re.width,re.height,0,tt,et,re.data)}}else{Ct?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt,et,L[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Rt,tt,et,L[gt]);for(let Lt=0;Lt<st.length;Lt++){let Gt=st[Lt];Ct?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt+1,0,0,tt,et,Gt.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt+1,Rt,tt,et,Gt.image[gt])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),ut.__version=xt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function At(R,y,z,ct,xt,ut){let Qt=r.convert(z.format,z.colorSpace),Bt=r.convert(z.type),Ht=S(z.internalFormat,Qt,Bt,z.colorSpace),pe=i.get(y),Tt=i.get(z);if(Tt.__renderTarget=y,!pe.__hasExternalTextures){let L=Math.max(1,y.width>>ut),V=Math.max(1,y.height>>ut);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,ut,Ht,L,V,y.depth,0,Qt,Bt,null):e.texImage2D(xt,ut,Ht,L,V,0,Qt,Bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,xt,Tt.__webglTexture,0,dt(y)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,xt,Tt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(R,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let ct=y.depthTexture,xt=ct&&ct.isDepthTexture?ct.type:null,ut=b(y.stencilBuffer,xt),Qt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=dt(y);vt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,ut,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ut,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Qt,n.RENDERBUFFER,R)}else{let ct=y.textures;for(let xt=0;xt<ct.length;xt++){let ut=ct[xt],Qt=r.convert(ut.format,ut.colorSpace),Bt=r.convert(ut.type),Ht=S(ut.internalFormat,Qt,Bt,ut.colorSpace),pe=dt(y);z&&vt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Ht,y.width,y.height):vt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Ht,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ht,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=i.get(y.depthTexture);ct.__renderTarget=y,(!ct.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),pt(y.depthTexture,0);let xt=ct.__webglTexture,ut=dt(y);if(y.depthTexture.format===er)vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0);else if(y.depthTexture.format===lr)vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function ne(R){let y=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ct=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ct){let xt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ct.removeEventListener("dispose",xt)};ct.addEventListener("dispose",xt),y.__depthDisposeCallback=xt}y.__boundDepthTexture=ct}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ft(y.__webglFramebuffer,R)}else if(z){y.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ct]),y.__webglDepthbuffer[ct]===void 0)y.__webglDepthbuffer[ct]=n.createRenderbuffer(),St(y.__webglDepthbuffer[ct],R,!1);else{let xt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),St(y.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,y,z){let ct=i.get(R);y!==void 0&&At(ct.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ne(R)}function ie(R){let y=R.texture,z=i.get(R),ct=i.get(y);R.addEventListener("dispose",U);let xt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,Qt=xt.length>1;if(Qt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=y.version,o.memory.textures++),ut){z.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[Bt]=[];for(let Ht=0;Ht<y.mipmaps.length;Ht++)z.__webglFramebuffer[Bt][Ht]=n.createFramebuffer()}else z.__webglFramebuffer[Bt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Bt=0;Bt<y.mipmaps.length;Bt++)z.__webglFramebuffer[Bt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Qt)for(let Bt=0,Ht=xt.length;Bt<Ht;Bt++){let pe=i.get(xt[Bt]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Bt=0;Bt<xt.length;Bt++){let Ht=xt[Bt];z.__webglColorRenderbuffer[Bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Bt]);let pe=r.convert(Ht.format,Ht.colorSpace),Tt=r.convert(Ht.type),L=S(Ht.internalFormat,pe,Tt,Ht.colorSpace,R.isXRRenderTarget===!0),V=dt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,z.__webglColorRenderbuffer[Bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),St(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),K(n.TEXTURE_CUBE_MAP,y);for(let Bt=0;Bt<6;Bt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ht=0;Ht<y.mipmaps.length;Ht++)At(z.__webglFramebuffer[Bt][Ht],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht);else At(z.__webglFramebuffer[Bt],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let Bt=0,Ht=xt.length;Bt<Ht;Bt++){let pe=xt[Bt],Tt=i.get(pe);e.bindTexture(n.TEXTURE_2D,Tt.__webglTexture),K(n.TEXTURE_2D,pe),At(z.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,0),m(pe)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Bt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Bt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Bt,ct.__webglTexture),K(Bt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ht=0;Ht<y.mipmaps.length;Ht++)At(z.__webglFramebuffer[Ht],R,y,n.COLOR_ATTACHMENT0,Bt,Ht);else At(z.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,Bt,0);m(y)&&p(Bt),e.unbindTexture()}R.depthBuffer&&ne(R)}function H(R){let y=R.textures;for(let z=0,ct=y.length;z<ct;z++){let xt=y[z];if(m(xt)){let ut=A(R),Qt=i.get(xt).__webglTexture;e.bindTexture(ut,Qt),p(ut),e.unbindTexture()}}}let ft=[],C=[];function Dt(R){if(R.samples>0){if(vt(R)===!1){let y=R.textures,z=R.width,ct=R.height,xt=n.COLOR_BUFFER_BIT,ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Qt=i.get(R),Bt=y.length>1;if(Bt)for(let Ht=0;Ht<y.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ht=0;Ht<y.length;Ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),Bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ht]);let pe=i.get(y[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,z,ct,0,0,z,ct,xt,n.NEAREST),l===!0&&(ft.length=0,C.length=0,ft.push(n.COLOR_ATTACHMENT0+Ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(ut),C.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Bt)for(let Ht=0;Ht<y.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[Ht]);let pe=i.get(y[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,pe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function yt(R){let y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ot(R,y){let z=R.colorSpace,ct=R.format,xt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==gr&&z!==Zi&&(Ae.getTransfer(z)===Oe?(ct!==li||xt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=pt,this.setTexture2DArray=lt,this.setTexture3D=mt,this.setTextureCube=it,this.rebindTextures=zt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=At,this.useMultisampledRTT=vt}function l1(n,t){function e(i,s=Zi){let r,o=Ae.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.BYTE;if(i===Ed)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===rh)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===eo)return n.HALF_FLOAT;if(i===Ad)return n.ALPHA;if(i===Rd)return n.RGB;if(i===li)return n.RGBA;if(i===Cd)return n.LUMINANCE;if(i===Id)return n.LUMINANCE_ALPHA;if(i===er)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Pd)return n.RED;if(i===lh)return n.RED_INTEGER;if(i===Ld)return n.RG;if(i===ch)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===Xo||i===qo||i===Yo||i===Zo)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===$l||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ql||i===Yl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===jl||i===Ql||i===Kl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===hc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===dc||i===uc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ic=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&f>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bi({vertexShader:h1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends ts{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,x=null,v=new Pc,m=e.getContextAttributes(),p=null,A=null,S=[],b=[],B=new kt,I=null,U=new yn;U.viewport=new ze;let D=new yn;D.viewport=new ze;let E=[U,D],M=new Ic,P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=S[W];return Q===void 0&&(Q=new Or,S[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=S[W];return Q===void 0&&(Q=new Or,S[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=S[W];return Q===void 0&&(Q=new Or,S[W]=Q),Q.getHandSpace()};function X(W){let Q=b.indexOf(W.inputSource);if(Q===-1)return;let At=S[Q];At!==void 0&&(At.update(W.inputSource,W.frame,c||o),At.dispatchEvent({type:W.type,data:W.inputSource}))}function nt(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",pt);for(let W=0;W<S.length;W++){let Q=b[W];Q!==null&&(b[W]=null,S[W].disconnect(Q))}P=null,Y=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,A=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",pt),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new hi(u.framebufferWidth,u.framebufferHeight,{format:li,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,At=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?lr:er,At=m.stencil?ar:_s);let Ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new hi(f.textureWidth,f.textureHeight,{format:li,type:Fi,depthTexture:new la(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function pt(W){for(let Q=0;Q<W.removed.length;Q++){let At=W.removed[Q],St=b.indexOf(At);St>=0&&(b[St]=null,S[St].disconnect(At))}for(let Q=0;Q<W.added.length;Q++){let At=W.added[Q],St=b.indexOf(At);if(St===-1){for(let ne=0;ne<S.length;ne++)if(ne>=b.length){b.push(At),St=ne;break}else if(b[ne]===null){b[ne]=At,St=ne;break}if(St===-1)break}let Ft=S[St];Ft&&Ft.connect(At)}}let lt=new k,mt=new k;function it(W,Q,At){lt.setFromMatrixPosition(Q.matrixWorld),mt.setFromMatrixPosition(At.matrixWorld);let St=lt.distanceTo(mt),Ft=Q.projectionMatrix.elements,ne=At.projectionMatrix.elements,zt=Ft[14]/(Ft[10]-1),ie=Ft[14]/(Ft[10]+1),H=(Ft[9]+1)/Ft[5],ft=(Ft[9]-1)/Ft[5],C=(Ft[8]-1)/Ft[0],Dt=(ne[8]+1)/ne[0],dt=zt*C,vt=zt*Dt,yt=St/(-C+Dt),Ot=yt*-C;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(yt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ft[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Et=zt+yt,R=ie+yt,y=dt-Ot,z=vt+(St-Ot),ct=H*ie/R*Et,xt=ft*ie/R*Et;W.projectionMatrix.makePerspective(y,z,ct,xt,Et,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function It(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,At=W.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(At=v.depthFar)),M.near=D.near=U.near=Q,M.far=D.far=U.far=At,(P!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,Y=M.far),U.layers.mask=W.layers.mask|2,D.layers.mask=W.layers.mask|4,M.layers.mask=U.layers.mask|D.layers.mask;let St=W.parent,Ft=M.cameras;It(M,St);for(let ne=0;ne<Ft.length;ne++)It(Ft[ne],St);Ft.length===2?it(M,U,D):M.projectionMatrix.copy(U.projectionMatrix),Nt(W,M,St)};function Nt(W,Q,At){At===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(At.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=gc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let J=null;function K(W,Q){if(h=Q.getViewerPose(c||o),x=Q,h!==null){let At=h.views;u!==null&&(t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A));let St=!1;At.length!==M.cameras.length&&(M.cameras.length=0,St=!0);for(let ne=0;ne<At.length;ne++){let zt=At[ne],ie=null;if(u!==null)ie=u.getViewport(zt);else{let ft=d.getViewSubImage(f,zt);ie=ft.viewport,ne===0&&(t.setRenderTargetTextures(A,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(A))}let H=E[ne];H===void 0&&(H=new yn,H.layers.enable(ne),H.viewport=new ze,E[ne]=H),H.matrix.fromArray(zt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(zt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ie.x,ie.y,ie.width,ie.height),ne===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),St===!0&&M.cameras.push(H)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let ne=d.getDepthInformation(At[0]);ne&&ne.isValid&&ne.texture&&v.init(t,ne,s.renderState)}}for(let At=0;At<S.length;At++){let St=b[At],Ft=S[At];St!==null&&Ft!==void 0&&Ft.update(St,Q,c||o)}J&&J(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let Wt=new Od;Wt.setAnimationLoop(K),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},us=new vi,d1=new Ve;function u1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,S,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),S=A.envMap,b=A.envMapRotation;S&&(m.envMap.value=S,us.copy(b),us.x*=-1,us.y*=-1,us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(us)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function p1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,S){let b=S.program;i.uniformBlockBinding(A,b)}function c(A,S){let b=s[A.id];b===void 0&&(x(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",m));let B=S.program;i.updateUBOMapping(A,B);let I=t.render.frame;r[A.id]!==I&&(f(A),r[A.id]=I)}function h(A){let S=d();A.__bindingPointIndex=S;let b=n.createBuffer(),B=A.__size,I=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,B,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let S=s[A.id],b=A.uniforms,B=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let I=0,U=b.length;I<U;I++){let D=Array.isArray(b[I])?b[I]:[b[I]];for(let E=0,M=D.length;E<M;E++){let P=D[E];if(u(P,I,E,B)===!0){let Y=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],nt=0;for(let pt=0;pt<X.length;pt++){let lt=X[pt],mt=v(lt);typeof lt=="number"||typeof lt=="boolean"?(P.__data[0]=lt,n.bufferSubData(n.UNIFORM_BUFFER,Y+nt,P.__data)):lt.isMatrix3?(P.__data[0]=lt.elements[0],P.__data[1]=lt.elements[1],P.__data[2]=lt.elements[2],P.__data[3]=0,P.__data[4]=lt.elements[3],P.__data[5]=lt.elements[4],P.__data[6]=lt.elements[5],P.__data[7]=0,P.__data[8]=lt.elements[6],P.__data[9]=lt.elements[7],P.__data[10]=lt.elements[8],P.__data[11]=0):(lt.toArray(P.__data,nt),nt+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(A,S,b,B){let I=A.value,U=S+"_"+b;if(B[U]===void 0)return typeof I=="number"||typeof I=="boolean"?B[U]=I:B[U]=I.clone(),!0;{let D=B[U];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return B[U]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function x(A){let S=A.uniforms,b=0,B=16;for(let U=0,D=S.length;U<D;U++){let E=Array.isArray(S[U])?S[U]:[S[U]];for(let M=0,P=E.length;M<P;M++){let Y=E[M],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let nt=0,pt=X.length;nt<pt;nt++){let lt=X[nt],mt=v(lt),it=b%B,It=it%mt.boundary,Nt=it+It;b+=It,Nt!==0&&B-Nt<mt.storage&&(b+=B-Nt),Y.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=mt.storage}}}let I=b%B;return I>0&&(b+=B-I),A.__size=b,A.__cache={},this}function v(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ca=class{constructor(t={}){let{canvas:e=yp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,A=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=ji,this.toneMappingExposure=1;let b=this,B=!1,I=0,U=0,D=null,E=-1,M=null,P=new ze,Y=new ze,X=null,nt=new xe(0),pt=0,lt=e.width,mt=e.height,it=1,It=null,Nt=null,J=new ze(0,0,lt,mt),K=new ze(0,0,lt,mt),Wt=!1,W=new Wr,Q=!1,At=!1,St=new Ve,Ft=new Ve,ne=new k,zt=new ze,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function ft(){return D===null?it:1}let C=i;function Dt(w,G){return e.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ih}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),C===null){let G="webgl2";if(C=Dt(G,w),C===null)throw Dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let dt,vt,yt,Ot,Et,R,y,z,ct,xt,ut,Qt,Bt,Ht,pe,Tt,L,V,tt,et,Rt,Ct,fe,N;function Ut(){dt=new Ig(C),dt.init(),Ct=new l1(C,dt),vt=new Sg(C,dt,t,Ct),yt=new r1(C,dt),vt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Ot=new kg(C),Et=new Xx,R=new a1(C,dt,yt,Et,vt,Ct,Ot),y=new Tg(b),z=new Cg(b),ct=new zp(C),fe=new Mg(C,ct),xt=new Pg(C,ct,Ot,fe),ut=new Ug(C,xt,ct,Ot),tt=new Dg(C,vt,R),Tt=new Eg(Et),Qt=new Wx(b,y,z,dt,vt,fe,Tt),Bt=new u1(b,Et),Ht=new Yx,pe=new t1(dt),V=new _g(b,y,z,yt,ut,u,l),L=new i1(b,ut,vt),N=new p1(C,Ot,vt,yt),et=new wg(C,dt,Ot),Rt=new Lg(C,dt,Ot),Ot.programs=Qt.programs,b.capabilities=vt,b.extensions=dt,b.properties=Et,b.renderLists=Ht,b.shadowMap=L,b.state=yt,b.info=Ot}Ut();let st=new Lc(b,C);this.xr=st,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(w){w!==void 0&&(it=w,this.setSize(lt,mt,!1))},this.getSize=function(w){return w.set(lt,mt)},this.setSize=function(w,G,ot=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=w,mt=G,e.width=Math.floor(w*it),e.height=Math.floor(G*it),ot===!0&&(e.style.width=w+"px",e.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(lt*it,mt*it).floor()},this.setDrawingBufferSize=function(w,G,ot){lt=w,mt=G,it=ot,e.width=Math.floor(w*ot),e.height=Math.floor(G*ot),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,G,ot,at){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,G,ot,at),yt.viewport(P.copy(J).multiplyScalar(it).round())},this.getScissor=function(w){return w.copy(K)},this.setScissor=function(w,G,ot,at){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,G,ot,at),yt.scissor(Y.copy(K).multiplyScalar(it).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){yt.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){It=w},this.setTransparentSort=function(w){Nt=w},this.getClearColor=function(w){return w.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(w=!0,G=!0,ot=!0){let at=0;if(w){let $=!1;if(D!==null){let Mt=D.texture.format;$=Mt===hh||Mt===ch||Mt===lh}if($){let Mt=D.texture.type,$t=Mt===Fi||Mt===_s||Mt===Gr||Mt===ar||Mt===oh||Mt===ah,te=V.getClearColor(),qt=V.getClearAlpha(),he=te.r,ue=te.g,ee=te.b;$t?(x[0]=he,x[1]=ue,x[2]=ee,x[3]=qt,C.clearBufferuiv(C.COLOR,0,x)):(v[0]=he,v[1]=ue,v[2]=ee,v[3]=qt,C.clearBufferiv(C.COLOR,0,v))}else at|=C.COLOR_BUFFER_BIT}G&&(at|=C.DEPTH_BUFFER_BIT),ot&&(at|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Ht.dispose(),pe.dispose(),Et.dispose(),y.dispose(),z.dispose(),ut.dispose(),fe.dispose(),N.dispose(),Qt.dispose(),st.dispose(),st.removeEventListener("sessionstart",ti),st.removeEventListener("sessionend",io),Si.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let w=Ot.autoReset,G=L.enabled,ot=L.autoUpdate,at=L.needsUpdate,$=L.type;Ut(),Ot.autoReset=w,L.enabled=G,L.autoUpdate=ot,L.needsUpdate=at,L.type=$}function Gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){let G=w.target;G.removeEventListener("dispose",re),We(G)}function We(w){cn(w),Et.remove(w)}function cn(w){let G=Et.get(w).programs;G!==void 0&&(G.forEach(function(ot){Qt.releaseProgram(ot)}),w.isShaderMaterial&&Qt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ot,at,$,Mt){G===null&&(G=ie);let $t=$.isMesh&&$.matrixWorld.determinant()<0,te=Mr(w,G,ot,at,$);yt.setMaterial(at,$t);let qt=ot.index,he=1;if(at.wireframe===!0){if(qt=xt.getWireframeAttribute(ot),qt===void 0)return;he=2}let ue=ot.drawRange,ee=ot.attributes.position,Me=ue.start*he,Fe=(ue.start+ue.count)*he;Mt!==null&&(Me=Math.max(Me,Mt.start*he),Fe=Math.min(Fe,(Mt.start+Mt.count)*he)),qt!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,qt.count)):ee!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,ee.count));let De=Fe-Me;if(De<0||De===1/0)return;fe.setup($,at,te,ot,qt);let hn,Ie=et;if(qt!==null&&(hn=ct.get(qt),Ie=Rt,Ie.setIndex(hn)),$.isMesh)at.wireframe===!0?(yt.setLineWidth(at.wireframeLinewidth*ft()),Ie.setMode(C.LINES)):Ie.setMode(C.TRIANGLES);else if($.isLine){let Xt=at.linewidth;Xt===void 0&&(Xt=1),yt.setLineWidth(Xt*ft()),$.isLineSegments?Ie.setMode(C.LINES):$.isLineLoop?Ie.setMode(C.LINE_LOOP):Ie.setMode(C.LINE_STRIP)}else $.isPoints?Ie.setMode(C.POINTS):$.isSprite&&Ie.setMode(C.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Xt=$._multiDrawStarts,qe=$._multiDrawCounts,oe=$._multiDrawCount,mn=qt?ct.get(qt).bytesPerElement:1,On=Et.get(at).currentProgram.getUniforms();for(let Te=0;Te<oe;Te++)On.setValue(C,"_gl_DrawID",Te),Ie.render(Xt[Te]/mn,qe[Te])}else if($.isInstancedMesh)Ie.renderInstances(Me,De,$.count);else if(ot.isInstancedBufferGeometry){let Xt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,qe=Math.min(ot.instanceCount,Xt);Ie.renderInstances(Me,De,qe)}else Ie.render(Me,De)};function Le(w,G,ot){w.transparent===!0&&w.side===Vn&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,ei(w,G,ot),w.side=Ki,w.needsUpdate=!0,ei(w,G,ot),w.side=Vn):ei(w,G,ot)}this.compile=function(w,G,ot=null){ot===null&&(ot=w),p=pe.get(ot),p.init(G),S.push(p),ot.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),w!==ot&&w.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let at=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let $t=0;$t<Mt.length;$t++){let te=Mt[$t];Le(te,ot,$),at.add(te)}else Le(Mt,ot,$),at.add(Mt)}),S.pop(),p=null,at},this.compileAsync=function(w,G,ot=null){let at=this.compile(w,G,ot);return new Promise($=>{function Mt(){if(at.forEach(function($t){Et.get($t).currentProgram.isReady()&&at.delete($t)}),at.size===0){$(w);return}setTimeout(Mt,10)}dt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Cn=null;function Kn(w){Cn&&Cn(w)}function ti(){Si.stop()}function io(){Si.start()}let Si=new Od;Si.setAnimationLoop(Kn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){Cn=w,st.setAnimationLoop(w),w===null?Si.stop():Si.start()},st.addEventListener("sessionstart",ti),st.addEventListener("sessionend",io),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(G),G=st.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,G,D),p=pe.get(w,S.length),p.init(G),S.push(p),Ft.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(Ft),At=this.localClippingEnabled,Q=Tt.init(this.clippingPlanes,At),m=Ht.get(w,A.length),m.init(),A.push(m),st.enabled===!0&&st.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&ss(Mt,G,-1/0,b.sortObjects)}ss(w,G,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(It,Nt),H=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,H&&V.addToRenderList(m,w),this.info.render.frame++,Q===!0&&Tt.beginShadows();let ot=p.state.shadowsArray;L.render(ot,w,G),Q===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,$=m.transmissive;if(p.setupLights(),G.isArrayCamera){let Mt=G.cameras;if($.length>0)for(let $t=0,te=Mt.length;$t<te;$t++){let qt=Mt[$t];ui(at,$,w,qt)}H&&V.render(w);for(let $t=0,te=Mt.length;$t<te;$t++){let qt=Mt[$t];so(m,w,qt,qt.viewport)}}else $.length>0&&ui(at,$,w,G),H&&V.render(w),so(m,w,G);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(b,w,G),fe.resetDefaultState(),E=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],Q===!0&&Tt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ss(w,G,ot,at){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||W.intersectsSprite(w)){at&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ft);let $t=ut.update(w),te=w.material;te.visible&&m.push(w,$t,te,ot,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||W.intersectsObject(w))){let $t=ut.update(w),te=w.material;if(at&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),zt.copy($t.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Ft)),Array.isArray(te)){let qt=$t.groups;for(let he=0,ue=qt.length;he<ue;he++){let ee=qt[he],Me=te[ee.materialIndex];Me&&Me.visible&&m.push(w,$t,Me,ot,zt.z,ee)}}else te.visible&&m.push(w,$t,te,ot,zt.z,null)}}let Mt=w.children;for(let $t=0,te=Mt.length;$t<te;$t++)ss(Mt[$t],G,ot,at)}function so(w,G,ot,at){let $=w.opaque,Mt=w.transmissive,$t=w.transparent;p.setupLightsView(ot),Q===!0&&Tt.setGlobalState(b.clippingPlanes,ot),at&&yt.viewport(P.copy(at)),$.length>0&&Hi($,G,ot),Mt.length>0&&Hi(Mt,G,ot),$t.length>0&&Hi($t,G,ot),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ui(w,G,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new hi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?eo:Fi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[at.id],$t=at.viewport||P;Mt.setSize($t.z,$t.w);let te=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(nt),pt=b.getClearAlpha(),pt<1&&b.setClearColor(16777215,.5),b.clear(),H&&V.render(ot);let qt=b.toneMapping;b.toneMapping=ji;let he=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),Q===!0&&Tt.setGlobalState(b.clippingPlanes,at),Hi(w,ot,at),R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let ee=0,Me=G.length;ee<Me;ee++){let Fe=G[ee],De=Fe.object,hn=Fe.geometry,Ie=Fe.material,Xt=Fe.group;if(Ie.side===Vn&&De.layers.test(at.layers)){let qe=Ie.side;Ie.side=Bn,Ie.needsUpdate=!0,ro(De,ot,at,hn,Ie,Xt),Ie.side=qe,Ie.needsUpdate=!0,ue=!0}}ue===!0&&(R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt))}b.setRenderTarget(te),b.setClearColor(nt,pt),he!==void 0&&(at.viewport=he),b.toneMapping=qt}function Hi(w,G,ot){let at=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Mt=w.length;$<Mt;$++){let $t=w[$],te=$t.object,qt=$t.geometry,he=at===null?$t.material:at,ue=$t.group;te.layers.test(ot.layers)&&ro(te,G,ot,qt,he,ue)}}function ro(w,G,ot,at,$,Mt){w.onBeforeRender(b,G,ot,at,$,Mt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(b,G,ot,at,w,Mt),$.transparent===!0&&$.side===Vn&&$.forceSinglePass===!1?($.side=Bn,$.needsUpdate=!0,b.renderBufferDirect(ot,G,at,$,w,Mt),$.side=Ki,$.needsUpdate=!0,b.renderBufferDirect(ot,G,at,$,w,Mt),$.side=Vn):b.renderBufferDirect(ot,G,at,$,w,Mt),w.onAfterRender(b,G,ot,at,$,Mt)}function ei(w,G,ot){G.isScene!==!0&&(G=ie);let at=Et.get(w),$=p.state.lights,Mt=p.state.shadowsArray,$t=$.state.version,te=Qt.getParameters(w,$.state,Mt,G,ot),qt=Qt.getProgramCacheKey(te),he=at.programs;at.environment=w.isMeshStandardMaterial?G.environment:null,at.fog=G.fog,at.envMap=(w.isMeshStandardMaterial?z:y).get(w.envMap||at.environment),at.envMapRotation=at.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,he===void 0&&(w.addEventListener("dispose",re),he=new Map,at.programs=he);let ue=he.get(qt);if(ue!==void 0){if(at.currentProgram===ue&&at.lightsStateVersion===$t)return Ls(w,te),ue}else te.uniforms=Qt.getUniforms(w),w.onBeforeCompile(te,b),ue=Qt.acquireProgram(te,qt),he.set(qt,ue),at.uniforms=te.uniforms;let ee=at.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ee.clippingPlanes=Tt.uniform),Ls(w,te),at.needsLights=oo(w),at.lightsStateVersion=$t,at.needsLights&&(ee.ambientLightColor.value=$.state.ambient,ee.lightProbe.value=$.state.probe,ee.directionalLights.value=$.state.directional,ee.directionalLightShadows.value=$.state.directionalShadow,ee.spotLights.value=$.state.spot,ee.spotLightShadows.value=$.state.spotShadow,ee.rectAreaLights.value=$.state.rectArea,ee.ltc_1.value=$.state.rectAreaLTC1,ee.ltc_2.value=$.state.rectAreaLTC2,ee.pointLights.value=$.state.point,ee.pointLightShadows.value=$.state.pointShadow,ee.hemisphereLights.value=$.state.hemi,ee.directionalShadowMap.value=$.state.directionalShadowMap,ee.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ee.spotShadowMap.value=$.state.spotShadowMap,ee.spotLightMatrix.value=$.state.spotLightMatrix,ee.spotLightMap.value=$.state.spotLightMap,ee.pointShadowMap.value=$.state.pointShadowMap,ee.pointShadowMatrix.value=$.state.pointShadowMatrix),at.currentProgram=ue,at.uniformsList=null,ue}function Ps(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ls(w,G){let ot=Et.get(w);ot.outputColorSpace=G.outputColorSpace,ot.batching=G.batching,ot.batchingColor=G.batchingColor,ot.instancing=G.instancing,ot.instancingColor=G.instancingColor,ot.instancingMorph=G.instancingMorph,ot.skinning=G.skinning,ot.morphTargets=G.morphTargets,ot.morphNormals=G.morphNormals,ot.morphColors=G.morphColors,ot.morphTargetsCount=G.morphTargetsCount,ot.numClippingPlanes=G.numClippingPlanes,ot.numIntersection=G.numClipIntersection,ot.vertexAlphas=G.vertexAlphas,ot.vertexTangents=G.vertexTangents,ot.toneMapping=G.toneMapping}function Mr(w,G,ot,at,$){G.isScene!==!0&&(G=ie),R.resetTextureUnits();let Mt=G.fog,$t=at.isMeshStandardMaterial?G.environment:null,te=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gr,qt=(at.isMeshStandardMaterial?z:y).get(at.envMap||$t),he=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ue=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ee=!!ot.morphAttributes.position,Me=!!ot.morphAttributes.normal,Fe=!!ot.morphAttributes.color,De=ji;at.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(De=b.toneMapping);let hn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ie=hn!==void 0?hn.length:0,Xt=Et.get(at),qe=p.state.lights;if(Q===!0&&(At===!0||w!==M)){let Dn=w===M&&at.id===E;Tt.setState(at,w,Dn)}let oe=!1;at.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==qe.state.version||Xt.outputColorSpace!==te||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==qt||at.fog===!0&&Xt.fog!==Mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Tt.numPlanes||Xt.numIntersection!==Tt.numIntersection)||Xt.vertexAlphas!==he||Xt.vertexTangents!==ue||Xt.morphTargets!==ee||Xt.morphNormals!==Me||Xt.morphColors!==Fe||Xt.toneMapping!==De||Xt.morphTargetsCount!==Ie)&&(oe=!0):(oe=!0,Xt.__version=at.version);let mn=Xt.currentProgram;oe===!0&&(mn=ei(at,G,$));let On=!1,Te=!1,Vi=!1,Be=mn.getUniforms(),In=Xt.uniforms;if(yt.useProgram(mn.program)&&(On=!0,Te=!0,Vi=!0),at.id!==E&&(E=at.id,Te=!0),On||M!==w){yt.buffers.depth.getReversed()?(St.copy(w.projectionMatrix),bp(St),_p(St),Be.setValue(C,"projectionMatrix",St)):Be.setValue(C,"projectionMatrix",w.projectionMatrix),Be.setValue(C,"viewMatrix",w.matrixWorldInverse);let Xn=Be.map.cameraPosition;Xn!==void 0&&Xn.setValue(C,ne.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&Be.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Be.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Te=!0,Vi=!0)}if($.isSkinnedMesh){Be.setOptional(C,$,"bindMatrix"),Be.setOptional(C,$,"bindMatrixInverse");let Dn=$.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Be.setValue(C,"boneTexture",Dn.boneTexture,R))}$.isBatchedMesh&&(Be.setOptional(C,$,"batchingTexture"),Be.setValue(C,"batchingTexture",$._matricesTexture,R),Be.setOptional(C,$,"batchingIdTexture"),Be.setValue(C,"batchingIdTexture",$._indirectTexture,R),Be.setOptional(C,$,"batchingColorTexture"),$._colorsTexture!==null&&Be.setValue(C,"batchingColorTexture",$._colorsTexture,R));let rs=ot.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&tt.update($,ot,mn),(Te||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Be.setValue(C,"receiveShadow",$.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(In.envMap.value=qt,In.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&G.environment!==null&&(In.envMapIntensity.value=G.environmentIntensity),Te&&(Be.setValue(C,"toneMappingExposure",b.toneMappingExposure),Xt.needsLights&&Da(In,Vi),Mt&&at.fog===!0&&Bt.refreshFogUniforms(In,Mt),Bt.refreshMaterialUniforms(In,at,it,mt,p.state.transmissionRenderTarget[w.id]),ir.upload(C,Ps(Xt),In,R)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ir.upload(C,Ps(Xt),In,R),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Be.setValue(C,"center",$.center),Be.setValue(C,"modelViewMatrix",$.modelViewMatrix),Be.setValue(C,"normalMatrix",$.normalMatrix),Be.setValue(C,"modelMatrix",$.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Dn=at.uniformsGroups;for(let Xn=0,pi=Dn.length;Xn<pi;Xn++){let ks=Dn[Xn];N.update(ks,mn),N.bind(ks,mn)}}return mn}function Da(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function oo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,G,ot){Et.get(w.texture).__webglTexture=G,Et.get(w.depthTexture).__webglTexture=ot;let at=Et.get(w);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){let ot=Et.get(w);ot.__webglFramebuffer=G,ot.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ot=0){D=w,I=G,U=ot;let at=!0,$=null,Mt=!1,$t=!1;if(w){let qt=Et.get(w);if(qt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(C.FRAMEBUFFER,null),at=!1;else if(qt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(qt.__hasExternalTextures)R.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(qt.__boundDepthTexture!==ee){if(ee!==null&&Et.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let he=w.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&($t=!0);let ue=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ue[G])?$=ue[G][ot]:$=ue[G],Mt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?$=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(ue)?$=ue[ot]:$=ue,P.copy(w.viewport),Y.copy(w.scissor),X=w.scissorTest}else P.copy(J).multiplyScalar(it).floor(),Y.copy(K).multiplyScalar(it).floor(),X=Wt;if(yt.bindFramebuffer(C.FRAMEBUFFER,$)&&at&&yt.drawBuffers(w,$),yt.viewport(P),yt.scissor(Y),yt.setScissorTest(X),Mt){let qt=Et.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,qt.__webglTexture,ot)}else if($t){let qt=Et.get(w.texture),he=G||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,qt.__webglTexture,ot||0,he)}E=-1},this.readRenderTargetPixels=function(w,G,ot,at,$,Mt,$t){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(te=te[$t]),te){yt.bindFramebuffer(C.FRAMEBUFFER,te);try{let qt=w.texture,he=qt.format,ue=qt.type;if(!vt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-at&&ot>=0&&ot<=w.height-$&&C.readPixels(G,ot,at,$,Ct.convert(he),Ct.convert(ue),Mt)}finally{let qt=D!==null?Et.get(D).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,G,ot,at,$,Mt,$t){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(te=te[$t]),te){let qt=w.texture,he=qt.format,ue=qt.type;if(!vt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-at&&ot>=0&&ot<=w.height-$){yt.bindFramebuffer(C.FRAMEBUFFER,te);let ee=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ee),C.bufferData(C.PIXEL_PACK_BUFFER,Mt.byteLength,C.STREAM_READ),C.readPixels(G,ot,at,$,Ct.convert(he),Ct.convert(ue),0);let Me=D!==null?Et.get(D).__webglFramebuffer:null;yt.bindFramebuffer(C.FRAMEBUFFER,Me);let Fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vp(C,Fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ee),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Mt),C.deleteBuffer(ee),C.deleteSync(Fe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,ot=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);let at=Math.pow(2,-ot),$=Math.floor(w.image.width*at),Mt=Math.floor(w.image.height*at),$t=G!==null?G.x:0,te=G!==null?G.y:0;R.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,ot,0,0,$t,te,$,Mt),yt.unbindTexture()},this.copyTextureToTexture=function(w,G,ot=null,at=null,$=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,w=arguments[1],G=arguments[2],$=arguments[3]||0,ot=null);let Mt,$t,te,qt,he,ue,ee,Me,Fe,De=w.isCompressedTexture?w.mipmaps[$]:w.image;ot!==null?(Mt=ot.max.x-ot.min.x,$t=ot.max.y-ot.min.y,te=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,he=ot.min.y,ue=ot.isBox3?ot.min.z:0):(Mt=De.width,$t=De.height,te=De.depth||1,qt=0,he=0,ue=0),at!==null?(ee=at.x,Me=at.y,Fe=at.z):(ee=0,Me=0,Fe=0);let hn=Ct.convert(G.format),Ie=Ct.convert(G.type),Xt;G.isData3DTexture?(R.setTexture3D(G,0),Xt=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Xt=C.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let qe=C.getParameter(C.UNPACK_ROW_LENGTH),oe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mn=C.getParameter(C.UNPACK_SKIP_PIXELS),On=C.getParameter(C.UNPACK_SKIP_ROWS),Te=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,De.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,De.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qt),C.pixelStorei(C.UNPACK_SKIP_ROWS,he),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ue);let Vi=w.isDataArrayTexture||w.isData3DTexture,Be=G.isDataArrayTexture||G.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let In=Et.get(w),rs=Et.get(G),Dn=Et.get(In.__renderTarget),Xn=Et.get(rs.__renderTarget);yt.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let pi=0;pi<te;pi++)Vi&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,$,ue+pi),w.isDepthTexture?(Be&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.get(G).__webglTexture,$,Fe+pi),C.blitFramebuffer(qt,he,Mt,$t,ee,Me,Mt,$t,C.DEPTH_BUFFER_BIT,C.NEAREST)):Be?C.copyTexSubImage3D(Xt,$,ee,Me,Fe+pi,qt,he,Mt,$t):C.copyTexSubImage2D(Xt,$,ee,Me,Fe+pi,qt,he,Mt,$t);yt.bindFramebuffer(C.READ_FRAMEBUFFER,null),yt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Be?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Xt,$,ee,Me,Fe,Mt,$t,te,hn,Ie,De.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(Xt,$,ee,Me,Fe,Mt,$t,te,hn,De.data):C.texSubImage3D(Xt,$,ee,Me,Fe,Mt,$t,te,hn,Ie,De):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,$,ee,Me,Mt,$t,hn,Ie,De.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,$,ee,Me,De.width,De.height,hn,De.data):C.texSubImage2D(C.TEXTURE_2D,$,ee,Me,Mt,$t,hn,Ie,De);C.pixelStorei(C.UNPACK_ROW_LENGTH,qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mn),C.pixelStorei(C.UNPACK_SKIP_ROWS,On),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te),$===0&&G.generateMipmaps&&C.generateMipmap(Xt),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,G,ot=null,at=null,$=0){return w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,w=arguments[2],G=arguments[3],$=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,ot,at,$)},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){I=0,U=0,D=null,yt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new xe(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xr=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qr=class extends ns{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new Ve,kc=new Ms,zo=new cr,Ho=new k,fa=class extends En{constructor(t=new Je,e=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;fd.copy(s).invert(),kc.copy(t.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let x=f,v=u;x<v;x++){let m=c.getX(x);Ho.fromBufferAttribute(d,m),dd(Ho,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=f,v=u;x<v;x++)Ho.fromBufferAttribute(d,x),dd(Ho,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(n,t,e,i,s,r,o){let a=kc.distanceSqToPoint(n);if(a<e){let l=new k;kc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dr=class extends Gn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new k,s=[],r=[],o=[],a=new k,l=new Ve;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(xn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(xn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Yr=class extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dc=class extends Yr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Vo=new k,Tl=new dh,Al=new dh,Rl=new dh,Uc=class extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Tl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,x,v,m),Al.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,x,v,m),Rl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Al.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Rl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Tl.calc(l),Al.calc(l),Rl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ud(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function m1(n,t){let e=1-n;return e*e*t}function g1(n,t){return 2*(1-n)*n*t}function x1(n,t){return n*n*t}function zr(n,t,e,i){return m1(n,t)+g1(n,e)+x1(n,i)}function y1(n,t){let e=1-n;return e*e*e*t}function v1(n,t){let e=1-n;return 3*e*e*n*t}function b1(n,t){return 3*(1-n)*n*n*t}function _1(n,t){return n*n*n*t}function Hr(n,t,e,i,s){return y1(n,t)+v1(n,e)+b1(n,i)+_1(n,s)}var da=class extends Zn{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nc=class extends Zn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y),Hr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Zn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends Zn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Zn{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Zn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ud(a,l.x,c.x,h.x,d.x),ud(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:Uc,CubicBezierCurve:da,CubicBezierCurve3:Nc,EllipseCurve:Yr,LineCurve:ua,LineCurve3:Fc,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Bc,SplineCurve:ma}),zc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this}},Zr=class extends zc{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ua(this.currentPoint.clone(),new kt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new pa(this.currentPoint.clone(),new kt(t,e),new kt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new da(this.currentPoint.clone(),new kt(t,e),new kt(i,s),new kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Yr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hc=class n extends Je{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new k,f=new kt,u=new k,x=new k,v=new k,m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(x)}for(let A=0;A<=e;A++){let S=i+A*h*s,b=Math.sin(S),B=Math.cos(S);for(let I=0;I<=t.length-1;I++){d.x=t[I].x*b,d.y=t[I].y,d.z=t[I].x*B,o.push(d.x,d.y,d.z),f.x=A/e,f.y=I/(t.length-1),a.push(f.x,f.y);let U=l[3*I+0]*b,D=l[3*I+1],E=l[3*I+0]*B;c.push(U,D,E)}}for(let A=0;A<e;A++)for(let S=0;S<t.length-1;S++){let b=S+A*t.length,B=b,I=b+t.length,U=b+t.length+1,D=b+1;r.push(B,I,D),r.push(U,D,I)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ga=class n extends Hc{constructor(t=1,e=1,i=4,s=8){let r=new Zr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},xa=class n extends Je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ws=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],x=0,v=[],m=i/2,p=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(u,2));function A(){let b=new k,B=new k,I=0,U=(e-t)/i;for(let D=0;D<=r;D++){let E=[],M=D/r,P=M*(e-t)+t;for(let Y=0;Y<=s;Y++){let X=Y/s,nt=X*l+a,pt=Math.sin(nt),lt=Math.cos(nt);B.x=P*pt,B.y=-M*i+m,B.z=P*lt,d.push(B.x,B.y,B.z),b.set(pt,U,lt).normalize(),f.push(b.x,b.y,b.z),u.push(X,1-M),E.push(x++)}v.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let M=v[E][D],P=v[E+1][D],Y=v[E+1][D+1],X=v[E][D+1];(t>0||E!==0)&&(h.push(M,P,X),I+=3),(e>0||E!==r-1)&&(h.push(P,Y,X),I+=3)}c.addGroup(p,I,0),p+=I}function S(b){let B=x,I=new kt,U=new k,D=0,E=b===!0?t:e,M=b===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),x++;let P=x;for(let Y=0;Y<=s;Y++){let nt=Y/s*l+a,pt=Math.cos(nt),lt=Math.sin(nt);U.x=E*lt,U.y=m*M,U.z=E*pt,d.push(U.x,U.y,U.z),f.push(0,M,0),I.x=pt*.5+.5,I.y=lt*.5*M+.5,u.push(I.x,I.y),x++}for(let Y=0;Y<s;Y++){let X=B+Y,nt=P+Y;b===!0?h.push(nt,nt+1,X):h.push(nt+1,nt,X),D+=3}c.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class n extends ws{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ur=class extends Zr{constructor(t){super(t),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Zr().fromJSON(s))}return this}},M1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=$d(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,f,u;if(i&&(r=A1(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)d=n[x],f=n[x+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Jr(r,o,e,a,l,u,0),o}};function $d(n,t,e,i,s){let r,o;if(s===B1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=pd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=pd(r,n[r],n[r+1],o);return o&&Ca(o,o.next)&&(Qr(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ca(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Jr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&L1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?S1(n,i,s,r):w1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Qr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=E1(Ss(n),t,e),Jr(n,t,e,i,s,r,2)):o===2&&T1(n,t,e,i,s,r):Jr(Ss(n),t,e,i,s,r,1);break}}}function w1(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=d&&x.y<=u&&Ks(s,a,r,l,o,c,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function S1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=a<l?a<c?a:c:l<c?l:c,x=h<d?h<f?h:f:d<f?d:f,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,p=Vc(u,x,t,e,i),A=Vc(v,m,t,e,i),S=n.prevZ,b=n.nextZ;for(;S&&S.z>=p&&b&&b.z<=A;){if(S.x>=u&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Ks(a,h,l,d,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=u&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&Ks(a,h,l,d,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=p;){if(S.x>=u&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Ks(a,h,l,d,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=A;){if(b.x>=u&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&Ks(a,h,l,d,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function E1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&Wd(s,i,i.next,r)&&jr(s,r)&&jr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Qr(i),Qr(i.next),i=n=r),i=i.next}while(i!==n);return Ss(i)}function T1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U1(o,a)){let l=Xd(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Jr(o,t,e,i,s,r,0),Jr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function A1(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=$d(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(D1(c));for(s.sort(R1),r=0;r<s.length;r++)e=C1(s[r],e);return e}function R1(n,t){return n.x-t.x}function C1(n,t){let e=I1(n,t);if(!e)return t;let i=Xd(e,n);return Ss(i,i.next),Ss(e,e.next)}function I1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ks(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),jr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&P1(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function P1(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function L1(n,t,e,i){let s=n;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function D1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ks(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function U1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!N1(n,t)&&(jr(n,t)&&jr(t,n)&&F1(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Ca(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ca(n,t){return n.x===t.x&&n.y===t.y}function Wd(n,t,e,i){let s=$o(Ye(n,t,e)),r=$o(Ye(n,t,i)),o=$o(Ye(e,i,n)),a=$o(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Go(n,e,t)||r===0&&Go(n,i,t)||o===0&&Go(e,n,i)||a===0&&Go(e,t,i))}function Go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $o(n){return n>0?1:n<0?-1:0}function N1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function jr(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function F1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xd(n,t){let e=new Gc(n.i,n.x,n.y),i=new Gc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pd(n,t,e,i){let s=new Gc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];md(t),gd(i,t);let o=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gd(i,e[l]);let a=M1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function gd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var va=class n extends Je{constructor(t=new ur([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:O1,S,b=!1,B,I,U,D;p&&(S=p.getSpacedPoints(h),b=!0,f=!1,B=p.computeFrenetFrames(h,!1),I=new k,U=new k,D=new k),f||(m=0,u=0,x=0,v=0);let E=a.extractPoints(c),M=E.shape,P=E.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let H=0,ft=P.length;H<ft;H++){let C=P[H];Qi.isClockWise(C)&&(P[H]=C.reverse())}}let X=Qi.triangulateShape(M,P),nt=M;for(let H=0,ft=P.length;H<ft;H++){let C=P[H];M=M.concat(C)}function pt(H,ft,C){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(ft,C)}let lt=M.length,mt=X.length;function it(H,ft,C){let Dt,dt,vt,yt=H.x-ft.x,Ot=H.y-ft.y,Et=C.x-H.x,R=C.y-H.y,y=yt*yt+Ot*Ot,z=yt*R-Ot*Et;if(Math.abs(z)>Number.EPSILON){let ct=Math.sqrt(y),xt=Math.sqrt(Et*Et+R*R),ut=ft.x-Ot/ct,Qt=ft.y+yt/ct,Bt=C.x-R/xt,Ht=C.y+Et/xt,pe=((Bt-ut)*R-(Ht-Qt)*Et)/(yt*R-Ot*Et);Dt=ut+yt*pe-H.x,dt=Qt+Ot*pe-H.y;let Tt=Dt*Dt+dt*dt;if(Tt<=2)return new kt(Dt,dt);vt=Math.sqrt(Tt/2)}else{let ct=!1;yt>Number.EPSILON?Et>Number.EPSILON&&(ct=!0):yt<-Number.EPSILON?Et<-Number.EPSILON&&(ct=!0):Math.sign(Ot)===Math.sign(R)&&(ct=!0),ct?(Dt=-Ot,dt=yt,vt=Math.sqrt(y)):(Dt=yt,dt=Ot,vt=Math.sqrt(y/2))}return new kt(Dt/vt,dt/vt)}let It=[];for(let H=0,ft=nt.length,C=ft-1,Dt=H+1;H<ft;H++,C++,Dt++)C===ft&&(C=0),Dt===ft&&(Dt=0),It[H]=it(nt[H],nt[C],nt[Dt]);let Nt=[],J,K=It.concat();for(let H=0,ft=P.length;H<ft;H++){let C=P[H];J=[];for(let Dt=0,dt=C.length,vt=dt-1,yt=Dt+1;Dt<dt;Dt++,vt++,yt++)vt===dt&&(vt=0),yt===dt&&(yt=0),J[Dt]=it(C[Dt],C[vt],C[yt]);Nt.push(J),K=K.concat(J)}for(let H=0;H<m;H++){let ft=H/m,C=u*Math.cos(ft*Math.PI/2),Dt=x*Math.sin(ft*Math.PI/2)+v;for(let dt=0,vt=nt.length;dt<vt;dt++){let yt=pt(nt[dt],It[dt],Dt);St(yt.x,yt.y,-C)}for(let dt=0,vt=P.length;dt<vt;dt++){let yt=P[dt];J=Nt[dt];for(let Ot=0,Et=yt.length;Ot<Et;Ot++){let R=pt(yt[Ot],J[Ot],Dt);St(R.x,R.y,-C)}}}let Wt=x+v;for(let H=0;H<lt;H++){let ft=f?pt(M[H],K[H],Wt):M[H];b?(U.copy(B.normals[0]).multiplyScalar(ft.x),I.copy(B.binormals[0]).multiplyScalar(ft.y),D.copy(S[0]).add(U).add(I),St(D.x,D.y,D.z)):St(ft.x,ft.y,0)}for(let H=1;H<=h;H++)for(let ft=0;ft<lt;ft++){let C=f?pt(M[ft],K[ft],Wt):M[ft];b?(U.copy(B.normals[H]).multiplyScalar(C.x),I.copy(B.binormals[H]).multiplyScalar(C.y),D.copy(S[H]).add(U).add(I),St(D.x,D.y,D.z)):St(C.x,C.y,d/h*H)}for(let H=m-1;H>=0;H--){let ft=H/m,C=u*Math.cos(ft*Math.PI/2),Dt=x*Math.sin(ft*Math.PI/2)+v;for(let dt=0,vt=nt.length;dt<vt;dt++){let yt=pt(nt[dt],It[dt],Dt);St(yt.x,yt.y,d+C)}for(let dt=0,vt=P.length;dt<vt;dt++){let yt=P[dt];J=Nt[dt];for(let Ot=0,Et=yt.length;Ot<Et;Ot++){let R=pt(yt[Ot],J[Ot],Dt);b?St(R.x,R.y+S[h-1].y,S[h-1].x+C):St(R.x,R.y,d+C)}}}W(),Q();function W(){let H=s.length/3;if(f){let ft=0,C=lt*ft;for(let Dt=0;Dt<mt;Dt++){let dt=X[Dt];Ft(dt[2]+C,dt[1]+C,dt[0]+C)}ft=h+m*2,C=lt*ft;for(let Dt=0;Dt<mt;Dt++){let dt=X[Dt];Ft(dt[0]+C,dt[1]+C,dt[2]+C)}}else{for(let ft=0;ft<mt;ft++){let C=X[ft];Ft(C[2],C[1],C[0])}for(let ft=0;ft<mt;ft++){let C=X[ft];Ft(C[0]+lt*h,C[1]+lt*h,C[2]+lt*h)}}i.addGroup(H,s.length/3-H,0)}function Q(){let H=s.length/3,ft=0;At(nt,ft),ft+=nt.length;for(let C=0,Dt=P.length;C<Dt;C++){let dt=P[C];At(dt,ft),ft+=dt.length}i.addGroup(H,s.length/3-H,1)}function At(H,ft){let C=H.length;for(;--C>=0;){let Dt=C,dt=C-1;dt<0&&(dt=H.length-1);for(let vt=0,yt=h+m*2;vt<yt;vt++){let Ot=lt*vt,Et=lt*(vt+1),R=ft+Dt+Ot,y=ft+dt+Ot,z=ft+dt+Et,ct=ft+Dt+Et;ne(R,y,z,ct)}}}function St(H,ft,C){l.push(H),l.push(ft),l.push(C)}function Ft(H,ft,C){zt(H),zt(ft),zt(C);let Dt=s.length/3,dt=A.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);ie(dt[0]),ie(dt[1]),ie(dt[2])}function ne(H,ft,C,Dt){zt(H),zt(ft),zt(Dt),zt(ft),zt(C),zt(Dt);let dt=s.length/3,vt=A.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);ie(vt[0]),ie(vt[1]),ie(vt[3]),ie(vt[1]),ie(vt[2]),ie(vt[3])}function zt(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function ie(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return z1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},O1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new kt(r,o),new kt(a,l),new kt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],x=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new kt(o,1-l),new kt(c,1-d),new kt(f,1-x),new kt(v,1-p)]:[new kt(a,1-l),new kt(h,1-d),new kt(u,1-x),new kt(m,1-p)]}};function z1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ba=class n extends Je{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new k,x=new kt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,h.push(x.x,x.y)}d+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let A=p+m,S=A,b=A+i+1,B=A+i+2,I=A+1;a.push(S,b,I),a.push(b,B,I)}}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_a=class n extends Je{constructor(t=new ur([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,x=f.holes;Qi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=x.length;m<p;m++){let A=x[m];Qi.isClockWise(A)===!0&&(x[m]=A.reverse())}let v=Qi.triangulateShape(u,x);for(let m=0,p=x.length;m<p;m++){let A=x[m];u=u.concat(A)}for(let m=0,p=u.length;m<p;m++){let A=u[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,p=v.length;m<p;m++){let A=v[m],S=A[0]+d,b=A[1]+d,B=A[2]+d;i.push(S,b,B),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return H1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function H1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var $n=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new k,f=new k,u=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let A=[],S=p/i,b=0;p===0&&o===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let B=0;B<=e;B++){let I=B/e;d.x=-t*Math.cos(s+I*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+I*r)*Math.sin(o+S*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(I+b,1-S),A.push(c++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){let S=h[p][A+1],b=h[p][A],B=h[p+1][A],I=h[p+1][A+1];(p!==0||o>0)&&u.push(S,b,I),(p!==i-1||l<Math.PI)&&u.push(b,B,I)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class n extends Je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,d=new k,f=new k;for(let u=0;u<=i;u++)for(let x=0;x<=s;x++){let v=x/s*r,m=u/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let x=1;x<=s;x++){let v=(s+1)*u+x-1,m=(s+1)*(u-1)+x-1,p=(s+1)*(u-1)+x,A=(s+1)*u+x;o.push(v,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wn=class extends ns{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function V1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$c=class extends pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gf:r=t,a=2*e-i;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:o=t,l=2*i-e;break;case xf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,p=-f*m+2*f*v-f*x,A=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,S=(-1-u)*m+(1.5+u)*v+.5*x,b=u*m-u*v;for(let B=0;B!==a;++B)r[B]=p*o[h+B]+A*o[c+B]+S*o[l+B]+b*o[d+B];return r}},Wc=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Xc=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&V1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let x=0;x!==i;++x){let v=e[d+x];if(v!==e[f+x]||v!==e[u+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=mc;var Es=class extends di{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=jo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends di{};qc.prototype.ValueTypeName="color";var Yc=class extends di{};Yc.prototype.ValueTypeName="number";var Zc=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)es.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends di{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends di{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=jo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends di{};Jc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],x=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null}}},G1=new jc,Qc=class{constructor(t){this.manager=t!==void 0?t:G1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},to=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cl=new Ve,xd=new k,yd=new k,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vd=new Ve,Nr=new k,Il=new k,Kc=class extends wa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),Il.copy(i.position),Il.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Il),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},Sa=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},th=class extends wa{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uh="\\[\\]\\.:\\/",$1=new RegExp("["+uh+"]","g"),ph="[^"+uh+"]",W1="[^"+uh.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",ph),q1=/(WCOD+)?/.source.replace("WCOD",W1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),J1=new RegExp("^"+X1+q1+Y1+Z1+"$"),j1=["material","materials","bones","map"],eh=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($1,"")}static parseTrackName(t){let e=J1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=eh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var bd=new Ve,Ea=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,i=[]){return nh(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)nh(t[s],this,i,e);return i.sort(_d),i}};function _d(n,t){return n.distance-t.distance}function nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)nh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);var no=new k;function Jn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;no.copy(t),no[i]=0,no.normalize();let c=.5*o/(o+a),h=1-no.angleTo(n)/l;return Math.sign(no[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ia=class extends fi{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,x=new k,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/u)){case 0:x.set(1,0,0),f[p+0]=Jn(x,l,"z","y",r,i),f[p+1]=1-Jn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[p+0]=1-Jn(x,l,"z","y",r,i),f[p+1]=1-Jn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[p+0]=1-Jn(x,l,"x","z",r,t),f[p+1]=Jn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[p+0]=1-Jn(x,l,"x","z",r,t),f[p+1]=1-Jn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[p+0]=1-Jn(x,l,"x","y",r,t),f[p+1]=1-Jn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[p+0]=Jn(x,l,"x","y",r,t),f[p+1]=1-Jn(x,l,"y","x",r,e);break}}};function Pa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let x=0;x<u.count;++x)d.push(u.getX(x)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=qd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);let x=qd(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function qd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new pn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let x=0;x<e;x++){let v=h.getComponent(f,x);a.setComponent(f+d,x,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Jd={wood:"#c8935a",woodDk:"#8d5a33",white:"#ffffff",cream:"#fff3d6",red:"#e53935",orange:"#fb8c00",yellow:"#fdd835",green:"#43a047",lime:"#9ccc65",teal:"#00acc1",blue:"#1e88e5",navy:"#283593",purple:"#8e24aa",pink:"#f06292",grey:"#9e9e9e",dark:"#455a64",black:"#212121",steel:"#cfd8dc",water:"#4fc3f7",glass:"#b3e5fc",leaf:"#2e7d32",sand:"#f3dfb0",roof:"#d84315",gold:"#ffc107",brown:"#6d4c41"},Q1={wood:"#d9d4cc",woodDk:"#8a9497",white:"#ffffff",cream:"#eef7f8",red:"#017785",orange:"#1a8f9c",yellow:"#7cc2ca",green:"#014b54",lime:"#b3dde2",teal:"#1a8f9c",blue:"#017785",navy:"#014b54",purple:"#0d1517",pink:"#bfe3e8",grey:"#8a9497",dark:"#3c4a4d",black:"#0d1517",steel:"#d9eef0",water:"#7cc2ca",glass:"#d9eef0",leaf:"#014b54",sand:"#eceae6",roof:"#017785",gold:"#7cc2ca",brown:"#3c4a4d"},An=Jd;function jd(n){An=n?Jd:Q1}var Oi=["#f5d0b5","#e0ac85","#c68863","#8d5a3b","#f2c9a0","#6b4226"],Qn=new Map,Yd=new Map,Qd=new Set;function Ne(n,t,e,i){i=Math.min(i===void 0?.04:i,n/2.05,t/2.05,e/2.05);let s="b"+n.toFixed(3)+t.toFixed(3)+e.toFixed(3)+i.toFixed(3),r=Qn.get(s);return r||(r=i>.005?new Ia(n,t,e,2,i):new fi(n,t,e),Qn.set(s,r)),r}function K1(n,t,e,i){let s="c"+n+"|"+t+"|"+e+"|"+i,r=Qn.get(s);return r||(r=new ws(n,t,e,i||16),Qn.set(s,r)),r}function La(n,t,e,i){let s="s"+n+"|"+(i||0),r=Qn.get(s);return r||(r=new $n(n,t||16,e||12,0,Math.PI*2,0,i||Math.PI),Qn.set(s,r)),r}function ty(n,t){let e="p"+n+"|"+t,i=Qn.get(e);return i||(i=new ga(n,t,4,10),Qn.set(e,i)),i}function ey(n,t,e){let i="n"+n+"|"+t+"|"+(e||12),s=Qn.get(i);return s||(s=new ya(n,t,e||12),Qn.set(i,s)),s}function ny(n,t,e){let i="t"+n+"|"+t+"|"+(e||0),s=Qn.get(i);return s||(s=new is(n,t,8,20,e||Math.PI*2),Qn.set(i,s)),s}function je(n,t){let e=n+(t?JSON.stringify(t):""),i=Yd.get(e);return i||(i=new Wn(Object.assign({color:n},t||{})),Yd.set(e,i),t||Qd.add(i)),i}var Zd=n=>n&&n[0]==="#"?n:An[n]||n||"#ffffff";function vr(n,t,e,i,s,r){let o=new Kt(n,r&&r.own?new Wn({color:Zd(t)}):je(Zd(t),r&&r.mo));return o.position.set(e||0,i||0,s||0),r&&(r.rx&&(o.rotation.x=r.rx),r.ry&&(o.rotation.y=r.ry),r.rz&&(o.rotation.z=r.rz),r.s&&o.scale.set(r.s[0],r.s[1],r.s[2]),r.name&&(o.name=r.name)),o}function j(n,t,e,i,s,r,o,a,l,c){let h=vr(Ne(t,e,i,l),s,r,(o||0)+e/2,a,c);return n&&n.add(h),h}function jt(n,t,e,i,s,r,o,a,l,c){let h=vr(K1(t,e,i,c),s,r,(o||0)+i/2,a,l);return n&&n.add(h),h}function Zt(n,t,e,i,s,r,o,a){let l=vr(La(t,16,12,a),e,i,s,r,o);return n&&n.add(l),l}function jn(n,t,e,i,s,r,o,a){let l=vr(ty(t,e),i,s,r,o,a);return n&&n.add(l),l}function _i(n,t,e,i,s,r,o,a,l){let c=vr(ey(t,e,l),i,s,r,o,a);return n&&n.add(c),c}function Bi(n,t,e,i,s,r,o,a,l){let c=vr(ny(t,e,l),i,s,r,o,a);return n&&n.add(c),c}function se(...n){let t=new Ke;return n.forEach(e=>e&&t.add(e)),t}function Se(n,t,e,i){let s=new Ke;return s.position.set(t,e,i),n.add(s),s}var br=(n,t,e,i,s)=>{Zt(n,.035*(s||1),"#1b1b1b",-t,e,i),Zt(n,.035*(s||1),"#1b1b1b",t,e,i)},Kd=()=>new Tn({color:"#fff3b0",transparent:!0,opacity:0,depthWrite:!1,blending:bs});function As(n){let t=new Ke,e=n.s||1,i=n.sk||Oi[0],s=n.hd||1,r=.62*e,o=.5*e,a=.25*e*s,l=Se(t,0,r,0);l.name="legs";let c=.085*e;jn(l,c,r-c*2.2,n.bot,-.1*e,-r/2,0),jn(l,c,r-c*2.2,n.bot,.1*e,-r/2,0),j(l,.1*e,.07*e,.17*e,n.shoe||"#3e2723",-.1*e,-r-.01,.03*e,.03),j(l,.1*e,.07*e,.17*e,n.shoe||"#3e2723",.1*e,-r-.01,.03*e,.03);let h=Se(t,0,r,0);h.name="body",n.dress&&_i(h,.3*e,o*.9,n.top,0,o*.42,0,{ry:0},16),jn(h,.19*e,o-.3*e,n.top,0,o*.52,0),j(h,.34*e,.16*e,.26*e,n.dress?n.top:n.bot,0,-.02*e,0,.07*e);let d=Se(h,-.24*e,o*.82,0),f=Se(h,.24*e,o*.82,0);d.name="armL",f.name="armR",[d,f].forEach((v,m)=>{jn(v,.065*e,.28*e,n.top,0,-.2*e,0),Zt(v,.07*e,i,0,-.41*e,0),v.rotation.z=m?.12:-.12});let u=Se(h,0,o+a*.9,0);u.name="head",Zt(u,a,i,0,0,0),br(u,a*.36,a*.08,a*.92,e*s),Zt(u,a*.16,"#ff8a80",-a*.55,-a*.25,a*.8,{s:[1,.6,.5]}),Zt(u,a*.16,"#ff8a80",a*.55,-a*.25,a*.8,{s:[1,.6,.5]}),Bi(u,a*.22,a*.045,"#8d3b2f",0,-a*.35,a*.93,{rx:0,rz:Math.PI},Math.PI);let x=n.hair;return n.bald||Zt(u,a*1.07,x,0,a*.08,-a*.06,{rx:-.35},Math.PI*.52),n.long&&j(u,a*2,a*1.5,a*.7,x,0,-a*1.1,-a*.55,a*.3),n.bun&&Zt(u,a*.45,x,0,a*1.05,-a*.35),n.pony&&(Zt(u,a*.32,x,-a*1,a*.1,-a*.2),Zt(u,a*.32,x,a*1,a*.1,-a*.2)),n.bow&&Zt(u,a*.25,n.bow,a*.6,a*.85,a*.1,{s:[1.6,.8,.6]}),n.glasses&&(Bi(u,a*.2,a*.035,"#263238",-a*.36,a*.08,a*.95),Bi(u,a*.2,a*.035,"#263238",a*.36,a*.08,a*.95)),n.beard&&Zt(u,a*.7,x,0,-a*.55,a*.5,{s:[1.1,.7,.6]}),n.cap&&(Zt(u,a*1.1,n.cap,0,a*.15,0,{},Math.PI*.45),j(u,a*1.2,a*.12,a*.8,n.cap,0,a*.45,a*.9,.03)),t.userData.parts={legs:l,body:h,armL:d,armR:f,head:u},t}function iy(n){let t=new Ke,e=n.sk,i=Se(t,0,0,0);i.name="body",Zt(i,.2,n.top,0,.2,0,{s:[1,.95,1]}),jn(i,.07,.12,n.top,-.12,.07,.12,{rx:Math.PI/2}),jn(i,.07,.12,n.top,.12,.07,.12,{rx:Math.PI/2});let s=Se(i,-.17,.3,0),r=Se(i,.17,.3,0);s.name="armL",r.name="armR",[s,r].forEach((a,l)=>{jn(a,.055,.1,n.top,0,-.09,.03),Zt(a,.06,e,0,-.17,.05),a.rotation.z=l?.5:-.5});let o=Se(i,0,.52,0);return o.name="head",Zt(o,.2,e,0,0,0),br(o,.07,.02,.185,.9),Zt(o,.035,"#ff8a80",-.11,-.05,.16),Zt(o,.035,"#ff8a80",.11,-.05,.16),Zt(o,.07,n.hair,0,.19,.02,{s:[1,.5,1]}),jt(o,.03,.03,.03,"#e3f2fd",0,-.09,.19,{rx:Math.PI/2}),t.userData.parts={legs:null,body:i,armL:s,armR:r,head:o},t}function sy(){let n=new Ke,t="#c58b4e",e="#6d4c2f",i=Se(n,0,0,0);i.name="body",jn(i,.15,.3,t,0,.3,0,{rx:Math.PI/2}),[[-.09,.16],[.09,.16],[-.09,-.16],[.09,-.16]].forEach(([o,a])=>jt(i,.045,.045,.2,t,o,0,a));let s=Se(i,0,.48,.26);s.name="head",Zt(s,.15,t,0,0,0),Zt(s,.08,"#e8c39a",0,-.04,.13,{s:[1,.8,1]}),Zt(s,.035,"#1b1b1b",0,-.01,.21),br(s,.06,.05,.12,1),Zt(s,.07,e,-.13,.02,-.02,{s:[.5,1.3,.9]}),Zt(s,.07,e,.13,.02,-.02,{s:[.5,1.3,.9]}),j(i,.2,.04,.05,"#e53935",0,.35,.18,.02);let r=Se(i,0,.36,-.3);return r.name="tail",jn(r,.035,.14,t,0,.08,-.03,{rx:-.6}),n.userData.parts={body:i,head:s,tail:r},n}function ry(){let n=new Ke,t="#fb8c00",e="#ffe0b2",i=Se(n,0,0,0);i.name="body",jn(i,.11,.2,t,0,.2,0,{rx:Math.PI/2}),[[-.06,.1],[.06,.1],[-.06,-.1],[.06,-.1]].forEach(([o,a])=>jt(i,.03,.03,.12,t,o,0,a));let s=Se(i,0,.34,.17);s.name="head",Zt(s,.12,t,0,0,0),Zt(s,.055,e,0,-.04,.09,{s:[1.2,.8,.8]}),Zt(s,.022,"#f06292",0,-.01,.12),br(s,.05,.03,.1,.9),_i(s,.045,.09,t,-.07,.11,0,{rz:.3},4),_i(s,.045,.09,t,.07,.11,0,{rz:-.3},4);let r=Se(i,0,.22,-.2);return r.name="tail",jn(r,.025,.22,t,0,.13,-.03,{rx:-.25}),n.userData.parts={body:i,head:s,tail:r},n}function oy(){let n=new Ke,t=new Kt(La(.2),new Wn({color:"#b3e5fc",transparent:!0,opacity:.45,depthWrite:!1}));t.position.y=.2,n.add(t),jt(n,.14,.12,.03,"#e0f7fa",0,0,0),Zt(n,.17,"#4fc3f7",0,.17,0,{s:[1,.7,1],mo:{transparent:!0,opacity:.5,depthWrite:!1}});let e=Se(n,0,.18,0);return e.name="fish",Zt(e,.055,"#ff9800",.07,0,0,{s:[1.3,.9,.6]}),_i(e,.04,.06,"#ff9800",0,0,0,{rz:-Math.PI/2},6),n.userData.parts={fish:e},n}var gh=[],Jt=(n,t,e,i,s,r,o,a)=>gh.push(Object.assign({id:n,t,w:e,d:i,h:s,k:r,b:o},a||{}));Jt("sofa","living",1.7,.8,.8,"big",()=>{let n=se();return j(n,1.7,.3,.8,"blue",0,.08,0,.08),j(n,1.7,.5,.22,"blue",0,.3,-.29,.08),j(n,.2,.3,.8,"blue",-.75,.3,0,.08),j(n,.2,.3,.8,"blue",.75,.3,0,.08),j(n,.62,.14,.55,"yellow",-.32,.38,.06,.06),j(n,.62,.14,.55,"yellow",.32,.38,.06,.06),[-.75,.75].forEach(t=>[-.3,.3].forEach(e=>jt(n,.04,.03,.08,"woodDk",t,0,e))),n},{seat:.5,seats:[[-.36,.05],[.36,.05]]});Jt("armchair","living",.9,.8,.8,"big",()=>{let n=se();return j(n,.9,.3,.8,"yellow",0,.08,0,.08),j(n,.9,.5,.2,"yellow",0,.3,-.3,.08),j(n,.18,.28,.8,"yellow",-.36,.3,0,.07),j(n,.18,.28,.8,"yellow",.36,.3,0,.07),j(n,.5,.12,.55,"red",0,.38,.06,.05),[-.38,.38].forEach(t=>[-.3,.3].forEach(e=>jt(n,.035,.03,.08,"woodDk",t,0,e))),n},{seat:.5});Jt("coffeetable","living",1,.6,.42,"big",()=>{let n=se();return j(n,1,.07,.6,"wood",0,.35,0,.03),[-.42,.42].forEach(t=>[-.22,.22].forEach(e=>jt(n,.035,.035,.35,"woodDk",t,0,e))),n},{top:.42});Jt("tv","living",1.2,.45,1.15,"big",()=>{let n=se();return j(n,1.2,.45,.45,"woodDk",0,0,0,.04),j(n,.5,.04,.3,"wood",-.28,.2,.08,.01),jt(n,.05,.07,.12,"black",0,.45,-.05),j(n,1.1,.64,.07,"black",0,.52,-.05,.03),j(n,1,.54,.02,"#26323a",0,.57,-.005,.005,{name:"screen",own:1}),n},{a:"tv"});Jt("floorlamp","living",.45,.45,1.6,"big",()=>{let n=se();jt(n,.18,.2,.04,"dark",0,0,0),jt(n,.025,.025,1.25,"dark",0,.04,0),jt(n,.14,.24,.3,"cream",0,1.28,0,{name:"shade",own:1});let t=new Kt(La(.42),Kd());return t.position.y=1.3,t.name="glow",n.add(t),n},{a:"lamp"});Jt("rug","living",1.8,1.2,.03,"flat",()=>{let n=se();return j(n,1.8,.03,1.2,"pink",0,0,0,.01),j(n,1.5,.035,.9,"cream",0,0,0,.01),j(n,1.1,.04,.55,"pink",0,0,0,.01),n});Jt("bookshelf","living",1,.38,1.8,"big",()=>{let n=se();j(n,1,1.8,.38,"orange",0,0,0,.03);let t=["red","blue","green","yellow","purple","teal","pink"];for(let e=0;e<4;e++){j(n,.88,.03,.32,"wood",0,.1+e*.42,.03,.01);for(let i=0;i<6;i++)(i+e)%5!==4&&j(n,.1,.28+(i*7+e)%3*.03,.26,t[(i+e*2)%7],-.34+i*.13,.13+e*.42,.04,.01)}return n},{top:1.8});Jt("plant","living",.5,.5,1.1,"big",()=>{let n=se();jt(n,.2,.15,.38,"orange",0,0,0);for(let t=0;t<7;t++){let e=t/7*Math.PI*2;Zt(n,.17,"leaf",Math.cos(e)*.12,.62+t%3*.14,Math.sin(e)*.12,{s:[1,1.4,1]})}return Zt(n,.2,"green",0,.95,0),n});Jt("fireplace","living",1.3,.45,1.2,"big",()=>{let n=se();j(n,1.3,1.1,.45,"#b0503a",0,0,0,.03),j(n,1.45,.1,.55,"cream",0,1.1,0,.03),j(n,.72,.6,.1,"#2b1d16",0,.12,.19,.02),j(n,.5,.08,.12,"woodDk",0,.14,.14,.03);let t=Se(n,0,.2,.17);return t.name="flames",t.visible=!1,[[-.12,.26,"#ff9800"],[0,.36,"#ffc107"],[.12,.24,"#ff5722"]].forEach(([e,i,s])=>_i(t,.09,i,s,e,i/2,0,{mo:{emissive:s}})),n},{a:"fire",top:1.2});Jt("radio","living",.4,.2,.28,"small",()=>{let n=se();return j(n,.4,.25,.2,"red",0,0,0,.05),jt(n,.08,.08,.02,"#424242",-.08,.12,.1,{rx:Math.PI/2}),j(n,.12,.05,.02,"cream",.1,.14,.1,.01),jt(n,.008,.008,.2,"dark",.14,.25,-.04,{rz:-.4}),n},{a:"radio"});Jt("clock","living",.5,.3,1.9,"big",()=>{let n=se();j(n,.5,1.9,.3,"woodDk",0,0,0,.04),jt(n,.2,.2,.03,"cream",0,1.5,.15,{rx:Math.PI/2});let t=Se(n,0,.9,.16);return t.name="pend",jt(t,.01,.01,.45,"gold",0,-.45,0),jt(t,.07,.07,.02,"gold",0,-.5,0,{rx:Math.PI/2}),j(n,.02,.14,.01,"#212121",0,1.5,.17,.003),n},{a:"clock"});Jt("fridge","kitchen",.75,.7,1.85,"big",()=>{let n=se();j(n,.75,1.85,.66,"white",0,0,-.02,.06),j(n,.66,1.7,.5,"cream",0,.08,-.05,.02),[.4,1].forEach(e=>j(n,.6,.03,.45,"steel",0,e,-.05,.01)),Zt(n,.09,"red",-.1,1.07,0),jt(n,.08,.08,.25,"green",.12,1.03,-.05),j(n,.2,.2,.2,"yellow",0,.43,-.05,.03);let t=Se(n,.37,0,.31);return t.name="door",j(t,.75,1.82,.07,"white",-.375,.01,.03,.04),j(t,.04,.5,.05,"steel",-.68,.9,.09,.02),n},{a:"fridge"});Jt("stove","kitchen",.8,.65,.95,"big",()=>{let n=se();j(n,.8,.9,.65,"red",0,0,0,.04),j(n,.62,.4,.02,"#263238",0,.2,.33,.01),[[-.18,-.12],[.18,-.12],[-.18,.14],[.18,.14]].forEach(([e,i])=>jt(n,.1,.1,.03,"#37474f",e,.9,i));let t=Se(n,0,.93,0);return t.name="flames",t.visible=!1,[[-.18,-.12],[.18,-.12],[-.18,.14],[.18,.14]].forEach(([e,i])=>Bi(t,.08,.02,"#29b6f6",e,0,i,{rx:Math.PI/2,mo:{emissive:"#0288d1"}})),jt(n,.14,.12,.16,"steel",.18,.93,-.12),n},{a:"stove",top:.96});Jt("sinkctr","kitchen",1.2,.65,.95,"big",()=>{let n=se();return j(n,1.2,.88,.62,"green",0,0,0,.03),j(n,1.24,.06,.66,"white",0,.88,0,.02),j(n,.45,.03,.38,"steel",-.25,.93,0,.02),jt(n,.02,.02,.22,"steel",-.25,.93,-.24),j(n,.03,.03,.14,"steel",-.25,1.13,-.18,.01),[-.3,.3].forEach(t=>j(n,.5,.7,.02,"lime",t,.1,.31,.02)),n},{top:.94});Jt("table","kitchen",1.3,.85,.78,"big",()=>{let n=se();return j(n,1.3,.07,.85,"yellow",0,.71,0,.03),[-.56,.56].forEach(t=>[-.34,.34].forEach(e=>jt(n,.04,.035,.71,"wood",t,0,e))),n},{top:.78});Jt("chair","kitchen",.5,.5,.95,"big",()=>{let n=se();return j(n,.5,.06,.5,"red",0,.45,0,.03),j(n,.5,.5,.06,"red",0,.45,-.22,.03),[-.2,.2].forEach(t=>[-.2,.2].forEach(e=>jt(n,.025,.025,.45,"wood",t,0,e))),n},{seat:.51});Jt("highchair","kitchen",.5,.5,1.1,"big",()=>{let n=se();return[-.2,.2].forEach(t=>[-.2,.2].forEach(e=>jt(n,.022,.03,.7,"white",t,0,e))),j(n,.45,.06,.45,"pink",0,.7,0,.03),j(n,.45,.35,.05,"pink",0,.7,-.2,.03),j(n,.5,.04,.2,"white",0,.9,.2,.02),n},{seat:.76,babySeat:1});Jt("toaster","kitchen",.3,.2,.22,"small",()=>{let n=se();j(n,.3,.2,.2,"orange",0,0,0,.05);let t=Se(n,0,.08,0);return t.name="toast",j(t,.18,.14,.03,"#d7a35a",0,0,-.04,.02),j(t,.18,.14,.03,"#d7a35a",0,0,.04,.02),n},{a:"toast"});Jt("cake","kitchen",.32,.32,.3,"small",()=>{let n=se();jt(n,.18,.18,.02,"white",0,0,0),jt(n,.14,.14,.14,"pink",0,.02,0),jt(n,.145,.145,.03,"white",0,.16,0),jt(n,.015,.015,.08,"blue",0,.19,0);let t=Zt(n,.025,"#ffc107",0,.29,0,{mo:{emissive:"#ff9800"}});return t.name="candle",Zt(n,.025,"red",.08,.2,.05),Zt(n,.025,"red",-.06,.2,-.07),n},{a:"cake"});Jt("fruit","kitchen",.32,.32,.2,"small",()=>{let n=se();return jt(n,.16,.1,.08,"white",0,0,0),Zt(n,.07,"red",-.05,.11,0),Zt(n,.07,"orange",.06,.11,.03),Zt(n,.065,"lime",0,.12,-.07),jn(n,.035,.1,"yellow",.02,.17,.02,{rz:1.2}),n});Jt("cupboard","kitchen",.9,.5,1.6,"big",()=>{let n=se();return j(n,.9,1.6,.5,"teal",0,0,0,.04),j(n,.8,.7,.02,"glass",0,.8,.25,.01),[.95,1.25].forEach(t=>j(n,.78,.02,.4,"white",0,t,0,.005)),[-.2,0,.2].forEach((t,e)=>jt(n,.07,.05,.1,["red","yellow","blue"][e],t,.97,0)),j(n,.8,.55,.02,"cream",0,.1,.25,.02),n},{top:1.6});Jt("bigbed","bed",1.5,2,.9,"big",()=>{let n=se();return j(n,1.5,.3,2,"woodDk",0,.1,0,.04),j(n,1.44,.22,1.94,"white",0,.38,0,.08),j(n,1.48,.12,1.3,"purple",0,.52,.32,.06),j(n,1.5,.9,.1,"woodDk",0,0,-.98,.04),j(n,.55,.14,.35,"white",-.36,.58,-.7,.07),j(n,.55,.14,.35,"white",.36,.58,-.7,.07),[-.7,.7].forEach(t=>[-.94,.94].forEach(e=>jt(n,.04,.04,.1,"woodDk",t,0,e))),n},{top:.62,seat:.62,seats:[[-.35,.3],[.35,.3]]});Jt("bunkbed","bed",1,1.9,1.7,"big",()=>{let n=se();[-.47,.47].forEach(t=>[-.92,.92].forEach(e=>j(n,.07,1.7,.07,"red",t,0,e,.02))),[.25,1.1].forEach((t,e)=>{j(n,.96,.1,1.86,"red",0,t,0,.03),j(n,.9,.14,1.8,"white",0,t+.1,0,.06),j(n,.92,.08,1.1,e?"blue":"yellow",0,t+.22,.32,.04),j(n,.5,.1,.3,"white",0,t+.24,-.7,.05)}),j(n,.9,.2,.05,"red",0,1.42,.9,.02);for(let t=0;t<4;t++)j(n,.05,.05,.02,"woodDk",.5,.35+t*.24,.7,.01);return n},{top:.5,seat:.5});Jt("crib","bed",1,.65,1.4,"big",()=>{let n=se();j(n,1,.08,.62,"white",0,.3,0,.02),j(n,.94,.1,.56,"pink",0,.38,0,.04);for(let e=0;e<9;e++)j(n,.03,.55,.03,"white",-.45+e*.1125,.3,.3,.01),j(n,.03,.55,.03,"white",-.45+e*.1125,.3,-.3,.01);[-.49,.49].forEach(e=>j(n,.05,.9,.62,"white",e,0,0,.02)),jt(n,.01,.01,.5,"grey",.45,.9,-.25);let t=Se(n,.3,1.36,-.1);return t.name="mobile",[0,1,2,3].forEach(e=>{let i=e*Math.PI/2;jt(t,.004,.004,.12,"grey",Math.cos(i)*.15,-.12,Math.sin(i)*.15),Zt(t,.045,["red","yellow","blue","green"][e],Math.cos(i)*.15,-.15,Math.sin(i)*.15)}),j(t,.34,.015,.015,"grey",0,0,0,.004),j(t,.015,.015,.34,"grey",0,0,0,.004),n},{a:"crib",seat:.44,babyOnly:1});Jt("nightstand","bed",.5,.42,.55,"big",()=>{let n=se();return j(n,.5,.5,.42,"orange",0,0,0,.04),j(n,.42,.18,.02,"yellow",0,.27,.21,.02),Zt(n,.03,"white",0,.36,.23),n},{top:.5});Jt("tablelamp","bed",.3,.3,.55,"small",()=>{let n=se();jt(n,.1,.12,.05,"dark",0,0,0),jt(n,.02,.02,.3,"dark",0,.05,0),jt(n,.1,.17,.2,"pink",0,.32,0,{name:"shade",own:1});let t=new Kt(La(.32),Kd());return t.position.y=.4,t.name="glow",n.add(t),n},{a:"lamp"});Jt("wardrobe","bed",1.1,.6,2,"big",()=>{let n=se();j(n,1.1,2,.58,"green",0,0,-.01,.04),j(n,1,1.85,.4,"cream",0,.08,-.05,.02),j(n,.9,.02,.02,"steel",0,1.7,-.05,.005),[["red",-.3],["yellow",-.1],["blue",.1],["pink",.3]].forEach(([i,s])=>j(n,.14,.7,.3,i,s,.95,-.05,.04));let t=Se(n,-.54,0,.29),e=Se(n,.54,0,.29);return t.name="doorL",e.name="doorR",j(t,.54,1.96,.05,"green",.27,.02,0,.03),j(e,.54,1.96,.05,"green",-.27,.02,0,.03),Zt(t,.035,"yellow",.46,1,.04),Zt(e,.035,"yellow",-.46,1,.04),n},{a:"wardrobe",top:2});Jt("dresser","bed",1,.5,.9,"big",()=>{let n=se();return j(n,1,.85,.5,"yellow",0,0,0,.04),[.1,.37,.64].forEach(t=>{j(n,.9,.22,.02,"cream",0,t,.25,.02),Zt(n,.03,"red",0,t+.11,.27)}),n},{top:.86});Jt("desk","bed",1.1,.6,.76,"big",()=>{let n=se();return j(n,1.1,.06,.6,"blue",0,.7,0,.03),j(n,.4,.62,.56,"blue",.33,.08,0,.03),[-.5].forEach(t=>[-.25,.25].forEach(e=>jt(n,.03,.03,.7,"white",t,0,e))),j(n,.3,.02,.2,"white",-.15,.76,.05,.005),n},{top:.76});Jt("teddy","toys",.3,.26,.4,"small",()=>{let n=se(),t=Se(n,0,0,0);return t.name="body",Zt(t,.13,"#a1673f",0,.13,0,{s:[1,1.05,.9]}),Zt(t,.1,"#a1673f",0,.32,.02),Zt(t,.04,"#a1673f",-.08,.41,0),Zt(t,.04,"#a1673f",.08,.41,0),Zt(t,.04,"#e8c39a",0,.3,.1),br(t,.035,.35,.09,.7),Zt(t,.05,"#a1673f",-.12,.2,.05),Zt(t,.05,"#a1673f",.12,.2,.05),Zt(t,.05,"#a1673f",-.07,.03,.08),Zt(t,.05,"#a1673f",.07,.03,.08),j(t,.12,.04,.04,"red",0,.23,.08,.01),n.userData.parts={body:t},n},{a:"hug"});Jt("bathtub","bath",1.4,.75,.6,"big",()=>{let n=se();j(n,1.4,.55,.75,"white",0,.05,0,.14),j(n,1.22,.05,.57,"water",0,.48,0,.05),[-.6,.6].forEach(e=>[-.28,.28].forEach(i=>Zt(n,.05,"gold",e,.04,i))),jt(n,.02,.02,.3,"steel",-.62,.58,-.28),j(n,.04,.04,.14,"steel",-.62,.85,-.22,.01);let t=Se(n,0,.55,0);t.name="bubbles",t.visible=!1;for(let e=0;e<14;e++)Zt(t,.06+e%3*.03,"#ffffff",-.5+e*.37%1,.02+e%4*.04,-.2+e*.23%.4,{mo:{transparent:!0,opacity:.9}});return n},{a:"bath",seat:.3,top:.55});Jt("toilet","bath",.45,.7,.85,"big",()=>{let n=se();jt(n,.14,.17,.38,"white",0,0,.05),jt(n,.21,.2,.07,"white",0,.36,.1,{s:[1,1,1.25]}),j(n,.42,.4,.18,"white",0,.4,-.24,.05);let t=Se(n,0,.44,-.1);return t.name="lid",jt(t,.2,.2,.03,"blue",0,0,.2,{s:[1,1,1.25]}),j(n,.1,.03,.04,"steel",.1,.82,-.18,.01),n},{a:"flush",seat:.44});Jt("vanity","bath",.9,.5,1.75,"big",()=>{let n=se();return j(n,.9,.8,.48,"green",0,0,0,.04),j(n,.94,.06,.52,"white",0,.8,0,.02),jt(n,.17,.13,.06,"white",0,.84,.02),jt(n,.02,.02,.14,"steel",0,.86,-.18),j(n,.66,.7,.04,"gold",0,1,-.22,.03),j(n,.58,.62,.02,"glass",0,1.04,-.19,.01),j(n,.7,.55,.02,"lime",0,.12,.24,.02),n},{a:"sink",top:.86});Jt("shower","bath",.85,.85,2,"big",()=>{let n=se();j(n,.85,.1,.85,"white",0,0,0,.03);let t=new Kt(Ne(.83,1.85,.83,.02),new Wn({color:"#b3e5fc",transparent:!0,opacity:.3,depthWrite:!1}));t.position.y=1.03,n.add(t),jt(n,.02,.02,.5,"steel",.3,1.45,-.38),jt(n,.1,.1,.03,"steel",.2,1.9,-.3);let e=Se(n,.2,1.85,-.3);e.name="water",e.visible=!1;for(let i=0;i<8;i++)jt(e,.008,.008,1.6,"#4fc3f7",Math.cos(i)*.07,-.8,Math.sin(i)*.07,{mo:{transparent:!0,opacity:.7}});return n},{a:"shower"});Jt("washer","bath",.65,.6,.9,"big",()=>{let n=se();j(n,.65,.88,.6,"white",0,0,0,.05),jt(n,.22,.22,.03,"steel",0,.42,.3,{rx:Math.PI/2});let t=Se(n,0,.42,.32);return t.name="drum",jt(t,.17,.17,.02,"blue",0,0,0,{rx:Math.PI/2}),j(t,.3,.05,.025,"pink",0,.02,.01,.01),j(n,.3,.07,.02,"steel",.1,.76,.3,.01),n},{a:"washer",top:.88});Jt("towels","bath",.5,.25,1,"big",()=>{let n=se();return j(n,.05,1,.05,"steel",-.22,0,0,.02),j(n,.05,1,.05,"steel",.22,0,0,.02),j(n,.5,.04,.04,"steel",0,.9,0,.01),j(n,.4,.5,.08,"pink",0,.42,0,.03),j(n,.3,.35,.1,"teal",0,.5,.02,.03),n});Jt("duck","bath",.2,.2,.2,"small",()=>{let n=se();return Zt(n,.09,"yellow",0,.08,0,{s:[1,.8,1.2]}),Zt(n,.06,"yellow",0,.18,.05),j(n,.06,.02,.06,"orange",0,.17,.11,.01),br(n,.03,.2,.1,.5),n},{a:"squeak"});Jt("mom","people",.5,.4,1.75,"who",()=>As({sk:Oi[0],hair:"#6d3b1f",top:An.purple,bot:An.navy,long:1,dress:0,shoe:"#c2185b"}),{a:"wave",who:"adult"});Jt("dad","people",.55,.4,1.85,"who",()=>As({s:1.05,sk:Oi[1],hair:"#3e2723",top:An.blue,bot:"#5d4037",beard:0}),{a:"wave",who:"adult"});Jt("girl","people",.4,.3,1.25,"who",()=>As({s:.7,hd:1.25,sk:Oi[2],hair:"#2b1b12",top:An.pink,bot:An.pink,pony:1,dress:1,bow:An.yellow,shoe:"#e91e63"}),{a:"wave",who:"kid"});Jt("boy","people",.4,.3,1.25,"who",()=>As({s:.72,hd:1.25,sk:Oi[4],hair:"#a1662f",top:An.green,bot:An.blue,cap:An.red}),{a:"wave",who:"kid"});Jt("teen","people",.45,.35,1.55,"who",()=>As({s:.88,hd:1.1,sk:Oi[3],hair:"#1b1b1b",top:An.orange,bot:"#37474f",shoe:"#ffffff"}),{a:"wave",who:"kid"});Jt("baby","people",.4,.4,.7,"who",()=>iy({sk:Oi[0],top:An.yellow,hair:"#a1662f"}),{a:"giggle",who:"baby"});Jt("grandma","people",.5,.4,1.65,"who",()=>As({s:.95,sk:Oi[0],hair:"#e0e0e0",top:An.red,bot:An.red,bun:1,glasses:1,dress:1,shoe:"#6d4c41"}),{a:"wave",who:"adult"});Jt("grandpa","people",.5,.4,1.7,"who",()=>As({s:.97,sk:Oi[1],hair:"#eeeeee",top:An.green,bot:"#795548",glasses:1,beard:1}),{a:"wave",who:"adult"});Jt("dog","people",.4,.8,.65,"who",sy,{a:"woof",who:"pet"});Jt("cat","people",.3,.55,.5,"who",ry,{a:"meow",who:"pet"});Jt("fishbowl","people",.4,.4,.42,"small",oy,{a:"fish"});Jt("ball","toys",.34,.34,.34,"small",()=>{let n=se(),t=Se(n,0,.17,0);return t.name="ball",Zt(t,.17,"red",0,0,0),Bi(t,.171,.02,"white",0,0,0,{rx:Math.PI/2}),Bi(t,.171,.02,"yellow",0,0,0),n},{a:"bounce"});Jt("blocks","toys",.5,.5,.45,"small",()=>{let n=se();return j(n,.2,.2,.2,"red",-.12,0,.1,.02),j(n,.2,.2,.2,"blue",.12,0,.08,.02),j(n,.2,.2,.2,"yellow",0,.2,.09,.02),j(n,.2,.2,.2,"green",.05,0,-.14,.02),_i(n,.12,.2,"purple",0,.5,.09,{},4),n},{a:"tumble"});Jt("rocker","toys",.4,.9,.9,"big",()=>{let n=se(),t=Se(n,0,0,0);return t.name="rock",[-.15,.15].forEach(e=>Bi(t,.55,.03,"red",e,.58,0,{ry:Math.PI/2,rz:Math.PI*1.25},Math.PI/2)),j(t,.2,.25,.55,"white",0,.45,0,.09),Zt(t,.14,"white",0,.78,.3),j(t,.1,.18,.2,"white",0,.82,.45,.04),Zt(t,.025,"#1b1b1b",-.07,.82,.34),Zt(t,.025,"#1b1b1b",.07,.82,.34),j(t,.04,.2,.1,"orange",0,.8,.2,.02),j(t,.26,.05,.2,"red",0,.69,0,.02),n},{a:"rock",seat:.7,kidSeat:1});Jt("toycar","toys",.45,.25,.22,"small",()=>{let n=se();return j(n,.45,.1,.25,"yellow",0,.05,0,.04),j(n,.24,.09,.22,"yellow",-.02,.15,0,.04),j(n,.2,.06,.23,"glass",-.02,.16,0,.02),[[-.14,.13],[.14,.13],[-.14,-.13],[.14,-.13]].forEach(([t,e])=>jt(n,.05,.05,.04,"#212121",t,.03,e,{rx:Math.PI/2})),n},{a:"zoom"});Jt("guitar","toys",.35,.15,.9,"big",()=>{let n=se();return Zt(n,.17,"orange",0,.2,0,{s:[1,1,.35]}),Zt(n,.13,"orange",0,.44,0,{s:[1,1,.35]}),jt(n,.05,.05,.02,"#3e2723",0,.33,.06,{rx:Math.PI/2}),j(n,.06,.4,.04,"woodDk",0,.52,0,.01),j(n,.1,.1,.04,"woodDk",0,.9,0,.02),n},{a:"strum"});Jt("books","toys",.35,.25,.2,"small",()=>{let n=se();return j(n,.3,.06,.22,"red",0,0,0,.01),j(n,.28,.06,.2,"blue",.01,.06,0,.01,{ry:.2}),j(n,.26,.05,.19,"green",-.01,.12,0,.01,{ry:-.15}),n});Jt("train","toys",.7,.2,.3,"small",()=>{let n=se(),t=Se(n,0,0,0);return t.name="train",j(t,.3,.14,.18,"red",.16,.03,0,.03),j(t,.12,.12,.16,"red",.06,.17,0,.02),jt(t,.03,.04,.1,"#212121",.26,.15,0),j(t,.26,.12,.16,"blue",-.17,.03,0,.03),[.24,.08,-.1,-.24].forEach(e=>[-.1,.1].forEach(i=>jt(t,.04,.04,.03,"#212121",e,.02,i,{rx:Math.PI/2}))),n},{a:"choo"});Jt("dollpram","toys",.4,.7,.75,"big",()=>{let n=se();return j(n,.38,.3,.6,"pink",0,.3,0,.1),Zt(n,.2,"pink",0,.55,-.18,{s:[1,.9,.6]},Math.PI/2),[[-.17,.22],[.17,.22],[-.17,-.22],[.17,-.22]].forEach(([t,e])=>jt(n,.08,.08,.03,"#424242",t,.05,e,{rz:Math.PI/2})),jt(n,.015,.015,.4,"grey",0,.6,.38,{rx:.6}),n});Jt("palm","yard",.9,.9,2.6,"big",()=>{let n=se();for(let t=0;t<6;t++)jt(n,.1-t*.008,.11-t*.008,.4,t%2?"#a1887f":"#8d6e63",Math.sin(t*.5)*.05,t*.38,0);for(let t=0;t<7;t++){let e=t/7*Math.PI*2,i=Zt(n,.5,"green",Math.cos(e)*.5,2.35,Math.sin(e)*.5,{s:[1,.12,.35],ry:-e});i.rotation.z=Math.cos(e)*.4}return Zt(n,.09,"#795548",.06,2.25,.05),Zt(n,.09,"#795548",-.05,2.24,.03),n},{a:"sway"});Jt("lounger","yard",.7,1.7,.6,"big",()=>{let n=se();return j(n,.7,.1,1.3,"white",0,.25,.2,.03),j(n,.7,.1,.65,"white",0,.3,-.55,.03,{rx:-.6}),j(n,.62,.06,1.25,"orange",0,.35,.2,.03),[-.3,.3].forEach(t=>[-.3,.75].forEach(e=>jt(n,.025,.025,.25,"white",t,0,e))),n},{seat:.4});Jt("umbrella","yard",1.6,1.6,2.2,"big",()=>{let n=se();return jt(n,.2,.22,.06,"dark",0,0,0),jt(n,.03,.03,2,"white",0,.06,0),_i(n,.95,.45,"red",0,2.05,0,{},8),_i(n,.97,.44,"white",0,2.04,0,{ry:Math.PI/8},8),n},{a:"spin"});Jt("grill","yard",.7,.5,1,"big",()=>{let n=se();[-.25,.25].forEach(e=>jt(n,.025,.025,.7,"dark",e,0,0)),Zt(n,.32,"red",0,.8,0,{s:[1,.55,.8]},Math.PI/2+.3),j(n,.6,.03,.45,"steel",0,.8,0,.01);let t=Se(n,0,.82,0);return t.name="flames",t.visible=!1,[[-.12,"#ff9800"],[0,"#ffc107"],[.12,"#ff5722"]].forEach(([e,i])=>_i(t,.07,.22,i,e,.11,0,{mo:{emissive:i}})),j(n,.18,.06,.05,"#a1673f",-.1,.84,.05,.02),j(n,.18,.06,.05,"#a1673f",.1,.84,-.05,.02),n},{a:"grill"});Jt("float","yard",.9,.9,.25,"small",()=>{let n=se();return Bi(n,.32,.13,"pink",0,.13,0,{rx:Math.PI/2}),n},{a:"bob",seat:.2,floaty:1});Jt("swing","yard",1.5,.9,1.9,"big",()=>{let n=se();[-.7,.7].forEach(e=>{j(n,.08,1.95,.08,"blue",e,0,-.25,.02,{rx:.25}),j(n,.08,1.95,.08,"blue",e,0,.25,.02,{rx:-.25})}),j(n,1.55,.08,.08,"blue",0,1.85,0,.02);let t=Se(n,0,1.85,0);return t.name="seat",[-.22,.22].forEach(e=>jt(t,.01,.01,1.35,"grey",e,-1.35,0)),j(t,.55,.05,.25,"red",0,-1.4,0,.02),n},{a:"swing"});Jt("car","yard",1.1,2.1,1.1,"big",()=>{let n=se();return j(n,1.1,.45,2.1,"red",0,.2,0,.15),j(n,.95,.42,1.1,"red",0,.6,-.15,.15),j(n,.97,.3,1,"glass",0,.64,-.15,.08),[[-.52,.62],[.52,.62],[-.52,-.62],[.52,-.62]].forEach(([t,e])=>jt(n,.2,.2,.14,"#212121",t,.2-.2,e,{rz:Math.PI/2})),[-.35,.35].forEach(t=>Zt(n,.07,"#fff59d",t,.45,1.04,{name:"light",own:1})),j(n,1.12,.08,.1,"steel",0,.22,1.04,.03),n},{a:"honk"});Jt("bike","yard",.25,1.2,.8,"big",()=>{let n=se();return[-.4,.4].forEach(t=>Bi(n,.26,.03,"#212121",0,.28,t,{ry:Math.PI/2})),j(n,.04,.04,.8,"blue",0,.45,0,.02),j(n,.04,.35,.04,"blue",0,.3,-.1,.02),j(n,.14,.05,.25,"#212121",0,.66,-.12,.02),j(n,.45,.04,.04,"dark",0,.72,.38,.02),jt(n,.02,.02,.35,"blue",0,.4,.38),n},{a:"ring"});Jt("flowers","yard",.6,.4,.5,"big",()=>{let n=se();return j(n,.6,.22,.38,"woodDk",0,0,0,.04),[["red",-.2],["yellow",0],["pink",.2],["purple",-.1],["orange",.1]].forEach(([t,e],i)=>{jt(n,.01,.01,.25,"green",e,.2,(i%2-.5)*.14),Zt(n,.06,t,e,.47,(i%2-.5)*.14),Zt(n,.025,"yellow",e,.48,(i%2-.5)*.14+.05)}),n});Jt("sandbox","yard",1.2,1.2,.3,"big",()=>{let n=se();return j(n,1.2,.25,.12,"green",0,0,.54,.03),j(n,1.2,.25,.12,"green",0,0,-.54,.03),j(n,.12,.25,1.2,"green",.54,0,0,.03),j(n,.12,.25,1.2,"green",-.54,0,0,.03),j(n,1,.16,1,"sand",0,0,0,.02),_i(n,.18,.25,"sand",-.2,.2,.1,{},10),jt(n,.09,.07,.14,"red",.25,.16,-.1),n},{top:.2});var tu=gh,ke=Object.fromEntries(gh.map(n=>[n.id,n]));function ka(n){let e=ke[n].b();e.userData.id=n;try{eu(e)}catch{}return e}var ay=new Wn({vertexColors:!0}),Dy=new Ve;function ly(n){return n.isMesh&&!n.name&&Qd.has(n.material)&&!n.material.transparent&&!n.material.map&&n.material.emissive.getHex()===0}function eu(n){let t=[],e=(o,a)=>{for(let l of o.children.slice())l.isMesh&&ly(l)&&!(l.children&&l.children.length)?(l.updateMatrix(),t.push([l,a?a.clone().multiply(l.matrix):l.matrix.clone()])):!l.isMesh&&!l.name&&!l.isLight?(l.updateMatrix(),e(l,a?a.clone().multiply(l.matrix):l.matrix.clone())):l.name&&!l.isMesh&&eu(l)};if(e(n,null),t.length<2)return n;let i=t.map(([o,a])=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();l=new Je().copy(l);for(let f of Object.keys(l.attributes))f!=="position"&&f!=="normal"&&l.deleteAttribute(f);l.applyMatrix4(a);let c=l.attributes.position.count,h=new Float32Array(c*3),d=o.material.color;for(let f=0;f<c;f++)h[f*3]=d.r,h[f*3+1]=d.g,h[f*3+2]=d.b;return l.setAttribute("color",new pn(h,3)),l}),s=Pa(i,!1);if(i.forEach(o=>o.dispose()),!s)return n;t.forEach(([o])=>o.parent.remove(o));let r=new Kt(s,ay);return n.add(r),n}var Ce=[0,2.7,5.4],Rs=.18,Ee=.14,Mi=-4.5,Rn=4.5,_e=-2.6,Ge=2.6,ye={x0:5.5,x1:8.5,z0:-1.6,z1:1.1,water:-.12,deep:-.62},wi=[{id:"kitchen",lv:0,x0:-4.5,x1:-1.2,z0:_e,z1:Ge},{id:"living",lv:0,x0:-1.2,x1:4.5,z0:_e,z1:Ge,stairs:{x0:1.95,x1:4.45,z0:_e,z1:-1.65}},{id:"bed",lv:1,x0:-4.5,x1:-1,z0:_e,z1:Ge},{id:"bath",lv:1,x0:-1,x1:1.3,z0:_e,z1:Ge},{id:"kids",lv:1,x0:1.3,x1:4.5,z0:_e,z1:Ge,hole:{x0:1.9,x1:4.5,z0:_e,z1:-1.6}},{id:"attic",lv:2,x0:-3.4,x1:3.4,z0:_e,z1:Ge},{id:"yard",lv:0,x0:4.62,x1:9.4,z0:-2.7,z1:3.5,yard:1}],zi=Object.fromEntries(wi.map(n=>[n.id,n])),yh={kitchen:["#fff3c4","#e7d3b0"],living:["#d6f0ff","#c8935a"],bed:["#f3d9ff","#b98a5e"],bath:["#cdf5ef","#ffffff"],kids:["#ffe0e6","#90caf9"],attic:["#fff8e1","#d7b48a"],yard:["#ffffff","#d9b38c"]},vh={kitchen:["#ffffff","#d9d4cc"],living:["#eef7f8","#d9d4cc"],bed:["#ffffff","#bfe3e8"],bath:["#d9eef0","#ffffff"],kids:["#eef7f8","#7cc2ca"],attic:["#ffffff","#d9d4cc"],yard:["#ffffff","#d9d4cc"]},nu={full:["#fff3c4","#ffe0b2","#ffcdd2","#ffe0e6","#f3d9ff","#d1c4e9","#d6f0ff","#cdf5ef","#dcedc8","#ffffff","#fff59d","#80deea"],brand:["#ffffff","#eef7f8","#d9eef0","#bfe3e8","#7cc2ca","#e6e8e8"]},iu={full:["#c8935a","#8d5a33","#e7d3b0","#ffffff","#9e9e9e","#90caf9","#f48fb1","#a5d6a7","#ffe082","#ce93d8","#80cbc4","#ff8a65"],brand:["#d9d4cc","#8a9497","#ffffff","#7cc2ca","#017785","#3c4a4d"]},Cs=null;function cy(){if(Cs)return Cs;let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.10)";for(let e=0;e<4;e++)t.fillRect(0,e*32,128,2),t.fillRect(e*53%128,e*32,2,32);t.fillStyle="rgba(0,0,0,.04)";for(let e=0;e<4;e++)t.fillRect(0,e*32+10,128,6);return Cs=new dr(n),Cs.wrapS=Cs.wrapT=Vr,Cs.colorSpace=wn,Cs}function _r(n,t,e,i,s){let r=new Ke;r.userData.mats=[],t.add(r);let o={g:r,lv:e,box:new Sn(new k(i[0],i[1],i[2]),new k(i[3],i[4],i[5])),op:1,want:1,kind:s,papers:[]};return n.push(o),o}function tn(n,t,e){let i=new Wn(Object.assign({color:t},e||{}));return n.g.userData.mats.push(i),i}function Qe(n,t,e,i,s,r,o,a,l){let c=new Kt(Ne(r,o,a,l||0),t);return c.position.set(e,i,s),n.g.add(c),c}function su(n,t){let e={walls:[],levels:[],floors:{},papers:{},lamps:{},panes:[],roomBox:{},extra:[]},i=t?yh:vh,s=t?"#fff1dc":"#ffffff",r=t?"#ffffff":"#eef7f8",o=t?"#e5533d":"#017785",a=t?"#c63f2b":"#014b54",l=t?"#d7ccc8":"#e6e8e8",c=t?"#f5e6cf":"#f4f6f6";for(let J=0;J<3;J++){let K=new Ke;K.name="lv"+J,n.add(K),e.levels.push(K)}let h=e.levels,d=new Kt(new xa(60,40),je(t?"#8bd46e":"#cfe8d8"));d.rotation.x=-Math.PI/2,d.position.y=-.26,n.add(d);let f=new Kt(Ne(9.5,.26,5.7,.03),je(l));f.position.set(0,-.13,0),n.add(f);let u=new Kt(Ne(2.2,.13,.5,.03),je(l));u.position.set(.9,-.19,3.05),n.add(u);let x=new Kt(Ne(1.6,.02,4,0),je(t?"#f3dfb0":"#eceae6"));x.position.set(.9,-.25,5.3),n.add(x);let v=t?"#d9b38c":"#d9d4cc",m=-.26,p=.26;[[4.62,ye.x0,-2.7,3.5],[ye.x1,9.4,-2.7,3.5],[ye.x0,ye.x1,-2.7,ye.z0],[ye.x0,ye.x1,ye.z1,3.5]].forEach(([J,K,Wt,W])=>{let Q=new Kt(Ne(K-J,p,W-Wt,.02),je(v));Q.position.set((J+K)/2,m+p/2,(Wt+W)/2),n.add(Q)});let A=ye.x1-ye.x0,S=ye.z1-ye.z0,b=(ye.x0+ye.x1)/2,B=(ye.z0+ye.z1)/2,I=new Kt(Ne(A,.06,S,0),je(t?"#29b6f6":"#7cc2ca"));I.position.set(b,ye.deep-.1,B),n.add(I),[[A,S/2],[A,-S/2]].forEach(([J,K])=>{let Wt=new Kt(Ne(J,.7,.04,0),je(t?"#81d4fa":"#bfe3e8"));Wt.position.set(b,ye.deep+.22,B+K),n.add(Wt)}),[[S,A/2],[S,-A/2]].forEach(([J,K])=>{let Wt=new Kt(Ne(.04,.7,J,0),je(t?"#81d4fa":"#bfe3e8"));Wt.position.set(b+K,ye.deep+.22,B),n.add(Wt)});let U=new Kt(Ne(A,.04,S,0),new Wn({color:t?"#4fc3f7":"#7cc2ca",transparent:!0,opacity:.62,depthWrite:!1}));U.position.set(b,ye.water,B),U.renderOrder=2,n.add(U),e.water=U,[[A+.3,.12,b,ye.z0-.06],[A+.3,.12,b,ye.z1+.06]].forEach(([J,K,Wt,W])=>{let Q=new Kt(Ne(J,.06,K,.02),je("#ffffff"));Q.position.set(Wt,.02,W),n.add(Q)}),[[ye.x0-.06,S],[ye.x1+.06,S]].forEach(([J,K])=>{let Wt=new Kt(Ne(.12,.06,K,.02),je("#ffffff"));Wt.position.set(J,.02,B),n.add(Wt)}),[-.2,.2].forEach(J=>{let K=new Kt(Ne(.04,.7,.04,.01),je("#cfd8dc"));K.position.set(ye.x1-.3+J,-.2,ye.z0+.05),n.add(K)});for(let J=0;J<6;J++){let K=new Kt(new $n(.55,12,8),je(t?"#4caf50":"#8fb9a8"));K.position.set(-4+J*1.6+J%2*.2,.1,-3.4),K.scale.set(1.2,.9,.8),n.add(K)}let D=J=>wi.filter(K=>K.lv===J&&!K.yard);for(let J=0;J<3;J++){let K=Ce[J],Wt=h[J];if(J>0){let H=je(c),ft=J===2?-4.6:Mi-.06,C=J===2?4.6:Rn+.06;(J===1?[[ft,1.9,_e,Ge],[1.9,C,-1.6,Ge]]:[[ft,C,_e,Ge]]).forEach(([vt,yt,Ot,Et])=>{let R=new Kt(Ne(yt-vt,Rs,Et-Ot+(Et===Ge?.06:0),.02),H);R.position.set((vt+yt)/2,K-Rs/2,(Ot+Et)/2+(Et===Ge?.03:0)),Wt.add(R)});let dt=new Kt(Ne(C-ft+.04,.1,.06,.02),je(r));dt.position.set((ft+C)/2,K-.05,Ge+.06),Wt.add(dt)}if(D(J).forEach(H=>{let ft=new Wn({color:i[H.id][1],map:cy()});(H.hole?[[H.x0,H.hole.x0,H.z0,H.z1],[H.hole.x0,H.x1,H.hole.z1,H.z1]]:[[H.x0,H.x1,H.z0,H.z1]]).forEach(([Dt,dt,vt,yt])=>{let Ot=new fi(dt-Dt-.02,.02,yt-vt-.02),Et=Ot.attributes.uv;for(let y=0;y<Et.count;y++)Et.setXY(y,Et.getX(y)*(dt-Dt)/1.2,Et.getY(y)*(yt-vt)/1.2);let R=new Kt(Ot,ft);R.position.set((Dt+dt)/2,K+.01,(vt+yt)/2),Wt.add(R)}),e.floors[H.id]=ft,e.roomBox[H.id]=new Sn(new k(H.x0,K,H.z0),new k(H.x1,K+(J===2?2.2:Ce[1]-Rs),H.z1)),e.papers[H.id]=[]}),J===2)continue;let W=Ce[J+1]-0,Q=W-K,At=_r(e.walls,Wt,J,[Mi-.1,K,_e-Ee-.1,Rn+.1,W,_e+.05],"ext");Qe(At,tn(At,s),0,K+Q/2,_e-Ee/2,Rn-Mi+Ee*2,Q,Ee);let St=_r(e.walls,Wt,J,[Mi-Ee-.1,K,_e-.1,Mi+.05,W,Ge+.1],"ext");Qe(St,tn(St,s),Mi-Ee/2,K+Q/2,0,Ee,Q,Ge-_e+Ee*2);let Ft=_r(e.walls,Wt,J,[Rn-.05,K,_e-.1,Rn+Ee+.1,W,Ge+.1],"ext");if(J===0){let H=tn(Ft,s),ft=.3,C=1.45;Qe(Ft,H,Rn+Ee/2,K+Q/2,(_e-Ee+ft)/2,Ee,Q,ft-_e+Ee),Qe(Ft,H,Rn+Ee/2,K+Q/2,(C+Ge+Ee)/2,Ee,Q,Ge+Ee-C),Qe(Ft,H,Rn+Ee/2,K+2.05+(Q-2.05)/2,(ft+C)/2,Ee,Q-2.05,C-ft),Qe(Ft,tn(Ft,r),Rn+Ee/2,K+2.05,(ft+C)/2,Ee+.06,.08,C-ft+.1)}else Qe(Ft,tn(Ft,s),Rn+Ee/2,K+Q/2,0,Ee,Q,Ge-_e+Ee*2);[Mi-Ee/2,Rn+Ee/2].forEach(H=>{let ft=new Kt(Ne(Ee+.06,Q,.1,.02),je(r));ft.position.set(H,K+Q/2,Ge+.05),Wt.add(ft)});let zt=(J===0?[-1.2]:[-1,1.3]).map(H=>{let ft=_r(e.walls,Wt,J,[H-.1,K,_e,H+.1,W-Rs,Ge],"part"),C=tn(ft,"#ffffff"),Dt=-.3,dt=.75,vt=W-Rs-K;Qe(ft,C,H,K+vt/2,(_e+Dt)/2,.1,vt,Dt-_e),Qe(ft,C,H,K+vt/2,(dt+Ge)/2,.1,vt,Ge-dt),Qe(ft,C,H,K+2+(vt-2)/2,(Dt+dt)/2,.1,vt-2,dt-Dt);let yt=tn(ft,r);return Qe(ft,yt,H,K+vt/2,Ge-.02,.14,vt,.05),{x:H,w:ft}});D(J).forEach(H=>{let ft=W-Rs-K,C=i[H.id][0],Dt=(yt,Ot,Et,R,y,z)=>{let ct=tn(yt,C);e.papers[H.id].push(ct),z?([[_e,z[0]],[z[1],Ge]].forEach(([xt,ut])=>Qe(yt,ct,Ot,K+ft/2,(xt+ut)/2,R,ft,ut-xt)),Qe(yt,ct,Ot,K+2+(ft-2)/2,(z[0]+z[1])/2,R,ft-2,z[1]-z[0])):Qe(yt,ct,Ot,K+ft/2,Et,R,ft,y)};Dt(At,(H.x0+H.x1)/2,_e+.012,H.x1-H.x0-.1,.02);let dt=H.x0<=Mi+.01?St:zt.find(yt=>Math.abs(yt.x-H.x0)<.01).w,vt=H.x1>=Rn-.01?Ft:zt.find(yt=>Math.abs(yt.x-H.x1)<.01).w;if(Dt(dt,H.x0+(H.x0<=Mi+.01?.012:.062),0,.02,Ge-_e,dt.kind==="part"?[-.3,.75]:null),!(J===0&&H.id==="living"))Dt(vt,H.x1-(H.x1>=Rn-.01?.012:.062),0,.02,Ge-_e,vt.kind==="part"?[-.3,.75]:null);else{let yt=tn(Ft,C);e.papers[H.id].push(yt),[[_e,.3],[1.45,Ge]].forEach(([Ot,Et])=>Qe(Ft,yt,Rn-.012,K+ft/2,(Ot+Et)/2,.02,ft,Et-Ot)),Qe(Ft,yt,Rn-.012,K+2.05+(ft-2.05)/2,.875,.02,ft-2.05,1.15)}}),(J===0?[[At,"z",-2.9,1.3],[At,"z",.4,1.2],[St,"x",0,1.2]]:[[At,"z",-2.7,1.2],[At,"z",.15,.8],[At,"z",2.9,1.2],[St,"x",0,1.2],[Ft,"x",0,1.2]]).forEach(([H,ft,C,Dt])=>{let dt=H.fm||(H.fm=tn(H,r));H.pm||(H.pm=tn(H,t?"#bde9ff":"#d9eef0"),e.panes.push(H.pm));let vt=H.pm,yt=K+1.45,Ot=1;if(ft==="z")[_e-Ee-.03,_e+.03].forEach(Et=>{Qe(H,dt,C,yt,Et,Dt+.14,Ot+.14,.05),Qe(H,vt,C,yt,Et+(Et<_e-.05?-.012:.012),Dt,Ot,.04),Qe(H,dt,C,yt,Et+(Et<_e-.05?-.03:.03),.05,Ot,.04)});else{let Et=H===St?Mi:Rn,R=H===St?-1:1;[Et+R*(Ee+.03),Et-R*.03].forEach(y=>{Qe(H,dt,y,yt,C,.05,Ot+.14,Dt+.14),Qe(H,vt,y+R*(Math.abs(y-Et)>.05?.012:-.012),yt,C,.04,Ot,Dt),Qe(H,dt,y+R*(Math.abs(y-Et)>.05?.03:-.03),yt,C,.04,Ot,.05)})}})}let E=t?"#a1673f":"#8a9497",M=t?"#f5e6cf":"#ffffff";for(let J=0;J<11;J++){let K=(J+1)*(Ce[1]/11),Wt=4.42-J*.218,W=new Kt(Ne(.218,K,.78,.01),je((J%2,E)));W.position.set(Wt-.109,K/2,-2.06),h[0].add(W);let Q=new Kt(Ne(.22,.03,.8,.01),je(M));Q.position.set(Wt-.109,K+.015,-2.06),h[0].add(Q)}for(let J=0;J<6;J++){let K=new Kt(Ne(.04,.8,.04,.01),je("#ffffff"));K.position.set(2+J*.5,Ce[1]+.4,-1.6),h[1].add(K)}let P=new Kt(Ne(2.6,.06,.07,.02),je("#ffffff"));P.position.set(3.2,Ce[1]+.82,-1.6),h[1].add(P);let Y=new ur;Y.moveTo(-4.6,0),Y.lineTo(4.6,0),Y.lineTo(0,2.25),Y.closePath();let X=_r(e.walls,h[2],2,[-4.7,Ce[2],_e-Ee-.1,4.7,Ce[2]+2.3,_e+.05],"ext"),nt=new Kt(new va(Y,{depth:Ee,bevelEnabled:!1}),tn(X,s));nt.position.set(0,Ce[2],_e-Ee),X.g.add(nt);let pt=new Kt(new _a(Y),tn(X,i.attic[0]));pt.scale.set(.97,.95,1),pt.position.set(0,Ce[2]+.02,_e+.012),X.g.add(pt),e.papers.attic.push(pt.material);let lt=tn(X,t?"#bde9ff":"#d9eef0");e.panes.push(lt);let mt=new Kt(new ws(.38,.38,Ee+.08,20),lt);mt.rotation.x=Math.PI/2,mt.position.set(0,Ce[2]+1.05,_e-Ee/2),X.g.add(mt);let it=new Kt(new is(.4,.06,8,24),tn(X,r));it.position.set(0,Ce[2]+1.05,_e+.04),X.g.add(it);let It=Math.hypot(4.95,2.4),Nt=Math.atan2(2.4,4.95);[-1,1].forEach(J=>{let K=_r(e.walls,h[2],2,J<0?[-5.1,Ce[2]-.1,-3.1,0,Ce[2]+2.6,3.1]:[0,Ce[2]-.1,-3.1,5.1,Ce[2]+2.6,3.1],"roof");K.roof=J;let Wt=new Kt(Ne(It,.16,6,.03),tn(K,o));Wt.position.set(J*4.95/2,Ce[2]+1.2+.08,0),Wt.rotation.z=-J*Nt,K.g.add(Wt);for(let Q=0;Q<4;Q++){let At=new Kt(Ne(It,.04,.1,.01),tn(K,a));At.position.set(J*4.95/2,Ce[2]+1.2+.18,-2.4+Q*1.6),At.rotation.z=-J*Nt,K.g.add(At)}let W=new Kt(Ne(It-.1,.02,5.8,0),tn(K,i.attic[0]));if(W.position.set(J*4.95/2+J*.02,Ce[2]+1.2-.02,0),W.rotation.z=-J*Nt,K.g.add(W),e.papers.attic.push(W.material),J>0){let Q=new Kt(Ne(.55,1.4,.55,.03),tn(K,t?"#b0503a":"#8a9497"));Q.position.set(2.6,Ce[2]+1.6,-1.2),K.g.add(Q);let At=new Kt(Ne(.7,.1,.7,.02),tn(K,r));At.position.set(2.6,Ce[2]+2.3,-1.2),K.g.add(At)}});{let J=e.walls.find(Wt=>Wt.roof===1),K=new Kt(Ne(.25,.2,6.05,.05),tn(J,a));K.position.set(0,Ce[2]+2.42,0),J.g.add(K),e.ridge=K}return wi.forEach(J=>{if(J.yard)return;let K=J.lv,Wt=K===2?Ce[2]+1.75:Ce[K+1]-Rs,W=J.id==="living"?.9:(J.x0+J.x1)/2,Q=.2,At=new Ke;At.position.set(W,Wt,Q),h[K].add(At);let St=new Kt(Ne(.02,.3,.02,0),je("#555555"));St.position.y=-.15,At.add(St);let Ft=new Kt(new $n(.2,14,8,0,Math.PI*2,0,Math.PI/2),new Wn({color:t?"#fff59d":"#ffffff",side:Vn}));Ft.position.y=-.38,At.add(Ft);let ne=new Kt(new $n(.07,10,8),new Tn({color:"#fff8e1"}));ne.position.y=-.4,At.add(ne);let zt=new Kt(new $n(.55,14,10),new Tn({color:"#ffe9a8",transparent:!0,opacity:0,depthWrite:!1,blending:bs}));zt.position.y=-.42,At.add(zt),e.lamps[J.id]={g:At,shade:Ft,bulb:ne,glow:zt,box:new Sn(new k(W-.35,Wt-.7,Q-.35),new k(W+.35,Wt+.05,Q+.35)),pos:new k(W,Wt-.6,Q)}}),e.walls.forEach(J=>xh(J.g)),e.levels.forEach(J=>xh(J)),xh(n),e}function xh(n){let t=new Map;for(let e of n.children)!e.isMesh||e.name||e.children.length||!e.material||e.material.blending===bs||(t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(e));for(let[e,i]of t){if(i.length<2)continue;let s=i.map(a=>{a.updateMatrix();let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let c of Object.keys(l.attributes))c==="position"||c==="normal"||c==="uv"&&e.map||l.deleteAttribute(c);return l.applyMatrix4(a.matrix),l}),r=null;try{r=Pa(s,!1)}catch{r=null}if(s.forEach(a=>a.dispose()),!r)continue;i.forEach(a=>n.remove(a));let o=new Kt(r,e);o.renderOrder=i[0].renderOrder,n.add(o)}}function bh(n,t,e){for(let i of wi)if(i.lv===e&&n>=i.x0-.02&&n<=i.x1+.02&&t>=i.z0-.02&&t<=i.z1+.02)return i;return null}var Is="rp:buildhouse:dolls3d",ru=[["living","Living","sofa"],["kitchen","Kitchen","fridge"],["bed","Bedroom","bigbed"],["bath","Bath","bathtub"],["people","People","mom"],["toys","Toys","ball"],["yard","Yard","palm"]],hy={living:"living",kitchen:"kitchen",bed:"bed",bath:"bath",toys:"kids",yard:"yard",people:"living"},fy=[["fridge",-4.05,-2.2,0,0],["stove",-3.15,-2.25,0,0],["sinkctr",-2.05,-2.22,0,0],["table",-2.75,.55,0,0],["chair",-3.7,.55,1,0],["chair",-1.8,.55,3,0],["highchair",-2.75,1.45,2,0],["cake",-2.75,.55,0,0],["fruit",-1.85,-2.2,0,0],["toaster",-2.35,-2.25,0,0],["rug",1,.5,1,0],["sofa",2.75,.45,3,0],["coffeetable",1.25,.5,1,0],["tv",-.6,.5,1,0],["fireplace",-.25,-2.33,0,0],["bookshelf",1.15,-2.35,0,0],["plant",4.05,2.05,0,0],["floorlamp",4.05,.95,0,0],["radio",1,-2.35,0,0],["bigbed",-3.35,-1.55,0,1],["nightstand",-4.2,-2.3,0,1],["tablelamp",-4.2,-2.3,0,1],["wardrobe",-1.75,-2.25,0,1],["dresser",-1.5,1.35,3,1],["teddy",-3.1,-1,0,1],["bathtub",.2,-2.17,0,1],["duck",.35,-2.17,0,1],["toilet",-.6,.45,1,1],["vanity",1,.05,3,1],["towels",.95,1.75,3,1],["bunkbed",4,.45,0,1],["crib",2.45,-1.15,0,1],["rocker",2.4,.95,1,1],["ball",1.8,1.95,0,1],["blocks",3.05,1.85,0,1],["train",-.6,.8,1,2],["guitar",1.7,-1.8,0,2],["books",.7,1.5,0,2],["dollpram",-1.7,-.6,1,2],["desk",-.2,-2.15,0,2],["palm",9,-2.3,0,0],["palm",5.1,3.1,0,0],["lounger",6.5,2.45,1,0],["umbrella",8.3,2.5,0,0],["grill",5.15,-2.25,0,0],["float",7.3,-.3,0,0],["flowers",9,3,0,0],["mom",2.75,.1,3,0,"sit"],["dad",1.4,1.8,2,0],["dog",.4,1.75,1,0],["girl",-3.55,1.25,1,0],["baby",-2.75,1.45,2,0,"sit"],["grandma",-2,1,3,1],["grandpa",-3,-1,0,1,"sit"],["boy",3.2,1.3,3,1],["teen",.2,1,0,2],["cat",1,-1.6,2,0],["fishbowl",-1.5,1.35,0,1]],kn=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`,ln={house:kn('<path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>'),front:kn('<rect x="4" y="6" width="16" height="13" rx="2"/><path d="M4 12h16M12 6v13"/>'),side:kn('<path d="M4 8l7-3 9 3v10l-9 3-7-3z"/><path d="M11 5v16"/>'),top:kn('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'),turn:kn('<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>'),trash:kn('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>'),paint:kn('<path d="M4 15c0-3 2.5-4 4.5-4h7a4 4 0 0 0 0-8H8"/><path d="M8 11v9"/><rect x="6" y="18" width="4" height="4" rx="1" fill="currentColor"/>'),moon:kn('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor"/>'),sun:kn('<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),heart:kn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>'),gal:kn('<rect x="3" y="5" width="8" height="6" rx="1.5"/><rect x="13" y="5" width="8" height="6" rx="1.5"/><rect x="3" y="13" width="8" height="6" rx="1.5"/><rect x="13" y="13" width="8" height="6" rx="1.5"/>'),wall:kn('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M10 3v6M14 9v6M10 15v6"/>'),floor:kn('<path d="M2 18l5-8h10l5 8z"/><path d="M9.5 10L8 18M14.5 10L16 18M4.5 14h15"/>'),plus:kn('<path d="M12 5v14M5 12h14"/>'),x:kn('<path d="M6 6l12 12M18 6L6 18"/>')},dy=n=>`
.d3-root{--d3b:72px}
.d3-root .bhk-bar{gap:8px;margin-bottom:8px;padding-right:58px}
.d3-root.d3n{--d3b:60px}
.d3-root.d3n .bhk-bar .bhk-btn{min-width:60px;min-height:60px;padding:4px 6px;font-size:11px;border-radius:16px}
.d3-root.d3n .bhk-bar .bhk-btn svg{width:26px;height:26px}
.d3-root.d3n .bhk-bar .bhk-btn[data-k=paint]{display:none}
.d3-wrap{position:relative;width:100%;height:420px;border-radius:22px;overflow:hidden;background:linear-gradient(#bfe6f5,#e9f6fb);box-shadow:inset 0 0 0 2px #d9eef0;touch-action:none}
.d3-wrap canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;outline:none}
.d3-col{position:absolute;top:10px;display:flex;flex-direction:column;gap:8px;z-index:3;pointer-events:none}
.d3-col.l{left:10px}.d3-col.r{right:10px;top:auto;bottom:10px;align-items:flex-end;flex-direction:column-reverse}
.d3-ob{pointer-events:auto;width:var(--d3b);height:var(--d3b);border-radius:20px;border:0;background:rgba(255,255,255,.92);color:#014b54;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font:800 11px Manrope,system-ui,sans-serif;box-shadow:0 3px 0 rgba(1,75,84,.25),0 2px 10px rgba(0,0,0,.08);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.d3-ob svg{width:30px;height:30px}.d3-ob:active{transform:translateY(2px);box-shadow:none}
.d3-ob.on{background:#017785;color:#fff}
.d3-ob.home{background:#ffc107;color:#3d2800}
.d3-ob.trash.hot{background:#e53935;color:#fff;transform:scale(1.12)}
.d3-ob.hide{display:none}
.d3-root.d3n .d3-ob svg{width:26px;height:26px}
.d3-tray{margin-top:10px;background:#fff;border-radius:22px;box-shadow:0 0 0 2px #e1eaeb;padding:8px}
.d3-tabs{display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x;padding-bottom:6px}
.d3-tabs::-webkit-scrollbar,.d3-strip::-webkit-scrollbar{display:none}
.d3-tab{flex:0 0 auto;min-width:66px;height:62px;border:0;border-radius:16px;background:#eef7f8;color:#014b54;font:800 11px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px 6px;cursor:pointer;touch-action:pan-x;-webkit-tap-highlight-color:transparent}
.d3-tab img{width:40px;height:40px;pointer-events:none}
.d3-tab.on{background:#017785;color:#fff;box-shadow:0 3px 0 #014b54}
.d3-strip{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x;min-height:84px;align-items:center}
.d3-pc{flex:0 0 auto;width:84px;height:84px;border-radius:18px;border:0;background:#f6fbfb;box-shadow:inset 0 0 0 2px #d9eef0;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:pan-x;padding:0;-webkit-tap-highlight-color:transparent}
.d3-pc img{width:76px;height:76px;pointer-events:none;-webkit-user-drag:none}
.d3-pc:active{transform:scale(.94)}
.d3-pc.sw{width:72px;height:72px;border-radius:50%;box-shadow:inset 0 0 0 3px rgba(0,0,0,.08),0 3px 0 rgba(0,0,0,.12)}
.d3-pc.sw.on{box-shadow:0 0 0 4px #017785,0 3px 0 rgba(0,0,0,.12);transform:scale(1.06)}
.d3-pc.big{width:auto;min-width:96px;padding:0 12px;flex-direction:column;font:800 12px Manrope,system-ui,sans-serif;color:#014b54;gap:2px}
.d3-pc.big svg{width:32px;height:32px}.d3-pc.big.on{background:#017785;color:#fff;box-shadow:0 3px 0 #014b54}
.d3-root.d3n .d3-tab{min-width:56px;height:56px}.d3-root.d3n .d3-tab img{width:34px;height:34px}
.d3-root.d3n .d3-pc{width:70px;height:70px}.d3-root.d3n .d3-pc img{width:64px;height:64px}.d3-root.d3n .d3-strip{min-height:72px}
.d3-root.d3n .d3-pc.sw{width:58px;height:58px}
.d3-ghost{position:fixed;left:0;top:0;width:76px;height:76px;pointer-events:none;z-index:50;transform:translate(-50%,-50%);opacity:.9;display:none}
.d3-sheet{position:absolute;inset:0;z-index:30;background:rgba(1,75,84,.5);display:flex;align-items:center;justify-content:center;padding:14px;border-radius:22px}
.d3-sheet .card{background:#fff;border-radius:24px;padding:16px;max-width:620px;width:100%;max-height:100%;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.25)}
.d3-sheet .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:12px}
.d3-sheet .gbtn{min-width:120px;min-height:72px;border:0;border-radius:20px;background:#eef7f8;color:#014b54;font:800 14px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 14px;cursor:pointer}
.d3-sheet .gbtn svg{width:30px;height:30px}.d3-sheet .gbtn.main{background:#e53935;color:#fff;box-shadow:0 4px 0 #b71c1c}
.d3-sheet .slots{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.d3-sheet .slot{position:relative;border:0;border-radius:18px;padding:0;overflow:hidden;background:#eef7f8;aspect-ratio:16/11;cursor:pointer;box-shadow:inset 0 0 0 2px #d9eef0}
.d3-sheet .slot img{width:100%;height:100%;object-fit:cover;display:block}
.d3-sheet .slot .del{position:absolute;right:6px;top:6px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(13,21,23,.75);color:#fff;display:flex;align-items:center;justify-content:center}
.d3-sheet .slot .del svg{width:20px;height:20px}.d3-sheet .slot .del.sure{background:#e53935}
.d3-sheet .slot.empty{display:flex;align-items:center;justify-content:center;color:#7cc2ca}
.d3-sheet .slot.empty svg{width:36px;height:36px}
.d3-sheet .close{width:72px;height:72px}
.d3-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#014b54;font:800 16px Manrope,system-ui,sans-serif}
`;function ou(n,t,e,i,s){jd(s);let r=s?yh:vh,o=nu[s?"full":"brand"],a=iu[s?"full":"brand"],l=(()=>{try{return localStorage.getItem("rp:dh3:test")==="1"}catch{return!1}})(),c=e.root;c.classList.add("d3-root");let h=document.createElement("style");h.textContent=dy(),n.appendChild(h);let d=document.createElement("div");d.innerHTML=`<div class="d3-wrap"><div class="d3-load">Building the house\u2026</div>
    <div class="d3-col l"><button class="d3-ob home hide" data-v="house" aria-label="Whole house">${ln.house}<span>House</span></button><button class="d3-ob" data-v="front" aria-label="Front">${ln.front}<span>Front</span></button><button class="d3-ob" data-v="side" aria-label="Side">${ln.side}<span>Side</span></button><button class="d3-ob" data-v="top" aria-label="Top">${ln.top}<span>Top</span></button></div>
    <div class="d3-col r"><button class="d3-ob trash" aria-label="Trash">${ln.trash}<span>Trash</span></button><button class="d3-ob turn hide" aria-label="Turn">${ln.turn}<span>Turn</span></button></div></div>
    <div class="d3-tray"><div class="d3-tabs"></div><div class="d3-strip"></div></div><img class="d3-ghost" alt="">`,c.appendChild(d);let f=d.querySelector(".d3-wrap"),u=d.querySelector(".d3-tray"),x=d.querySelector(".d3-tabs"),v=d.querySelector(".d3-strip"),m=d.querySelector(".d3-ghost"),p=d.querySelector(".trash"),A=d.querySelector(".turn"),S=d.querySelector(".home"),b=d.querySelector(".d3-load"),B=e.button({k:"paint",icon:ln.paint,label:"Paint",on:()=>Lh(!Y)}),I=e.button({k:"night",icon:ln.moon,label:"Night",on:()=>Uh(!D.night)}),U=e.button({k:"gal",icon:ln.gal,label:"Houses",on:()=>Ha()}),D=null,E=[],M="living",P=null,Y=!1,X=null,nt="wall",pt=!1,lt=0,mt=3,it=null,It="front",Nt={ready:!1,manual:!1};n._dh3=Nt;let J=document.createElement("canvas");J.setAttribute("aria-label","Doll house"),f.insertBefore(J,f.firstChild);let K;try{K=new ca({canvas:J,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:l})}catch{return b.textContent="This device could not start the 3D house.",{destroy(){}}}K.outputColorSpace=wn;let Wt=Math.min(window.devicePixelRatio||1,2);K.setPixelRatio(Wt);let W=new Xr,Q=new xe(s?"#bfe6f5":"#e3f1f3"),At=new xe("#14244a");W.background=Q.clone(),W.fog=new ha(W.background,38,80);let St=new to("#ffffff","#d8c8a8",2);W.add(St);let Ft=new mr("#ffffff",1.5);Ft.position.set(6,14,10),W.add(Ft);let ne=new mr("#ffffff",.5);ne.position.set(-8,6,6),W.add(ne);let zt=new yn(38,1,.1,200),ie=su(W,s),H=new Ke;W.add(H);let ft=(()=>{let g=document.createElement("canvas");g.width=g.height=64;let T=g.getContext("2d"),_=T.createRadialGradient(32,32,2,32,32,31);return _.addColorStop(0,"rgba(0,0,0,.55)"),_.addColorStop(1,"rgba(0,0,0,0)"),T.fillStyle=_,T.fillRect(0,0,64,64),new dr(g)})(),C=new Tn({map:ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Dt=new fr(1,1);Dt.rotateX(-Math.PI/2);let dt=new Kt(new is(.5,.04,8,32),new Tn({color:"#ffc107",depthTest:!1,transparent:!0}));dt.rotation.x=-Math.PI/2,dt.renderOrder=9,dt.visible=!1,W.add(dt);let vt=new Kt(new ba(.35,.5,28),new Tn({color:"#00acc1",transparent:!0,opacity:.8,depthTest:!1,side:Vn}));vt.rotation.x=-Math.PI/2,vt.renderOrder=9,vt.visible=!1,W.add(vt);let yt=(()=>{let T=new Float32Array(780),_=7,O=()=>(_=_*16807%2147483647)/2147483647;for(let rt=0;rt<260;rt++){let ht=O()*Math.PI*2,wt=.15+O()*1.2,bt=70;T[rt*3]=Math.cos(ht)*Math.cos(wt)*bt,T[rt*3+1]=Math.sin(wt)*bt,T[rt*3+2]=Math.sin(ht)*Math.cos(wt)*bt-10}let q=new Je;q.setAttribute("position",new pn(T,3));let Z=new fa(q,new qr({color:"#ffffff",size:2,sizeAttenuation:!1,fog:!1}));return Z.visible=!1,W.add(Z),Z})(),Ot=new Kt(new $n(2.2,16,12),new Tn({color:"#fff6cf",fog:!1}));Ot.position.set(-30,34,-45),Ot.visible=!1,W.add(Ot);let Et=new Kt(new $n(2.6,16,12),new Tn({color:"#fff3b0",fog:!1}));Et.position.set(30,36,-50),W.add(Et);let R=null,y={az:0,el:.2,dist:22,t:new k(2.2,3.6,0)},z={az:0,el:.2,dist:22,t:new k},ct={az:0,el:0,dist:0,t:new k},xt=0,ut=.03,Qt=1.38,Bt=2.6,Ht=g=>{g.el=Math.max(ut,Math.min(Qt,g.el)),g.az=Math.max(-Bt,Math.min(Bt,g.az)),g.dist=Math.max(2.2,Math.min(42,g.dist)),g.t.x=Math.max(-8,Math.min(12,g.t.x)),g.t.y=Math.max(-.5,Math.min(9,g.t.y)),g.t.z=Math.max(-6,Math.min(8,g.t.z))};function pe(g,T,_,O,q){let Z=Math.tan(zt.fov*Math.PI/360),rt=zt.aspect,ht=Math.abs(Math.cos(O)),wt=Math.abs(Math.sin(O)),bt=g*ht+_*wt,_t=g*wt+_*ht,ae=T*Math.cos(q)+_t*Math.sin(q);return Math.max(ae/Z,bt/(Z*rt))*1.06+_t*Math.cos(q)}function Tt(g,T,_,O){let[q,Z,rt,ht,wt,bt]=_;Object.assign(ct,{az:y.az,el:y.el,dist:y.dist}),ct.t.copy(y.t),z.az=g,z.el=T,z.t.set(q,Z,rt),z.dist=pe(ht,wt,bt,g,T),Ht(z),xt=O===0?1:1e-6,L=O||.7,O===0&&(Object.assign(y,{az:z.az,el:z.el,dist:z.dist}),y.t.copy(z.t)),mt=3}let L=.7,V=g=>g==="side"?[1.6,3.5,.2,5.6,3.9,2.8]:zt.aspect<.95?[.5,3.8,.3,5,4.1,2.6]:[2.3,3.75,.3,7.1,4,2.6],tt=g=>{let T=g.yard?0:Ce[g.lv];return[(g.x0+g.x1)/2,T+(g.lv===2?.9:1.15),(g.z0+g.z1)/2+.2,(g.x1-g.x0)/2+.25,g.lv===2?1.2:1.35,(g.z1-g.z0)/2]};function et(g,T){It=g,it=null,S.classList.add("hide");let _=V(g);g==="front"?Tt(0,.2,_,T):g==="side"?Tt(.9,.3,_,T):g==="top"?Tt(.12,1.08,_,T):Tt(0,.2,_,T),d.querySelectorAll(".d3-col.l .d3-ob[data-v]").forEach(O=>O.classList.toggle("on",O.dataset.v===g))}function Rt(g,T){let _=zi[g];if(!_)return;it=g,It="room",S.classList.remove("hide"),d.querySelectorAll(".d3-col.l .d3-ob[data-v]").forEach(q=>q.classList.toggle("on",!1));let O=Math.max(-.55,Math.min(.55,y.az*.5));Tt(O,_.lv===2?.3:.22,tt(_),T),e.sfx("whoosh")}let Ct=new k;function fe(){let g=y,T=Math.cos(g.el);Ct.set(g.t.x+g.dist*Math.sin(g.az)*T,g.t.y+g.dist*Math.sin(g.el),g.t.z+g.dist*Math.cos(g.az)*T),zt.position.copy(Ct),zt.lookAt(g.t),zt.updateMatrixWorld()}let N=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2;function Ut(g){if(xt<=0||xt>=1)return!1;xt=Math.min(1,xt+g/L);let T=N(xt);return y.az=ct.az+(z.az-ct.az)*T,y.el=ct.el+(z.el-ct.el)*T,y.dist=ct.dist+(z.dist-ct.dist)*T,y.t.lerpVectors(ct.t,z.t,T),!0}let st=2,gt=new Ms,Lt=new k,Gt=new k,re=[];for(let g=0;g<9;g++)re.push(new k);function We(){let g=0;if(it){let T=zi[it],_=T.yard?0:Ce[T.lv],O=(T.x1-T.x0)*.32,q=(T.z1-T.z0)*.3,Z=(T.x0+T.x1)/2,rt=(T.z0+T.z1)/2;re[g++].set(Z,_+1,rt),re[g++].set(Z-O,_+.5,rt-q),re[g++].set(Z+O,_+.5,rt-q),re[g++].set(Z-O,_+.5,rt+q),re[g++].set(Z+O,_+.5,rt+q),re[g++].set(Z,_+1.6,rt-q)}else wi.forEach(T=>{T.yard||T.lv>st||re[g++].set((T.x0+T.x1)/2,Ce[T.lv]+1,(T.z0+T.z1)/2-.4)});return g}function cn(){let g=2;if(it){let T=zi[it];!T.yard&&T.lv<2&&Ct.y>Ce[T.lv+1]-.25&&(g=T.lv)}else y.el>.8&&(g=1);g!==st&&(st=g,ie.levels.forEach((T,_)=>T.visible=_<=st),E.forEach(T=>T.obj.visible=T.lv<=st||T===Te.it),mt=3)}function Le(g){let T=We(),_=!1;for(let O of ie.walls){if(O.lv>st)continue;let q=!1;if(O.kind==="roof"){let Z=O.roof,rt=4.95,ht=Z*2.4,wt=Ce[2]+2.4,bt=ht*Ct.x+rt*(Ct.y-wt);if(bt>0)for(let _t=0;_t<T&&!q;_t++){let ae=re[_t],He=ht*ae.x+rt*(ae.y-wt);if(He<0){let fn=bt/(bt-He),Nn=Ct.x+(ae.x-Ct.x)*fn,qn=Ct.z+(ae.z-Ct.z)*fn;Nn*Z>=-.05&&Nn*Z<=5.1&&Math.abs(qn)<=3.1&&(q=!0)}}}else for(let Z=0;Z<T&&!q;Z++){let rt=re[Z];Lt.subVectors(rt,Ct);let ht=Lt.length();if(gt.origin.copy(Ct),gt.direction.copy(Lt).multiplyScalar(1/ht),O.box.containsPoint(Ct)){q=!0;break}let wt=gt.intersectBox(O.box,Gt);wt&&wt.distanceTo(Ct)<ht-.05&&(q=!0)}if(O.want=q?O.kind==="roof"?0:.14:1,Math.abs(O.op-O.want)>.005){O.op+=(O.want-O.op)*Math.min(1,g*9),Math.abs(O.op-O.want)<.01&&(O.op=O.want),_=!0;let Z=O.op<.995;for(let rt of O.g.userData.mats)rt.transparent!==Z&&(rt.transparent=Z,rt.needsUpdate=!0),rt.opacity=O.op,rt.depthWrite=!Z;O.g.visible=O.op>.04}}return _}let Cn={};function Kn(g){if(Cn[g])return Cn[g];let T=ka(g);T.updateMatrixWorld(!0);let _=new Sn().setFromObject(T);return Cn[g]=_,_}function ti(g){let T=ke[g.id],_=g.r%2===1;return[(_?T.d:T.w)/2,(_?T.w:T.d)/2]}function io(g){let T=ke[g.id],_=new Ke,O=ka(g.id);if(_.add(O),_.userData.piece=O,T.k!=="flat"){let q=new Kt(Dt,C);q.scale.set(T.w*1.15,1,T.d*1.15),q.position.y=.012,_.add(q),_.userData.blob=q}if(g.parts=O.userData.parts||{},O.userData.parts)O.traverse(q=>{q.name&&!g.parts[q.name]&&(g.parts[q.name]=q)});else{let q={};O.traverse(Z=>{Z.name&&(q[Z.name]=Z)}),g.parts=q}return H.add(_),_}function Si(g){let T=g.obj;T.position.set(g.x,g.y,g.z),T.rotation.y=g.r*Math.PI/2,T.visible=g.lv<=st||g===Te.it,T.updateMatrixWorld(!0),g.box||(g.box=new Sn);let _=Kn(g.id);g.box.copy(_).applyMatrix4(T.matrixWorld),g.box.expandByScalar(.03),ss(g),mt=3}function ss(g){let T=g.parts,_=!!g.sit;if(T.legs&&(T.legs.rotation.x=_?-Math.PI/2:0),ke[g.id].who==="adult"||ke[g.id].who==="kid"){let O=g.obj.userData.piece;O.position.y=_?-(ke[g.id].h*.355):0,O.position.z=_?.12:0}}let so=(g,T)=>T&&T.yard?0:Ce[g];function ui(g,T,_,O,q){let Z=ke[g.id],rt=bh(T,_,O);rt||(rt=ro(T,_,O));let[ht,wt]=ti(g),bt={x:T,z:_,lv:rt.lv,room:rt.id,y:so(rt.lv,rt),sup:null,sit:!1,r:g.r},_t=null;if(Z.k==="who"||Z.k==="small"||Z.floaty)for(let $e of E){if($e===g||$e.lv!==rt.lv||$e.room!==rt.id||$e.sup)continue;let dn=ke[$e.id];if(!(dn.top||dn.seat))continue;let[os,mo]=ti($e);if(!(Math.abs(T-$e.x)>os*.95||Math.abs(_-$e.z)>mo*.95)){if(Z.k==="who"&&dn.seat&&!(dn.babyOnly&&Z.who!=="baby")&&!(dn.babySeat&&Z.who!=="baby")&&!(dn.kidSeat&&!(Z.who==="kid"||Z.who==="baby"))){_t={o:$e,y:$e.y+dn.seat,sit:Z.who!=="pet"&&Z.who!=="baby",seat:1};break}if(Z.k==="small"&&dn.top){let Ir=$e.y+dn.top;(!_t||Ir>_t.y)&&(_t={o:$e,y:Ir,sit:!1})}}}if(_t){if(bt.sup=_t.o,bt.y=_t.y,bt.sit=_t.sit,_t.seat){let os=ke[_t.o.id],mo=0,Ir=.05;if(os.seats){let Vh=1e9;os.seats.forEach(([Gh,$h])=>{let[Wh,Xh]=Hi(Gh,$h,_t.o.r),xu=E.some(go=>go!==g&&go.sup===_t.o&&Math.abs(go.x-(_t.o.x+Wh))<.2&&Math.abs(go.z-(_t.o.z+Xh))<.2),qh=Math.hypot(_t.o.x+Wh-T,_t.o.z+Xh-_)+(xu?5:0);qh<Vh&&(Vh=qh,mo=Gh,Ir=$h)})}let[mu,gu]=Hi(mo,Ir,_t.o.r);return bt.x=_t.o.x+mu,bt.z=_t.o.z+gu,bt.r=_t.o.r,Z.who==="baby"&&(bt.y-=.12),Z.who==="pet"&&(bt.y-=.05),bt}let[$e,dn]=ti(_t.o);return bt.x=Math.max(_t.o.x-$e+ht*.6,Math.min(_t.o.x+$e-ht*.6,T)),bt.z=Math.max(_t.o.z-dn+wt*.6,Math.min(_t.o.z+dn-wt*.6,_)),bt}let ae=.04,He=rt.x0+ht+ae,fn=rt.x1-ht-ae,Nn=rt.z0+wt+ae,qn=rt.z1-wt+.02;if(rt.lv===2){let $e=Math.max(.35,Math.min(3.4,4.95*(1-(Z.h+.3)/2.4)))-ht;He=Math.max(He,-$e),fn=Math.min(fn,$e)}bt.x=He>fn?(rt.x0+rt.x1)/2:Math.max(He,Math.min(fn,T)),bt.z=Nn>qn?(rt.z0+rt.z1)/2:Math.max(Nn,Math.min(qn,_));let ii=rt.stairs||rt.hole;if(ii&&Z.k!=="flat"&&bt.x+ht>ii.x0&&bt.x-ht<ii.x1&&bt.z-wt<ii.z1&&bt.z+wt>ii.z0){let $e=ii.z1+wt+.02-bt.z,dn=bt.x-(ii.x0-ht-.02);$e<dn||ii.x0-ht-.02<rt.x0+ht?bt.z+=$e:bt.x-=dn}return rt.yard&&bt.x>ye.x0&&bt.x<ye.x1&&bt.z>ye.z0&&bt.z<ye.z1&&(bt.pool=!0,bt.y=Z.floaty||g.id==="duck"||g.id==="ball"?ye.water-(g.id==="float"?.12:.06):Z.k==="who"?Z.who==="pet"?ye.water-.25:ye.deep+(Z.who==="adult"?.1:.35):ye.deep+.02),bt}function Hi(g,T,_){let O=(_%4+4)%4;return O===0?[g,T]:O===1?[T,-g]:O===2?[-g,-T]:[-T,g]}function ro(g,T,_){let O=null,q=1e9;for(let Z of wi){if(Z.lv!==_)continue;let rt=g<Z.x0?Z.x0-g:g>Z.x1?g-Z.x1:0,ht=T<Z.z0?Z.z0-T:T>Z.z1?T-Z.z1:0,wt=rt*rt+ht*ht;wt<q&&(q=wt,O=Z)}return O||wi[1]}function ei(g,T){g.x=T.x,g.y=T.y,g.z=T.z,g.lv=T.lv,g.room=T.room,g.sup=T.sup,g.sit=T.sit,g.r=T.r,g.pool=!!T.pool,Si(g)}function Ps(g){return E.filter(T=>T.sup===g)}function Ls(g,T,_,O,q,Z){if(!ke[g]||E.length>=140)return e.sfx("thud"),null;let rt={id:g,x:T,y:0,z:_,r:q||0,lv:O,room:null,on:!1,sup:null,sit:!1};return rt.obj=io(rt),E.push(rt),ei(rt,ui(rt,T,_,O)),Z&&Z.drop&&(rt.fall={t:0,h:1.4},qt.add(rt)),rt}function Mr(g){let T=Ps(g),_=E.indexOf(g);_<0||(E.splice(_,1),H.remove(g.obj),qt.delete(g),P===g&&Xt(null),T.forEach(O=>{O.sup=null,ei(O,ui(O,O.x,O.z,O.lv))}),at(g.x,g.y+.4,g.z),e.sfx("whoosh"),ni())}function Da(g,T){let _=zi[T],O=ke[g],q={id:g,r:0},Z=null,rt=1e9,[ht,wt]=ti(q);for(let bt=0;bt<=8;bt++)for(let _t=0;_t<=5;_t++){let ae=_.x0+ht+.1+(_.x1-_.x0-2*ht-.2)*bt/8,He=_.z0+wt+.1+(_.z1-_.z0-2*wt-.2)*_t/5,fn=Math.abs(_t-3.2)*.25+Math.abs(ae-(_.x0+_.x1)/2)*.12;_.yard&&ae>ye.x0-ht&&ae<ye.x1+ht&&He>ye.z0-wt&&He<ye.z1+wt&&!O.floaty&&(fn+=20);let Nn=_.stairs||_.hole;Nn&&ae+ht>Nn.x0&&ae-ht<Nn.x1&&He-wt<Nn.z1&&(fn+=30),_.lv===2&&Math.abs(ae)>Math.max(.4,4.95*(1-(O.h+.3)/2.4))-ht&&(fn+=15);for(let qn of E){if(qn.room!==_.id||ke[qn.id].k==="flat")continue;let[ii,$e]=ti(qn),dn=Math.min(ae+ht,qn.x+ii)-Math.max(ae-ht,qn.x-ii),os=Math.min(He+wt,qn.z+$e)-Math.max(He-wt,qn.z-$e);dn>0&&os>0&&(fn+=dn*os*6+1)}fn<rt&&(rt=fn,Z=[ae,He])}return Z||[(_.x0+_.x1)/2,.5]}function oo(g){let T=ke[g],_=it||hy[M]||"living";T.t==="yard"&&!it&&(_="yard"),zi[_].lv>st&&(_="living");let[q,Z]=Da(g,_),rt=Ls(g,q,Z,zi[_].lv,0,{drop:1});rt&&(!it&&zi[_].lv>st&&et("front"),Xt(rt),e.sfx("pop"),ni())}let w=[],G=new Tn({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1}),ot=new $n(.12,8,6);function at(g,T,_){for(let O=0;O<8;O++){let q=new Kt(ot,G.clone());q.position.set(g,T,_),q.userData.v=new k(Math.cos(O*.8)*1.2,.8+O%3*.4,Math.sin(O*.8)*1.2),q.userData.t=0,W.add(q),w.push(q)}mt=3}function $(g){for(let T=w.length-1;T>=0;T--){let _=w[T];_.userData.t+=g,_.position.addScaledVector(_.userData.v,g),_.scale.setScalar(1+_.userData.t*2.5),_.material.opacity=Math.max(0,.9-_.userData.t*1.8),_.userData.t>.5&&(W.remove(_),_.material.dispose(),w.splice(T,1))}return w.length>0}function Mt(g,T,_,O,q,Z){if(e.muted())return;let rt=e.ac();if(!rt)return;let ht=rt.currentTime+(Z||0),wt=rt.createOscillator(),bt=rt.createGain();wt.type=O||"sine",wt.frequency.setValueAtTime(g,ht),T&&wt.frequency.exponentialRampToValueAtTime(T,ht+_),bt.gain.setValueAtTime(1e-4,ht),bt.gain.exponentialRampToValueAtTime(q||.12,ht+.015),bt.gain.exponentialRampToValueAtTime(1e-4,ht+_),wt.connect(bt).connect(rt.destination),wt.start(ht),wt.stop(ht+_+.03)}let $t={woof:()=>{Mt(330,160,.13,"sawtooth",.1),Mt(300,150,.14,"sawtooth",.1,.2)},meow:()=>{Mt(560,880,.16,"triangle",.1),Mt(880,480,.3,"triangle",.09,.16)},giggle:()=>[0,.1,.2,.3,.4].forEach((g,T)=>Mt(900+T*120,1300,.07,"sine",.09,g)),hi:()=>{Mt(480,720,.12,"sine",.1),Mt(700,560,.16,"sine",.09,.13)},tune:()=>[523,659,784,659,698,880,784].forEach((g,T)=>Mt(g,0,.2,"triangle",.07,T*.18)),strum:()=>[196,247,294,392,494].forEach((g,T)=>Mt(g,0,.9,"triangle",.05,T*.035)),squeak:()=>{Mt(1300,1900,.1,"square",.04),Mt(1900,1200,.1,"square",.04,.12)},ding:()=>{Mt(2100,0,.5,"sine",.08),Mt(2100,0,.5,"sine",.08,.25)},choo:()=>{e.sfx("whoosh"),Mt(440,0,.35,"square",.04,.1),Mt(370,0,.45,"square",.04,.1)},honk:()=>e.sfx("horn"),tick:()=>[0,.5,1].forEach(g=>Mt(1500,0,.05,"square",.03,g))},te=g=>{if($t[g])try{$t[g]()}catch{}else e.sfx(g)},qt=new Set,he=new Set(["tv","lamp","fire","stove","fridge","wardrobe","bath","shower","crib","cake","grill","clock"]),ue={tv:"beep",lamp:"click",fire:"whoosh",stove:"pop",fridge:"thud",wardrobe:"thud",bath:"splash",shower:"splash",crib:"chime",cake:"chime",grill:"whoosh",clock:"tick",radio:"tune",toast:"pop",flush:"whoosh",sink:"splash",washer:"whoosh",wave:"hi",giggle:"giggle",woof:"woof",meow:"meow",fish:"splash",hug:"chime",squeak:"squeak",bounce:"pop",tumble:"thud",rock:"click",zoom:"whoosh",strum:"strum",choo:"choo",sway:"whoosh",spin:"whoosh",bob:"splash",swing:"whoosh",honk:"honk",ring:"ding"};function ee(g){let T=ke[g.id];if(!T.a){De(g);return}he.has(T.a)?(g.on=!g.on,g.on?(g.at={t:0,dur:1e9},qt.add(g)):Fe(g)):(g.at={t:0,dur:T.a==="washer"?3:T.a==="swing"||T.a==="rock"?2.6:1.6},qt.add(g)),te(ue[T.a]||"pop"),T.a==="lamp"&&Me(g,g.on),mt=3,ni()}function Me(g,T){let _=g.parts;_.glow&&(_.glow.material.opacity=T?.45:0),_.shade&&_.shade.material.emissive.set(T?"#ffb74d":"#000000"),mt=3}function Fe(g){let T=g.parts,_=ke[g.id].a;_==="tv"&&T.screen&&(T.screen.material.color.set("#26323a"),T.screen.material.emissive.set("#000000")),T.flames&&(T.flames.visible=!1),T.bubbles&&(T.bubbles.visible=!1),T.water&&(T.water.visible=!1),T.candle&&(T.candle.visible=!0),_==="fridge"&&(g.closing=1),_==="wardrobe"&&(g.closing=1),_==="lamp"&&Me(g,!1),qt.add(g)}function De(g){if(!g)return;let T=Ps(g);g.r=(g.r+1)%4,g.spin={t:0,from:g.obj.rotation.y,to:g.r*Math.PI/2+(g.r===0?Math.PI*2:0)},g.r===0&&(g.spin.to=Math.PI*2),T.forEach(O=>{let[q,Z]=Hi(O.x-g.x,O.z-g.z,1);O.x=g.x+q,O.z=g.z+Z,O.r=(O.r+1)%4});let _=g.obj.rotation.y;ei(g,ui(g,g.x,g.z,g.lv)),g.obj.rotation.y=_,T.forEach(O=>ei(O,Object.assign(ui(O,O.x,O.z,O.lv),{}))),qt.add(g),te("click"),ni()}let hn=new xe;function Ie(g,T){let _=g.parts,O=ke[g.id].a,q=!1,Z=g.obj,rt=Z.userData.piece;if(g.fall){g.fall.t+=T;let ht=Math.min(1,g.fall.t/.45);Z.position.y=g.y+g.fall.h*(1-ht*ht),ht>=1?(Z.position.y=g.y,g.fall=null,g.bounce={t:0}):q=!0}if(g.bounce){g.bounce.t+=T;let ht=g.bounce.t/.35;rt.scale.set(1+Math.sin(ht*Math.PI)*.08,1-Math.sin(ht*Math.PI)*.1,1+Math.sin(ht*Math.PI)*.08),ht>=1?(rt.scale.set(1,1,1),g.bounce=null):q=!0}if(g.spin){g.spin.t+=T;let ht=Math.min(1,g.spin.t/.3);Z.rotation.y=g.spin.from+(g.spin.to-g.spin.from)*N(ht),ht>=1?(Z.rotation.y=g.r*Math.PI/2,g.spin=null):q=!0}if(g.closing){let ht=[_.door,_.doorL,_.doorR].filter(Boolean),wt=!0;ht.forEach(bt=>{bt.rotation.y*=Math.max(0,1-T*10),Math.abs(bt.rotation.y)>.01?wt=!1:bt.rotation.y=0}),wt?g.closing=0:q=!0}if(g.at){let ht=g.at.t+=T,wt=g.at;if(ht>wt.dur)g.at=null,rt.position.x=0,rt.rotation.set(0,0,0),g.sit||ss(g),_.armR&&(_.armR.rotation.z=.12),_.armL&&(_.armL.rotation.z=-.12),_.tail&&(_.tail.rotation.y=0),_.head&&_.head.rotation.set(0,0,0),_.body&&(_.body.position.y=0),_.toast&&(_.toast.position.y=.08),_.lid&&(_.lid.rotation.x=0),_.rock&&(_.rock.rotation.x=0),_.seat&&(_.seat.rotation.x=0),_.ball&&(_.ball.position.y=.17),_.train&&(_.train.position.x=0),g.id==="toycar"&&(rt.position.z=0),g.id==="palm"&&(rt.rotation.z=0);else{q=!0;let bt=Math.sin(ht*12),_t=Math.min(1,ht*4)*Math.min(1,(wt.dur-ht)*4);switch(O){case"tv":_.screen&&(hn.setHSL(ht*.15%1,.7,.55),_.screen.material.color.copy(hn),_.screen.material.emissive.copy(hn).multiplyScalar(.6));break;case"fire":case"stove":case"grill":_.flames&&(_.flames.visible=!0,_.flames.children.forEach((ae,He)=>{ae.scale.y=.8+Math.sin(ht*14+He*2)*.25,ae.scale.x=ae.scale.z=.9+Math.sin(ht*9+He)*.1}));break;case"fridge":_.door&&(_.door.rotation.y=Math.max(-1.9,_.door.rotation.y-T*6)),_.door.rotation.y<=-1.9;break;case"wardrobe":_.doorL&&(_.doorL.rotation.y=Math.max(-1.7,_.doorL.rotation.y-T*6),_.doorR.rotation.y=Math.min(1.7,_.doorR.rotation.y+T*6));break;case"bath":_.bubbles&&(_.bubbles.visible=!0,_.bubbles.children.forEach((ae,He)=>{ae.position.y=.02+He%4*.04+Math.sin(ht*3+He)*.03}));break;case"shower":_.water&&(_.water.visible=!0,_.water.position.y=1.85-ht*4%.2);break;case"crib":_.mobile&&(_.mobile.rotation.y+=T*1.6);break;case"cake":_.candle&&(_.candle.visible=Math.sin(ht*20)>-.2);break;case"clock":_.pend&&(_.pend.rotation.z=Math.sin(ht*3.2)*.35);break;case"lamp":break;case"radio":rt.scale.set(1,1+Math.abs(Math.sin(ht*10))*.12*_t,1);break;case"toast":_.toast&&(_.toast.position.y=.08+Math.max(0,Math.sin(Math.min(1,ht/.6)*Math.PI))*.2);break;case"flush":_.lid&&(_.lid.rotation.x=-Math.min(1.5,ht*6)*_t);break;case"sink":rt.rotation.z=bt*.02*_t;break;case"washer":_.drum&&(_.drum.rotation.z+=T*14*_t),rt.position.x=Math.sin(ht*40)*.01*_t;break;case"wave":_.armR&&(_.armR.rotation.z=2.6+Math.sin(ht*14)*.45*_t-(1-_t)*2.5),!g.sit&&_.body&&(_.body.position.y=Math.abs(Math.sin(ht*7))*.08*_t),_.head&&(_.head.rotation.z=Math.sin(ht*7)*.12*_t);break;case"giggle":_.body&&(_.body.position.y=Math.abs(Math.sin(ht*10))*.1*_t),_.armL&&(_.armL.rotation.z=-.5-Math.abs(bt)*.9*_t,_.armR.rotation.z=.5+Math.abs(bt)*.9*_t);break;case"woof":case"meow":_.tail&&(_.tail.rotation.y=Math.sin(ht*22)*.7*_t),_.head&&(_.head.rotation.x=Math.sin(ht*10)*.15*_t),_.body&&(_.body.position.y=Math.abs(Math.sin(ht*9))*.05*_t);break;case"fish":_.fish&&(_.fish.rotation.y=ht*4);break;case"hug":rt.scale.set(1+Math.abs(bt)*.12*_t,1-Math.abs(bt)*.08*_t,1+Math.abs(bt)*.12*_t);break;case"squeak":case"bob":rt.position.y=Math.sin(ht*8)*.04*_t,rt.rotation.z=Math.sin(ht*6)*.1*_t;break;case"bounce":_.ball&&(_.ball.position.y=.17+Math.abs(Math.sin(ht*7))*.55*_t);break;case"tumble":rt.rotation.z=bt*.15*_t;break;case"rock":_.rock&&(_.rock.rotation.x=Math.sin(ht*5)*.28*_t);break;case"zoom":rt.position.z=Math.sin(ht*3.9)*.6*_t;break;case"strum":rt.rotation.z=Math.sin(ht*16)*.05*_t;break;case"choo":_.train&&(_.train.position.x=Math.sin(ht*3.9)*.5*_t);break;case"sway":rt.rotation.z=Math.sin(ht*5)*.06*_t;break;case"spin":rt.rotation.y=ht*5*_t;break;case"swing":_.seat&&(_.seat.rotation.x=Math.sin(ht*4.5)*.55*_t);break;case"honk":_.light&&_.light.material.emissive.set(Math.sin(ht*16)>0?"#fff59d":"#000000"),rt.position.y=Math.abs(Math.sin(ht*12))*.03*_t,ht+T>wt.dur&&_.light&&_.light.material.emissive.set("#000000");break;case"ring":rt.rotation.z=bt*.04*_t;break}}}return q}function Xt(g){if(P=g,A.classList.toggle("hide",!g),dt.visible=!!g,g){let[T,_]=ti(g);dt.scale.setScalar(Math.max(.5,Math.max(T,_)*1.35)/.5),dt.position.set(g.x,g.y+.03,g.z)}mt=3}let qe=new Map,oe=null,mn=null,On=null,Te={it:null,fromTray:!1,offs:[]},Vi=new kt,Be=new Ea;function In(g,T){let _=J.getBoundingClientRect();return Vi.set((g-_.left)/_.width*2-1,-((T-_.top)/_.height)*2+1),Be.setFromCamera(Vi,zt),Be.ray}function rs(g,T){let _=In(g,T),O=null,q=1e9;for(let Z of E){if(Z.lv>st||!Z.box)continue;let rt=_.intersectBox(Z.box,Lt);if(!rt)continue;let ht=ke[Z.id],wt=rt.distanceTo(_.origin)-(ht.k==="small"||ht.k==="who"?.7:0)+(ht.k==="flat"?4:0);wt<q&&(q=wt,O=Z)}return O}function Dn(g,T){let _=In(g,T),O=null,q=1e9;for(let Z of wi){if(Z.lv>st)continue;let ht=ie.roomBox[Z.id]||null;if(Z.yard&&(Xn||(Xn=new Sn(new k(Z.x0,-.3,Z.z0),new k(Z.x1,1.5,Z.z1))),ht=Xn),!ht)continue;let wt=_.intersectBox(ht,Lt);if(wt){let bt=wt.distanceTo(_.origin);bt<q&&(q=bt,O=Z.id)}}return O}let Xn=null;function pi(g,T){let _=In(g,T),O=null,q=1e9;for(let Z in ie.lamps){let rt=ie.lamps[Z];if(zi[Z].lv>st)continue;let ht=_.intersectBox(rt.box,Lt);if(ht){let wt=ht.distanceTo(_.origin);wt<q&&(q=wt,O=Z)}}return O}function ks(g,T,_){let O=In(g,T),q=null;if(_&&(ke[_.id].k==="who"||ke[_.id].k==="small")){let Z=ke[_.id],rt=null,ht=1e9;for(let wt of E){if(wt===_||wt.lv>st||wt.sup||!wt.box)continue;let bt=ke[wt.id];if(!(Z.k==="who"?bt.seat:bt.top)||Te.offs.some(ae=>ae[0]===wt))continue;let _t=O.intersectBox(wt.box,Lt);if(_t){let ae=_t.distanceTo(O.origin);ae<ht&&(ht=ae,rt={o:wt,x:Lt.x,z:Lt.z})}}if(rt){let[wt,bt]=ti(rt.o);return{t:ht,x:Math.max(rt.o.x-wt*.8,Math.min(rt.o.x+wt*.8,rt.x)),z:Math.max(rt.o.z-bt*.8,Math.min(rt.o.z+bt*.8,rt.z)),lv:rt.o.lv}}}for(let Z=0;Z<=Math.min(2,st);Z++){let rt=Z===0?[0]:[Ce[Z]];for(let ht of rt){if(Math.abs(O.direction.y)<1e-4)continue;let wt=(ht-O.origin.y)/O.direction.y;if(wt<=0)continue;let bt=O.origin.x+O.direction.x*wt,_t=O.origin.z+O.direction.z*wt;bh(bt,_t,Z)&&(!q||wt<q.t)&&(q={t:wt,x:bt,z:_t,lv:Z})}}if(!q){let Z=_?Math.min(_.lv,st):0,rt=Ce[Z],ht=Math.abs(O.direction.y)<1e-4?10:(rt-O.origin.y)/O.direction.y,wt=ht>0?Math.min(ht,60):20;q={t:wt,x:O.origin.x+O.direction.x*wt,z:O.origin.z+O.direction.z*wt,lv:Z}}return q}let _h=(g,T)=>{let _=p.getBoundingClientRect();return g>_.left-14&&g<_.right+14&&T>_.top-14&&T<_.bottom+14};function Mh(g,T){Te.it=g,Te.fromTray=T,g.sup&&(g.sup=null),Te.offs=Ps(g).map(_=>[_,_.x-g.x,_.z-g.z,_.y-g.y]),Xt(g),g.obj.visible=!0,vt.visible=!0,e.sfx("pop"),mt=3}function wh(g,T){let _=Te.it;if(!_)return;let O=ks(g,T,_),q=ui(_,O.x,O.z,O.lv);_.x=q.x,_.z=q.z,_.y=q.y,_.lv=q.lv,_.room=q.room,_.r=q.r,_.sit=q.sit,_.obj.position.set(q.x,q.y+.28,q.z),_.obj.rotation.y=q.r*Math.PI/2,ss(_),vt.position.set(q.x,q.y+.03,q.z);let[Z,rt]=ti(_);vt.scale.setScalar(Math.max(Z,rt)*1.3/.5),dt.visible=!1,Te.offs.forEach(([wt,bt,_t,ae])=>{wt.obj.position.set(q.x+bt,q.y+ae+.28,q.z+_t),wt.obj.visible=!0});let ht=_h(g,T);p.classList.toggle("hot",ht),_.obj.userData.piece.scale.setScalar(ht?.7:1),mt=3}function Ua(g,T){let _=Te.it;if(!_)return;if(Te.it=null,vt.visible=!1,p.classList.remove("hot"),_.obj.userData.piece.scale.setScalar(1),_h(g,T)){Te.offs.forEach(([Z])=>Mr(Z)),Mr(_);return}let O=ks(g,T,_),q=ui(_,O.x,O.z,O.lv);ei(_,q),_.bounce={t:0},qt.add(_),Te.offs.forEach(([Z,rt,ht])=>{Z.sup=null;let wt=ui(Z,_.x+rt,_.z+ht,_.lv);ei(Z,wt)}),Xt(_),te(q.pool?"splash":q.sit?"pop":"snap"),ni()}function au(g){if(!Ba){if(J.setPointerCapture&&J.setPointerCapture(g.pointerId),qe.set(g.pointerId,{x:g.clientX,y:g.clientY}),e.ac(),qe.size===1){let T=Y?null:rs(g.clientX,g.clientY);mn={x:g.clientX,y:g.clientY,it:T,t:performance.now(),id:g.pointerId},oe=T?"item?":"orbit?"}else if(qe.size===2&&!Te.it){let[T,_]=[...qe.values()];On={d:Math.hypot(T.x-_.x,T.y-_.y),mx:(T.x+_.x)/2,my:(T.y+_.y)/2,dist:y.dist,t:y.t.clone()},oe="pinch",xt=0}g.preventDefault()}}function lu(g){let T=qe.get(g.pointerId);if(!T)return;let _=T.x,O=T.y;if(T.x=g.clientX,T.y=g.clientY,(oe==="item?"||oe==="orbit?")&&Math.hypot(g.clientX-mn.x,g.clientY-mn.y)>9&&(oe==="item?"?(oe="drag",Mh(mn.it,!1)):(oe="orbit",xt=0)),oe==="drag")wh(g.clientX,g.clientY);else if(oe==="orbit"){let q=J.getBoundingClientRect(),Z=3.2/Math.max(300,q.width);y.az-=(g.clientX-_)*Z*1.1,y.el+=(g.clientY-O)*Z*.9,Ht(y),mt=3}else if(oe==="pinch"&&qe.size>=2){let[q,Z]=[...qe.values()],rt=Math.hypot(q.x-Z.x,q.y-Z.y),ht=(q.x+Z.x)/2,wt=(q.y+Z.y)/2;y.dist=On.dist*On.d/Math.max(20,rt);let bt=J.getBoundingClientRect(),_t=y.dist*Math.tan(zt.fov*Math.PI/360)*2/bt.height;Lt.setFromMatrixColumn(zt.matrixWorld,0),Gt.setFromMatrixColumn(zt.matrixWorld,1),y.t.copy(On.t).addScaledVector(Lt,-(ht-On.mx)*_t).addScaledVector(Gt,(wt-On.my)*_t),Ht(y),mt=3}g.preventDefault()}function Sh(g){if(!qe.has(g.pointerId))return;qe.delete(g.pointerId);let T=g.type==="pointercancel";if(oe==="drag"){qe.size===0&&(Ua(g.clientX,g.clientY),oe=null);return}if(oe==="pinch"){qe.size===0?oe=null:oe="pinchEnd";return}if(oe==="pinchEnd"){qe.size===0&&(oe=null);return}!T&&(oe==="item?"||oe==="orbit?")&&cu(g.clientX,g.clientY,oe==="item?"?mn.it:null),qe.size===0&&(oe=null)}function cu(g,T,_){if(_){P===_||ke[_.id].a,Xt(_),ee(_);return}let O=pi(g,T);if(O&&!Y){fu(O);return}let q=Dn(g,T);if(Y){q?kh(q):P&&Xt(null);return}if(!q){Xt(null);return}it!==q?(Xt(null),Rt(q)):Xt(null)}J.addEventListener("pointerdown",au),J.addEventListener("pointermove",lu),J.addEventListener("pointerup",Sh),J.addEventListener("pointercancel",Sh),J.addEventListener("wheel",g=>{g.preventDefault(),y.dist*=Math.exp(g.deltaY*.0012),Ht(y),xt=0,mt=3},{passive:!1}),["gesturestart","gesturechange","gestureend"].forEach(g=>f.addEventListener(g,T=>T.preventDefault())),d.querySelectorAll(".d3-col.l .d3-ob[data-v]").forEach(g=>g.addEventListener("click",()=>{e.sfx("click"),Xt(null),et(g.dataset.v)})),A.addEventListener("click",()=>{P&&De(P)}),p.addEventListener("click",()=>{P?Mr(P):e.sfx("click")});let Ei={},wr=new Xr;wr.add(new to("#ffffff","#cbb89a",2.2));let Eh=new mr("#ffffff",1.6);Eh.position.set(3,5,6),wr.add(Eh);let ao=new yn(30,1,.05,50),Ds=null,Un=112,lo=document.createElement("canvas");lo.width=lo.height=Un;let Th=lo.getContext("2d"),Ah=Th.createImageData(Un,Un),Sr=new Uint8Array(Un*Un*4),co=new Uint8Array(256);for(let g=0;g<256;g++){let T=g/255;co[g]=Math.round(255*(T<=.0031308?T*12.92:1.055*Math.pow(T,1/2.4)-.055))}function Rh(g){if(Ei[g])return Ei[g];Ds||(Ds=new hi(Un,Un,{samples:4}));let T=ka(g);wr.add(T),T.updateMatrixWorld(!0);let _=new Sn().setFromObject(T),O=_.getCenter(new k),q=_.getSize(new k),rt=(Math.max(q.x,q.y*1.05,q.z)*.5+.02)/Math.sin(15*Math.PI/180)*1;ao.position.set(O.x+rt*.45,O.y+rt*.35,O.z+rt*.82),ao.lookAt(O),ao.updateMatrixWorld();let ht=W.background;K.setRenderTarget(Ds),K.setClearColor("#000000",0),K.clear(),K.render(wr,ao),K.readRenderTargetPixels(Ds,0,0,Un,Un,Sr),K.setRenderTarget(null),K.setClearColor(ht,1),wr.remove(T);let wt=Ah.data;for(let bt=0;bt<Un;bt++)for(let _t=0;_t<Un;_t++){let ae=((Un-1-bt)*Un+_t)*4,He=(bt*Un+_t)*4,fn=Sr[ae+3];if(fn===0){wt[He+3]=0;continue}let Nn=255/fn;wt[He]=co[Math.min(255,Sr[ae]*Nn|0)],wt[He+1]=co[Math.min(255,Sr[ae+1]*Nn|0)],wt[He+2]=co[Math.min(255,Sr[ae+2]*Nn|0)],wt[He+3]=fn}return Th.putImageData(Ah,0,0),Ei[g]=lo.toDataURL("image/png"),mt=3,Ei[g]}let ho="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function Na(){x.innerHTML=ru.map(([g,T,_])=>`<button class="d3-tab${g===M&&!Y?" on":""}" data-t="${g}" aria-label="${T}"><img src="${Ei[_]||ho}" data-ic="${_}" alt=""><span>${T}</span></button>`).join("")+`<button class="d3-tab${Y?" on":""}" data-t="paint" aria-label="Paint"><img src="${hu()}" alt=""><span>Paint</span></button>`}function hu(){let g=document.createElement("canvas");g.width=g.height=64;let T=g.getContext("2d");return["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"].forEach((_,O)=>{T.fillStyle=_,T.beginPath(),T.arc(32+Math.cos(O*1.256-1.57)*16,32+Math.sin(O*1.256-1.57)*16,10,0,7),T.fill()}),g.toDataURL()}function Er(){if(Y){let q=nt==="wall"?o:a;v.innerHTML=`<button class="d3-pc big${nt==="wall"?" on":""}" data-bk="wall" aria-label="Walls">${ln.wall}<span>Walls</span></button><button class="d3-pc big${nt==="floor"?" on":""}" data-bk="floor" aria-label="Floors">${ln.floor}<span>Floors</span></button>`+q.map(Z=>`<button class="d3-pc sw${X===Z?" on":""}" data-c="${Z}" style="background:${Z}" aria-label="Colour"></button>`).join("");return}let g=tu.filter(q=>q.t===M);v.innerHTML=g.map(q=>`<button class="d3-pc" data-p="${q.id}" aria-label="${q.id}"><img src="${Ei[q.id]||ho}" alt=""></button>`).join(""),v.scrollLeft=0;let T=0,_=g.filter(q=>!Ei[q.id]),O=()=>{if(pt||!_.length)return;let q=_.shift();try{Rh(q.id)}catch{}let Z=v.querySelector(`[data-p="${q.id}"] img`);Z&&(Z.src=Ei[q.id]),T++,setTimeout(O,0)};setTimeout(O,0)}x.addEventListener("click",g=>{let T=g.target.closest(".d3-tab");if(T){if(e.sfx("click"),T.dataset.t==="paint"){Lh(!Y);return}Y=!1,B.classList.remove("on"),M=T.dataset.t,Na(),Er()}});let en=null;v.addEventListener("pointerdown",g=>{let T=g.target.closest(".d3-pc");T&&(en={b:T,x:g.clientX,y:g.clientY,id:g.pointerId,p:T.dataset.p,moved:!1})}),window.addEventListener("pointermove",Ch,{passive:!1}),window.addEventListener("pointerup",Ih),window.addEventListener("pointercancel",Ph);function Ch(g){if(!en||g.pointerId!==en.id)return;let T=g.clientX-en.x,_=g.clientY-en.y;if(en.p&&!en.drag&&(_<-14&&Math.abs(_)>Math.abs(T)*.8||g.clientY<v.getBoundingClientRect().top-6)&&(en.drag=!0,m.src=Ei[en.p]||ho),(Math.abs(T)>10||Math.abs(_)>10)&&(en.moved=!0),en.drag){g.preventDefault();let O=f.getBoundingClientRect();if(g.clientY<O.bottom-4&&g.clientY>O.top&&g.clientX>O.left&&g.clientX<O.right&&!Te.it){let Z=ks(g.clientX,g.clientY,null),rt=Ls(en.p,Z.x,Z.z,Z.lv,Math.abs(y.az)>2.2?2:0);rt&&(Mh(rt,!0),m.style.display="none")}Te.it?wh(g.clientX,g.clientY):(m.style.display="block",m.style.left=g.clientX+"px",m.style.top=g.clientY+"px")}}function Ih(g){if(!en||g.pointerId!==en.id)return;let T=en;if(en=null,m.style.display="none",T.drag){Te.it&&Ua(g.clientX,g.clientY);return}if(T.moved)return;let _=T.b;if(Y){if(_.dataset.bk){nt=_.dataset.bk,X=null,e.sfx("click"),Er();return}_.dataset.c&&(X=_.dataset.c,e.sfx("pop"),Er(),it&&kh(it));return}T.p&&oo(T.p)}function Ph(g){if(en&&g.pointerId===en.id){let T=en;if(en=null,m.style.display="none",T.drag&&Te.it){let _=Te.it;Ua(-1e4,-1e4)}}}function Lh(g){Y=g,B.classList.toggle("on",g),g&&!X&&(X=null),Xt(null),Na(),Er()}function kh(g){if(!X){e.sfx("click");return}D.paint[g]||(D.paint[g]=r[g].slice()),nt==="wall"?D.paint[g][0]=X:D.paint[g][1]=X,Dh(g),e.sfx("pop"),ni()}function Dh(g){let T=D.paint[g]||r[g];(ie.papers[g]||[]).forEach(_=>_.color.set(T[0])),ie.floors[g]&&ie.floors[g].color.set(T[1]),mt=3}function Uh(g){if(D.night=g,I.innerHTML=(g?ln.sun:ln.moon)+`<span>${g?"Day":"Night"}</span>`,I.classList.toggle("on",g),g&&!R){R={};for(let T in ie.lamps){let _=new Sa("#ffd9a0",0,7.5,1.4);_.position.copy(ie.lamps[T].pos),ie.lamps[T].g.parent.add(_),R[T]=_}}W.background.copy(g?At:Q),W.fog.color.copy(W.background),St.intensity=g?.35:2,St.color.set(g?"#8fa8ff":"#ffffff"),Ft.intensity=g?.12:1.5,ne.intensity=g?.1:.5,yt.visible=g,Ot.visible=g,Et.visible=!g,f.style.background=g?"linear-gradient(#0e1a3a,#22335f)":"";for(let T in ie.lamps)Fa(T);e.sfx(g?"chime":"pop"),mt=3,ni()}function Fa(g){let T=ie.lamps[g],_=D.lights[g]!==!1,O=_&&D.night;T.glow.material.opacity=O?.5:0,T.bulb.material.color.set(_?"#fff8e1":"#9e9e9e"),R&&R[g]&&(R[g].intensity=O?9:0),ie.panes.forEach(q=>q.emissive&&q.emissive.set(D.night?"#5a4a1a":"#000000")),mt=3}function fu(g){D.lights[g]=D.lights[g]===!1,Fa(g),e.sfx("click"),ni()}let Ba=!1,Oa=0,fo=()=>({v:1,night:!!D.night,paint:D.paint,lights:D.lights,items:E.map(g=>[g.id,+g.x.toFixed(3),+g.z.toFixed(3),g.r,g.lv,g.sup?E.indexOf(g.sup):-1,g.on?1:0,g.sit?1:0])});function ni(){clearTimeout(Oa),Oa=setTimeout(()=>{try{localStorage.setItem(Is+":cur",JSON.stringify(fo()))}catch{}},700)}function Tr(g){E.slice().forEach(O=>{H.remove(O.obj)}),E=[],qt.clear(),Xt(null),D={night:!1,paint:{},lights:{}},g&&g.paint&&(D.paint=JSON.parse(JSON.stringify(g.paint))),g&&g.lights&&(D.lights=Object.assign({},g.lights)),wi.forEach(O=>Dh(O.id));let T=g?g.items:[];T.map((O,q)=>q).sort((O,q)=>(ke[T[O][0]]&&ke[T[O][0]].k==="big"?0:1)-(ke[T[q][0]]&&ke[T[q][0]].k==="big"?0:1)).forEach(O=>{let[q,Z,rt,ht,wt,,bt]=T[O];if(!ke[q])return;let _t=Ls(q,Z,rt,wt,ht||0);_t&&bt&&he.has(ke[q].a)&&(_t.on=!0,_t.at={t:0,dur:1e9},qt.add(_t),ke[q].a==="lamp"&&Me(_t,!0))}),Uh(!!(g&&g.night));for(let O in ie.lamps)Fa(O);mt=3}let za=()=>({v:1,night:!1,paint:{},lights:{},items:fy.map(g=>[g[0],g[1],g[2],g[3],g[4],-1,0,0])}),uo=()=>{try{let g=JSON.parse(localStorage.getItem(Is)||"{}");return Array.isArray(g.list)?g:{list:[]}}catch{return{list:[]}}};function du(){try{K.render(W,zt);let g=document.createElement("canvas");g.width=240,g.height=165;let T=g.getContext("2d"),_=J.width,O=J.height,q=240/165,Z=_,rt=_/q;return rt>O&&(rt=O,Z=O*q),T.drawImage(J,(_-Z)/2,(O-rt)/2,Z,rt,0,0,240,165),g.toDataURL("image/jpeg",.72)}catch{return""}}function Ha(){Xt(null);let g=uo();Ba=!0;let T=document.createElement("div");T.className="d3-sheet";let _=[];for(let Z=0;Z<6;Z++){let rt=g.list[Z];_.push(rt?`<button class="slot" data-i="${Z}" aria-label="Open house ${Z+1}"><img src="${rt.img||ho}" alt=""><span class="del" data-del="${Z}" role="button" aria-label="Delete">${ln.x}</span></button>`:`<div class="slot empty">${ln.heart}</div>`)}T.innerHTML=`<div class="card"><div class="row"><button class="gbtn main" data-a="save">${ln.heart}<span>Save this house</span></button><button class="gbtn" data-a="new">${ln.house}<span>New house</span></button><button class="gbtn" data-a="empty">${ln.plus}<span>Empty house</span></button><button class="gbtn close" data-a="close" aria-label="Close">${ln.x}<span>Close</span></button></div><div class="slots">${_.join("")}</div></div>`,f.appendChild(T);let O=-1,q=()=>{T.remove(),Ba=!1,mt=3};T.addEventListener("click",Z=>{let rt=Z.target.closest("[data-a]"),ht=Z.target.closest("[data-del]"),wt=Z.target.closest(".slot[data-i]");if(ht){Z.stopPropagation();let bt=+ht.dataset.del;if(O!==bt){O=bt,T.querySelectorAll(".del").forEach(ae=>ae.classList.toggle("sure",+ae.dataset.del===bt)),e.sfx("click");return}let _t=uo();_t.list.splice(bt,1);try{localStorage.setItem(Is,JSON.stringify(_t))}catch{}e.sfx("whoosh"),q(),Ha();return}if(wt){let bt=uo(),_t=bt.list[+wt.dataset.i];_t&&(Tr(_t.H),e.sfx("chime"),ni()),q(),et("front",.8);return}if(!rt){Z.target===T&&q();return}if(rt.dataset.a==="close"&&(e.sfx("click"),q()),rt.dataset.a==="save"){let bt=uo(),_t=du();bt.list.unshift({t:Date.now(),img:_t,H:fo()}),bt.list=bt.list.slice(0,6);try{localStorage.setItem(Is,JSON.stringify(bt))}catch{bt.list=bt.list.slice(0,3);try{localStorage.setItem(Is,JSON.stringify(bt))}catch{}}e.sfx("chime"),q(),Ha()}rt.dataset.a==="new"&&(Tr(za()),e.sfx("chime"),ni(),q(),et("front",.8)),rt.dataset.a==="empty"&&(Tr({v:1,items:[]}),e.sfx("pop"),ni(),q(),et("front",.8))})}let Ar=0,Rr=0,Nh=()=>{let g=document.querySelector("header.top")||document.querySelector(".top");return g&&getComputedStyle(g).position!=="static"?g.getBoundingClientRect().height:0};function Cr(){if(pt)return;let g=c.clientWidth||360,T=g<600;c.classList.toggle("d3n",T);let _=window.visualViewport&&window.visualViewport.height||window.innerHeight,O=document.querySelector(".tabbar"),q=O&&getComputedStyle(O).display!=="none"?O.getBoundingClientRect().height:0,Z=f.getBoundingClientRect().top+window.scrollY,rt=u.offsetHeight+10,ht=c.getBoundingClientRect().top+window.scrollY,wt=Math.round(_-q-Z-rt-12),bt=Math.round(_-q-Nh()-(Z-ht)-rt-18),_t=wt>=bt*.88?wt:bt;Fh=_t!==wt,_t=Math.max(260,Math.min(_t,1400)),f.style.height=_t+"px";let ae=f.getBoundingClientRect();(Math.round(ae.width)!==Ar||Math.round(ae.height)!==Rr)&&(Ar=Math.round(ae.width),Rr=Math.round(ae.height),K.setSize(Ar,Rr,!1),zt.aspect=Ar/Math.max(1,Rr),zt.updateProjectionMatrix(),it?Rt(it,0):et(It==="room"?"front":It,0),mt=3)}let Fh=!1,Bh=()=>{if(Fh){let g=c.getBoundingClientRect().top+window.scrollY;window.scrollTo(0,Math.max(0,g-Nh()-6))}},Va=0,po=typeof ResizeObserver<"u"?new ResizeObserver(()=>{Va||(Va=requestAnimationFrame(()=>{Va=0,Cr()}))}):null;po&&po.observe(c);let Us=()=>{Cr(),setTimeout(()=>{Cr(),Bh()},300)};window.addEventListener("resize",Us),window.addEventListener("orientationchange",Us),window.visualViewport&&window.visualViewport.addEventListener("resize",Us);let Oh=performance.now(),Ga=0,py=0,$a=!1;function zh(g){let T=Ut(g);fe(),cn();let _=Le(g),O=!1;for(let Z of qt)Ie(Z,g)?O=!0:Z.on||qt.delete(Z),Z.on&&(O=!0);let q=$(g);dt.visible&&P&&(dt.position.set(P.obj.position.x,P.obj.position.y+.03,P.obj.position.z),dt.material.opacity=.65+Math.sin(performance.now()/160)*.3,O=!0),ie.water&&(ie.water.position.y=ye.water+Math.sin(performance.now()/600)*.01),(T||_||O||q||mt>0||$a||Te.it)&&(K.render(W,zt),Ga++,mt>0&&mt--)}function Hh(g){if(lt=requestAnimationFrame(Hh),Nt.manual)return;let T=Math.min(.05,(g-Oh)/1e3);Oh=g,zh(T)}Object.defineProperties(Nt,{items:{get:()=>E},sel:{get:()=>P},focus:{get:()=>it},cut:{get:()=>st},H:{get:()=>D}}),Object.assign(Nt,{renderer:K,scene:W,camera:zt,CAM:y,frame:(g,T)=>{for(let _=0;_<(g||1);_++)zh(T||1/30);K.render(W,zt)},setView:et,openRoom:Rt,tapAdd:oo,act:ee,turn:De,pack:fo,loadState:Tr,furnished:za,select:Xt,proj:g=>{let T=(typeof g=="number"?E[g]:g).obj.position.clone();T.y+=.2,T.project(zt);let _=J.getBoundingClientRect();return{x:Math.round(_.left+(T.x+1)/2*_.width),y:Math.round(_.top+(1-T.y)/2*_.height)}},projP:(g,T,_)=>{let O=new k(g,T,_).project(zt),q=J.getBoundingClientRect();return{x:Math.round(q.left+(O.x+1)/2*q.width),y:Math.round(q.top+(1-O.y)/2*q.height)}},find:g=>E.findIndex(T=>T.id===g),fps:g=>new Promise(T=>{$a=!0;let _=Ga,O=performance.now();setTimeout(()=>{$a=!1,T({fps:Math.round((Ga-_)/((performance.now()-O)/1e3)*10)/10,calls:K.info.render.calls,tris:K.info.render.triangles})},(g||3)*1e3)}),stats:()=>({calls:K.info.render.calls,tris:K.info.render.triangles,geos:K.info.memory.geometries,items:E.length,cut:st,focus:it,view:It,W:Ar,H:Rr,pr:K.getPixelRatio()})});function uu(){Cr();let g=null;try{g=JSON.parse(localStorage.getItem(Is+":cur")||"null")}catch{}Tr(g&&g.items?g:za()),ru.forEach(T=>{try{Rh(T[2])}catch{}}),Na(),Er(),et("front",0),y.az=.9,y.el=.4,y.dist*=1.15,et("front",1.4),b.remove(),fe(),K.render(W,zt),Nt.ready=!0,Nt.buildMs=Math.round(performance.now()-pu),lt=requestAnimationFrame(Hh)}let pu=performance.now();return i.onStart=()=>{e.ac(),Cr(),Bh(),et("front",1)},requestAnimationFrame(()=>{if(!pt)try{uu()}catch(g){console.error(g),b.textContent="This device could not start the 3D house."}}),{destroy(){pt=!0,cancelAnimationFrame(lt),clearTimeout(Oa);try{localStorage.setItem(Is+":cur",JSON.stringify(fo()))}catch{}po&&po.disconnect(),window.removeEventListener("resize",Us),window.removeEventListener("orientationchange",Us),window.visualViewport&&window.visualViewport.removeEventListener("resize",Us),window.removeEventListener("pointermove",Ch),window.removeEventListener("pointerup",Ih),window.removeEventListener("pointercancel",Ph);try{Ds&&Ds.dispose(),K.dispose(),K.forceContextLoss()}catch{}delete n._dh3}}}function Yy(n,t){t.status&&t.status(""),lf();let e=ff(),i={},s=t.variant&&t.variant.id==="build",r=Object.assign(Ns("beach"),{floors:2,roof:"pointed",door:0,wins:["0,-1","0,1","1,-1","1,0","1,1"],pool:!0,palms:[0,3],chimney:!0,col:e?{floor:["#fff6b3","#d6ecff","#fde2e4"],roof:"#e53935",door:"#1e88e5",trim:"#0d1517",chimney:"#fb8c00",fence:"#fff"}:{floor:["#ffffff","#d9eef0","#fff"],roof:"#017785",door:"#014b54",trim:"#0d1517",chimney:"#8a9497",fence:"#fff"}}),o=`<svg viewBox="0 40 1000 680" width="110" height="110" style="border-radius:24px" xmlns="http://www.w3.org/2000/svg">${yo(r,{u:s?"bhI":"dhI"})}</svg>`,a=ef(n,"bhk",s?{title:"Build a House",icon:o,blurb:"Pick a spot, build it, paint it!",onStart(){i.onStart&&i.onStart()}}:{title:"Doll House",icon:o,blurb:"A real 3D doll house! Spin it, open the rooms, move the family and the furniture.",onStart(){i.onStart&&i.onStart()}}),l=s?hf(n,t,a,i):ou(n,t,a,i,!uy());return{destroy(){l.destroy(),a.destroy()}}}export{Yy as mount};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
