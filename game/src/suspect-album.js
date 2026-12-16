// Suspect album: solving a case unlocks one of 9 suspect cards; case map pips.
export const SUSPECTS = ['The Archivist','The Night Clerk','The Photographer','The Locksmith',
  'The Courier','The Widow','The Inspector','The Forger','The Curator'];
export function albumLine(unlocked){ return `SUSPECT ALBUM ${unlocked}/9 CARDS`; }
export function caseMapLine(caseId){ return `CASE MAP ${caseId}/9`; }
