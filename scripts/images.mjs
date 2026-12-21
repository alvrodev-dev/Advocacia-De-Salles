import sharp from 'sharp'
import {randomBytes} from 'node:crypto'
for(let [i,id] of [1290141,245240,256541,1370295,380769].entries()){
let f=sharp('scripts/originais/large'+id+'.jpg')
console.log(id,(await f.metadata()).width)
await f.resize([1900,1200,800,800,800][i]).webp({quality:86}).toFile('assets/images/'+['biblioteca','sala','artigo0','artigo1','artigo2'][i]+'.webp')}
await sharp(randomBytes(128*128),{raw:{width:128,height:128,channels:1}}).png().toFile('assets/images/grain.png')
