import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {mkdir, copyFile, readdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const require = createRequire(process.env.CHILLI_BUILD_PACKAGE || join(root,'package.json'));
const {build} = require('esbuild');
const modules = dirname(dirname(require.resolve('esbuild/package.json')));
await build({entryPoints:[join(root,'src/main.js')], bundle:true, format:'iife',
  platform:'browser', target:'es2022', outfile:join(root,'app.js'), nodePaths:[modules]});
const assets = join(root,'assets');
await mkdir(assets,{recursive:true});
for (const name of ['chessground.base.css','chessground.cburnett.css'])
  await copyFile(join(modules,'@lichess-org/chessground/assets',name),join(assets,name));
for (const name of await readdir(join(modules,'stockfish/bin')))
  if (name.startsWith('stockfish-19-lite-single.') && (name.endsWith('.js') || name.endsWith('.wasm')))
    await copyFile(join(modules,'stockfish/bin',name),join(assets,name));
const source = await readFile(join(assets,'stockfish-19-lite-single.js'),'utf8');
const wasm = (await readFile(join(assets,'stockfish-19-lite-single.wasm'))).toString('base64');
await writeFile(join(assets,'stockfish-inline.js'),'globalThis.chilliEngineData='+JSON.stringify({source,wasm})+';');
const puzzles = JSON.parse(await readFile(join(root,'puzzles.json'),'utf8'));
await writeFile(join(assets,'puzzles-inline.js'),'globalThis.chilliPuzzles='+JSON.stringify(puzzles)+';');
await mkdir(join(root,'licenses'),{recursive:true});
for (const [pkg,name] of [['@lichess-org/chessground','chessground'],['chess.js','chess-js'],['trystero','trystero'],['stockfish','stockfish'],['@trystero-p2p/nostr','trystero-nostr'],['@trystero-p2p/core','trystero-core'],['@noble/secp256k1','noble-secp256k1'],['esbuild','esbuild']]) {
  const dir = join(modules,pkg);
  const license = (await readdir(dir)).find(f => /^(?:licen[cs]e|copying)(?:\.|$)/i.test(f));
  if (license) await copyFile(join(dir,license),join(root,'licenses',name+'.txt'));
}
await copyFile(join(root,'licenses/chessground.txt'),join(root,'LICENSE'));
