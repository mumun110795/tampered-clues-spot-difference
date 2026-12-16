// Mouse click marks a change; arrows move the lens, Enter marks, H spends UV hint.
export function bindInput(canvas,state,mark,hint,draw){
  canvas.addEventListener('click',e=>{
    const r=canvas.getBoundingClientRect();
    mark((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
  });
  addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft') state.lens.x=Math.max(0,state.lens.x-0.02);
    if(e.key==='ArrowRight') state.lens.x=Math.min(1,state.lens.x+0.02);
    if(e.key==='ArrowUp') state.lens.y=Math.max(0,state.lens.y-0.02);
    if(e.key==='ArrowDown') state.lens.y=Math.min(1,state.lens.y+0.02);
    if(e.key==='Enter') mark(state.lens.x,state.lens.y);
    if(e.key.toLowerCase()==='h') hint();
    draw();
  });
}
