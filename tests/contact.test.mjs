import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMailto } from '../js/contact.js';

test('all form fields become one correctly encoded e-mail draft', () => {
 const data=new FormData();
 data.set('name','Émilie & Co');data.set('company','A+B');data.set('email','recrutement+tech@example.com');data.set('subject','Échange sur un projet');data.set('message','Bonjour,\nVoici mon projet : C++ & IA ? Merci !');
 const url=new URL(buildMailto('jean-philippe1.perrin@epitech.eu',data));
 assert.equal(url.protocol,'mailto:');
 assert.equal(url.pathname,'jean-philippe1.perrin@epitech.eu');
 assert.equal(url.searchParams.get('subject'),'Portfolio — Échange sur un projet');
 assert.equal(url.searchParams.get('body'),'Nom : Émilie & Co\nEntreprise : A+B\nE-mail : recrutement+tech@example.com\n\nBonjour,\nVoici mon projet : C++ & IA ? Merci !');
 assert.deepEqual([...url.searchParams.keys()],['subject','body']);
});

test('an optional blank company does not clutter the draft and subject newlines cannot add headers', () => {
 const data=new FormData();data.set('name',' Camille ');data.set('email','camille@example.com');data.set('company','  ');data.set('subject','Bonjour\r\nBcc: other@example.com');data.set('message','Un message');
 const url=new URL(buildMailto('jean-philippe1.perrin@epitech.eu',data));
 assert.equal(url.searchParams.get('body'),'Nom : Camille\nE-mail : camille@example.com\n\nUn message');
 assert.equal(url.searchParams.get('subject'),'Portfolio — Bonjour Bcc: other@example.com');
 assert.equal(url.searchParams.has('bcc'),false);
});
