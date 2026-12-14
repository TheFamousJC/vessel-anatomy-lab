function diagram(i){
const cyan='#79f4df',blue='#8ed7ff',red='#ff9e8b',grey='#8cabbc',white='#f3f9fc'
let art='',name='',hint=''
function text(x,y,t,c=white,size=12,align='start'){art+='<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-size="'+size+'" fill="'+c+'">'+t+'</text>'}
function line(d,c=grey,w=1){art+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'}
function box(x,y,w,h,c,r=4){art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
function ellipse(x,y,w,h,c){art+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'}
if([1,2,3,4,8,9,10,11].includes(i)){
let left=i>4,atrium=left?'LA':'RA',vent=left?'LV':'RV',out=left?'Aorta':'Pulmonary artery'
name=(left?'Left':'Right')+' heart · valve timing'
let phases=['Filling','IVC','Ejection','IVR'],x=[126,209,249,334,380]
for(let j=0;j<4;j++){let centre=(x[j]+x[j+1])/2
box(x[j],33,x[j+1]-x[j]-2,126,[0,3].includes(j)?'#142f3e':'#1d3745');text(centre,24,phases[j],white,11,'middle')
for(let k=0;k<2;k++){let cy=58+42*k,o=k===0?j===0:j===2
box(x[j]+3,cy-14,x[j+1]-x[j]-8,28,o?'#16524e':'#293844',4);text(centre,cy+4,o?'Open':j%2?'×':'Closed',o?cyan:'#b9c6d0',11,'middle')}
text(centre,144,[atrium+' > '+vent,'↑',vent+' > '+(left?'Ao':'PA'),'↓'][j],red,12,'middle')}
text(12,62,left?'Mitral':'Tricuspid');text(12,104,left?'Aortic':'Pulmonary');text(12,144,'Pressure')
text(12,181,'IVC  Isovolumetric contraction',grey);text(12,199,'IVR  Isovolumetric relaxation',grey)
text(378,181,'×  Closed',white,11,'end');text(378,199,left?'Ao  Aorta':'PA  Pulmonary artery',white,11,'end')
hint='Arrows show '+vent+' pressure change while both valves are closed. The sequence runs left to right. Phase widths are illustrative.'
}else if(i===6||i===15){
let lung=i===6
name=lung?'Air–blood barrier':'Muscle gas exchange'
box(12,13,366,175,'#481625',13)
for(let x of [48,172,291,344]){ellipse(x,156,23,13,'#f04747');ellipse(x,156,13,6,'#a42a3a')}
box(12,13,366,79,lung?'#234154':'#653445',11)
if(!lung)for(let j=18;j<370;j+=12)line('M'+j+' 20v64','#874152',5)
box(12,89,366,12,'#f4cca6',0);box(12,101,366,7,'#b7a2d5',0);box(12,108,366,15,'#cc7272',0)
for(let x of [50,209,332])ellipse(x,115,15,5,'#672b55')
for(let x of [32,167,351])ellipse(x,95,12,3,'#984269')
text(25,36,lung?'Alveolar air':'Muscle fibre',white,14);text(25,182,'Blood',white,13)
for(let k=0;k<2;k++){let x=109+k*135,down=lung===(k===0),y=down?140:64,c=k?white:cyan
line('M'+x+' 62V142','#0a2334',6);line('M'+x+' 62V142',c,3)
line('M'+(x-6)+' '+(y+(down?-7:7))+'L'+x+' '+y+' '+(x+6)+' '+(y+(down?-7:7)),c,3)
text(x,down?52:161,k?'CO₂':'O₂',c,15,'middle')}
text(10,207,'1', '#f4cca6',14);text(24,207,lung?'Type I cell':'Interstitium',white,11)
text(124,207,'2','#b7a2d5',14);text(139,207,'Basal lamina',white,11);text(246,207,'3','#eb9494',14);text(262,207,'Endothelium',white,11)
hint='Read layers 1–3 from top to bottom. Arrows indicate net diffusion along partial pressure gradients.'
}else{
let vein=[0,7,16,17].includes(i),small=i===16
name=small?'Postcapillary venule · section':(vein?'Vein':'Artery')+' · wall section'
let radius=vein?56:34
ellipse(101,107,87,87,'#815460')
for(let j=0;j<80;j++){
let a=j*Math.PI/40,x=101+79*Math.cos(a),y=107+79*Math.sin(a);ellipse(x,y,1.6,1.6,'#d59b9e')}
if(!small){ellipse(101,107,vein?67:73,vein?67:73,'#d47169')
for(let r=radius+9;r<=70;r+=7)art+='<circle cx="101" cy="107" r="'+r+'" stroke="#943d56" stroke-width="2" fill="none"/>'}
ellipse(101,107,radius+5,radius+5,'#fed1ae')
ellipse(101,107,radius,radius,'#3c1422')
for(let n=0;n<14;n++){let a=n*6.283/14;ellipse(101+(radius+3)*Math.cos(a),107+(radius+3)*Math.sin(a),2,2,'#7c3852')}
for(let [x,y] of [[-12,11],[15,4],[-3,-14]]){ellipse(101+x,107+y,10,7,'#ff6363');ellipse(101+x,107+y,6,3,'#992539')}
let rows=small?[[169,66,'Surrounding tissue'],[157,110,'Endothelium'],[112,126,'Lumen']]:[[159,52,'Tunica adventitia'],[101+radius+9,85,'Tunica media'],[101+radius+3,110,'Tunica intima'],[113,126,'Lumen']]
rows.forEach(([x,y,l],j)=>{let Y=45+j*40;line('M'+x+' '+y+' L201 '+Y+'H218','#d1e2ef');ellipse(x,y,2,2,cyan);text(226,Y+4,l)})
hint=small?'The thinnest venules lack an organised muscular media. Pericytes lie outside the endothelium.':'The endothelial lining belongs to the intima. Relative layer thickness varies along the vessel tree.'
}
return '<h3>'+name+'</h3><svg style="display:block;width:100%;margin:12px 0;background:#071621;border-radius:12px" viewBox="0 0 390 219" role="img" aria-label="'+name+'">'+art+'</svg><p style="font-size:13px;color:#adc2cf">'+hint+'</p>'}
