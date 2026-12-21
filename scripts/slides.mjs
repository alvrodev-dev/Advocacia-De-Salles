import pptxgen from 'pptxgenjs'
import sharp from 'sharp'
import {config as c} from '../config.js'
const green='0B2923',gold='E1C895',paper='F8F5EE',mid='143E34'
const files=['01-home-desktop','02-home-mobile','03-institucional','04-areas-atuacao','05-atendimento','06-artigos','07-contato','mobile-atuacao','mobile-contato']
let images=[]
for(const name of files){
 const {data,info}=await sharp('screenshots/'+name+'.png').jpeg({quality:95}).toBuffer({resolveWithObject:true})
 images.push({data:'data:image/jpeg;base64,'+data.toString('base64'),r:info.height/info.width})
}
for(const file of ['monograma','logo-horizontal']){
let data=await sharp('branding/'+file+'.svg',{density:600}).png().toBuffer()
images.push({data:'data:image/png;base64,'+data.toString('base64'),r:file==='monograma'?1:100/390})
}
for(const full of [false,true]){
const ppt=new pptxgen()
ppt.layout='LAYOUT_WIDE';ppt.author=c.autor;ppt.title=c.nome+' | Presença digital'
let s,ink,accent,page=0
function box(x,y,w,h,color,rounded=false){
 s.addShape(rounded?'roundRect':'rect',{x,y,w,h,rectRadius:.14,line:{transparency:100},fill:{color}})}
function text(str,x,y,w,h,size=16,opt={}){
 if(!str)return
 s.addText(str,{x,y,w,h,fontFace:'Arial',fontSize:size,color:ink,margin:0,valign:'middle',paraSpaceAfter:0,paraSpaceBefore:0,lang:'pt-BR',...opt})}
function title(str,x,y,w,h,size=37){text(str,x,y,w,h,size,{fontFace:'Georgia'})}
function img(i,x,y,w){s.addImage({data:images[i].data,x,y,w,h:w*images[i].r})}
function laptop(x,y,w){
 let h=w*images[0].r
 box(x-.12,y-.15,w+.24,h+.32,'171C1B',true);img(0,x,y,w)
 box(x-.4,y+h+.15,w+.8,.11,'B4BAB6',true);box(x+w*.41,y+h+.15,w*.18,.05,'777F7B',true)}
function phone(i,x,y,w){box(x-.08,y-.14,w+.16,w*images[i].r+.28,'121B19',true);img(i,x,y,w);box(x+w*.36,y-.087,w*.28,.026,'57615E',true)}
function start(label,dark=true){
 s=ppt.addSlide();page++;ink=dark?paper:green;accent=dark?gold:'735525'
 s.background={color:dark?green:paper}
 text('DE SALLES   /   ADVOCACIA',.68,.32,4,.3,10,{charSpacing:2,color:accent,bold:true})
 text(label.toUpperCase(),7.3,.32,5.35,.3,10,{align:'right',charSpacing:2,color:accent})
 box(.68,.82,11.97,.012,'C6A66B')
 text('ÁLVARO JOSÉ    /    ESTUDO INSTITUCIONAL',.68,6.95,8,.24,9,{charSpacing:1.5,color:accent})
 text(String(page).padStart(2,'0'),11.8,6.95,.85,.24,10,{align:'right',color:accent})
}
function list(rows,x,y,w,step=.73,size=16){
 rows.forEach((line,i)=>{text('0'+(i+1),x,y+i*step,.43,step,11,{color:accent,bold:true});text(line,x+.53,y+i*step,w-.53,step,size)})}
start('Proposta de presença digital')
img(10,.68,1.37,3.12)
title('Proposta de\npresença digital',.68,2.46,5.12,1.58,34)
text('Desenvolvimento de site institucional personalizado.',.7,4.24,4.44,.84,16)
text('Para o Dr. Fabiano de Salles Junior',.7,5.27,5,.4,14,{color:gold})
text(c.autor+'   /   Desenvolvedor de Sistemas',.7,6,5,.35,12)
laptop(5.95,1.94,6.46)
start('Oportunidade',false)
title('Uma presença digital à altura da sua atuação.',.68,1.14,12,1,34)
list(['Reunir dados profissionais em um só lugar.','Facilitar a localização em Cachoeira Paulista.','Apresentar o escritório e o advogado.','Dar acesso direto aos canais de atendimento.','Preparar a página para pesquisas locais.'],.7,2.6,5.7,.74,15)
img(2,6.6,2.76,6)
start('Identidade visual')
img(9,1.37,1.53,3.3);img(10,1.29,5,3.46)
title('A assinatura De Salles',5.65,1.37,7,.94,33)
text('O entrelaçamento de D e S identifica a marca mesmo no espaço reduzido do celular.',5.68,2.46,6.27,1,17)
;[mid,'245248','C6A66B',gold,paper].forEach((v,i)=>{box(5.69+i*1.33,3.92,1.22,.62,v);text('#'+v,5.69+i*1.33,4.61,1.24,.28,10)})
text('Cormorant Garamond e Playfair Display nos títulos.\nInter e Manrope nos textos e na navegação.',5.68,5.37,6.76,.9,15)
start('Página inicial',false)
title('O primeiro\ncontato',.69,1.94,3.95,1.65,34)
text('O título apresenta a área de atuação. Dois caminhos levam ao perfil do escritório e ao contato.',.71,3.82,3.45,1.92,16)
laptop(4.85,1.44,7.46)
start('Experiência no celular')
title('Três caminhos\nno celular',.68,1.96,4.38,1.56,32)
text('A página se adapta à leitura vertical, do primeiro acesso à consulta dos canais de atendimento.',.7,3.92,3.6,1.74,16)
;[1,7,8].forEach((im,i)=>{let x=4.85+i*2.73;phone(im,x,1.38,2.1);text(['Início','Atuação','Contato'][i],x,6.15,2.1,.43,13,{align:'center',color:gold})})
start('Funcionalidades',false)
title('O que o visitante encontra',.67,1.2,12,.8,34)
img(3,.68,2.42,6.58)
list(['Perfil profissional do advogado','Temas de Direito do Trabalho','WhatsApp com ativação após aprovação','Endereço e link de localização','Perguntas frequentes expansíveis','Layout responsivo'],7.62,2.15,5.04,.67,15)
start('Benefícios esperados')
title('Uma referência para o escritório',.68,1.24,12,.9,34)
list(['Informações organizadas por assunto','Identidade digital própria','Acesso simples pelo celular','Conteúdo disponível 24 horas por dia','Comunicação institucional consistente'],.68,2.53,5.55,.72,15)
img(5,6.43,2.61,6.18)
if(full){
 start('Investimento',false)
 title('Site institucional personalizado',.68,1.13,12,.84,33)
 box(.68,2.28,4.43,3.99,green)
 text(c.valor,1.02,2.57,3.84,.89,35,{fontFace:'Georgia',color:gold})
 text('50% na contratação\n50% na entrega',1.05,3.69,3.72,.8,17,{color:paper})
 text('Manutenção opcional\n'+c.mensal+' mensais',1.05,4.98,3.67,.79,15,{color:gold})
 list(['Desenvolvimento front-end e identidade visual conceitual','Layout responsivo para computador e celular','Integração com WhatsApp e Google Maps','SEO técnico inicial e publicação','Duas rodadas de ajustes'],5.53,2.15,7.14,.58,14)
 text('Domínio e hospedagem cobrados separadamente.',5.54,5.22,7,.4,14,{bold:true})
 text('Backend, painel administrativo, blog dinâmico, agendamento e outras funcionalidades exigem orçamento complementar.',5.54,5.8,7,.73,13)
}
start('Cronograma',false)
title('Da personalização à publicação',.68,1.24,12,.87,34)
text('Prazo estimado de '+c.prazo+' após o recebimento das informações necessárias.',.71,2.43,11.85,.71,18)
box(.7,4.05,11.84,.02,'C6A66B')
;[['Dia 1','Levantamento de informações'],['Dia 2','Personalização'],['Dias 3 e 4','Desenvolvimento'],['Dias 5 e 6','Revisão e testes'],['Dia 7','Aprovação e publicação']].forEach(([d,t],i)=>{let x=.7+2.4*i;box(x,3.97,.16,.16,green);text(d,x,4.42,2.25,.47,15,{color:accent,bold:true});text(t,x,5.03,2.26,.84,15)})
start('Próximos passos')
title('Conheça a proposta desenvolvida para o seu escritório.',.68,1.48,5.14,2.55,30)
text('Dr. Fabiano, podemos revisar juntos os textos, a identidade e os dados de atendimento.',.7,4.2,4.78,1.05,15)
text(c.autor+'  /  Desenvolvedor de Sistemas',.7,5.65,5.08,.44,14,{color:gold})
text([c.telefoneAutor,c.emailAutor].filter(Boolean).join('   |   '),.7,6.19,5.31,.35,12)
laptop(6.31,1.88,6.05);phone(1,10.87,3.17,1.45)
await ppt.writeFile({fileName:'apresentacao/'+(full?'Proposta_Comercial':'Apresentacao')+'_De_Salles.pptx'})
}
