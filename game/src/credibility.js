// Credibility economy: start 100%, wrong click -5% and resets combo,
// UV hint -60 pts. Receipt arithmetic matches the HUD exactly.
export const CREDIBILITY_START = 100;
export const WRONG_CLICK_CREDIBILITY = -5;
export const UV_HINT_COST = 60;
export function scoreReceipt(found,comboPeak,secondsLeft,wrong,hints){
  const base=found*120, combo=comboPeak*50, time=secondsLeft*5;
  const wrongPts=wrong*50, hintPts=hints*UV_HINT_COST;
  return {base,combo,time,wrongPts,hintPts,total:base+combo+time-wrongPts-hintPts};
}
