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
 assert.match(html,/103 \/ 103/);
 assert.match(html,/5 \/ 5/);
 assert.match(html,/feature\/orpheus-v2\/v2/);
 assert.doesNotMatch(html,/APERÇU RECOMPOSÉ/);
});
test('Nine actual viewport captures are present and individually enlargeable',()=>{
 const html=file('html/projet-metroidvania.html');
 for(const name of ['00-menu','A01','B01','C01','D01','D02','map','A04-wide','B05-tall']){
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
 assert.match(listing,/Capture réelle du jeu · recadrage 3:2/);
 assert.match(listing,/href="[^"]*projet-metroidvania\.html"><img src="[^"]*metroidvania-v2-capture\.webp"/);
 assert.match(html,/og:image[^>]*metroidvania-v2-capture\.webp/);
 assert.doesNotMatch(listing,/Jeu 2D · Metroidvania/);
});
