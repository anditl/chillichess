const memory = new Map();
const db = new Promise(resolve => {
  let request;
  try {request = indexedDB.open('ChilliChess', 1);} catch {resolve(null); return;}
  request.onupgradeneeded = () => request.result.createObjectStore('data');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => resolve(null);
  request.onblocked = () => resolve(null);
});
export async function read(key) {
  const conn = await db;
  if (!conn) {
    try {return JSON.parse(localStorage.getItem('chillichess:'+key)) ?? memory.get(key);} catch {return memory.get(key);}
  }
  return new Promise((resolve, reject) => {
    const req = conn.transaction('data').objectStore('data').get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export async function write(key, value) {
  const conn = await db;
  if (!conn) {
    memory.set(key,value);
    try {localStorage.setItem('chillichess:'+key,JSON.stringify(value));} catch {}
    return;
  }
  return new Promise((resolve, reject) => {
    const tx = conn.transaction('data', 'readwrite');
    tx.objectStore('data').put(value, key);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
export async function profile() {
  let p = await read('profile');
  if (!p) {
    const id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    p = {id, name:'Spieler', ratings: {}, history: [], tactics: 1200};
    await write('profile', p);
  }
  return p;
}
export function updateRating(a, b, score, games) {
  return Math.round(a + (games < 30 ? 40 : 20) * (score - 1 / (1 + 10 ** ((b-a)/400))));
}
