import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
test('ATLAS case is listed, indexed, anonymized and factual', () => {
 const page = read('html/projet-atlas-it-lab.html');
 const catalogue = read('html/projets.html');
 assert.match(catalogue, /projet-atlas-it-lab\.html/);
 assert.match(read('sitemap.xml'), /projet-atlas-it-lab\.html/);
 assert.match(page, /MVP hybride validé/);
 assert.match(page, /0 changement et 0 échec/);
 assert.match(page, /trois appels distants ont réussi/i);
 assert.match(page, /pas de sonde WAN externe/);
 assert.doesNotMatch(page, /(?:\b192\.168\.\d+\.\d+\b|\bsk-[A-Za-z0-9_-]+|tunnel_[a-f0-9]+)/);
 assert.match(read('assets/projects/atlas-it-lab.svg'), /Restic chiffré hors site/);
});

test('ATLAS is discoverable in both DevOps and Réseaux and retains its clickable film image',()=>{
 const page=read('html/projets.html');
 assert.match(page, /data-project-filter="reseau"[^>]*>Réseaux<\/button>/);
 const cards=[...page.matchAll(/<article class="project-card" data-project-category="([^"]+)"[^>]*>(.*?)<\/article>/gs)];
 const atlas=cards.find(([, , body])=>body.includes('projet-atlas-it-lab.html'));
 assert.ok(atlas);assert.deepEqual(atlas[1].split(' ').sort(),['infra','reseau']);
 const film=page.split('class="ribbon ribbon-film"')[1];
 assert.ok(film);assert.equal([...film.matchAll(/<a class="film-atlas" href="\.\.\/html\/projet-atlas-it-lab\.html"><img src="\.\.\/assets\/projects\/atlas-it-lab-cinematic\.webp"/g)].length,2);
 assert.match(film,/aria-hidden="true" inert/);
});
