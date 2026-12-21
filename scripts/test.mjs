import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import fs from 'node:fs'
const b=await chromium.launch({channel:'msedge'}),errors=[],url='http://127.0.0.1:5173/'
try{
const p=await b.newPage()
p.setDefaultTimeout(4000)
p.on('pageerror',e=>errors.push(e.message)).on('console',e=>{if(e.type()==='error')errors.push(e.text()+e.location().url)}).on('request',r=>{if(!r.url().startsWith(url)||r.method()!=='GET')errors.push(r.url())})
const shot=async(name,el=p,opts={})=>{await p.waitForTimeout(100);await el.screenshot({path:'screenshots/'+name+'.png',animations:'disabled',...opts})}
for(let [width,height] of [[1920,1080],[1366,768],[1024,768],[768,1024],[430,932],[390,844],[360,800]]){
await p.setViewportSize({width,height})
await p.goto(url)
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(e=>{e.loading='eager';return e.decode()}));await Promise.all(document.getAnimations().map(a=>a.finished))})
await p.addStyleTag({content:'html{scroll-behavior:auto!important}'})
const check=async()=>assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('body,section,h1,h2,header,summary,a,button,p,footer')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth).map(e=>e.outerHTML.slice(0,50))),[])
await check()
if(width===1920||width===390){
await shot(width===390?'02-home-mobile':'01-home-desktop')
for(let [id,file] of Object.entries({escritorio:'03-institucional',atuacao:'04-areas-atuacao',atendimento:'05-atendimento',artigos:'06-artigos',contato:'07-contato'})){
await p.evaluate(id=>document.getElementById(id).scrollIntoView(),id)
await p.waitForTimeout(1100)
if(width===1920)await shot(file,p.locator('#'+id))
else if(['contato','atuacao'].includes(id))await shot('mobile-'+id)
}
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800)
if(width===1920)await shot('08-site-completo',p,{fullPage:true})
}
await p.emulateMedia({reducedMotion:'reduce'})
if(width<=1100){await p.click('#menu');await p.keyboard.press('Escape');assert.equal(await p.getAttribute('#menu','aria-expanded'),'false');await p.click('#menu')}
await p.click('#links a[href="#atuacao"]')
assert.equal(new URL(p.url()).hash,'#atuacao')
for(let s of await p.locator('summary').all()){await s.focus();await p.keyboard.press('Enter');assert(await s.evaluate(e=>e.parentNode.open));await check();await p.keyboard.press('Enter')}
for(let e of await p.locator('.chat').all()){await e.click();assert(await p.isVisible('dialog'));await p.keyboard.press('Escape')}
await p.click('form button');assert(await p.locator('form:invalid').count())
for(let [i,v] of ['Teste','00000000000','teste@example.invalid','Teste local'].entries())await p.locator('input,textarea').nth(i).fill(v)
await p.click('form button');assert.match(await p.textContent('output'),/concluída/)
await p.click('.float a');assert.equal(await p.evaluate(()=>scrollY),0)
assert(await p.evaluate(()=>!localStorage.length&&!sessionStorage.length&&[...document.querySelectorAll('a[href^="#"]')].every(e=>document.querySelector(e.hash))))
console.log(width,height,'OK')
}
await p.click('footer a[href="privacidade.html"]');await p.waitForSelector('h1')
assert.deepEqual(errors,[])
}finally{await b.close()}
