import { Chess } from 'chess.js';
import { Chessground } from '@lichess-org/chessground';
export { Chess };
export class Board {
  constructor(element, onMove) {
    element.replaceChildren();
    this.element = element;
    this.chess = new Chess();
    this.onMove = onMove;
    this.side = 'w';
    this.allowed = true;
    this.arrows = [];
    this.ground = Chessground(element, {
      coordinates: true,
      movable: {free: false, events: {after: (from,to) => this.onMove(from,to)}},
      premovable: {enabled: true, events: {set: (from,to) => {this.premove = [from,to];}, unset: () => {this.premove = null;}}},
      drawable: {enabled: true, eraseOnClick: false, defaultSnapToValidMove: false}
    });
    let last = 0, lastSquare, arrowStart = null;
    element.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const square = this.ground.getKeyAtDomPos([e.clientX,e.clientY]);
      if (!square) return;
      const now = performance.now();
      if (arrowStart) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (square !== arrowStart) {
          const idx = this.arrows.findIndex(a => a.orig === arrowStart && a.dest === square);
          if (idx >= 0) this.arrows.splice(idx,1);
          else this.arrows.push({orig: arrowStart, dest: square, brush:'green'});
        }
        arrowStart = null; this.ground.setShapes(this.arrows); return;
      }
      if (now-last < 300 && square === lastSquare) {
        arrowStart = square; last = 0; e.preventDefault(); e.stopImmediatePropagation(); return;
      }
      if (!this.chess.get(square) && this.arrows.length) {
        this.arrows = []; this.ground.setShapes([]);
      }
      last = now; lastSquare = square;
    }, true);
    this.sync();
  }
  sync() {
    const turn = this.chess.turn();
    const dests = new Map();
    if (this.allowed && (this.side === 'both' || this.side === turn)) {
      for (const m of this.chess.moves({verbose:true})) {
        if (!dests.has(m.from)) dests.set(m.from, []);
        dests.get(m.from).push(m.to);
      }
    }
    this.ground.set({fen: this.chess.fen(), turnColor: turn === 'w' ? 'white':'black',
      orientation: (this.side === 'b') !== !!this.flipped ? 'black':'white',
      movable: {color: !this.allowed ? undefined : this.side === 'both' ? (turn === 'w' ? 'white':'black') : this.side === 'w' ? 'white':'black', dests},
      check: this.chess.isCheck() ? (turn === 'w' ? 'white':'black') : false});
    this.ground.setShapes(this.arrows);
  }
  move(from,to,promotion='q') {
    try { return this.chess.move({from,to,promotion}); } catch { return null; }
  }
  load(moves, fen) {
    if (fen) this.chess.load(fen);
    else this.chess.reset();
    for (const move of moves) this.chess.move(move);
    this.sync();
  }
  flip() { this.flipped = !this.flipped; this.sync(); }
}
