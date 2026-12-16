// Painted evidence room drawn twice on one 1280x480 canvas. The right panel
// carries all 7 tampered changes of the current case, drawn here in code:
// recolors keep the painted texture via 'hue' compositing, removals patch
// with neighbouring painted pixels, the footprint is a drawn sole print.
import { CASES } from './cases.js';
import { SUSPECTS } from './suspect-album.js';
import { scoreReceipt } from './credibility.js';
export const PANEL = {y:64,w:620,h:360,left:8,right:652};
const P = (ox,c)=>[ox+c.x*PANEL.w, PANEL.y+c.y*PANEL.h];

function recolor(ctx,img,ox,c){
  const [x,y]=P(ox,c), w=c.w*PANEL.w, h=c.h*PANEL.h;
  const off=document.createElement('canvas'); off.width=w; off.height=h;
  const o=off.getContext('2d');
  o.drawImage(img,c.x*1280-w/2*(1280/PANEL.w),c.y*720-h/2*(720/PANEL.h),
    w*(1280/PANEL.w),h*(720/PANEL.h),0,0,w,h);
  o.globalCompositeOperation='color'; o.fillStyle=c.color; o.fillRect(0,0,w,h);
  o.globalCompositeOperation='destination-in';
  if(c.shape==='shade'){ // trapezoid mask hugging the lamp shade
    o.beginPath(); o.moveTo(w*.30,h*.05); o.lineTo(w*.70,h*.05);
    o.lineTo(w*.98,h*.92); o.lineTo(w*.02,h*.92); o.closePath(); o.fill();
  } else { o.beginPath(); o.ellipse(w/2,h/2,w*.46,h*.46,0,0,7); o.fill(); }
  ctx.drawImage(off,x-w/2,y-h/2); // hue only, no alpha blob overlay
}
function patch(ctx,img,ox,c,dx,dy,w,h){ // cover with neighbouring painted pixels
  const [x,y]=P(ox,c);
  ctx.drawImage(img,(c.x+dx)*1280-w/2*(1280/PANEL.w),(c.y+dy)*720-h/2*(720/PANEL.h),
    w*(1280/PANEL.w),h*(720/PANEL.h),x-w/2,y-h/2,w,h);
}
function tamper(ctx,img,ox,c){
  const [x,y]=P(ox,c);
  if(c.kind==='recolor') recolor(ctx,img,ox,c);
  else if(c.kind==='moon'){ // clean night-sky patch, no black disc
    const g=ctx.createRadialGradient(x,y,2,x,y,34);
    g.addColorStop(0,'#16294a'); g.addColorStop(1,'rgba(16,34,64,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,34,0,7); ctx.fill();
    ctx.fillStyle='rgba(200,220,255,.8)';
    for(const [sx,sy] of [[-14,-8],[10,-16],[16,6],[-8,12],[2,18]]) ctx.fillRect(x+sx,y+sy,2,2);
  }
  else if(c.kind==='tag'){ // evidence tag 4 -> 9
    ctx.fillStyle='#f0e6c8'; ctx.beginPath(); ctx.ellipse(x,y,10,13,0,0,7); ctx.fill();
    ctx.strokeStyle='#8a6a3a'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#3c2814'; ctx.font='bold 15px Arial'; ctx.textAlign='center';
    ctx.fillText('9',x,y+5);
  }
  else if(c.kind==='key') patch(ctx,img,ox,c,0,.055,120,44); // empty tray
  else if(c.kind==='hat') patch(ctx,img,ox,c,-.09,0,86,80);
  else if(c.kind==='clock'){ // hands moved to 11:55
    ctx.strokeStyle='#2a1c10'; ctx.lineWidth=4; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-4,y-20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-16,y-14); ctx.stroke();
    ctx.fillStyle='#2a1c10'; ctx.beginPath(); ctx.arc(x,y,4,0,7); ctx.fill();
  }
  else if(c.kind==='watch'){ // cracked watch face
    ctx.strokeStyle='rgba(240,248,255,.9)'; ctx.lineWidth=2;
    for(const a of [.4,1.6,2.9,4.2,5.5]){
      ctx.beginPath(); ctx.moveTo(x,y);
      ctx.lineTo(x+Math.cos(a)*13,y+Math.sin(a)*10); ctx.stroke();
    }
  }
  else if(c.kind==='footprint'){ // muddy sole print: heel, arch, toes
    ctx.save(); ctx.translate(x,y); ctx.rotate(-.5); ctx.scale(.62,.62);
    ctx.fillStyle='rgba(70,44,20,.92)';
    ctx.beginPath(); ctx.ellipse(0,-16,15,24,0,0,7); ctx.fill();   // ball
    ctx.beginPath(); ctx.ellipse(0,20,11,13,0,0,7); ctx.fill();    // heel
    for(let i=0;i<5;i++){ ctx.beginPath();
      ctx.ellipse(-14+i*7,-44+Math.abs(i-2)*3,4.5,6,0,0,7); ctx.fill(); } // toes
    ctx.fillStyle='rgba(52,36,20,.35)';
    ctx.beginPath(); ctx.ellipse(6,2,7,14,0,0,7); ctx.fill();      // arch smear
    ctx.restore();
  }
}
function pill(ctx,x,y,text,fill){
  ctx.font='bold 17px Arial'; const w=ctx.measureText(text).width+22;
  ctx.fillStyle=fill; ctx.beginPath(); ctx.roundRect(x,y,w,32,8); ctx.fill();
  ctx.strokeStyle='#f0c85a'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.fillText(text,x+w/2,y+22);
  return w+8;
}
export function drawBoard(ctx,img,state){
  const kase=CASES[state.caseId-1], left=7-state.found.size;
  ctx.fillStyle='#0c1622'; ctx.fillRect(0,0,1280,480);
  ctx.fillStyle='#ffdc78'; ctx.font='bold 30px Arial'; ctx.textAlign='left';
  ctx.fillText('9 TAMPERED CLUES',14,34);
  ctx.fillStyle='#e8f2f8'; ctx.font='bold 15px Arial';
  ctx.fillText(`9 CASES - 7 CHANGES EACH - 63 TOTAL - Spot the ${kase.name}`,14,55);
  const mm=String(Math.floor(state.seconds/60)).padStart(2,'0'),
        ss=String(state.seconds%60).padStart(2,'0');
  let x=470;
  x+=pill(ctx,x,8,`CASE ${state.caseId}/9`,'#1c3049');
  x+=pill(ctx,x,8,`FOUND ${state.found.size}/7`,'#1c3049');
  x+=pill(ctx,x,8,`${left} LEFT`,left?'#c22e2e':'#1e7a3c');
  x+=pill(ctx,x,8,`${mm}:${ss}`,'#1c3049');
  x+=pill(ctx,x,8,`CRED ${state.credibility}%`,'#1c3049');
  x+=pill(ctx,x,8,`COMBO x${state.combo}`,'#1c3049');
  pill(ctx,x,8,`UV HINT x${state.uv}`,'#4a2a7a');
  for(const ox of [PANEL.left,PANEL.right]){
    ctx.drawImage(img,0,0,1280,720,ox,PANEL.y,PANEL.w,PANEL.h);
    if(kase.tint!=='rgba(0,0,0,0)'){ ctx.fillStyle=kase.tint;
      ctx.fillRect(ox,PANEL.y,PANEL.w,PANEL.h); }
    ctx.strokeStyle='#f0c85a'; ctx.lineWidth=3;
    ctx.strokeRect(ox,PANEL.y,PANEL.w,PANEL.h);
  }
  for(const c of state.changes) tamper(ctx,img,PANEL.right,c); // all 7, in code
  // UV glow on the hinted change (frame 2 reads as UV, not just text)
  const uvC=state.changes.find(c=>c.name===state.uvTarget&&!state.found.has(c.name));
  if(uvC){ const [x,y]=P(PANEL.right,uvC);
    const g=ctx.createRadialGradient(x,y,4,x,y,58);
    g.addColorStop(0,'rgba(190,120,255,.55)'); g.addColorStop(1,'rgba(140,60,255,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,58,0,7); ctx.fill();
    ctx.strokeStyle='#d9a0ff'; ctx.lineWidth=4; ctx.setLineDash([8,6]);
    ctx.beginPath(); ctx.arc(x,y,44,0,7); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#2a1050'; ctx.beginPath(); ctx.roundRect(x-168,y-78,104,22,6); ctx.fill();
    ctx.fillStyle='#ecd9ff'; ctx.font='bold 13px Arial'; ctx.textAlign='center';
    ctx.fillText('UV REVEALS IT',x-116,y-63);
  }
  for(const c of state.changes) if(state.found.has(c.name)){
    for(const ox of [PANEL.left,PANEL.right]){
      const [x,y]=P(ox,c);
      ctx.strokeStyle='#50ff8c'; ctx.lineWidth=5;
      ctx.beginPath(); ctx.arc(x,y,34,0,7); ctx.stroke();
    }
    // name label, staggered so neighbouring labels never overlap
    const [x0,y]=P(PANEL.right,c), dy=(c.name==='TAG 4 TO 9'||c.name==='MOON GONE')?52:-46;
    const x=x0+(c.name==='WATCH FACE CRACKED'?46:c.name==='GLOVE RECOLOURED'?-30:0);
    ctx.font='bold 12px Arial'; const w=ctx.measureText(c.name).width+16;
    ctx.fillStyle='#0a3c23'; ctx.beginPath();
    ctx.roundRect(x-w/2,y+dy-15,w,20,5); ctx.fill();
    ctx.fillStyle='#dcffe6'; ctx.textAlign='center'; ctx.fillText(c.name,x,y+dy);
  }
  // magnifier lens
  ctx.strokeStyle='#ffdc50'; ctx.lineWidth=5;
  ctx.beginPath(); ctx.arc(state.lens.x*1280,state.lens.y*480,32,0,7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(state.lens.x*1280+23,state.lens.y*480+23);
  ctx.lineTo(state.lens.x*1280+52,state.lens.y*480+52); ctx.stroke();
  // bottom strip: keys, album, case map pips
  ctx.fillStyle='#e8f2f8'; ctx.font='bold 16px Arial'; ctx.textAlign='left';
  ctx.fillText('KEYS: ARROWS MOVE - ENTER MARK - H UV HINT - WRONG CLICK -5% CRED',14,442);
  ctx.fillText(`SUSPECT ALBUM ${state.unlocked}/9:`,14,466);
  for(let i=0;i<9;i++){ const cx=196+i*62, on=i<state.unlocked;
    ctx.fillStyle=on?'#f7efda':'#1c3049'; ctx.beginPath();
    ctx.roundRect(cx,450,56,24,4); ctx.fill();
    ctx.strokeStyle=on?'#f0c85a':'#33506e'; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle=on?'#8a2a2a':'#33506e'; ctx.beginPath();
    ctx.arc(cx+11,459,5,0,7); ctx.fill(); // suspect silhouette head
    ctx.beginPath(); ctx.ellipse(cx+11,472,7,5,0,Math.PI,0); ctx.fill();
    ctx.fillStyle=on?'#241a0c':'#5a7a9a'; ctx.font='bold 8.5px Arial';
    ctx.textAlign='left';
    ctx.fillText(on?SUSPECTS[i].replace('The ','').toUpperCase():'LOCKED',cx+20,466);
    ctx.font='bold 16px Arial'; }
  ctx.fillText('CASE MAP:',760,456);
  for(let i=0;i<9;i++){ ctx.fillStyle=i<state.caseId?'#ffdc50':'#33506e';
    ctx.beginPath(); ctx.roundRect(880+i*42,434,34,26,6); ctx.fill();
    ctx.fillStyle='#0c1622'; ctx.font='bold 14px Arial'; ctx.textAlign='center';
    ctx.fillText(String(i+1),897+i*42,452); }
  if(state.screen==='receipt') drawReceipt(ctx,state);
}
function drawReceipt(ctx,state){
  const r=scoreReceipt(7,state.comboPeak,state.seconds,state.wrong,state.hintsUsed);
  ctx.fillStyle='rgba(6,12,20,.88)'; ctx.fillRect(0,0,1280,480);
  ctx.fillStyle='#f7efda'; ctx.beginPath(); ctx.roundRect(340,36,600,408,14); ctx.fill();
  ctx.fillStyle='#241a0c'; ctx.textAlign='center';
  ctx.font='bold 34px Arial'; ctx.fillText(`CASE ${state.caseId} SOLVED - RECEIPT`,640,92);
  ctx.font='bold 17px Arial';
  ctx.fillText(`7 CHANGES FOUND - SUSPECT CARD ${state.unlocked}/9: ${SUSPECTS[state.unlocked-1]}`,640,122);
  ctx.textAlign='left'; ctx.font='22px Arial';
  const rows=[['Clues found 7 x 120',r.base],['Combo peak x'+state.comboPeak+' x 50',r.combo],
    ['Time left '+state.seconds+'s x 5',r.time],
    ['Wrong clicks '+state.wrong+' x -50 (cred '+state.credibility+'%)',-r.wrongPts],
    ['UV hints '+state.hintsUsed+' x -60',-r.hintPts]];
  rows.forEach(([label,v],i)=>{ ctx.fillText(label,420,176+i*44);
    ctx.textAlign='right'; ctx.fillText(String(v),860,176+i*44); ctx.textAlign='left'; });
  ctx.strokeStyle='#241a0c'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(420,392); ctx.lineTo(860,392); ctx.stroke();
  ctx.font='bold 30px Arial'; ctx.fillText('TOTAL',420,430);
  ctx.textAlign='right'; ctx.fillText(r.total+' PTS',860,430);
  ctx.textAlign='center'; ctx.font='bold 16px Arial'; ctx.fillStyle='#ffdc78';
  ctx.fillText(state.caseId<9?`ENTER: NEXT CASE ${state.caseId+1}/9 - 63 CHANGES TOTAL`
    :'ALL 9 CASES SOLVED - 63/63 CHANGES',640,468);
}
