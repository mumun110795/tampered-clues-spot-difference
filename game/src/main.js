import { CASES } from './cases.js';
import { CREDIBILITY_START, WRONG_CLICK_CREDIBILITY } from './credibility.js';
import { spendUvHint } from './uv-hint.js';
import { bindInput } from './input.js';
import { drawBoard, PANEL } from './render.js';
const state={caseId:1,changes:CASES[0].changes,found:new Set(),
  credibility:CREDIBILITY_START,combo:0,comboPeak:0,uv:2,hintsUsed:0,wrong:0,
  seconds:180,lens:{x:.30,y:.72},unlocked:0,screen:'play',uvTarget:null};
const img=new Image(); img.src='assets/evidence-room.jpg';
const canvas=document.getElementById('board'), ctx=canvas.getContext('2d');
const draw=()=>drawBoard(ctx,img,state);
function loadCase(id){ state.caseId=id; state.changes=CASES[id-1].changes;
  state.found=new Set(); state.combo=0; state.comboPeak=0; state.uv=2;
  state.hintsUsed=0; state.wrong=0; state.seconds=180; state.uvTarget=null;
  state.screen='play'; draw(); }
function mark(x,y){
  if(state.screen==='receipt'){ if(state.caseId<9) loadCase(state.caseId+1); return; }
  const px=x*1280, py=y*480;
  const ox=px>640?PANEL.right:PANEL.left;
  const rx=(px-ox)/PANEL.w, ry=(py-PANEL.y)/PANEL.h;
  const hit=state.changes.find(c=>!state.found.has(c.name)&&Math.hypot(c.x-rx,c.y-ry)<c.r+.02);
  if(hit){ state.found.add(hit.name); state.combo++;
    state.comboPeak=Math.max(state.comboPeak,state.combo);
    if(state.uvTarget===hit.name) state.uvTarget=null;
    if(state.found.size===7){ state.unlocked=Math.max(state.unlocked,state.caseId);
      state.screen='receipt'; } }
  else { state.wrong++; state.combo=0; // wrong click: -5% credibility, combo resets
    state.credibility=Math.max(0,state.credibility+WRONG_CLICK_CREDIBILITY); }
  draw();
}
function hint(){ const c=spendUvHint(state);
  if(c) state.lens={x:(PANEL.right+c.x*PANEL.w)/1280,y:(PANEL.y+c.y*PANEL.h)/480};
  draw(); }
// Deterministic demo states so screenshots are captures of the running game:
// ?demo=1 action, ?demo=2 UV hint spent, ?demo=3 solved, ?demo=4 receipt.
function demo(n){
  const names=state.changes.map(c=>c.name);
  state.wrong=1; state.credibility=CREDIBILITY_START+WRONG_CLICK_CREDIBILITY; // 95%
  if(n===1){ names.slice(0,3).forEach(s=>state.found.add(s));
    state.combo=3; state.comboPeak=3; state.seconds=161; }
  if(n===2){ names.slice(0,5).forEach(s=>state.found.add(s));
    state.combo=5; state.comboPeak=5; state.seconds=118;
    state.uv=1; state.hintsUsed=1; state.uvTarget=names[5];
    const c=state.changes[5];
    state.lens={x:(PANEL.right+c.x*PANEL.w)/1280,y:(PANEL.y+c.y*PANEL.h)/480}; }
  if(n>=3){ names.forEach(s=>state.found.add(s));
    state.combo=7; state.comboPeak=7; state.seconds=72;
    state.uv=1; state.hintsUsed=1; state.unlocked=1;
    if(n===4) state.screen='receipt'; }
}
bindInput(canvas,state,mark,hint,draw);
img.onload=()=>{ const n=Number(new URLSearchParams(location.search).get('demo'));
  if(n>=1&&n<=4) demo(n); draw(); };
setInterval(()=>{ if(state.screen==='play'&&state.seconds>0&&!location.search.includes('demo')){
  state.seconds--; draw(); } },1000);
