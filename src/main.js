import {Board, Chess} from './board.js';
import {Online, newCode} from './online.js';
import {profile, write, read, updateRating} from './storage.js';
import {Engine, classify, isSacrifice, loadPuzzles} from './tools.js';
async function boot() {
const $ = id => document.getElementById(id);
const online = new Online(), engine = new Engine();
let user = await profile(), game = null, mode = 'home', started = 0, viewing = null;
let puzzle = null, puzzleIndex = 0, puzzles = [], solveIndex = 0, analysisRun = 0;
const controls = ['1+0','2+1','3+0','3+2','5+0','5+3','10+0','10+5','15+10','30+0'];
    $('time').replaceChildren();
for (const t of controls) $('time').add(new Option(t,t));
$('time').add(new Option('Eigene Zeitkontrolle','custom')); $('time').value = '10+0';
$('time').onchange = () => $('custom').hidden = $('time').value !== 'custom';
const board = new Board($('board'), (from,to) => handleMove(from,to));
status('Bereit');
$('copy').textContent = location.protocol === 'file:' ? 'Code kopieren' : 'Link kopieren';
$('display-name').value = user.name;
$('display-name').onchange = async () => {
  user.name = $('display-name').value.trim().slice(0,30) || 'Spieler';
  $('display-name').value = user.name; await write('profile',user);
};
function status(s) { $('status').textContent = s; }
function panel(active) {
  $('home').hidden = active; $('game-panel').hidden = !active;
  $('tools-panel').hidden = true; $('invite').hidden = !game?.code;
  $('draw').hidden = $('resign').hidden = $('rematch').hidden = mode === 'spectator' || mode === 'analysis' || mode === 'puzzle';
  document.querySelectorAll('[data-nav]').forEach(el => el.classList.toggle('selected',el.dataset.nav === (mode === 'puzzle' ? 'puzzle' : mode === 'analysis' ? 'analysis' : 'play')));
}
function fmt(ms) {
  const n = Math.max(0, Math.ceil(ms/1000));
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function clocks() {
  if (!game) return;
  const c = {...game.clocks}, turn = game.moves.length % 2 ? 'b':'w';
  const timed = !['puzzle','analysis'].includes(mode) && !game.waiting;
  if (game.live && timed) c[turn] -= performance.now()-started;
  const bottom = board.ground.state.orientation === 'black' ? 'b':'w', top = bottom === 'w' ? 'b':'w';
  $('top-name').textContent = top === 'w' ? 'Weiß' : 'Schwarz';
  $('bottom-name').textContent = bottom === 'w' ? 'Weiß' : 'Schwarz';
  document.querySelectorAll('.player-bar').forEach((el,i) => {
    const mark = el.querySelector('.side-mark'), side = i ? bottom : top;
    mark.className = 'side-mark '+(side === 'w' ? 'white':'black');
  });
  for (const [id,side] of [['top-clock',top],['bottom-clock',bottom]]) {
    $(id).textContent = fmt(c[side]); $(id).classList.toggle('active',game.live && turn === side && viewing === null);
  }
  if (game.live && timed && c[turn] <= 0 && mode !== 'spectator') finish(turn === 'w' ? 'b':'w','Zeit');
}
setInterval(clocks, 100);
function render() {
  board.side = game?.side || 'both';
  board.allowed = !!game && viewing === null && mode !== 'spectator' && !game.waiting && (game.live || mode === 'analysis');
  if (mode === 'home') {board.allowed = false; board.side = 'w';}
  board.sync();
  $('review').hidden = !game || game.live || mode === 'spectator' || mode === 'puzzle' || mode === 'analysis';
  $('rematch').hidden = !game || game.live || mode === 'spectator' || mode === 'puzzle' || mode === 'analysis';
  $('draw').hidden = $('resign').hidden = !game?.live || mode === 'spectator' || mode === 'puzzle' || mode === 'analysis';
  $('moves').replaceChildren();
  const history = board.chess.history();
  history.forEach((san,i) => {
    if (i%2 === 0) { const n = document.createElement('span'); n.textContent = Math.floor(i/2)+1+'.'; $('moves').append(n); }
    const b = document.createElement('button'); b.textContent = san; b.onclick = () => view(i+1); $('moves').append(b);
  });
  clocks();
}
function view(n) {
  if (!game) return;
  const all = game.moves;
  viewing = n >= all.length ? null : n;
  board.load(all.slice(0, viewing ?? all.length),game.initialFen); render();
}
$('back').onclick = () => {if (game) view(Math.max(0,(viewing ?? game.moves.length)-1));};
$('forward').onclick = () => {if (game) view((viewing ?? game.moves.length)+1);};
$('flip').onclick = () => {board.flip(); clocks();};
function timeSetting() {
  const [m,i] = $('time').value === 'custom' ? [+$('minutes').value,+$('increment').value] : $('time').value.split('+').map(Number);
  return {base: Math.max(1,Math.min(180,m))*60000, inc:Math.max(0,Math.min(180,i))*1000};
}
function category(base) {return base < 180000 ? 'Bullet' : base < 600000 ? 'Blitz' : base < 1800000 ? 'Rapid' : 'Klassisch';}
function rating(cat) {return user.ratings[cat] || {elo:1200,games:0};}
function save() {
  if (game?.code) write('active', structuredClone(game));
}
function fresh(side, time, kind) {
  board.flipped = false; board.arrows = [];
  game = {side, ...time, clocks:{w:time.base,b:time.base}, moves:[], live:true, kind, players:{}, result:null};
  mode = kind; viewing = null; started = performance.now(); board.chess.reset(); panel(true); render();
}
function sound(capture) {
  try {
    const ctx = sound.ctx ||= new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = capture ? 210 : 420; g.gain.setValueAtTime(.035,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.07);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+.08);
  } catch {}
}
function commit(move, remote=false, remoteClock=null) {
  const side = move.color;
  if (remoteClock) game.clocks = remoteClock;
  else {
    game.clocks[side] = Math.max(0,game.clocks[side]-(performance.now()-started))+game.inc;
  }
  game.moves.push({from:move.from,to:move.to,promotion:move.promotion || 'q'});
  started = performance.now(); viewing = null; sound(!!move.captured);
  if (!remote && game.code) online.send({type:'move',move:game.moves.at(-1),ply:game.moves.length,clocks:game.clocks});
  save(); render();
  if (remote && game.live && viewing === null) board.ground.playPremove();
  if (board.chess.isGameOver()) {
    finish(board.chess.isCheckmate() ? (board.chess.turn() === 'w' ? 'b':'w') : 'draw','Spielende',remote);
  }
}
async function handleMove(from,to) {
  if (!game || viewing !== null || !board.allowed) {board.sync(); return;}
  if (mode === 'puzzle') {puzzleMove(from,to); return;}
  let promotion = 'q';
  if (board.chess.get(from)?.type === 'p' && (to[1] === '8' || to[1] === '1'))
    promotion = await choosePromotion();
  const m = board.move(from,to,promotion);
  if (!m) {board.sync(); return;}
  if (mode === 'analysis') {
    game.moves.push({from,to,promotion:m.promotion || 'q'}); render(); return;
  }
  commit(m);
  if (mode === 'computer' && game.live && board.chess.turn() !== game.side) computerMove();
}
function choosePromotion() {
  return new Promise(resolve => {
    const box = $('dialog-content'), dialog = $('dialog');
    box.replaceChildren();
    const title = document.createElement('h2'); title.textContent = 'Bauernumwandlung'; box.append(title);
    let choice = 'q';
    for (const [piece,name] of [['q','Dame'],['r','Turm'],['b','Läufer'],['n','Springer']]) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = name;
      b.onclick = () => {choice = piece; dialog.close();}; box.append(b);
    }
    dialog.addEventListener('close',() => resolve(choice),{once:true}); dialog.showModal();
  });
}
async function computerMove() {
  const current = game;
  status('Computer denkt …');
  try {
    const r = await engine.evaluate(board.chess.fen(),700,+$('level').value);
    if (game !== current || !game.live || mode !== 'computer') return;
    const s = r.best, m = board.move(s.slice(0,2),s.slice(2,4),s[4] || 'q');
    if (m) commit(m, true);
    status('Computerpartie');
  } catch (e) {status(e.message);}
}
function finish(winner, reason, remote=false) {
  if (!game?.live) return;
  game.live = false; game.result = winner;
  if (!remote && game.code) online.send({type:'finish',winner,reason});
  status(reason+' · '+(winner === 'draw' ? 'Remis' : winner === 'w' ? 'Weiß gewinnt':'Schwarz gewinnt'));
  if (mode === 'online' && game.opponent && !game.rated) {
    const cat = category(game.base), r = rating(cat), opp = game.opponentRating || 1200;
    const score = winner === 'draw' ? .5 : winner === game.side ? 1 : 0;
    const next = updateRating(r.elo,opp,score,r.games);
    user.ratings[cat] = {elo:next,games:r.games+1};
    user.history.push({date:new Date().toISOString(),code:game.code,result:winner,side:game.side,category:cat,elo:next,moves:game.moves});
    game.rated = true; write('profile',user);
  }
  save(); render();
}
async function reset() {
  if (game?.code) await write('active',null);
  await online.leave(); game = null; mode = 'home'; viewing = null;
  board.chess.reset(); panel(false); render(); status('Bereit');
  history.replaceState(null,'',location.pathname);
}
$('leave').onclick = reset;
$('play-nav').onclick = reset;
document.querySelector('.brand').onclick = e => {e.preventDefault(); reset();};
function setupTab(computer) {
  $('online-options').hidden = computer; $('computer-options').hidden = !computer;
  $('online-tab').classList.toggle('selected',!computer);
  $('computer-tab').classList.toggle('selected',computer);
  $('online-tab').setAttribute('aria-selected',String(!computer));
  $('computer-tab').setAttribute('aria-selected',String(computer));
}
$('online-tab').onclick = () => setupTab(false);
$('computer-tab').onclick = () => setupTab(true);
$('computer').onclick = async () => {
  await reset(); const side = $('color').value === 'random' ? (Math.random()<.5?'w':'b') : $('color').value;
  fresh(side,timeSetting(),'computer'); status('Computerpartie'); if (side === 'b') computerMove();
};
function hello(target) {
  online.send({type:'hello',profile:user.id,name:user.name,host:!!game?.host,
    ratings:user.ratings},target);
}
function snapshot(target) {
  if (!game?.host) return;
  const clocks = {...game.clocks};
  if (game.live) clocks[board.chess.turn()] = Math.max(0,clocks[board.chess.turn()]-(performance.now()-started));
  online.send({type:'state', state:{...game,clocks}, receiver:target},target);
}
function receive(data, peer) {
  if (!game?.code || !data || typeof data.type !== 'string') return;
  if (data.type === 'hello') {
    if (game.host && data.host && peer !== online.self?.userId) {
      game.collision = true;
      status('Dieser Code ist bereits belegt. Bitte eine neue Partie erstellen.');
      return;
    }
    if (game.host && !data.host) {
      if (!game.opponent || game.opponent === data.profile) {
        game.opponent = data.profile; game.peer = peer;
        game.waiting = false; started = performance.now(); render();
        game.opponentRating = data.ratings?.[category(game.base)]?.elo || 1200;
        status('Gegner verbunden · '+(data.name || 'Spieler'));
      }
      snapshot(peer); save();
    } else if (data.host) {
      game.hostPeer = peer; hello(peer);
    }
    return;
  }
  if (data.type === 'state' && !game.host && peer === game.hostPeer) {
    const s = data.state;
    if (!Array.isArray(s?.moves) || !s.clocks) return;
    const isPlayer = !s.opponent || s.opponent === user.id;
    const side = isPlayer ? (s.side === 'w' ? 'b':'w') : 'both';
    const code = game.code;
    game = {...s,code,side,host:false,hostPeer:peer,guestPeer:s.peer,peer,opponent:s.hostId,
      opponentRating:s.hostRating,rated:false};
    mode = isPlayer ? 'online':'spectator'; viewing = null;
    try {board.load(game.moves);} catch {status('Ungültiger Partiestand.'); return;}
    started = performance.now(); panel(true); render();
    status(isPlayer ? 'Partie verbunden':'Zuschauermodus'); save(); return;
  }
  if (data.type === 'move') {
    const expected = game.host ? game.peer : game.hostPeer;
    if ((peer !== expected && !(mode === 'spectator' && peer === game.guestPeer)) || !game.live || data.ply !== game.moves.length+1) return;
    const previousView = viewing;
    const side = game.moves.length % 2 ? 'b':'w';
    if (mode !== 'spectator' && side === game.side) return;
    if (viewing !== null) board.load(game.moves);
    const m = board.move(data.move?.from,data.move?.to,data.move?.promotion);
    if (!m || !Number.isFinite(data.clocks?.w) || !Number.isFinite(data.clocks?.b)) {
      board.load(game.moves); return;
    }
    const c = {w:Math.max(0,data.clocks.w),b:Math.max(0,data.clocks.b)};
    // The clock starts on receipt. A measured round trip estimates transit time.
    const rtt = online.rtt || 0;
    c[board.chess.turn()] = Math.max(0,c[board.chess.turn()]-rtt/2);
    commit(m,true,c);
    if (previousView !== null) view(previousView);
    if (game.host) snapshotSpectators();
    return;
  }
  if (data.type === 'draw' && peer === (game.host ? game.peer : game.hostPeer) && mode === 'online') {
    if (confirm('Remisangebot annehmen?')) {
      online.send({type:'accept-draw'}); finish('draw','Remis',true);
    } else status('Remisangebot abgelehnt');
  }
  if (data.type === 'accept-draw' && peer === (game.host ? game.peer : game.hostPeer)) finish('draw','Remis',true);
  if (data.type === 'finish' && peer === (game.host ? game.peer : game.hostPeer)) finish(data.winner,data.reason,true);
  if (data.type === 'rematch' && !game.live && mode === 'online' && peer === (game.host ? game.peer : game.hostPeer)) {
    if (confirm('Revanche mit vertauschten Farben spielen?')) {
      if (game.host) startRematch();
      else online.send({type:'accept-rematch'});
    }
  }
  if (data.type === 'accept-rematch' && game.host && !game.live && peer === game.peer) startRematch();
}
function startRematch() {
  game.side = game.side === 'w' ? 'b':'w';
  game.moves = []; game.clocks = {w:game.base,b:game.base};
  game.live = true; game.result = null; game.rated = false; game.waiting = false;
  game.hostRating = rating(category(game.base)).elo;
  viewing = null; started = performance.now(); board.chess.reset();
  render(); save(); snapshot(); status('Revanche gestartet');
}
function snapshotSpectators() { /* Spectators receive the player's move directly through the room. */ }
const handlers = {
  message:receive,
  join: async peer => {
    hello(peer);
    try {if (online.room) online.rtt = await online.room.ping(peer);} catch {}
  },
  leave: peer => {
    if (peer === game?.peer || peer === game?.hostPeer) status('Verbindung unterbrochen. Die Partie bleibt lokal gespeichert.');
  },
  error: msg => status('Verbindung: '+msg)
};
async function connect(code) {
  await online.join(code,handlers);
  hello();
  $('room-code').textContent = 'Code '+code;
}
$('create').onclick = async () => {
  await reset();
  const side = $('color').value === 'random' ? (Math.random()<.5?'w':'b') : $('color').value;
  fresh(side,timeSetting(),'online');
  game.host = true; game.hostId = user.id; game.waiting = true; render();
  game.hostRating = rating(category(game.base)).elo;
  try {
    for (let attempt=0;attempt<5;attempt++) {
      game.code = newCode(); game.collision = false; await connect(game.code); panel(true);
      status('Warte auf Gegner …');
      await new Promise(resolve => setTimeout(resolve,3500));
      if (!game.collision) break;
      if (attempt === 4) throw new Error('Kein freier Code gefunden.');
    }
    save();
  } catch (e) {status('Verbindung fehlgeschlagen: '+e.message);}
};
async function joinCode(code) {
  if (!/^\d{4}$/.test(code)) {status('Bitte vier Ziffern eingeben.'); return;}
  await reset();
  fresh('w',{base:600000,inc:0},'online');
  game.code = code; game.live = false;
  status('Suche Partie …');
  try {
    await connect(code); panel(true);
    const current = game;
    setTimeout(() => {
      if (game === current && !game.live && !game.result) status('Keine Partie gefunden. Code prüfen oder später erneut versuchen.');
    },12000);
  } catch (e) {status('Verbindung fehlgeschlagen: '+e.message);}
}
$('join-form').onsubmit = e => {e.preventDefault(); joinCode($('code').value);};
$('copy').onclick = async () => {
  if (!game?.code) return;
  if (location.protocol === 'file:') {
    try {await navigator.clipboard.writeText(game.code); status('Code kopiert. Für einen Einladungslink die Website online stellen.');}
    catch {prompt('Partiecode',game.code);}
    return;
  }
  const url = new URL(location.href); url.search = ''; url.hash = 'room='+game.code;
  try {await navigator.clipboard.writeText(url.href); status('Einladungslink kopiert.');}
  catch {prompt('Einladungslink',url.href);}
};
$('draw').onclick = () => {
  if (mode === 'online') {online.send({type:'draw'}); status('Remis angeboten.');}
  else if (game?.live && confirm('Remis vereinbaren?')) finish('draw','Remis');
};
$('resign').onclick = () => {
  if (game?.live && confirm('Partie aufgeben?')) finish(game.side === 'w' ? 'b':'w','Aufgabe');
};
$('rematch').onclick = () => {
  if (mode === 'online' && game?.peer) {online.send({type:'rematch'}); status('Revanche angeboten.');}
  else if (mode === 'computer') $('computer').click();
  else status('Keine Verbindung zum Gegner.');
};
function toolsPanel(html) {
  $('tools-panel').hidden = false; $('tools-panel').innerHTML = html;
}
async function nextPuzzle() {
  if (!puzzles.length) puzzles = await loadPuzzles();
  const theme = $('p-theme')?.value || 'all';
  const difficulty = +($('p-rating')?.value || 0);
  const pool = puzzles.filter(p => (theme === 'all' || p.themes.includes(theme)) &&
    (!difficulty || Math.abs(p.rating-user.tactics) <= difficulty));
  if (!pool.length) {status('Keine Aufgaben für diesen Filter.'); return;}
  puzzle = pool[puzzleIndex++ % pool.length]; solveIndex = 1;
  board.chess.load(puzzle.fen);
  const first = puzzle.moves[0];
  board.chess.move({from:first.slice(0,2),to:first.slice(2,4),promotion:first[4] || 'q'});
  const fen = board.chess.fen(), side = board.chess.turn();
  game = {side,initialFen:fen,moves:[],clocks:{w:0,b:0},live:true};
  mode = 'puzzle'; viewing = null; started = performance.now();
  panel(true); render();
  status('Finde die Lösung · Wertung '+user.tactics+' · Aufgabe '+puzzle.id);
  $('tools-panel').hidden = false;
}
function puzzleMove(from,to) {
  const expected = puzzle.moves[solveIndex], actual = from+to+'q';
  const m = board.move(from,to,expected?.[4] || 'q');
  if (!m) {board.sync(); return;}
  if (actual.slice(0,4) !== expected?.slice(0,4) && !board.chess.isCheckmate()) {
    board.chess.undo(); board.sync(); status('Dieser Zug löst die Aufgabe noch nicht.');
    if (!game.failed) {game.failed = true; ratePuzzle(0);}
    return;
  }
  game.moves.push({from,to,promotion:m.promotion || 'q'}); solveIndex++;
  if (solveIndex < puzzle.moves.length) {
    const reply = puzzle.moves[solveIndex++];
    const r = board.move(reply.slice(0,2),reply.slice(2,4),reply[4] || 'q');
    if (r) game.moves.push({from:r.from,to:r.to,promotion:r.promotion || 'q'});
  }
  sound(!!m.captured); render();
  if (solveIndex >= puzzle.moves.length) {
    game.live = false; if (!game.failed) ratePuzzle(1);
    status('Aufgabe gelöst · Wertung '+user.tactics); board.allowed = false; board.sync();
  }
}
function ratePuzzle(score) {
  user.tactics = updateRating(user.tactics,puzzle.rating,score,0); write('profile',user);
}
$('puzzle').onclick = async () => {
  await reset();
  try {
    toolsPanel('<h2>Taktik</h2><label>Thema<select id="p-theme"></select></label><label>Schwierigkeit<select id="p-rating"><option value="0">Alle</option><option value="200">Nahe meiner Wertung</option><option value="500">Breit</option></select></label><div class="row"><button id="hint">Hinweis</button><button id="solution">Lösung</button><button id="next-p">Nächste Aufgabe</button></div>');
    puzzles = await loadPuzzles();
    const themes = [...new Set(puzzles.flatMap(p => p.themes))].sort();
    for (const t of ['all',...themes]) $('p-theme').add(new Option(t === 'all' ? 'Alle':t,t));
    $('hint').onclick = () => {
      const m = puzzle?.moves[solveIndex]; if (m) {board.ground.setShapes([{orig:m.slice(0,2),dest:m.slice(2,4),brush:'green'}]); status('Hinweis auf dem Brett.');}
    };
    $('solution').onclick = () => {
      if (!puzzle) return;
      if (game?.live && !game.failed) {game.failed = true; ratePuzzle(0);}
      while (solveIndex < puzzle.moves.length) {
        const u = puzzle.moves[solveIndex++], m = board.move(u.slice(0,2),u.slice(2,4),u[4] || 'q');
        if (!m) break;
        game.moves.push({from:m.from,to:m.to,promotion:m.promotion || 'q'});
      }
      game.live = false; render(); status('Lösung angezeigt.');
    };
    $('next-p').onclick = nextPuzzle;
    await nextPuzzle();
  } catch (e) {status(e.message);}
};
function pgnText() {
  const c = new Chess(game?.initialFen);
  for (const m of game?.moves || []) c.move(m);
  return c.pgn();
}
function analysisStart(c = new Chess()) {
  const verbose = c.history({verbose:true});
  const initialFen = verbose[0]?.before || c.fen();
  game = {side:'both',initialFen,moves:verbose.map(m => ({from:m.from,to:m.to,promotion:m.promotion || 'q'})),
    clocks:{w:0,b:0},live:false};
  mode = 'analysis'; viewing = null; board.load(game.moves,initialFen); panel(true); render();
  status('Analyse'); $('tools-panel').hidden = false;
}
function scoreWhite(result,turn) {return (result.score || 0) * (turn === 'w' ? 1 : -1);}
function drawGraph(scores) {
  const canvas = $('graph'), ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = '#888'; ctx.beginPath(); ctx.moveTo(0,50); ctx.lineTo(400,50); ctx.stroke();
  ctx.strokeStyle = '#468477'; ctx.lineWidth = 2; ctx.beginPath();
  scores.forEach((s,i) => {
    const x = 400*i/Math.max(1,scores.length-1), y = 50-42*Math.tanh(s/400);
    i ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
  }); ctx.stroke();
}
async function analyze() {
  const run = ++analysisRun, current = game;
  const c = new Chess(current.initialFen), scores = [], results = [];
  $('eval-list').replaceChildren(); status('Analyse läuft …');
  try {
    for (let i=0;i<=current.moves.length;i++) {
      if (run !== analysisRun || game !== current) return;
      const turn = c.turn(), r = await engine.evaluate(c.fen(),350);
      scores.push(scoreWhite(r,turn)); results.push(r);
      if (i < current.moves.length) c.move(current.moves[i]);
    }
    drawGraph(scores);
    const white = scores.at(-1), pct = 100/(1+Math.exp(-.003682*white));
    $('eval-bar').style.background = 'linear-gradient(to right,#eee '+pct+'%,#333 '+pct+'%)';
    $('eval-score').textContent = (white/100).toFixed(2)+' · '+pct.toFixed(0)+' % für Weiß';
    $('best-line').textContent = 'Beste Linie (UCI) · '+(results.at(-1).pv || []).join(' ');
    const history = c.history({verbose:true});
    const openings = [
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7',
      'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5',
      'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
      'e4 e6 d4 d5 Nc3 Nf6',
      'e4 c6 d4 d5 Nc3 dxe4 Nxe4',
      'd4 d5 c4 e6 Nc3 Nf6',
      'd4 Nf6 c4 e6 Nc3 Bb4',
      'd4 d5 c4 c6 Nf3 Nf6',
      'Nf3 d5 d4 Nf6 c4',
      'c4 e5 Nc3 Nf6'
    ].map(s => s.split(' '));
    let prefix = [];
    let accuracy = 0;
    history.forEach((m,i) => {
      const sign = m.color === 'w' ? 1 : -1;
      const before = scores[i]*sign, after = scores[i+1]*sign;
      const sacrifice = isSacrifice(Chess,m);
      prefix.push(m.san);
      const book = openings.some(line => prefix.every((san,j) => line[j] === san));
      const label = book ? 'Buchzug' : classify(before,after,sacrifice);
      accuracy += Math.max(0,100-100*Math.max(0,1/(1+Math.exp(-.003682*before))-1/(1+Math.exp(-.003682*after))));
      const line = document.createElement('div'); line.textContent = (i+1)+'. '+m.san+' · '+label; $('eval-list').append(line);
    });
    $('accuracy').textContent = 'Genauigkeit · '+(accuracy/Math.max(1,history.length)).toFixed(1)+' %';
    status('Analyse abgeschlossen');
  } catch (e) {status('Analyse fehlgeschlagen: '+e.message);}
}
$('analysis').onclick = async () => {
  await reset(); analysisStart();
  toolsPanel('<h2>Analyse</h2><label>PGN<textarea id="pgn"></textarea></label><div class="row"><button id="pgn-in">Importieren</button><button id="pgn-out">Exportieren</button></div><button id="run-analysis">Stellung und Partie analysieren</button><div id="eval-bar" class="bar"></div><p id="eval-score"></p><canvas id="graph" width="400" height="100" style="width:100%"></canvas><p id="best-line"></p><p id="accuracy"></p><div id="eval-list"></div>');
  $('pgn-in').onclick = () => {
    try {const c = new Chess(); c.loadPgn($('pgn').value); analysisStart(c); status('PGN importiert.');}
    catch {status('PGN konnte nicht gelesen werden.');}
  };
  $('pgn-out').onclick = () => {$('pgn').value = pgnText(); $('pgn').select();};
  $('run-analysis').onclick = analyze;
};
$('review').onclick = async () => {
  if (!game || mode === 'spectator' || mode === 'puzzle') {
    status('Für diese Ansicht ist keine Analyse verfügbar.'); return;
  }
  const c = new Chess(game.initialFen);
  for (const m of game.moves) c.move(m);
  await $('analysis').onclick();
  analysisStart(c);
};
function theme(value) {
  document.documentElement.dataset.theme = value;
}
theme(await read('theme') || 'dark');
$('theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light':'dark';
  theme(next); write('theme',next);
};
$('profile').onclick = () => {
  const box = $('dialog-content');
  box.replaceChildren();
  const heading = document.createElement('h2'); heading.textContent = 'Profil · '+user.name; box.append(heading);
  const ratings = document.createElement('p');
  ratings.textContent = ['Bullet','Blitz','Rapid','Klassisch'].map(c => c+' '+rating(c).elo).join(' · ');
  box.append(ratings);
  const historyList = document.createElement('p'); historyList.textContent = user.history.length+' gespeicherte Partien'; box.append(historyList);
  const historyDetails = document.createElement('details');
  const summary = document.createElement('summary'); summary.textContent = 'Partiehistorie'; historyDetails.append(summary);
  for (const h of [...user.history].reverse()) {
    const item = document.createElement('p');
    item.textContent = new Date(h.date).toLocaleDateString('de-DE')+' · '+h.category+' · '+(h.result === 'draw' ? 'Remis':h.result === h.side ? 'Sieg':'Niederlage')+' · '+h.elo;
    historyDetails.append(item);
  }
  box.append(historyDetails);
  const name = document.createElement('input'); name.value = user.name; name.maxLength = 30; box.append(name);
  const rename = document.createElement('button'); rename.type = 'button'; rename.textContent = 'Name speichern';
  rename.onclick = () => {if (name.value.trim()) {user.name = name.value.trim(); write('profile',user); heading.textContent = 'Profil · '+user.name;}};
  box.append(rename);
  const exp = document.createElement('button'); exp.type = 'button'; exp.textContent = 'Profil exportieren';
  exp.onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(user,null,2)],{type:'application/json'}));
    const a = document.createElement('a'); a.href = url; a.download = 'chill ichess-profil.json'.replace(' ',''); a.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  };
  const imp = document.createElement('input'); imp.type = 'file'; imp.accept = '.json,application/json';
  imp.onchange = async () => {
    try {
      const p = JSON.parse(await imp.files[0].text());
      if (typeof p.id !== 'string' || typeof p.name !== 'string' || !p.ratings || !Array.isArray(p.history)) throw Error();
      if (!confirm('Aktuelles Profil ersetzen?')) return;
      user = p; user.tactics ||= 1200; await write('profile',user);
      $('dialog').close(); status('Profil importiert.');
    } catch {status('Profil konnte nicht importiert werden.');}
  };
  box.append(exp,imp); $('dialog').showModal();
};
async function restore() {
  const hash = new URLSearchParams(location.hash.slice(1)), code = hash.get('room');
  if (code && /^\d{4}$/.test(code)) {await joinCode(code); return;}
  const saved = await read('active');
  if (!saved?.code || !saved.live) {panel(false); render(); return;}
  game = saved; mode = saved.side === 'both' ? 'spectator':'online';
  try {
    board.load(game.moves,game.initialFen); started = performance.now(); panel(true); render();
    status('Gespeicherte Partie · Verbindung wird wiederhergestellt …');
    await connect(game.code); save();
  } catch (e) {status('Wiederverbindung fehlgeschlagen: '+e.message);}
}
window.addEventListener('pagehide', () => {
  if (game?.code && game.live && viewing === null && !game.waiting) {
    game.clocks[board.chess.turn()] = Math.max(0,game.clocks[board.chess.turn()]-(performance.now()-started));
    save();
  }
});
await restore();
}
boot().catch(error => {
  console.error(error);
  const status = document.getElementById('status');
  status.textContent = 'Start fehlgeschlagen. Bitte die gesamte ZIP-Datei entpacken und die Seite erneut öffnen.';
  status.classList.add('error');
});
