import {config as c,DEMO_MODE} from '../../config.js'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const address=[c.rua,c.bairro,c.cidade+' – '+c.uf].join(', ')
all('[data-c]').forEach(e=>e.textContent=c[e.dataset.c])
all('nav').forEach(n=>n.innerHTML=Object.entries(c.menu).map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join(''))
$('#demo').hidden=!DEMO_MODE
if(c.credito)$('#credit').textContent='Protótipo demonstrativo desenvolvido por '+c.autor+'.'
$('address').innerText=address.replace(', '+c.bairro,'\n'+c.bairro).replace(', '+c.cidade,'\n'+c.cidade)
$('#local').textContent=address
$('#map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address)
$('#email').textContent=c.email
if(c.foto)$('#portrait').src=c.foto
$('#bio').textContent=[c.formacao,c.especializacoes,c.biografia].filter(Boolean).join(' · ')
const num=i=>String(i+1).padStart(2,'0')
function accordion(target,rows){
 $(target).innerHTML=rows.map((row,i)=>{
 let [title,text]=row.slice(-2)
 return `<details name="${target.slice(1)}"><summary>${row.length===3?`<b>${num(i)}</b><i data-i="${row[0]}"></i>`:''}<span>${title}</span><i data-i="plus"></i></summary><p>${text.replace('{endereco}',address).replace('{telefone}',c.telefone)}</p></details>`
 }).join('')
}
accordion('#temas',c.temas)
accordion('#faq',c.faq)
$('ol').innerHTML=c.etapas.map(([t,p],i)=>`<li><b>${num(i)}</b><h3>${t}</h3><p>${p}</p></li>`).join('')
$('.articles').innerHTML=c.artigos.map(([t,p],i)=>`<article><img loading="lazy" src="assets/images/artigo${i}.webp" alt=""><h3>${t}</h3><p>${p}</p></article>`).join('')
all('[data-i]').forEach(e=>{e.setAttribute('aria-hidden','true');e.style.setProperty('--icon','url(../icons/'+e.dataset.i+'.svg)')})
const menu=$('#menu'),head=$('header')
function toggle(open){menu.setAttribute('aria-expanded',open);head.classList.toggle('open',open)}
menu.onclick=()=>toggle(!head.classList.contains('open'))
head.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){toggle(false);menu.focus()}})
const scroll=()=>document.body.classList.toggle('down',scrollY>40)
addEventListener('scroll',scroll,{passive:true});scroll()
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('shown');observer.unobserve(target)}}))
all('.reveal').forEach(e=>observer.observe(e))
all('.chat').forEach(e=>e.onclick=()=>DEMO_MODE?$('dialog').showModal():window.open(c.whatsapp,'_blank','noopener,noreferrer'))
$('dialog button').onclick=()=>$('dialog').close()
const form=$('form')
form.onsubmit=e=>{
 e.preventDefault()
 form.classList.add('checked')
 for(let field of form.querySelectorAll('input,textarea'))field.setCustomValidity(!field.value.trim()||field.type==='tel'&&field.value.replace(/\D/g,'').length<8?'Revise este campo.':'')
 if(!form.reportValidity())return
 form.reset();form.classList.remove('checked')
 $('output').textContent='Simulação concluída. Nenhum dado enviado.'
}
