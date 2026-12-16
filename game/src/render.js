// Painted evidence room drawn twice; right panel carries the 7 tampered changes.
export function drawBoard(ctx,img,state){
  ctx.fillStyle='#0c1622'; ctx.fillRect(0,0,1280,420);
  for(const ox of [8,652]){
    ctx.drawImage(img,190,0,900,720,ox,8,620,360);
    ctx.strokeStyle='#f0c85a'; ctx.lineWidth=3; ctx.strokeRect(ox,8,620,360);
  }
  ctx.fillStyle='rgba(255,60,60,.55)';
  ctx.beginPath(); ctx.ellipse(652+0.71*620,8+0.52*360,22,44,0,0,7); ctx.fill();
  for(const c of state.changes) if(state.found.has(c.name)){
    for(const ox of [8,652]){
      ctx.strokeStyle='#50ff8c'; ctx.lineWidth=5;
      ctx.beginPath(); ctx.arc(ox+c.x*620,8+c.y*360,34,0,7); ctx.stroke();
    }
    ctx.fillStyle='#0a3c23'; ctx.fillRect(652+c.x*620-70,8+c.y*360-58,150,20);
    ctx.fillStyle='#dcffe6'; ctx.font='bold 11px Arial'; ctx.textAlign='center';
    ctx.fillText(c.name,652+c.x*620,8+c.y*360-44);
  }
  ctx.strokeStyle='#ffdc50'; ctx.lineWidth=5;
  ctx.beginPath(); ctx.arc(state.lens.x*1280,state.lens.y*420,34,0,7); ctx.stroke();
}
