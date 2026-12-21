import fs from 'node:fs'
import {config as c} from '../config.js'
for(const family of ['inter','manrope','playfair-display','cormorant-garamond']){
 const root='node_modules/@fontsource'+(family==='inter'?'-variable':'')+'/'+family+'/'
 for(let f of fs.readdirSync(root+'files').filter(x=>/-latin-(wght|500)-(normal|italic).woff2$/.test(x)))fs.copyFileSync(root+'files/'+f,'assets/fonts/'+f)
 fs.copyFileSync(root+'LICENSE','documentacao/'+family+'.txt')
}
for(let x of [...c.temas.map(x=>x[0]),'arrow-right','arrow-up','arrow-up-right','arrow-down','message-circle','map-pin','menu','x','plus','phone'])fs.copyFileSync('node_modules/lucide-static/icons/'+x+'.svg','assets/icons/'+x+'.svg')
fs.copyFileSync('node_modules/lucide-static/LICENSE','documentacao/lucide.txt')
const mark=`<path d="M9 12H44C96 12 94 85 44 85H9V83L20 81V16L9 14ZM28 16V81H43C82 81 81 16 43 16Z" fill-rule="evenodd"/><path d="M84 9V32H82C78 6 45 7 45 25C45 43 91 41 91 69C91 97 57 99 42 88L39 94H37V68H39C44 98 84 98 84 75C84 54 38 58 38 30C38 10 60 4 78 14L82 9Z" stroke="#0B2923" stroke-width="1.2"/>`
for(let file of ['logo-principal','logo-horizontal','logo-branco','logo-dourado','monograma','favicon']){
let square=file==='logo-principal',flat=file.startsWith('logo')&&!square
fs.writeFileSync('branding/'+file+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${square?'300 204':flat?'390 100':'100 100'}" fill="${file==='logo-branco'?'#fff':'#E1C895'}"><title>De Salles Advocacia</title>${square||file==='favicon'?'<rect width="100%" height="100%" fill="#0B2923"/>':''}<g transform="translate(${square?100:0} 0)">${mark}</g>${flat||square?`<g text-anchor="middle" transform="translate(${square?'150 94':'245 0'})"><text y="48" font-family="Georgia,serif" font-size="42" letter-spacing="4">DE SALLES</text><text y="81" font-family="Arial,sans-serif" font-size="17" letter-spacing="9">ADVOCACIA</text></g>`:''}</svg>`)
}
