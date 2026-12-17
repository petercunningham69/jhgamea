/* Adds the way back to the JHgames menu. Loaded at the end of every game's page.
   Works out which kind of game it is in; any new game gets a plain corner button. */
(()=>{
const HOME='../../',go=()=>{location.href=HOME};
const icon='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M4 2h16v4h2v16H2V6h2zM7 8v8h10V8zM9 4v2h6V4z"/></svg>';
const dash=document.querySelector('#title .foot');
if(window.JH&&dash){ /* Temple Dash: use its own buttons, so its controller menus reach them too */
 const mk=()=>{const b=document.createElement('button');b.className='alt jh-all';b.textContent='All games';b.addEventListener('click',go);return b};
 const t=document.getElementById('full');t.after(mk());const q=document.getElementById('quit');q&&q.after(mk());return}
const st=document.createElement('style');
st.textContent=`#jhHome{position:fixed;z-index:4;top:calc(62px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px));height:44px;min-width:44px;padding:0 8px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font:700 16px/1 ui-monospace,monospace;cursor:pointer}
#jhHome:hover{background:rgba(255,210,90,.35)}#jhHome span{display:none}#jhHome.wide{background:#ffd24a;color:#3a1c06;border-color:#1a1438;padding:0 14px}#jhHome.wide span{display:inline}
#jhAsk{position:fixed;inset:0;z-index:20;display:none;place-items:center;align-content:center;gap:20px;padding:20px;text-align:center;background:rgba(10,8,26,.82);color:#fff;font:700 clamp(20px,5vh,30px)/1.3 ui-monospace,monospace}
#jhAsk.on{display:grid}#jhAsk p{margin:0;max-width:22em}#jhAsk small{display:block;font-size:.62em;font-weight:400;margin-top:8px}
#jhAsk div{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}
#jhAsk button{font:inherit;font-size:20px;min-height:58px;padding:0 26px;border:0;border-radius:10px;cursor:pointer;background:#ffd24a;color:#3a1c06;box-shadow:0 5px 0 #c9701c}
#jhAsk button+button{background:#1d5a66;color:#fff;box-shadow:0 5px 0 #123a42}#jhAsk button:focus-visible{outline:4px solid #fff;outline-offset:4px}`;
document.head.append(st);
const T=window.TOMB,S=()=>T?T.s.state:'title',getP=()=>!!(T&&T.paused),setP=v=>{if(T)T.paused=v};
const b=document.createElement('button');b.id='jhHome';b.setAttribute('aria-label','All games');b.innerHTML=icon+'<span>All games</span>';
const ask=document.createElement('div');ask.id='jhAsk';ask.setAttribute('role','dialog');ask.setAttribute('aria-label','Leave this game?');
ask.innerHTML='<p>Leave this game?<small>You will lose your place in this level.</small></p><div><button>Keep playing</button><button>All games</button></div>';
document.body.append(b,ask);
let was=false;const free=()=>S()!=='play',open=()=>ask.classList.contains('on');
const tap=()=>{if(free())return go();was=getP();setP(true);ask.classList.add('on');ask.querySelector('button').focus()},stay=()=>{ask.classList.remove('on');setP(was);document.activeElement.blur()};
const[keep,leave]=ask.querySelectorAll('button');
b.addEventListener('click',tap);keep.addEventListener('click',stay);leave.addEventListener('click',go);
/* the games listen for every touch and key on the page, so keep ours to ourselves */
for(const el of[b,ask])for(const ev of['touchstart','touchmove','touchend','touchcancel','mousedown','pointerdown'])el.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
document.addEventListener('keydown',e=>{if(open()){e.stopPropagation();if(e.code==='Escape')stay();else if(/^Arrow/.test(e.code))(document.activeElement===keep?leave:keep).focus()}
 else if(e.target===b)e.stopPropagation();
 else if(e.code==='Escape'&&S()!=='cal'&&!document.fullscreenElement)tap()},true);
/* controller: Select goes to the menu from the title screen or while paused */
let held=true;(function tick(){let sel=false;try{for(const g of navigator.getGamepads?.()||[])if(g&&g.connected&&g.buttons[8]?.pressed)sel=true}catch(e){}
 if(sel&&!held&&!open()&&(S()==='title'||(S()==='play'&&getP())))go();held=sel;
 const w=S()==='title';if(w!==b.classList.contains('wide'))b.classList.toggle('wide',w);requestAnimationFrame(tick)})();
})();
