import {test} from 'node:test';import assert from 'node:assert/strict';import {server} from './server.mjs';import {readFile} from 'node:fs/promises';
test('static server and assets',async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const base='http://127.0.0.1:'+server.address().port;for(const path of ['/','/style.css','/app.js','/config.js','/avatar.svg','/logo.svg','/flight.js'])assert.equal((await fetch(base+path)).status,200);assert.equal((await fetch(base+'/api/chat')).status,404);assert.equal((await fetch(base+'/missing')).status,404)}finally{server.close()}});test('no remote AI calls',async()=>{const js=await readFile(new URL('./public/app.js',import.meta.url),'utf8');assert.doesNotMatch(js,/\bfetch\s*\(|XMLHttpRequest|OPENROUTER_API_KEY/);assert.match(js,/function simulate/)});

test("single persistent mascot and flight anchors",async()=>{const html=await readFile(new URL("./public/index.html",import.meta.url),"utf8");assert.equal((html.match(/id="mascot"/g)||[]).length,1);assert.equal((html.match(/data-avatar/g)||[]).length,9);assert.match(html,/src="flight.js"/)});

test('token destinations and full address configuration', async () => {
  const js = await readFile(new URL('./public/config.js', import.meta.url), 'utf8');
  const w = {};
  new Function('window', js)(w);
  // Fixed public-key fixture: tests must pass even before a token is configured.
  const mint = 'So11111111111111111111111111111111111111112';
  const url = 'https://pump.fun/coin/' + mint + '?ref=test';
  assert.deepEqual(w.resolveVeilLinks({mint,pumpfunUrl:url}), {mint,pumpfun:url,chart:url,solscan:'https://solscan.io/token/'+mint});
  assert.equal(w.resolveVeilLinks({mint,pumpfunUrl:''}).chart,'https://pump.fun/coin/'+mint);
  assert.equal(w.resolveVeilLinks({mint,pumpfunUrl:'https://pump.fun.evil.test/coin/test'}).pumpfun,'');
  assert.equal(w.resolveVeilLinks({mint:'bad',pumpfunUrl:''}).solscan,'');
  assert.equal(w.resolveVeilLinks({mint:'',pumpfunUrl:''}).chart,'');
  const html = await readFile(new URL('./public/index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('./public/app.js', import.meta.url), 'utf8');
  assert.doesNotMatch(html + app, /\bdemo\b/i);
  assert.match(html, /id="headerMint"/);
  assert.match(app, /headerMint.textContent = 'CA · ' \+ \(tokenLinks.mint/);
  for (const kind of ['pumpfun','chart','solscan']) assert.ok(html.includes('data-token-link="'+kind+'"'));
});
