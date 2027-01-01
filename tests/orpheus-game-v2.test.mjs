import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const file = rel => readFileSync(new URL(rel, root),'utf8');

test('Metroidvania case presents the V2 alpha separately from the historical team project',()=>{
 const html=file('html/projet-metroidvania.html');
 assert.match(html,/Godot 4\.8/);
 assert.match(html,/Alpha jouable/);
 assert.match(html,/Travail réalisé en binôme à Epitech/);
 assert.match(html,/pas une sortie commerciale/);
 assert.match(html,/ORPHEUS AI.*projet séparé/);
 assert.match(html,/126 \/ 126/);
 assert.match(html,/5 \/ 5/);
 assert.match(html,/feature\/orpheus-v2\/v2/);
 assert.doesNotMatch(html,/APERÇU RECOMPOSÉ/);
});
test('Nine actual viewport captures are present and individually enlargeable',()=>{
 const html=file('html/projet-metroidvania.html');
 for(const name of ['00-menu','A01','B01','C01','D01','D02','map','A04-wide','B05-tall','B01-essential','B01-enriched']){
  assert.ok(existsSync(new URL('assets/projects/game-v2/'+name+'.webp',root)),name);
  assert.match(html,new RegExp('href="[^"]*game-v2/'+name+'\\.webp" data-ch-preview'));
 }
 assert.match(html,/Capture native du viewport 1280 × 720/);
 assert.match(html,/data-ch-viewer/);
});
test('Catalog, sharing metadata and film ribbon point to the V2 game, not ORPHEUS AI',()=>{
 const listing=file('html/projets.html');
 const html=file('html/projet-metroidvania.html');
 assert.match(listing,/ORPHEUS · Néréide-7/);
 assert.match(listing,/ORPHEUS AI/);
 assert.match(listing,/Illustration originale · ORPHEUS V2.3/);
 assert.match(listing,/href="[^"]*projet-metroidvania\.html"><img src="[^"]*metroidvania-v23-cinematic\.webp"/);
 assert.match(html,/og:image[^>]*metroidvania-v23-cinematic\.webp/);
 assert.match(html,/ILLUSTRATION CONCEPTUELLE · V2.3/);
 assert.ok(existsSync(new URL('assets/projects/metroidvania-v23-cinematic.webp',root)));
 assert.doesNotMatch(listing,/Jeu 2D · Metroidvania/);
});

test('V2.1 animated sprite showcase and reduced-motion stills are present',()=>{
 const html=file('html/projet-metroidvania.html');
 for (const kind of ['hero-run','hero-jump']) {
  assert.ok(existsSync(new URL('assets/projects/game-v2/'+kind+'.webp',root)),kind);
  assert.ok(existsSync(new URL('assets/projects/game-v2/'+kind+'-still.webp',root)),kind+' still');
  assert.match(html,new RegExp(kind+'\\.webp'));
 }
 assert.match(html,/prefers-reduced-motion/);
 assert.ok(existsSync(new URL('assets/projects/game-v2/hero-morph.svg',root)));
 assert.match(html,/hero-morph\.svg/);
 assert.match(html,/poses originales du jeu/);
 for(const name of ['pause','game-over','controls','journal','morph-tunnel','touch','boss-phase','cannon-fire','enemy-warning']) {
  assert.ok(existsSync(new URL('assets/projects/game-v2/'+name+'.webp',root)),name);
  assert.match(html,new RegExp('href="[^"]*game-v2/'+name+'\\.webp" data-ch-preview'));
 }
});

test('Native Godot Web build is launched only on demand; files and standalone link exist',()=>{
 const html=file('html/projet-metroidvania.html');
 assert.match(html,/data-orpheus-launch/);
 assert.match(html,/data-orpheus-game-url="[^"]*assets\/games\/orpheus\/index\.html"/);
 assert.match(html,/assets\/games\/orpheus\/index\.html/);
 assert.doesNotMatch(html,/<iframe[^>]+assets\/games\/orpheus/);
 for(const name of ['index.html','index.js','index.pck','index.wasm']) assert.ok(existsSync(new URL('assets/games/orpheus/'+name,root)),name);
 const loader=file('js/orpheus-play.js');
 assert.match(loader,/createElement\('iframe'\)/);
 assert.match(loader,/frame\.remove\(\)/);
});
