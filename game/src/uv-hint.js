// UV hint: 2 per case; spending one rings the next unfound change in UV glow.
export function spendUvHint(state){
  if(state.uv<=0) return null;
  const c = state.changes.find(c=>!state.found.has(c.name));
  if(!c) return null;
  state.uv--; state.hintsUsed++; state.uvTarget = c.name;
  return c;
}
