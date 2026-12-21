const s=require('sharp'),fs=require('fs'),a=fs.readdirSync('.').filter(x=>x.endsWith('.jpg'));console.log(a)
Promise.all(a.map(async(x,i)=>({input:await s(x).resize(155,96).png().toBuffer(),left:i%5*155,top:Math.floor(i/5)*96}))).then(l=>s({create:{width:775,height:Math.ceil(a.length/5)*96,channels:3,background:'white'}}).composite(l).png().toFile('documentacao/grid.png'))
