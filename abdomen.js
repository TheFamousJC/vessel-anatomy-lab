// Coordinates are shared by the teaching plate, organ selector and label practical.
const abdomen=(()=>{
const tube=(d,w,c='#d65b61',h='#ffceb3')=>'<g fill="none" stroke-linejoin="round" stroke-linecap="round">'+[[w+3,'#32162c',.8],[w,c,1],[w*.68,h,.25],[w*.24,h,.55]].map(([a,b,o],i)=>'<path d="'+d+'" stroke="'+b+'" stroke-width="'+a+'" opacity="'+o+'" transform="translate('+(-i*w*.046)+' '+(-i*w*.06)+')"/>').join('')+'</g>'
const vein=(d,w)=>tube(d,w,'#4169b5','#9ce5ff'),bile=(d,w)=>tube(d,w,'#568b42','#d8ee89')
const shape=(d,id='flesh')=>'<path d="'+d+'" fill="url(#'+id+')" stroke="#ffc0a0" stroke-opacity=".45" stroke-width="2"/>'
const defs='<defs>'+[['flesh','#ffb192','#bc4753','#541f3a'],['liver','#eb927f','#9b4044','#411c32'],['sac','#d3e284','#78933a','#344728'],['gut','#ffdbb6','#e99075','#8a3447']].map(([id,a,b,c])=>'<radialGradient id="'+id+'" cx=".38" cy=".22" r=".82"><stop stop-color="'+a+'"/><stop offset=".59" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>').join('')+'</defs>'
const portal='M404 462 Q362 394 342 311 L326 250 Q288 215 197 187'
const duct='M204 365 Q186 315 249 305 L300 346 Q328 366 314 454'
const liver=vein('M312 55L310 312',43)+
 shape('M48 333 C17 194 71 81 206 76 Q283 72 345 104 C429 126 509 93 562 147 Q581 185 517 221 C477 253 402 259 371 304 Q339 344 288 313 C207 267 109 403 57 355Z','liver')+
 shape('M326 103 Q343 201 318 248 Q288 290 196 291 Q134 302 64 350 C122 363 212 313 247 321 Q335 363 386 296 Q424 255 509 224 C405 251 355 186 326 103Z','liver')+
 '<path d="M70 213 Q90 88 232 94 Q142 109 70 213M346 122 Q501 119 535 150 Q484 138 346 122" fill="#ffdbbe" opacity=".28"/>'+
 vein('M144 162 Q292 143 312 93 L312 51 M463 167 Q385 165 312 93 M310 174 L312 93',17)+
 vein(portal+' M326 250 Q358 205 447 191 M263 206L221 251',23)+
 tube('M464 396 Q415 333 365 305 L343 268 M343 268 Q296 244 184 234 M343 268 L432 218',13)+
 bile('M214 264L301 292 L300 346 M301 292L397 249',12)+bile(duct,15)+
 shape('M248 299 C216 300 155 318 181 376 C210 408 239 360 232 337 Q230 317 248 312Z','sac')
const kidneyFlow='M303 77L303 212 Q360 205 416 207'
const urine='M429 175 Q410 204 411 236 Q384 264 396 323 C420 395 375 433 312 456'
const kidney=vein('M271 71V373',34)+tube('M303 68V379',32)+
 tube('M303 373L260 438 M303 373L349 438',19)+
 tube('M303 207L162 228 M303 207L426 207',17)+
 vein('M272 235L163 255 M271 235L429 231',19)+
 tube('M178 256 C237 255 186 315 221 389 L287 461 M425 232 Q383 253 396 323 C420 395 375 433 312 456',14,'#d39661','#ffffbd')+
 ['M189 181 C239 94 105 65 62 162 C11 265 60 390 152 372 C228 354 217 284 171 268 C134 256 153 205 189 181Z','M414 157 C364 70 493 39 538 137 C590 241 539 366 449 349 C374 330 384 259 430 242 C462 228 446 184 414 157Z'].map(d=>shape(d)).join('')+
 shape('M423 141 Q405 82 473 98 C572 124 549 341 448 323 Q396 311 435 265 C489 227 467 166 423 141Z','gut')+
 [[455,127,439,166],[493,155,451,188],[510,210,463,208],[500,255,454,231],[460,291,438,249]].map(([x,y,a,b])=>'<path d="M'+(x-(y<165?18:0))+' '+(y-(y>=165?18:0))+' Q'+(x+25)+' '+y+' '+x+' '+(y+20)+' L'+a+' '+b+'Z" fill="#913646"/>').join('')+
 tube('M433 164L441 204 435 253 M463 207 L441 204 411 236',14,'#dfa566','#fff2c4')+
 shape('M409 213 L451 188 L440 249 L405 267Z','gut')+
 shape('M300 427 C211 414 245 502 299 497 C363 500 384 416 300 427Z')
const upper='M316 25 C307 100 318 116 358 131 Q444 165 363 181 Q303 182 258 157 Q213 134 208 197 Q210 240 288 242'
const bowel='M288 242 C433 226 444 293 336 279 S167 271 225 312 S430 298 398 349 S197 312 218 370 Q251 408 328 390 C399 385 366 434 300 425 Q215 423 141 389'
const colon='M141 407 Q126 372 128 232 Q127 180 182 199 C288 252 466 168 470 205 Q485 242 466 378 C462 472 282 413 302 493'
const digestive=tube(upper,33,'#c47771')+
 shape('M302 98 Q322 119 355 84 C459 24 490 203 385 213 Q331 224 269 177 L252 171 L260 139 C321 169 354 165 302 98Z','gut')+
 '<path d="M337 130 Q413 83 424 135 Q433 196 330 187 M350 145 Q397 108 402 143 Q406 176 356 171" stroke="#a24543" stroke-width="6" opacity=".52" fill="none"/>'+
 tube(bowel,31,'#c76954')+tube('M150 407Q177 458 128 467',11)+tube(colon,46,'#b26a71')+
 '<path d="'+colon+'" fill="none" stroke="#53273e" stroke-width="46" stroke-dasharray="3 25" opacity=".38"/><path d="'+colon+'" fill="none" stroke="#ffebc4" stroke-width="5" opacity=".52"/>'

const gutRef=['NIDDK · Digestion','https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works']
const labs={
 liver:{name:'Liver',caption:'Lobes, portal blood and bile flow',art:liver,orientation:'Anterior projection with vessels exposed',refs:[['Johns Hopkins · Liver anatomy','https://www.hopkinsmedicine.org/health/conditions-and-diseases/liver-anatomy-and-functions'],['Cleveland Clinic · Hepatic veins','https://my.clevelandclinic.org/health/body/hepatic-veins'],gutRef],
 parts:[[128,216,'Right lobe','The larger anatomical lobe occupies much of the right upper abdomen.'],[486,162,'Left lobe','Extends across the midline towards the stomach.'],[308,63,'Inferior vena cava','Receives hepatic venous blood behind the liver.'],[223,140,'Hepatic vein','Carries blood away from the liver towards the vena cava.'],[369,393,'Hepatic portal vein','Brings nutrient-rich blood from the gut to hepatic sinusoids.'],[412,338,'Hepatic artery','Provides oxygenated arterial blood.'],[205,353,'Gallbladder','Stores and concentrates bile made by hepatocytes.'],[302,308,'Common hepatic duct','Drains the liver and joins the cystic duct.'],[317,427,'Common bile duct','Conducts bile towards the duodenum.']],
 tabs:[['Portal blood',8,2,4,portal,'Follow portal blood into the liver. In sinusoids it mixes with arterial blood before draining through central veins and hepatic veins.'],['Venous return',8,4,3,'M144 162 Q292 143 312 93 L312 51','Trace the outflow from central veins to hepatic veins and the inferior vena cava. These vessels drain the liver directly into systemic circulation.'],['Bile flow',9,0,6,duct,'Hepatocytes produce bile. During gallbladder emptying, bile passes through the cystic duct into the common bile duct and reaches the duodenum.']]},
 kidneys:{name:'Kidneys',caption:'Renal blood flow, filtration and urine',art:kidney,orientation:'Anterior view · Left kidney in section',refs:[['NIDDK · How kidneys work','https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work'],['Cleveland Clinic · Renal cortex','https://my.clevelandclinic.org/health/body/23127-renal-cortex'],['Cleveland Clinic · Ureters','https://my.clevelandclinic.org/health/body/ureters']],
 parts:[[100,233,'Right kidney','Usually lies slightly lower than the left because of the liver.'],[303,94,'Abdominal aorta','Supplies the renal arteries.'],[367,207,'Left renal artery','Branches inside the kidney to supply glomerular capillaries.'],[319,235,'Left renal vein','Crosses anterior to the aorta to drain into the inferior vena cava.'],[530,149,'Renal cortex','Outer tissue containing renal corpuscles and convoluted tubules.'],[495,254,'Medullary pyramid','Contains tubular segments and collecting ducts that converge towards the papilla.'],[431,231,'Renal pelvis','Collects urine from the major calyces.'],[396,336,'Left ureter','Smooth muscle contractions propel urine to the bladder.'],[298,459,'Urinary bladder','A muscular reservoir that stores urine before voiding.']],
 tabs:[['Renal blood',5,0,2,kidneyFlow,'Blood reaches the glomerulus via the afferent arteriole. The efferent arteriole carries blood away to a second capillary bed.'],['Filtration',6,0,4,'','At the glomerulus, water and small solutes enter Bowman’s space. Blood cells and most proteins stay in the circulation. Dive inside to follow filtrate along a nephron.'],['Urine drainage',6,6,6,urine,'Collecting ducts drain at the papillae. Urine passes through minor and major calyces into the renal pelvis, then down the ureter to the bladder.']]},
 digestive:{name:'Digestive Tract',caption:'Transit, digestion and absorption',art:digestive,orientation:'Anterior view · Selected gastrointestinal segments',refs:[gutRef],
 parts:[[316,54,'Oesophagus','Peristalsis propels a swallowed bolus towards the stomach.'],[395,132,'Stomach','Acid, enzymes and muscular mixing turn food into chyme.'],[210,165,'Duodenum','Receives gastric contents, pancreatic secretions and bile.'],[322,320,'Small intestine','Most nutrient absorption occurs across the small intestinal mucosa.'],[139,402,'Caecum','Receives contents from the terminal ileum.'],[127,291,'Ascending colon','Travels up the right side of the abdomen.'],[313,217,'Transverse colon','Crosses from the hepatic flexure towards the splenic flexure.'],[472,296,'Descending colon','Runs down the left side of the abdomen.'],[384,433,'Sigmoid colon','Connects the descending colon to the rectum.'],[300,483,'Rectum','Stores stool before defecation.']],
 tabs:[['Upper tract',7,0,0,upper,'Start in the mouth. Swallowing moves the bolus into the oesophagus. The stomach mixes food with gastric secretions and releases chyme into the duodenum.'],['Small bowel',7,3,3,bowel,'Bile and pancreatic juice enter the duodenum. Villi increase the area for nutrient absorption. Many soluble nutrients enter portal blood, while most long-chain fats enter lymph.'],['Large bowel',7,6,4,colon,'Follow contents from the caecum towards the rectum. The colon absorbs water and electrolytes as stool forms.']]}
}
const key=n=>({5:'kidneys',6:'kidneys',7:'digestive',8:'liver',9:'gallbladder',10:'pancreas',11:'spleen',26:'bladder',27:'stomach',28:'bladder'})[n]
const svg=(lab,path='',id='quiz')=>('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520">'+defs+lab.art+(path?'<circle r="10" fill="#92ffe8" stroke="#0c2837" stroke-width="3"><animateMotion path="'+path+'" dur="5s" repeatCount="indefinite"/></circle>':'')+'</svg>').replace(/id="|url\(#/g,m=>m+id)
// Landmarks on the square illustrations use independent positions from the flow diagrams.
function illustrate(k,file,positions,more){
 const lab=labs[k]
 lab.image=file
 lab.landmarks=positions.map(([x,y],i)=>[x,y,...lab.parts[i].slice(2)]).concat(more)
}
illustrate('liver','plate3.png',[[151,190],[474,174],[364,64],[390,199],[306,409],[347,318],[143,421],[298,338],[284,473]],[
 [240,373,'Cystic duct','Connects the gallbladder to the common hepatic duct.']])
labs.liver.landmarks[3]=[390,199,'Falciform ligament','A peritoneal fold marking the boundary between the right and left anatomical lobes on the anterior surface.']
labs.liver.refs.push(['NCBI · Falciform ligament','https://www.ncbi.nlm.nih.gov/books/NBK539858/'],['Cleveland Clinic · Bile ducts','https://my.clevelandclinic.org/health/body/24523-bile-duct'])
illustrate('kidneys','plate4.png',[[104,193],[317,72],[355,162],[303,187],[528,106],[510,174],[439,181],[385,337],[289,515]],[
 [266,97,'Inferior vena cava','Receives the renal veins and carries blood towards the heart.'],
 [206,315,'Right ureter','Carries urine from the right renal pelvis towards the bladder.']])
illustrate('digestive','plate5.png',[[337,31],[407,95],[219,149],[330,346],[124,440],[116,293],[295,226],[472,300],[394,473],[287,549]],[
 [171,495,'Appendix','A narrow blind-ended structure attached to the caecum.']])
function references(lab){return lab.refs.map(([n,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+n+' ↗</a>').join(' · ')}
function plate(n){let lab=labs[key(n)];return [lab.name,lab.orientation+' · Patient right on your left',lab.landmarks,lab.image,600,600]}
extraLabs.register(labs)
const box=document.createElement('section')
box.id='abLab';box.hidden=true
function enter(k,nav,change,tab=0){
 const lab=labs[k]
 nav.after(box);box.hidden=false
 if(lab.extended)return extraLabs.enter(k,box,nav,change,tab)
 nav.innerHTML='<strong>'+lab.name+' Lab</strong><div id="organSteps">'+lab.tabs.map(([label],i)=>'<button id="nt'+i+'">'+label+'</button>').join('')+'</div><div id="subBtns"><button id="anatomyDetail">Detailed view</button><button id="goIn">Dive inside</button><button id="goOut">Travel around</button></div>'
 let flow=false,labels=true
 function render(i){
 let [title,r,s,focus,path,copy]=lab.tabs[i]
 lab.tabs.forEach((_,j)=>$('nt'+j).setAttribute('aria-pressed',i===j))
 const diagram=flow&&!path,parts=diagram?visuals.data.glomerulus[3]:lab.landmarks
 if(diagram)focus=3
 if(!diagram&&k==='liver'&&i===1)focus=2
 const art=flow?visuals.flow(k,i,lab):'<img src="'+lab.image+'" alt="'+lab.name+' · '+lab.orientation+'">'
 box.innerHTML='<div><div id="abFigure">'+art+parts.map(([x,y,name],j)=>'<button aria-label="'+name+'" style="left:'+x/6+'%;top:'+y/6+'%">'+(j+1)+'</button>').join('')+'</div><div id="abViews"><button id="abReal" aria-pressed="'+!flow+'">Anatomy</button><button id="abFlow" aria-pressed="'+flow+'">'+(path?'Flow view':'Glomerulus')+'</button><button id="abLabels"></button></div><div id="abKey">'+(diagram?'Renal corpuscle · Microscopic view':lab.orientation+' · Patient right on your left')+'<br>'+(flow?'Schematic path · Hidden segments projected · AI illustration':'AI illustration · Pending clinical review')+'</div></div><div id="abInfo"><div class="caps">'+lab.name+'　 /　 0'+(i+1)+'</div><h2>'+title+'</h2><p>'+copy+'</p><div id="abNames">'+parts.map(([,,name],j)=>'<button>'+(j+1)+'　'+name+'</button>').join('')+'</div><p id="abExplain" aria-live="polite"></p><div class="nb"><button id="nQuiz">Quiz me</button><button id="abStart">Dive · '+journeys[r].rows[s][0]+' →</button></div></div>'
 const pins=box.querySelectorAll('#abFigure button'),names=box.querySelectorAll('#abNames button')
 $('abReal').onclick=()=>{flow=false;render(i)}
 $('abFlow').onclick=()=>{flow=true;render(i)}
 function visibility(){pins.forEach(el=>el.hidden=!labels);$('abLabels').textContent=labels?'Hide labels':'Show labels'}
 $('abLabels').onclick=()=>{labels=!labels;visibility()};visibility()
 function select(j){parts.forEach((_,a)=>[pins[a],names[a]].forEach(el=>el.setAttribute('aria-pressed',j===a)))
 $('abExplain').innerHTML='<b>'+parts[j][2]+'</b> · '+parts[j][3]}
 pins.forEach((el,j)=>el.onclick=names[j].onclick=()=>select(j));select(focus)
 const fig=box.querySelector('svg')
 if(flow&&path){
 const pause=document.createElement('button');pause.id='abPause';$('abViews').append(pause)
 const play=on=>{if(on)fig.unpauseAnimations();else fig.pauseAnimations();pause.textContent=on?'Pause flow':'Play flow'}
 pause.onclick=()=>play(fig.animationsPaused());play(!matchMedia('(prefers-reduced-motion: reduce)').matches)}
 $('goIn').onclick=$('abStart').onclick=()=>change('sub',[r,s])
 $('goOut').onclick=()=>change('orbit'+r,null,false,i)
 $('anatomyDetail').onclick=()=>anatomyQuiz.start(diagram?'glomerulus':r,0,true)
 $('nQuiz').onclick=()=>anatomyQuiz.start(diagram?'glomerulus':r)
 }
 lab.tabs.forEach((_,i)=>$('nt'+i).onclick=()=>render(i))
 render(tab)
}
function notes(k){let lab=labs[k];show('<div class="caps">Medical Media · Sources</div><h2>'+lab.name+'</h2><p>AI illustrations and teaching diagrams simplify scale, depth and branching. The moving marker shows direction, not physiological speed. Each dive starts at a representative station. Pending clinical review.</p>'+references(lab))}
return {labs,key,plate,enter,notes,references,leave(){box.hidden=true;box.replaceChildren()}}
})()
