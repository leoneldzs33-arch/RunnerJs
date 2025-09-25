export const API_BASE = (import.meta?.env?.VITE_API_BASE) || (typeof window !== 'undefined' ? (window.API_BASE || '') : '');
// Si despliegas separado, antes de cargar game.js puedes definir:
// <script>window.API_BASE="https://tu-backend.onrender.com"</script>

export async function fetchScores(limit = 20) {
  try {
    const r = await fetch(`${API_BASE}/api/scores?limit=${limit}`, { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) {
    console.warn('API offline, usando localStorage', e);
    const raw = localStorage.getItem('runnerjs_local_scores') || '[]';
    return JSON.parse(raw).slice(0, limit);
  }
}

export async function postScore(entry) {
  try {
    const r = await fetch(`${API_BASE}/api/scores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry)
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) {
    console.warn('API offline, guardando en localStorage', e);
    const raw = localStorage.getItem('runnerjs_local_scores') || '[]';
    const arr = JSON.parse(raw);
    arr.push({ ...entry, date: new Date().toISOString() });
    arr.sort((a,b)=> b.score-a.score || b.level-a.level);
    localStorage.setItem('runnerjs_local_scores', JSON.stringify(arr.slice(0, 100)));
    return entry;
  }
}
