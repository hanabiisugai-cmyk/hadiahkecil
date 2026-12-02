const $=s=>document.querySelector(s),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ================= ILLUSTRATIONS (SVG plush style) ================= */
const C={y:['gY','#e8b52c'],b:['gB','#4a93d9'],w:['gW','#a9cbe8']};
const star=f=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z" fill="${f}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const heart=f=>`<svg viewBox="0 0 24 24"><path d="M12 21C3 14 2 8 6 5.5c3-2 5 0 6 2 1-2 3-4 6-2 4 2.500 3 8.500-6 15.500z" fill="${f}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const fi=(c,n=6)=>{const f={w:'gW',b:'gB',y:'gY'}[c],s=C[c][1];let p='';
 for(let i=0;i<n;i++)p+=`<ellipse cx="50" cy="24" rx="15" ry="22" transform="rotate(${i*360/n} 50 50)" fill="url(#${f})" stroke="${s}" stroke-width="2"/>`;
 return p+`<circle cx="50" cy="50" r="19" fill="url(#${c=='y'?'gW':'gY'})" stroke="${s}" stroke-width="2"/><circle cx="43" cy="47" r="2.6" fill="#1d2f5e"/><circle cx="57" cy="47" r="2.6" fill="#1d2f5e"/><ellipse cx="38" cy="54" rx="4" ry="2.5" fill="#ffb3cc"/><ellipse cx="62" cy="54" rx="4" ry="2.5" fill="#ffb3cc"/><path d="M46 55q4 4 8 0" stroke="#1d2f5e" stroke-width="2" fill="none" stroke-linecap="round"/>`};
const flower=(c,n)=>`<svg class="fl" viewBox="0 0 100 100">${fi(c,n)}</svg>`;
const bow=(c='#2f5fb3')=>`<path d="M0 0q-22-16-24 4t24-4q22-16 24 4t-24-4z" fill="${c}" stroke="#fff" stroke-width="2"/><circle r="5.500" fill="#8ec9f5" stroke="#fff" stroke-width="2"/>`;

function duck(c='y',a='',sl){const[g,s]=C[c];
 const eyes=sl?`<path d="M38 44q8 6 16 0M66 44q8 6 16 0" stroke="#1d2f5e" stroke-width="3.500" fill="none" stroke-linecap="round"/>`:
 `<g class="eye"><ellipse cx="46" cy="43" rx="4.500" ry="6" fill="#1d2f5e"/><ellipse cx="74" cy="43" rx="4.500" ry="6" fill="#1d2f5e"/><circle cx="47.500" cy="40.500" r="1.800" fill="#fff"/><circle cx="75.500" cy="40.500" r="1.800" fill="#fff"/></g>`;
 const head={ribbon:`<g transform="translate(86 20) rotate(15)">${bow()}</g>`,hat:`<path d="M36 26q24-40 48 0z" fill="#5aa5e6" stroke="#fff" stroke-width="3"/><circle cx="60" cy="6" r="7" fill="#fff"/>`}[a]||'';
 const body={scarf:`<path d="M30 74q30 16 60 0l2 12q-32 14-64 0z" fill="#4a93d9" stroke="#fff" stroke-width="2"/><path d="M42 80v12M54 83v12M66 83v12M78 80v12" stroke="#fff" stroke-width="3"/><rect x="76" y="82" width="13" height="28" rx="6" fill="#4a93d9" stroke="#fff" stroke-width="2"/>`,
  flower:`<svg x="2" y="74" width="42" height="42" viewBox="0 0 100 100">${fi('b')}</svg>`,
  pillow:`<rect x="20" y="86" width="80" height="34" rx="14" fill="#fff" stroke="#8ec9f5" stroke-width="3"/><path d="M60 100c-8-8-18 2 0 12 18-10 8-20 0-12z" fill="#ffb3cc"/><text x="88" y="24" font-size="16" font-weight="800" fill="#4a93d9" font-family="Baloo 2,sans-serif">z z</text>`}[a=='sleep'?'pillow':a]||'';
 return `<svg class="duck ${sl?'sl':''}" viewBox="0 0 120 130"><g class="bob"><ellipse cx="60" cy="125" rx="36" ry="5" fill="#2b4a8a" opacity=".15"/>
 <path d="M46 112l-5 13h18zM74 112l-5 13h18z" fill="#ff9f43"/>
 <ellipse cx="60" cy="88" rx="38" ry="31" fill="url(#${g})" stroke="${s}" stroke-width="2.500"/>
 <path d="M34 98q26 14 52 0" stroke="#fff" stroke-width="2.500" stroke-dasharray="4 5" fill="none" opacity=".8"/>
 <ellipse class="wing" cx="97" cy="88" rx="11" ry="19" fill="url(#${g})" stroke="${s}" stroke-width="2.500"/>
 <g class="head"><circle cx="60" cy="46" r="32" fill="url(#${g})" stroke="${s}" stroke-width="2.500"/><ellipse cx="46" cy="28" rx="12" ry="6" fill="#fff" opacity=".5" transform="rotate(-25 46 28)"/>
 ${eyes}<ellipse cx="36" cy="55" rx="6" ry="4" fill="#ffb3cc"/><ellipse cx="84" cy="55" rx="6" ry="4" fill="#ffb3cc"/>
 <path d="M48 52q12 6 24 0q-2 12-12 12t-12-12z" fill="#ff9f43" stroke="#e8842a" stroke-width="1.500"/>${head}</g>${body}</g></svg>`}

function bear(c='b',pil,wave){const[g,s]=C[c];
 return `<svg class="bearsvg" viewBox="0 0 200 230"><ellipse cx="100" cy="224" rx="70" ry="6" fill="#2b4a8a" opacity=".15"/>
 <circle cx="42" cy="42" r="26" fill="url(#${g})" stroke="${s}" stroke-width="3"/><circle cx="158" cy="42" r="26" fill="url(#${g})" stroke="${s}" stroke-width="3"/>
 <circle cx="42" cy="44" r="13" fill="#ffd1e0"/><circle cx="158" cy="44" r="13" fill="#ffd1e0"/>
 <ellipse cx="62" cy="208" rx="26" ry="16" fill="url(#${g})" stroke="${s}" stroke-width="3"/><ellipse cx="138" cy="208" rx="26" ry="16" fill="url(#${g})" stroke="${s}" stroke-width="3"/>
 <ellipse cx="100" cy="160" rx="58" ry="58" fill="url(#${g})" stroke="${s}" stroke-width="3"/><ellipse cx="100" cy="168" rx="34" ry="36" fill="#eaf5ff"/>
 <path d="M54 190q46 26 92 0" stroke="#fff" stroke-width="3" stroke-dasharray="5 6" fill="none"/>
 <ellipse class="${pil?'armL':''}" cx="40" cy="152" rx="16" ry="32" fill="url(#${g})" stroke="${s}" stroke-width="3" transform="rotate(12 40 152)"/>
 ${pil?`<g class="pil"><rect x="60" y="148" width="80" height="52" rx="22" fill="#fff" stroke="#8ec9f5" stroke-width="3"/><path d="M100 168c-10-12-26 2 0 18 26-16 10-30 0-18z" fill="#ffb3cc"/></g>`:''}
 <ellipse class="${wave?'armR':''}" cx="160" cy="152" rx="16" ry="32" fill="url(#${g})" stroke="${s}" stroke-width="3" transform="rotate(-12 160 152)"/>
 <ellipse cx="100" cy="86" rx="72" ry="62" fill="url(#${g})" stroke="${s}" stroke-width="3"/><ellipse cx="66" cy="44" rx="22" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 66 44)"/>
 <path d="M100 26v16" stroke="#fff" stroke-width="3" stroke-dasharray="3 4"/>
 <ellipse cx="100" cy="106" rx="27" ry="20" fill="#eaf5ff" stroke="${s}" stroke-width="2"/><ellipse cx="100" cy="98" rx="9" ry="6.500" fill="#1d2f5e"/>
 <path d="M100 104v6M92 112q8 7 16 0" stroke="#1d2f5e" stroke-width="2.500" fill="none" stroke-linecap="round"/>
 <g class="eye"><circle cx="70" cy="82" r="10" fill="#1d2f5e"/><circle cx="130" cy="82" r="10" fill="#1d2f5e"/><circle cx="73" cy="78" r="3.500" fill="#fff"/><circle cx="133" cy="78" r="3.500" fill="#fff"/></g>
 <ellipse cx="52" cy="104" rx="13" ry="8" fill="#ffb3cc" opacity=".9"/><ellipse cx="148" cy="104" rx="13" ry="8" fill="#ffb3cc" opacity=".9"/></svg>`}

const egg=`<svg viewBox="0 0 60 76" style="width:70px"><path d="M30 3C12 3 3 30 3 47c0 17 12 27 27 27s27-10 27-27C57 30 48 3 30 3z" fill="url(#gW)" stroke="#a9cbe8" stroke-width="3"/><path d="M8 40l8-6 8 7 8-7 8 7 8-6 6 5" stroke="#8ec9f5" stroke-width="3" fill="none"/><circle cx="22" cy="55" r="4" fill="#8ec9f5"/><circle cx="38" cy="22" r="3" fill="#8ec9f5"/></svg>`;
const cloud=`<svg viewBox="0 0 70 44"><path d="M12 38a11 11 0 010-22 14 14 0 0126-6 13 13 0 0118 10 11 11 0 010 18z" fill="url(#gW)" stroke="#8ec9f5" stroke-width="3"/></svg>`;
const cloudBig=`<svg viewBox="0 0 200 100"><g fill="#fff" stroke="#cfe6fb" stroke-width="4"><circle cx="50" cy="62" r="30"/><circle cx="92" cy="42" r="38"/><circle cx="140" cy="58" r="32"/><rect x="40" y="60" width="120" height="32" rx="16"/></g><g fill="#fff"><circle cx="50" cy="62" r="28"/><circle cx="92" cy="42" r="36"/><circle cx="140" cy="58" r="30"/><rect x="42" y="62" width="116" height="28" rx="14"/></g><path d="M50 84h100" stroke="#cfe6fb" stroke-width="3" stroke-dasharray="6 6"/></svg>`;
const balloon=c=>`<svg viewBox="0 0 40 70"><ellipse cx="20" cy="22" rx="17" ry="20" fill="${c}" stroke="#fff" stroke-width="2.500"/><ellipse cx="13" cy="14" rx="5" ry="8" fill="#fff" opacity=".6"/><path d="M20 42l-4 6h8z" fill="${c}"/><path d="M20 48q-8 10 0 22" stroke="#fff" stroke-width="2" fill="none"/></svg>`;
const petal=()=>`<svg viewBox="0 0 20 30"><path d="M10 0C20 8 20 24 10 30 0 24 0 8 10 0z" fill="${pick(['#fff','#d9efff','#fff3b0','#a9d8ff'])}" stroke="#bcdaf3" stroke-width="1.500"/></svg>`;

/* ================= AUDIO (WebAudio) ================= */
let AC,master,playing=false,started=false,st=0,nt=0,timer;
const hz=n=>440*2**((n-69)/12);
function tone(t,f,d,type,v,sw){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(sw)o.frequency.exponentialRampToValueAtTime(sw,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
const bell=(t,f)=>{tone(t,f,.7,'sine',.2);tone(t,f*3.01,.25,'sine',.05);tone(t,f*2,.4,'triangle',.04)};
const CH=[[60,64,67],[57,60,64],[60,65,69],[59,62,67]],BS=[48,45,41,43],
ML=[76,0,72,76,79,0,76,72, 76,0,72,69,72,0,76,0, 77,0,74,77,81,0,77,74, 79,77,74,71,74,0,79,0];
function sched(){while(nt<AC.currentTime+.25){const s=st%32,b=s>>3,t=nt,e=.234;
 if(ML[s])bell(t,hz(ML[s]+(Math.random()<.1?12:0)));
 tone(t,hz(CH[b][s%3]+12),.1,'square',.03);
 if([0,3,4,6].includes(s%8))tone(t,hz(BS[b]),.2,'triangle',.32);
 if(s%2)tone(t,1900,.03,'square',.025);
 if(Math.random()<.12)tone(t+e/2,hz(pick([84,88,91,96])),.1,'triangle',.13);
 nt+=e;st++}}
function initAudio(){if(AC)return;AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.3;master.connect(AC.destination)}
function musicOn(){initAudio();AC.resume();if(!playing){nt=AC.currentTime+.1;timer=setInterval(sched,60);playing=true}$('#mus').classList.remove('off')}
function musicOff(){clearInterval(timer);playing=false;$('#mus').classList.add('off')}
function sfx(k){if(!AC)return;AC.resume();const t=AC.currentTime;
 if(k=='pop')tone(t,380,.12,'sine',.35,900);
 if(k=='spark')[88,91,95,100,103].forEach((n,i)=>bell(t+i*.06,hz(n)));
 if(k=='quack'){tone(t,520,.12,'sawtooth',.12,300);tone(t+.16,560,.12,'sawtooth',.12,320)}
 if(k=='open')[72,76,79,84,88,91,96].forEach((n,i)=>{tone(t+i*.07,hz(n),.25,'triangle',.18);bell(t+i*.07,hz(n+12))});
 if(k=='boing'){tone(t,180,.3,'sine',.4,600);tone(t+.1,300,.2,'triangle',.15,900)}
 if(k=='whoosh')tone(t,200,.5,'sine',.2,1200)}
$('#mus').innerHTML=duck('b','ribbon')+'<span class="note">♪</span>';
$('#mus').onclick=e=>{e.stopPropagation();playing?musicOff():musicOn()};
document.addEventListener('pointerdown',()=>{if(!started){started=true;musicOn()}},{once:true});

/* ================= FX HELPERS ================= */
const fx=$('#fx');
function put(html,x,y,cls,life=2000,css=''){const d=document.createElement('div');d.className='it '+cls;d.style.cssText=`left:${x}px;top:${y}px;${css}`;d.innerHTML=html;fx.appendChild(d);setTimeout(()=>d.remove(),life);return d}
function burst(x,y,n=14,kinds=['h','s']){for(let i=0;i<n;i++){const k=pick(kinds),a=rnd(0,6.28),r=rnd(70,180);
 const h=k=='h'?heart(pick(['#8ec9f5','#ffb3cc','#fff'])):k=='s'?star(pick(['#ffe066','#fff','#8ec9f5'])):k=='p'?petal():`<i style="display:block;width:9px;height:15px;border-radius:2px;background:${pick(['#ffe066','#8ec9f5','#fff','#ffb3cc','#4a93d9'])}"></i>`;
 put(h,x,y,'pf',1300,`--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r-50}px;width:${k=='c'?9:rnd(18,34)}px`)}}
const clampX=x=>Math.min(innerWidth-90,Math.max(90,x)),clampY=y=>Math.min(innerHeight-90,Math.max(110,y));

const FX=[
 (x,y)=>{sfx('quack');put(duck(pick('byw'),pick(['ribbon','scarf','hat','flower'])),-100,y,'fcross walk',6200,`width:110px;--t:${innerWidth+260}px`)},
 (x,y)=>{x=clampX(x);y=clampY(y);sfx('pop');const d=put(egg,x,y,'shk',2800);setTimeout(()=>{sfx('quack');burst(x,y,8,['s','c']);d.className='it pop';d.style.width='100px';d.innerHTML=duck('y','')},900)},
 (x,y)=>{x=clampX(x);y=clampY(y);sfx('boing');put(bear('b',0,1),x,y,'jmp',1900,'width:120px')},
 (x,y)=>{y=clampY(y);sfx('pop');put(bear('b'),innerWidth/2,y,'hugL',3100,'width:110px;--o:-60vw;--c:-48%');put(bear('w'),innerWidth/2,y,'hugR',3100,'width:110px;--o:60vw;--c:48%');setTimeout(()=>{sfx('spark');burst(innerWidth/2,y-60,10,['h'])},1100)},
 (x,y)=>{x=clampX(x);y=clampY(y);sfx('spark');put(flower(pick('wby'),8),x,y,'grow',3100,'width:150px');for(let i=0;i<6;i++){const a=i*1.05;setTimeout(()=>put(flower(pick('wby')),x+Math.cos(a)*100,y+Math.sin(a)*80,'grow',2400,'width:50px'),200+i*90)}},
 (x,y)=>{sfx('spark');burst(x,y,22,['h','s','c'])},
 (x,y)=>{x=clampX(x);y=clampY(y);sfx('quack');put(`<div class="sign">${pick(['kamu hebat!','semangat ya~','senyum dulu :)','jangan lupa minum','kamu keren!','tarik napas, santai'])}</div>`+duck(pick('bwy'),pick(['ribbon','hat','scarf'])),x,y,'pop',2400,'width:110px;animation-duration:2.6s')}
];
let q=[];const sfxRandom=(x,y)=>{if(!q.length)q=FX.map((_,i)=>i).sort(()=>Math.random()-.5);FX[q.pop()](x,y)};

/* ================= BACKGROUND ================= */
const bg=$('#bg');
function bgItem(html,cls,css,life){const d=document.createElement('div');d.className=cls;d.style.cssText=css;d.innerHTML=html;bg.appendChild(d);setTimeout(()=>d.remove(),life);return d}
bg.insertAdjacentHTML('beforeend',`<svg class="hills" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 40Q80 0 170 35T400 20V100H0z" fill="#bfe0fb" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/><path d="M0 62Q100 30 210 60T400 50V100H0z" fill="#9fd0f7" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/></svg>`);
for(let i=0;i<30;i++)bgItem(star(pick(['#fff','#fff','#ffe066','#cfe9ff'])),'star',`left:${rnd(0,98)}vw;top:${rnd(0,70)}vh;width:${rnd(10,24)}px;--d:${rnd(1.8,4.5)}s;animation-delay:${rnd(0,3)}s`,1e9);
function cloudDrift(first){const w=rnd(130,300);bgItem(cloudBig,'cross',`top:${rnd(2,45)}vh;left:-320px;width:${w}px;opacity:${rnd(.7,1)};--d:${rnd(70,140)}s;--t:${innerWidth+700}px;${first?`animation-delay:-${rnd(0,60)}s`:''}`,150000)}
for(let i=0;i<6;i++)cloudDrift(1);setInterval(cloudDrift,16000);
const risers=[()=>flower(pick('wby')),()=>heart('rgba(142,201,245,.55)'),()=>balloon(pick(['#8ec9f5','#fff','#ffe27a','#5aa5e6'])),()=>star('#fff'),()=>cloud];
setInterval(()=>{const f=pick(risers);bgItem(f(),'rise',`left:${rnd(0,95)}vw;width:${rnd(26,70)}px;--d:${rnd(10,20)}s;--sx:${rnd(-90,90)}px;--r:${rnd(-40,40)}deg;opacity:.85`,21000)},1100);
setInterval(()=>bgItem(petal(),'fall',`left:${rnd(0,98)}vw;width:${rnd(10,20)}px;--d:${rnd(7,14)}s;--sx:${rnd(-140,140)}px;--r:${rnd(200,600)}deg`,15000),700);
const variants=[['b','ribbon'],['w','scarf'],['y','hat'],['y','flower'],['w','flower']];
function bgDuck(){const[c,a]=pick(variants),l=Math.random()<.5,w=innerWidth;bgItem(`<div class="walk" style="width:${rnd(70,110)}px">${duck(c,a)}</div>`,'cross',`bottom:${rnd(1,9)}vh;left:${l?-140:w+40}px;--d:${rnd(14,22)}s;--t:${l?w+260:-(w+260)}px;z-index:2`,23000)}
setInterval(bgDuck,8000);setTimeout(bgDuck,2500);

/* ================= SCENES ================= */
$('#eback').innerHTML=`<svg viewBox="0 0 400 300"><rect x="10" y="30" width="380" height="262" rx="34" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4"/><rect x="24" y="44" width="352" height="234" rx="24" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 8"/></svg>`;
$('#epocket').innerHTML=`<svg viewBox="0 0 400 300"><path d="M10 64L200 196L390 64V258Q390 292 356 292H44Q10 292 10 258Z" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4" stroke-linejoin="round"/><path d="M16 284L170 170M384 284L230 170" stroke="#fff" stroke-width="3" stroke-dasharray="9 8"/><ellipse cx="90" cy="250" rx="50" ry="14" fill="#fff" opacity=".3" transform="rotate(-10 90 250)"/></svg>`;
$('#eflap').innerHTML=`<svg viewBox="0 0 400 300"><path d="M10 64Q10 30 44 30H356Q390 30 390 64L200 204Z" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4" stroke-linejoin="round"/><path d="M40 52H360L200 184Z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 8" stroke-linejoin="round"/><ellipse cx="80" cy="56" rx="40" ry="10" fill="#fff" opacity=".5"/><circle cx="200" cy="160" r="22" fill="#fff" stroke="#3f6fb5" stroke-width="3"/><g transform="translate(188 148) scale(1)">${heart('#8ec9f5').replace('<svg','<svg width="24" height="24"')}</g></svg>`;
$('#card').innerHTML=heart('#8ec9f5');
$('#peek').innerHTML=duck('y','ribbon');
$('#cflower').innerHTML=flower('w',8);
$('#ebow').innerHTML=`<svg viewBox="-40 -30 80 60"><g transform="scale(1.6)">${bow()}</g></svg>`;

const wipe=$('#wipe');
async function go(a,b){sfx('whoosh');wipe.classList.add('go');await sleep(620);$(a).classList.remove('on');$(b).classList.add('on');sfx('pop');await sleep(700);wipe.classList.remove('go')}

/* Scene 1 */
let opened=false;
async function openEnv(){if(opened)return;opened=true;const env=$('#env');env.classList.add('open');$('#openBtn').style.visibility='hidden';sfx('open');
 const r=env.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 burst(x,y,26,['s','p','c','h']);await sleep(500);burst(x,y-80,20,['s','p','c']);await sleep(1700);await go('#s1','#s2');showStickers()}
$('#env').onclick=openEnv;$('#openBtn').onclick=openEnv;

/* Scene 2 – bouquet */
const FL=[[50,2,30,'w',8],[24,12,27,'b',6],[76,12,27,'y',6],[8,30,25,'w',6],[92,30,25,'b',8],[36,29,29,'y',8],[64,29,29,'w',6]];
$('#bq').innerHTML=`<svg class="lv" viewBox="0 0 300 330"><g fill="#8fd6c4" stroke="#5aa994" stroke-width="2"><ellipse cx="40" cy="170" rx="14" ry="42" transform="rotate(-55 40 170)"/><ellipse cx="260" cy="170" rx="14" ry="42" transform="rotate(55 260 170)"/><ellipse cx="90" cy="130" rx="12" ry="38" transform="rotate(-25 90 130)"/><ellipse cx="210" cy="130" rx="12" ry="38" transform="rotate(25 210 130)"/><ellipse cx="150" cy="120" rx="12" ry="46"/></g></svg>`
+`<div class="dk a" style="left:50%;top:15%;width:27%">${duck('y','')}</div>`
+FL.map(([x,y,s,c,n],i)=>`<div class="f" data-i="${i}" style="left:${x}%;top:${y}%;width:${s}%;--dl:${i*-.4}s">${flower(c,n)}</div>`).join('')
+`<svg class="pp" viewBox="0 0 300 174"><path d="M0 8Q150-8 300 8L205 172H95z" fill="#b8dcf8" stroke="#fff" stroke-width="3"/><path d="M30 28Q150 12 270 28L195 172H105z" fill="url(#gB)" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><path d="M60 60L240 60L200 172H100z" fill="#fff" opacity=".5"/><path d="M62 80Q150 100 238 80L232 100Q150 120 68 100z" fill="#2f5fb3"/><path d="M150 98q-55-40-62 0t62 0q55-40 62 0t-62 0z" fill="#4a93d9" stroke="#fff" stroke-width="3"/><circle cx="150" cy="98" r="12" fill="#2f5fb3" stroke="#fff" stroke-width="3"/><path d="M142 108l-18 56 18-14zM158 108l18 56-18-14z" fill="#4a93d9" stroke="#fff" stroke-width="2"/></svg>`;
const popped=new Set();let toGift=false;
const surprise=[
 (x,y)=>{sfx('quack');put(duck(pick('byw'),pick(['ribbon','hat','scarf'])),x,y,'pop',2400,'width:100px')},
 (x,y)=>{sfx('spark');burst(x,y,18,['s'])},
 (x,y)=>{sfx('pop');burst(x,y,14,['h'])},
 (x,y)=>{sfx('spark');for(let i=0;i<7;i++){const a=i*.9;setTimeout(()=>put(flower(pick('wby')),x+Math.cos(a)*70,y+Math.sin(a)*60-30,'grow',2200,'width:46px'),i*80)}},
 (x,y)=>{sfx('boing');put(`<div style="display:flex;flex-direction:column;align-items:center"><div class="sign">hai hai!</div><div style="width:100px">${bear(pick('bw'),0,1)}</div></div>`,x,y,'pop',2400)}
];
document.querySelectorAll('.f').forEach(el=>el.onclick=e=>{const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 surprise[(popped.size+Math.floor(Math.random()*5))%5](x,y);burst(x,y,6,['p']);popped.add(el.dataset.i);
 if(popped.size>=3&&!toGift){toGift=true;setTimeout(async()=>{await go('#s2','#s3')},2000)}});

/* Scene 3 – gift */
$('#gbase').innerHTML=`<svg viewBox="0 0 300 300"><rect x="32" y="122" width="236" height="162" rx="22" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4"/><rect x="126" y="122" width="48" height="162" fill="url(#gW)" stroke="#a9cbe8" stroke-width="3"/><rect x="44" y="134" width="212" height="138" rx="14" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" opacity=".8"/><g transform="translate(70 200)"><circle r="16" fill="#fff"/><circle r="6" fill="#ffe27a"/></g><g transform="translate(232 238) scale(1.2)">${star('#ffe066').replace('<svg','<svg x="-12" y="-12" width="24" height="24"')}</g><g transform="translate(80 252)"><ellipse rx="14" ry="6" fill="#fff" opacity=".7"/></g><ellipse cx="72" cy="140" rx="26" ry="8" fill="#fff" opacity=".45" transform="rotate(-8 72 140)"/></svg>`;
$('#glid').innerHTML=`<svg viewBox="0 0 300 300"><rect x="18" y="68" width="264" height="62" rx="20" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4"/><rect x="126" y="68" width="48" height="62" fill="url(#gW)" stroke="#a9cbe8" stroke-width="3"/><path d="M150 66C100 10 62 24 80 56c14 20 50 12 70 10zM150 66c50-56 88-42 70-10-14 20-50 12-70 10z" fill="url(#gW)" stroke="#8ec9f5" stroke-width="4" stroke-linejoin="round"/><circle cx="150" cy="64" r="18" fill="url(#gB)" stroke="#3f6fb5" stroke-width="4"/><g transform="translate(64 96)"><svg width="30" height="30" viewBox="0 0 100 100">${fi('y')}</svg></g><g transform="translate(206 96)"><svg width="30" height="30" viewBox="0 0 100 100">${fi('w')}</svg></g></svg>`;
$('#bear').innerHTML=bear('b',1,1);
$('#sd').innerHTML=duck('w','sleep',1);
$('#wd').innerHTML=`<div class="walk">${duck('y','flower')}</div>`;
let gOpen=false;
$('#gift').onclick=async()=>{if(gOpen)return;gOpen=true;const g=$('#gift');g.classList.add('open');sfx('open');
 const r=g.getBoundingClientRect(),x=r.left+r.width/2,y=r.top;
 burst(x,y,26,['s','h','c','p']);await sleep(700);sfx('boing');burst(x,y-60,16,['s','h']);
 await sleep(700);$('#bear').classList.add('idle');
 const s=$('#say3');s.textContent='Semangat buat harinya!';s.style.animation='none';void s.offsetWidth;s.style.animation='wob 2.4s ease-in-out infinite';sfx('spark');
 $('#wd').classList.add('show');setInterval(()=>burst(innerWidth/2,r.top+r.height*.1,6,['h','s']),3500)};

/* ================= STICKERS ================= */
function showStickers(){const box=$('#stickers');if(box.children.length)return;
 const S=[[3,17,flower('b')],[78,22,star('#ffe066')],[2,48,heart('#8ec9f5')],[85,50,cloud],[4,74,duck('y','')],[80,76,egg]];
 S.forEach(([x,y,h],i)=>{const b=document.createElement('button');b.className='stk';b.setAttribute('aria-label','stiker');b.style.cssText=`left:${x}%;top:${y}%;--dl:${i*.25}s;--rt:${rnd(-12,12)}deg`;b.innerHTML=h;
  b.onclick=e=>{e.stopPropagation();const r=b.getBoundingClientRect();sfxRandom(r.left+r.width/2+rnd(-30,30),r.top+r.height/2)};box.appendChild(b)})}
