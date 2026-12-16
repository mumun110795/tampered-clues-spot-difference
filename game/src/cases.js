// 9 cases, 7 changes each, 63 changes total. Case 1 is the painted evidence room.
export const CASES = Array.from({length:9},(_,i)=>({id:i+1,name:['Evidence Room','Tampered Archive','Night Train','Harbour Office','Clock Tower','Greenhouse','Radio Studio','Vault Corridor','Suspect Flat'][i],changes:7}));
export const CHANGES = [
 {x:0.71,y:0.52,r:0.055,name:'BOTTLE RECOLOURED'},
 {x:0.80,y:0.10,r:0.055,name:'MOON GONE'},
 {x:0.63,y:0.55,r:0.055,name:'TAG 4 TO 9'},
 {x:0.45,y:0.66,r:0.055,name:'KEY MISSING'},
 {x:0.28,y:0.36,r:0.055,name:'LAMP RECOLOURED'},
 {x:0.79,y:0.82,r:0.055,name:'FOOTPRINT ADDED'},
 {x:0.52,y:0.78,r:0.055,name:'GLOVE RECOLOURED'}];
