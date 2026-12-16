// 9 cases x 7 changes = 63 tampered clues. Every case re-tampers the painted
// evidence room with a different set of 7 changes drawn by render.js.
const T = {
  moon:     {x:.707,y:.076,r:.055,kind:'moon',    name:'MOON GONE'},
  lamp:     {x:.336,y:.438,r:.055,kind:'recolor', name:'LAMP RECOLOURED',  w:.090,h:.070,color:'#b04df0',shape:'shade'},
  tag:      {x:.594,y:.653,r:.050,kind:'tag',     name:'TAG 4 TO 9'},
  bottle:   {x:.648,y:.625,r:.055,kind:'recolor', name:'BOTTLE RECOLOURED',w:.045,h:.150,color:'#e03434'},
  key:      {x:.426,y:.785,r:.055,kind:'key',     name:'KEY MISSING'},
  glove:    {x:.500,y:.855,r:.060,kind:'recolor', name:'GLOVE RECOLOURED', w:.175,h:.095,color:'#2fae4e'},
  umbrella: {x:.750,y:.861,r:.055,kind:'recolor', name:'UMBRELLA RECOLOURED',w:.055,h:.130,color:'#e08a1e'},
  clock:    {x:.426,y:.132,r:.050,kind:'clock',   name:'CLOCK HANDS MOVED'},
  hat:      {x:.516,y:.236,r:.055,kind:'hat',     name:'HAT MISSING'},
  mug:      {x:.316,y:.799,r:.045,kind:'recolor', name:'MUG RECOLOURED',   w:.045,h:.060,color:'#2e7fe0'},
  watch:    {x:.602,y:.875,r:.045,kind:'watch',   name:'WATCH FACE CRACKED'},
  footprint:{x:.865,y:.905,r:.055,kind:'footprint',name:'FOOTPRINT ADDED'},
};
const SETS = [
  ['moon','lamp','tag','bottle','key','glove','watch'],
  ['clock','hat','mug','umbrella','watch','tag','moon'],
  ['lamp','key','glove','clock','bottle','footprint','hat'],
  ['tag','umbrella','moon','watch','mug','key','lamp'],
  ['bottle','glove','hat','clock','footprint','tag','umbrella'],
  ['key','moon','watch','lamp','mug','glove','clock'],
  ['umbrella','tag','hat','bottle','key','watch','footprint'],
  ['glove','clock','moon','mug','lamp','umbrella','tag'],
  ['watch','footprint','bottle','hat','key','moon','glove'],
];
const NAMES = ['Evidence Room','Second Tampering','The Archive Visit','Night Shift','Cold Trail',
  'The Sealed Desk','Rainy Window','Last Inspection','Final Tampering'];
const TINTS = ['rgba(0,0,0,0)','rgba(40,60,140,.14)','rgba(140,90,20,.14)','rgba(20,90,70,.14)',
  'rgba(120,30,90,.14)','rgba(30,30,120,.16)','rgba(90,40,10,.14)','rgba(10,70,110,.14)','rgba(150,20,20,.14)'];
export const CASES = SETS.map((set,i)=>({id:i+1,name:NAMES[i],tint:TINTS[i],
  changes:set.map(k=>({...T[k]}))}));
export const TOTAL_CHANGES = CASES.reduce((n,c)=>n+c.changes.length,0); // 63
