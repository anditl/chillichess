function loadScript(path) {
  return new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src = new URL(path,document.baseURI).href;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Datei fehlt: '+path));
    document.head.append(script);
  });
}
export class Engine {
  async start() {
    if (this.worker) return;
    // Load the single-thread engine only when requested.
    if (location.protocol === 'file:') {
      if (!globalThis.chilliEngineData) await loadScript('./assets/stockfish-inline.js');
      const {source,wasm} = globalThis.chilliEngineData;
      const prelude = 'const bytes=Uint8Array.from(atob('+JSON.stringify(wasm)+'),c=>c.charCodeAt(0));'+
        'self.fetch=()=>Promise.resolve(new Response(bytes,{headers:{"Content-Type":"application/wasm"}}));\n';
      this.objectUrl = URL.createObjectURL(new Blob([prelude,source],{type:'text/javascript'}));
      this.worker = new Worker(this.objectUrl);
    } else {
      this.worker = new Worker(new URL('./assets/stockfish-19-lite-single.js', document.baseURI));
    }
    this.worker.onmessage = e => this.receive?.(String(e.data));
    this.worker.postMessage('uci');
  }
  async evaluate(fen, ms=600, level=10) {
    await this.start();
    if (this.pending) {
      this.worker.postMessage('stop');
      await this.pending.catch(() => {});
    }
    let info = {};
    this.pending = new Promise((resolve, reject) => {
      this.worker.onerror = () => {
        this.pending = null;
        this.stop();
        reject(new Error('Stockfish could not be loaded. Check the files in the assets folder.'));
      };
      this.receive = line => {
        const score = line.match(/score (cp|mate) (-?\d+)/);
        const pv = line.match(/\bpv (.+)/);
        if (score) info.score = score[1] === 'mate' ? Math.sign(+score[2])*10000 : +score[2];
        if (pv) info.pv = pv[1].split(' ');
        const best = line.match(/bestmove (\S+)/);
        if (best) { this.pending = null; resolve({...info, best:best[1]}); }
      };
      this.worker.postMessage('setoption name Skill Level value '+level);
      this.worker.postMessage('position fen '+fen);
      this.worker.postMessage('go movetime '+ms);
    });
    return this.pending;
  }
  stop() { this.worker?.terminate(); this.worker = null; if (this.objectUrl) URL.revokeObjectURL(this.objectUrl); }
}
export function classify(before, after, sacrifice=false) {
  const probability = cp => 1 / (1 + Math.exp(-0.003682 * cp));
  const loss = Math.max(0, probability(before) - probability(after));
  if (sacrifice && loss < .015 && probability(before) < .85) return 'Brilliant';
  if (loss < .01) return 'Best';
  if (loss < .025) return 'Great';
  if (loss < .05) return 'Good';
  if (loss < .10) return 'Inaccuracy';
  if (loss < .20) return 'Mistake';
  return 'Blunder';
}
export function isSacrifice(Chess, move) {
  const values = {p:1,n:3,b:3,r:5,q:9,k:0};
  if (values[move.piece] < 3) return false;
  const side = move.color, c = new Chess(move.after);
  const material = position => position.board().flat().reduce((sum,p) =>
    sum + (p ? values[p.type] * (p.color === side ? 1 : -1) : 0),0);
  const before = material(new Chess(move.before));
  // Examine legal captures on the offered piece and possible recaptures.
  function exchange(position, depth) {
    let best = material(position);
    if (!depth) return best;
    const maximize = position.turn() === side;
    for (const reply of position.moves({verbose:true}).filter(m => m.to === move.to && m.captured)) {
      position.move(reply);
      const score = exchange(position,depth-1);
      position.undo();
      best = maximize ? Math.max(best,score) : Math.min(best,score);
    }
    return best;
  }
  for (const reply of c.moves({verbose:true}).filter(m => m.to === move.to && m.captured)) {
    c.move(reply);
    const score = exchange(c,4);
    c.undo();
    if (score <= before-2) return true;
  }
  return false;
}
export async function loadPuzzles() {
  if (location.protocol === 'file:') {
    if (!globalThis.chilliPuzzles) await loadScript('./assets/puzzles-inline.js');
    return globalThis.chilliPuzzles;
  }
  const r = await fetch('./puzzles.json');
  if (!r.ok) throw new Error('Could not load puzzles.');
  return r.json();
}
