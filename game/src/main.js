import { CASES, CHANGES } from './cases.js';
import { scoreReceipt, WRONG_CLICK_CREDIBILITY } from './credibility.js';
import { spendUvHint } from './uv-hint.js';
import { albumLine, caseMapLine } from './suspect-album.js';
import { bindInput } from './input.js';
import { drawBoard } from './render.js';
const state={caseId:1,changes:CHANGES,found:new Set(),credibility:86,combo:0,comboPeak:0,uv:2,hintsUsed:0,wrong:0,seconds:161,lens:{x:0.75,y:0.6},unlocked:3};
const img=new Image(); img.src='assets/evidence-room.jpg';
const canvas=document.getElementById('board'), ctx=canvas.getContext('2d');
function hud(){
  const left=7-state.found.size, mm=String(Math.floor(state.seconds/60)).padStart(2,'0'), ss=String(state.seconds%60).padStart(2,'0');
  document.getElementById('hud').textContent=
   `9 TAMPERED CLUES - 9 CASES, 7 CHANGES EACH | CASE ${state.caseId}/9 ${CASES[state.caseId-1].name} | FOUND ${state.found.size}/7 | ${left} LEFT | ${mm}:${ss} | CREDIBILITY ${state.credibility}% | COMBO x${state.combo} | UV HINT x${state.uv}`;
  document.getElementById('strip').textContent=
   `${albumLine(state.unlocked)} | ${caseMapLine(state.caseId)} | KEYS: ARROWS MOVE, ENTER MARK, H UV HINT | WRONG CLICK ${WRONG_CLICK_CREDIBILITY}% CREDIBILITY`+
   (left===0?` | RECEIPT ${JSON.stringify(scoreReceipt(7,state.comboPeak,state.seconds,state.wrong,state.hintsUsed))}`:'');
}
function mark(x,y){
  const px=x>0.5?(x*1280-652)/620:(x*1280-8)/620, py=(y*420-8)/360;
  const hit=state.changes.find(c=>!state.found.has(c.name)&&Math.hypot(c.x-px,c.y-py)<c.r+0.03);
  if(hit){state.found.add(hit.name);state.combo++;state.comboPeak=Math.max(state.comboPeak,state.combo);
    if(state.found.size===7)state.unlocked=Math.min(9,state.unlocked+1);}
  else{state.wrong++;state.combo=0;state.credibility=Math.max(0,state.credibility+WRONG_CLICK_CREDIBILITY);}
  hud(); drawBoard(ctx,img,state);
}
function hint(){const c=spendUvHint(state); if(c){state.lens={x:(652+c.x*620)/1280,y:(8+c.y*360)/420};} hud(); drawBoard(ctx,img,state);}
bindInput(canvas,state,mark,hint);
img.onload=()=>{hud();drawBoard(ctx,img,state);};
setInterval(()=>{if(state.seconds>0&&state.found.size<7){state.seconds--;hud();}},1000);
