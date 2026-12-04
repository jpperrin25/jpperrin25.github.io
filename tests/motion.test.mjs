import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initMotion } from '../js/motion.js';

// The browser animation/media APIs are the external boundary in these tests.
function browserFixture(reduced) {
  let change;
  const media = { matches: reduced, addEventListener(_name, listener) { change = listener; } };
  globalThis.window = { matchMedia: () => media };
  globalThis.document = { referrer: 'https://portfolio.example/', querySelector: () => null, querySelectorAll: () => [] };
  let created = 0;
  const animations = [];
  const element = { animate() {
    created++;
    let reject;
    const animation = { playState:'running', finished:new Promise((_resolve, fail) => { reject=fail; }), cancel() { this.playState='idle'; reject(new Error('cancelled')); } };
    animations.push(animation);
    return animation;
  } };
  return { element, animations, created:()=>created, setReduced(value) { media.matches=value; change(); } };
}

test('motion preference prevents animation creation, including interactive entrances', () => {
  const browser = browserFixture(true);
  const motion = initMotion();
  motion.enter(browser.element);
  assert.equal(browser.created(), 0);
});

test('switching to reduced motion cancels current effects and blocks new ones', async () => {
  const browser = browserFixture(false);
  const motion = initMotion();
  motion.enter(browser.element);
  assert.equal(browser.animations[0].playState, 'running');
  browser.setReduced(true);
  assert.equal(browser.animations[0].playState, 'idle');
  motion.enter(browser.element);
  assert.equal(browser.created(), 1);
  await Promise.resolve();
});

test('rapid repeated interaction replaces its prior animation instead of stacking it', async () => {
  const browser = browserFixture(false);
  const motion = initMotion();
  motion.enter(browser.element);
  motion.enter(browser.element);
  assert.equal(browser.animations[0].playState, 'idle');
  assert.equal(browser.animations[1].playState, 'running');
  browser.setReduced(true);
  await Promise.resolve();
});

test('scroll reveals text in steps, projects in cascade, and never replays an observed item', () => {
  const browser = browserFixture(false);
  const calls = [];
  const make = (project = false) => ({
    hidden: false, children: [], classList: { contains: name => project && name === 'project-card' },
    matches: selector => project && selector === '.project-card',
    animate(frames, options) { calls.push({ target: this, frames, options }); return { finished: Promise.resolve(), cancel() {} }; },
    addEventListener() {},
  });
  const title = make(), text = make(), group = make(); group.children = [title, text];
  const first = make(true), second = make(true);
  let callback;
  class Observer { constructor(fn) { callback = fn; } observe() {} unobserve() {} disconnect() {} }
  window.IntersectionObserver = Observer;
  globalThis.IntersectionObserver = Observer;
  document.querySelectorAll = () => [group, first, second];
  initMotion();
  const entries = [group, first, second].map(target => ({ target, isIntersecting: true }));
  callback(entries);
  assert.ok(calls.some(call => call.target === title));
  assert.ok(calls.find(call => call.target === text).options.delay > calls.find(call => call.target === title).options.delay);
  assert.ok(calls.find(call => call.target === second).options.delay > calls.find(call => call.target === first).options.delay);
  const count = calls.length;
  callback(entries);
  assert.equal(calls.length, count);
  delete window.IntersectionObserver;
  delete globalThis.IntersectionObserver;
});
