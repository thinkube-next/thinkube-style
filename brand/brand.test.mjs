// Copyright Alejandro Martínez Corriá and the Thinkube contributors
// SPDX-License-Identifier: Apache-2.0
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { checkChart, checkSequential, checkDiverging, SEQUENTIAL, DIVERGING } from './build_palette.mjs';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const css = read('styles.css').split('/* palette:begin')[0];
const parse = (selector) => Object.fromEntries([...css.match(new RegExp(selector + '\\s*\\{([^}]+)\\}'))[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([,k,v])=>[k,v.trim()]));
const root = parse(':root');
const dark = {...root, ...parse('\\.dark')};
function resolve(tokens, name) {
  const value = tokens[name];
  assert.ok(value, name);
  return value.startsWith('var(') ? resolve(tokens,value.slice(4,-1)) : value;
}
function luminance(hex) {
  const c = hex.match(/\w{2}/g).map(x=>parseInt(x,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
  return c[0]*.2126+c[1]*.7152+c[2]*.0722;
}
const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);

test('core role contrast meets readable text minimums in both themes', () => {
  for (const tokens of [root, dark]) {
    for (const [bg,fg] of [
      ['background','foreground'],['background','heading'],['background','muted-foreground'],
      ['background','brand-mark'],['background','brand-secondary-text'],
      ['card','card-foreground'],['primary','primary-foreground'],['muted','muted-foreground'],
      ['destructive-fill','destructive-foreground'],['success','success-foreground'],
      ['warning','warning-foreground'],['info','info-foreground'],
    ]) {
      const ratio=contrast(resolve(tokens,'--'+bg),resolve(tokens,'--'+fg));
      assert.ok(ratio>=4.5,`${bg}/${fg}: ${ratio.toFixed(2)}:1`);
    }
  }
});
test('existing chart checks still pass in both themes', () => {
  for(const mode of ['light','dark']) {
    assert.deepEqual(checkChart(mode),[]);
    for(const n of Object.keys(SEQUENTIAL)) assert.deepEqual(checkSequential(n,mode),[]);
    for(const n of Object.keys(DIVERGING)) assert.deepEqual(checkDiverging(n,mode),[]);
  }
});
test('all product lockups contain every exact master path', () => {
  const master=read('brand/artwork/master.svg');
  const paths=[...master.matchAll(/<path[^>]+d="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(paths.length>=10);
  for(const name of ['tk_full_logo','tk_ai_studio_logo','tk_trainer_logo']) {
    const logo=read('public/icons/'+name+'.svg');
    for(const path of paths) assert.ok(logo.includes(path),name);
  }
  assert.ok(read('public/icons/tk_ai_studio_logo.svg').includes('thinkube AI studio'));
  assert.ok(read('public/icons/tk_trainer_logo.svg').includes('thinkube trainer'));
});
test('new service, Lucide and character icons have no hexagon cutout mask', () => {
  for(const sub of ['','lucide/','chars/']) {
    for(const file of readdirSync(new URL('../public/icons/'+sub,import.meta.url))) {
      if(!file.endsWith('.svg') || file.endsWith('logo.svg')) continue;
      assert.doesNotMatch(read('public/icons/'+sub+file), /<mask\b/);
    }
  }
  for(const name of ['ai','code','devops','data','infrastructure','security','application','observability','docs'])
    assert.match(read('public/icons/tk_'+name+'.svg'), /stroke=/);
});

import { sketches, svg, moduleSource } from './sketch.mjs';
test('the React icon set and standalone SVGs match the pen drawings', () => {
  assert.equal(read('components/sketch/drawings.ts'), moduleSource());
  for (const [name, {d}] of Object.entries(sketches)) {
    assert.match(d, /^M[.0-9]/);
    assert.doesNotMatch(d, /NaN|undefined/);
    assert.equal(read('public/icons/sketch/' + name + '.svg'), svg(name, '#102f35'));
  }
});
test('existing service icon URLs serve the same interface sketches', () => {
  for (const file of readdirSync(new URL('../public/icons/lucide/', import.meta.url))) {
    if (file.endsWith('.svg')) assert.equal(read('public/icons/lucide/' + file), read('public/icons/sketch/' + file));
  }
});
