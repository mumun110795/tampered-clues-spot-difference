// UV hint: reveals one unfound change with a glowing ring, 2 per case.
export function spendUvHint(state){
  if(state.uv<=0) return null;
  state.uv--; state.hintsUsed++;
  return state.changes.find(c=>!state.found.has(c.name)) ?? null;
}
