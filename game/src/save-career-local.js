// Career save: rings, score, souls and feats persist locally so the
// 9-sortie campaign survives a closed tab.
const KEY = 'ringwarden-career-v1';
export function saveCareer(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      ringsDone: state.ringsDone, score: state.score, dropsDone: state.dropsDone,
    }));
  } catch { /* storage unavailable: career simply does not persist */ }
}
export function loadCareer() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; }
  catch { return null; }
}
