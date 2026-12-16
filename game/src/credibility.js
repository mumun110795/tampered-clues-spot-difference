// Credibility economy: wrong click -5%, UV hint -60 pts, combo pays up.
export function scoreReceipt(found,comboPeak,secondsLeft,wrong,hints){
  const base=found*120, combo=comboPeak*50, time=secondsLeft*5;
  const penalty=wrong*50+hints*60;
  return {base,combo,time,penalty,total:base+combo+time-penalty};
}
export const WRONG_CLICK_CREDIBILITY = -5;
