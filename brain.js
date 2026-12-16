function createSchool(desk,change,read){
const home=document.createElement('div'),nav=document.createElement('div'),lab=document.createElement('div')
home.id='organHome';nav.id='organBar';lab.id='organLab'
$('innerAcademy').append(home,lab)
document.querySelector('.aNav').after(nav)
const organNames=['Heart','Brain','Brain','Heart','Lung','Kidney','Kidney','Digestive tract','Liver','Gallbladder','Pancreas','Spleen','Lymph nodes','Pituitary','Thyroid','Adrenal gland','Eye','Cochlea','Salivary gland','Long bone','Skin','Uterus','Testis','Knee joint','Lacrimal system','Thymus','Bladder','Stomach','Bladder']
const groups={brain:[1,2],beat:[0,3],lung:[4]}
const cards=[['brain',1,'Brain','Regions, nerve signals and stroke'],['lung',4,'Lung','Breathing, gas exchange and disease'],['beat',3,'Heart','Cardiac cycle, valves and coronary flow']]
for(const [k,d] of Object.entries(abdomen.labs))cards.push([k,d.tabs[0][1],d.name,d.caption])
const B=(id,s)=>'<button id="'+id+'">'+s+'</button>'
home.innerHTML='<div class="caps">Medical Media　 /　 Anatomy Academy</div><h1>Choose an organ</h1><p>Explore a model, study a process or take the submarine inside and around each organ.</p><div id="threeOrg">'+cards.map(([key,n,name,txt])=>'<button id="open'+key+'" class="oCard"><img alt="" src="'+(abdomen.labs[key]?.image||medicalPlates[n===1?0:n===3?1:2])+'"><b>'+name+' <span>↗</span></b><em>'+txt+'</em></button>').join('')+'</div><div id="shortcuts">'+B('allSub','Submarine atlas · All 29 routes')+'<div id="continueNew"></div></div>'
visuals.home(home);$('mapShelf').hidden=true;$('jumpMaps').remove()
cards.forEach(([k])=>$('open'+k).onclick=()=>change(k))
$('allSub').onclick=()=>routes(true)
const info=['Heart chambers and great vessels','Cerebral hemispheres, cerebellum and brainstem','Ventricular system shown in the context of the brain','Coronary vessels on the heart surface','Trachea, main bronchi and diaphragm','Renal hilum, vessels and ureter','Kidney overview · Nephron and bladder in the inside route','Stomach, small bowel and colon','Liver and gallbladder','Gallbladder beneath the liver','Pancreas and main duct','Spleen and hilar vessel','Lymph nodes and collecting vessels','Pituitary lobes and stalk','Thyroid lobes and isthmus','Adrenal gland above the kidney','Eyeball, iris and optic nerve','Spiral cochlear canal','Glandular lobules and duct','Long bone with marrow','Skin block and sweat duct','Uterus, uterine tubes and ovaries','Testis and associated duct','Knee joint and patella','Eye, lacrimal gland and drainage duct','Two lobes of the thymus','Bladder, ureters and urethra','Gastric body, fundus and pyloric outlet','Bladder with paired ureters and outlet']
let orbitTopic=0,wide=false
let section='home',route=1,mode=0,region=0,signal=0,artery=1,stroke=0,phase=.05,active=false,play=true,rate=1,yaw=-1.57,tilt=.05,grab,frameId,last,viewer,dirty=true
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const subBar=document.createElement('div');subBar.id='subWays';subBar.innerHTML=B('subAround','Travel around')+B('subAll','All organs')
$('top').append(subBar)
window.updateOrganShortcut=()=>{
let brain=selected===1||selected===2,lung=selected===4
const k=selected===7&&station()===2?'stomach':abdomen.key(selected)
$('cardio').hidden=selected>4&&!k
$('cardio').querySelector('svg').style.display=brain||lung||k?'none':''
$('cardio').lastChild.textContent=k?abdomen.labs[k].name+' Lab':brain?'Brain Lab':lung?'Lung Lab':'Heart Lab'
$('cardio').onclick=()=>k?change(k):brain||lung?change(brain?'brain':'lung'):change('beat')}
window.updateOrganShortcut()
$('subAround').onclick=()=>around(selected)
$('subAll').onclick=()=>routes(true)
function diveStart(n){return [n,({0:1,1:1,4:3})[n]??0]}
function enterInside(){
 if(section==='orbit'){

 const tabs=abdomen.labs[abdomen.key(route)]?.tabs
 const choice=tabs?.[orbitTopic]?.[1]===route?tabs[orbitTopic]:tabs?.find(t=>t[1]===route)
 return change('sub',choice?choice.slice(1,3):diveStart(route))
 }
 if(section==='brain')return change('sub',diveStart(mode===2?1:2))
 if(section==='lung'){
 const i=['lv0','lv1','lv2'].findIndex(id=>$(id)?.getAttribute('aria-pressed')==='true')
 return change('sub',[4,i===2?journeys[4].rows.length-1:i===1?4:3])
 }
 if(section==='beat')return change('sub',diveStart(0))
 routes(true)
}
function around(n){route=n;change('orbit'+n)}
function routes(all=false){
const list=all?journeys.map((_,i)=>i):groups[section]||[route]
show('<div class="caps">Submarine　 /　 '+(all?'29 routes':organNames[list[0]])+'</div><h2>Choose a journey</h2><p>Inside follows the named pathway. Around circles a teaching model. Changing views repositions the submarine.</p>'+list.map(i=>'<div class="routePair"><strong>'+journeys[i].name+'</strong><div>'+B('inR'+i,'Dive inside')+B('outR'+i,'Travel around')+'</div></div>').join(''))
for(let i of list){
$('inR'+i).onclick=()=>change('sub',[i,0])
$('outR'+i).onclick=()=>around(i)}}
lab.innerHTML='<div id="neuroGrid"><div id="nScene"><div id="nStage"><canvas id="n3d" aria-label="Rotatable teaching model"></canvas><img id="nStill" alt="Schematic organ view"><div id="nDiagram"></div></div><div id="nControls"></div></div><div id="nInfo"></div></div>'
const regions=[
['Frontal lobe','Planning, voluntary movement and aspects of language.','The precentral gyrus lies just in front of the central sulcus and contains primary motor cortex.'],
['Parietal lobe','Body sensation and spatial attention.','Primary somatosensory cortex sits behind the central sulcus. Other parietal areas combine sensory information.'],
['Temporal lobe','Hearing, memory and language networks.','Auditory cortex lies in the superior temporal region. Deeper medial structures include the hippocampus.'],
['Occipital lobe','Processing visual information.','Primary visual cortex lies mostly on the medial surface, around the calcarine sulcus.'],
['Cerebellum','Coordination, timing and motor learning.','Look beneath the back of the cerebrum. Injury here can affect balance and movement accuracy.'],
['Brainstem','Connections to the spinal cord and control of vital functions.','The midbrain, pons and medulla form the brainstem. Respiratory control involves networks in the pons and medulla.']]
const signalSteps=[
['Impulse arrives','An action potential travels along the axon. At the terminal, depolarisation opens voltage-gated calcium channels.'],
['Calcium enters','Calcium ions enter the presynaptic terminal. Rising intracellular calcium promotes fusion of synaptic vesicles with the membrane.'],
['Transmitter is released','A vesicle releases neurotransmitter into the synaptic cleft. Molecules diffuse across the gap.'],
['Receptors respond','Binding changes the receiving cell’s activity. Glutamate usually promotes excitation. GABA usually inhibits mature CNS neurons. The effect depends on the receptor.']]
const areas=[
['ACA','Anterior cerebral artery','Medial frontal and parietal cortex. Leg weakness on the opposite side can be prominent.'],
['MCA','Middle cerebral artery','Much of the lateral hemisphere. Affected functions can include opposite face and arm movement, language or spatial attention.'],
['PCA','Posterior cerebral artery','Occipital and inferior temporal regions. Injury may cause loss of the same visual field in both eyes.']]
const cases=[
['Normal flow','Blood carries oxygen and nutrients to brain tissue. Follow the highlighted arterial branch.'],
['Ischaemic stroke','A blockage reduces downstream blood supply. The extent of injury also depends on time and alternative blood flow.'],
['Haemorrhagic stroke','A ruptured vessel releases blood into surrounding tissue. Bleeding can damage tissue and increase local pressure.']]
function brainPage(){
$('nControls').hidden=false
let orbit=section==='orbit',anatomy=!orbit&&mode===0,three=orbit||anatomy
$('n3d').hidden=!three||!viewer;$('nStill').hidden=!three||!!viewer;$('nDiagram').hidden=three
$('nControls').innerHTML=(anatomy?'<span>Drag to rotate</span>'+B('nReset','Reset view'):B('nPlay',play?'Pause':'Play')+'<input type="range" id="nSeek" min="0" max="1000" aria-label="Animation position">'+B('nRate',rate===1?'Slow':'¼ speed'))
if(anatomy)$('nReset').onclick=()=>{yaw=-1.57;tilt=.05;dirty=true}
else{
$('nPlay').onclick=()=>{play=!play;$('nPlay').textContent=play?'Pause':'Play'}
$('nSeek').oninput=e=>{play=false;phase=+e.target.value/1000;$('nPlay').textContent='Play';dirty=true}
$('nRate').onclick=()=>{rate=rate===1?.25:1;$('nRate').textContent=rate===1?'Slow':'¼ speed'}}
const row=(arr,v,id)=>'<div class="nb">'+arr.map((x,i)=>'<button id="'+id+i+'" aria-pressed="'+(i===v)+'">'+x+'</button>').join('')+'</div>'
let html=''
if(orbit){
html='<div class="caps">Submarine　 /　 Outside</div><h2>'+organNames[route]+'</h2><p>'+journeys[route].name+'</p><p id="angleName"></p>'+row(['Front','Left','Back','Right'],-1,'side')+'<p>'+info[route]+'.</p><small>Virtual orbit · Isolated schematic model</small><p>'+(viewer?B('wideView',wide?'Follow submarine':'Watch full orbit'):'')+'</p>'+B('switchIn','Dive inside →')+B('chooseAny','Change organ')
}else if(anatomy){
let a=regions[region]
html='<div class="caps">Brain Lab　 /　 Regional anatomy</div><h2>'+a[0]+'</h2>'+row(regions.map(r=>r[0]),region,'reg')+'<p><strong>'+a[1]+'</strong></p><p>'+a[2]+'</p><small>Selected region in colour · Boundaries are approximate</small>'
}else if(mode===1){
$('nDiagram').innerHTML=synapse()
html='<div class="caps">Chemical synapse　 /　 Slow motion</div><h2 id="neuroName"></h2>'+row(['1 · Impulse','2 · Calcium','3 · Release','4 · Binding'],-1,'stepN')+'<p id="neuroDesc"></p><small>Mint dots · Calcium　 Gold dots · Transmitter</small>'
}else{
$('nDiagram').innerHTML=vascular()
html='<div class="caps">Cerebral circulation</div><h2>'+areas[artery][1]+'</h2>'+row(areas.map(a=>a[0]),artery,'art')+'<p>'+areas[artery][2]+'</p>'+row(['Normal','Ischaemic','Haemorrhagic'],stroke,'stroke')+'<p>'+cases[stroke][1]+'</p><small>Possible findings vary. Suspected stroke needs immediate emergency help.</small>'}
$('nInfo').innerHTML=html+B('nQuiz','Quiz me · Place labels →')
visuals.brain(orbit,mode,region,stroke,artery)
$('nQuiz').onclick=()=>anatomyQuiz.start(orbit?route:mode===1?'synapse':mode===2?'cerebral':1)
function bind(k,n,fn){for(let i=0;i<n;i++)if($(k+i))$(k+i).onclick=()=>fn(i)}
bind('side',4,i=>{phase=i/4;play=false;$('nPlay').textContent='Play';dirty=true})
bind('reg',6,i=>{region=i;brainPage()})
bind('stepN',4,i=>{phase=(i+.52)/4;play=false;$('nPlay').textContent='Play';dirty=true})
bind('art',3,i=>{artery=i;brainPage()})
bind('stroke',3,i=>{stroke=i;brainPage()})
if($('wideView'))$('wideView').onclick=()=>{wide=!wide;dirty=true;$('wideView').textContent=wide?'Follow submarine':'Watch full orbit'}
if(orbit){$('switchIn').onclick=enterInside;$('chooseAny').onclick=()=>routes(true)}
dirty=true;signal=-1
}
function synapse(){return `<svg viewBox="0 0 500 410" role="img" aria-label="Animated chemical synapse with presynaptic terminal above and receptors beneath">
<defs><linearGradient id="axon" x2="0" y2="1"><stop stop-color="#193950"/><stop offset="1" stop-color="#286569"/></linearGradient></defs>
<path fill="url(#axon)" stroke="#76ddd1" stroke-width="4" d="M13 46H233Q258 46 277 79C330 92 416 154 401 219Q385 256 264 244Q124 257 108 212Q103 150 208 91H13"/>
<g fill="#e2f0fa" font-size="15"><text x="15" y="30">Axon</text><text x="288" y="53">Presynaptic terminal</text><text x="8" y="280">Synaptic cleft</text><text x="165" y="387">Postsynaptic cell</text><text x="5" y="168">Ca²⁺</text><text x="364" y="356">Receptors</text></g>
<path d="M28 402V330Q250 304 472 330V402" fill="#443b67" stroke="#c0a3ff" stroke-width="4"/>
<g fill="#bc97ff">${[192,237,282,327].map(x=>'<path transform="translate('+x+' 316)" d="M-14 -16L-6 -16Q0 1 6 -16H14L8 21H-8Z"/>').join('')}</g>
<g fill="#375061" stroke="#7ae3d7" stroke-width="2">${[[213,151],[307,155],[348,200],[176,200]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="20"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="#ffcd79"/>').join('')}</g>
<circle id="impulse" r="10" fill="#fff898"/><circle id="ves" cx="257" r="24" fill="#315065" stroke="#fae8af" stroke-width="3"/>
<g id="ca" fill="#73ffe1">${'<circle r="5"/>'.repeat(6)}</g><g id="trans" fill="#ffca65">${'<circle r="5"/>'.repeat(12)}</g></svg>`}
function vascular(){return `<svg viewBox="0 0 500 420" role="img" aria-label="Selected cerebral artery and enlarged vessel segment">
<g fill="#30425d" stroke="#8b97b2" stroke-width="2"><path d="M56 153Q24 75 105 41Q189 -6 266 26Q405 25 445 132Q481 212 365 219L271 208L193 240Q83 231 93 178Z"/>
<path d="M303 213Q415 191 397 241Q348 282 295 243L277 277L256 272L242 208Z"/></g>
${['M190 247Q194 175 169 111T176 44L239 37','M190 247L196 160Q282 157 316 84M253 151L247 78M281 132L352 154','M268 264L282 193Q352 178 420 180M372 184L406 145'].map((d,i)=>'<path d="'+d+'" stroke="'+(artery===i?'#ff9c82':'#7d5a66')+'" fill="none" stroke-width="8" stroke-linecap="round"/>').join('')}
<text x="14" y="305" font-size="15" fill="#bdceda">Enlarged segment · ${cases[stroke][0]}</text>
<rect x="12" y="320" width="476" height="60" rx="21" fill="#60263d" stroke="#ef8886" stroke-width="4"/>
<g fill="#ff9486" id="bloodDots">${'<ellipse rx="10" ry="6"/>'.repeat(12)}</g>
${stroke===1?'<path d="M228 322Q203 347 232 378H276Q294 350 268 322Z" fill="#e3a659"/>':stroke===2?'<path stroke="#0d1e2e" stroke-width="6" d="M228 380H269"/><ellipse id="leak" cx="250" cy="394" rx="40" ry="15" fill="#be435c"/>':''}</svg>`}
function progress(){
visuals.pulse(phase)
if($('nSeek'))$('nSeek').value=phase*1000
if(section==='orbit'||mode===0){
let isOrbit=section==='orbit',r=isOrbit?route:1,j=Math.round(phase*4)%4
if(viewer)viewer(r,isOrbit?-phase*Math.PI*2:yaw,isOrbit?.13+.09*Math.sin(phase*12.566):tilt,isOrbit,isOrbit?-1:region,1,isOrbit&&wide)
else $('nStill').src=surfaceImages[r===27?7:r===28?26:r][isOrbit?(4-j)%4+1:0]
if(isOrbit){
let side=['Front','Patient’s left','Back','Patient’s right'][j]
$('angleName').textContent=viewer?side+' · '+Math.round(phase*360)+'°':side+' · Still view'}
else if(!viewer)$('nControls').textContent='Still view · Labels available below'
return}
if(mode===1){
let k=Math.min(3,Math.floor(phase*4)),u=phase*4-k
if(signal!==k){signal=k;$('neuroName').textContent=signalSteps[k][0];$('neuroDesc').textContent=signalSteps[k][1]
signalSteps.forEach((_,i)=>$('stepN'+i).setAttribute('aria-pressed',k===i))}
function pos(el,x,y,o){el.setAttribute('cx',x);el.setAttribute('cy',y);el.setAttribute('opacity',o)}
pos($('impulse'),24+221*u,69+60*u**5,k===0?1:0)
pos($('ves'),257,k<1?172:k===1?172+48*u:220,k<2?1:k===2?1-u:0)
Array.from($('ca').children).forEach((el,i)=>pos(el,59+144*u,184+8*Math.sin(i*4)+16*u,k===1?1:0))
Array.from($('trans').children).forEach((el,i)=>{
let y=k<1?172:k===1?172+48*u:220,a=k<2?0:k===2?u:1
pos(el,257+(i%4-1.5)*(7+38*a),y+(i%3-1)*8+83*a,k===3?1-.7*u:1)})
}else{
Array.from($('bloodDots').children).forEach((el,i)=>{
let x=(phase*3+i/12)%1
el.setAttribute('cx',24+x*(stroke===1?182:449));el.setAttribute('cy',stroke===2&&i%2&&x>.48?Math.min(393,350+(x-.48)*495):349+12*Math.sin(i*2))
if(stroke===2&&i%2&&x>.48)el.setAttribute('cx',240+16*Math.sin(i))})
if($('leak'))$('leak').setAttribute('rx',23+41*phase)
}}
function frame(now){
if(!active)return
if(!panel.open&&!document.hidden&&(dirty||play)){
 if(play)phase=(phase+Math.min(100,now-(last||now))*rate/(section==='orbit'?26000:mode===1?9500:4700))%1
 progress();dirty=false}
last=now;frameId=requestAnimationFrame(frame)}
const canvas=$('n3d')
canvas.onpointerdown=e=>{grab=[e.clientX,e.clientY,yaw,tilt,phase];canvas.setPointerCapture(e.pointerId)}
canvas.onlostpointercapture=()=>grab=null
canvas.onpointermove=e=>{if(!grab)return
if(section==='orbit'){phase=((grab[4]+(e.clientX-grab[0])/670)%1+1)%1;play=false;$('nPlay').textContent='Play'}
else{yaw=grab[2]+(e.clientX-grab[0])*.012;tilt=Math.max(-1.35,Math.min(1.35,grab[3]+(e.clientY-grab[1])*.012))}dirty=true}
window.addEventListener('resize',()=>dirty=true)
function select(i){mode=i;phase=0;play=i!==0&&!reduced;brainPage()
for(let j=0;j<3;j++)$('nt'+j).setAttribute('aria-pressed',j===i)}
function stop(){studies.leave();abdomen.leave();active=false;cancelAnimationFrame(frameId);nav.hidden=lab.hidden=home.hidden=true}
function enter(dest,tab){
section=dest.startsWith('orbit')?'orbit':dest
if(studies.routes(section)&&section!=='organs')return studies.enter(section,change,tab)
if(section==='organs'){
home.hidden=false
let prior=read(),link=abdomen.labs[prior]?.name?abdomen.labs[prior].name+' Lab':Array.isArray(prior)?journeys[prior[0]]?.rows?.[prior[1]]?.[0]:({brain:'Brain Lab',lung:'Lung Lab',beat:'Heart Lab',heart:'Coronary case',review:'Review',liver:'Liver Lab',kidneys:'Kidneys Lab',digestive:'Digestive Tract Lab'})[prior]
$('continueNew').innerHTML=link?B('resumeStudy','Continue · '+link+' →'):''
if(link)$('resumeStudy').onclick=()=>Array.isArray(prior)?change('sub',prior):change(prior)
return}
nav.hidden=false
if(Object.hasOwn(abdomen.labs,dest))return abdomen.enter(dest,nav,change,tab)
if(section==='orbit'){route=+dest.slice(5);orbitTopic=tab;nav.dataset.topic=tab}
let title=({brain:'Brain Lab',lung:'Lung Lab',beat:'Heart Lab',orbit:'Outside tour'})[section]
nav.innerHTML='<strong>'+title+'</strong><div id="organSteps"></div><div id="subBtns">'+(section==='orbit'?'':B('anatomyDetail','Detailed view'))+B('goIn','Dive inside')+B('goOut',section==='orbit'?'All organs':'Travel around')+'</div>'
if($('anatomyDetail'))$('anatomyDetail').onclick=()=>section==='beat'&&$('aStageArt')?anatomyQuiz.start('chambers',0,true):section==='brain'&&mode?anatomyQuiz.start(mode===1?'synapse':'cerebral',0,true):anatomyQuiz.start(({brain:1,lung:4,beat:3})[section],0,true)
$('goIn').onclick=enterInside
$('goOut').onclick=()=>section==='orbit'?routes(true):around(({brain:mode===2?1:2,lung:4,beat:3})[section])
let tabs=({brain:['Regions','Nerve signals','Blood flow & stroke'],beat:['Coronary disease','Patient case','Quiz me'],lung:['Asthma','Emphysema','Pneumonia'],orbit:['Brain','Lung','Heart','Liver','Kidneys','Digestive tract']})[section]
$('organSteps').innerHTML=tabs.map((s,i)=>B('nt'+i,s)).join('')
tabs.forEach((_,i)=>$('nt'+i).onclick=()=>{
if(section==='brain')select(i)
if(section==='lung')$('dx'+(i+1)).click()
if(section==='beat'){if(i===2)return anatomyQuiz.start(3);change('heart');if(i===1)heart.page(1)}
if(section==='orbit')around([1,4,3,8,5,7][i])})
if(section==='orbit'){
 const picker=document.createElement('select');picker.id='orbitPicker';picker.setAttribute('aria-label','Choose an outside tour')
 picker.innerHTML=journeys.map((a,j)=>'<option value="'+j+'">'+a.name+'</option>').join('')
 picker.value=String(route);picker.onchange=()=>around(+picker.value);$('organSteps').replaceChildren(picker)
}
if(!['orbit','brain'].includes(section))return
lab.hidden=false
if(viewer===undefined)try{viewer=tourViewer(canvas)}catch{viewer=null}
last=0;active=true;rate=1
if(section==='orbit'){wide=false;phase=0;play=!reduced;brainPage()}else select(0)
frameId=requestAnimationFrame(frame)}
function notes(){
show('<div class="caps">Medical Media · Study guide</div><h2>Exploring the models</h2><p>Dive inside follows a selected anatomical pathway. Travel around uses a virtual chase camera for one full turn. The vessels, chambers and tissues are simplified. The external views show isolated examples, sometimes a representative structure from a longer pathway. There is no physical connection across tissue barriers. With graphics acceleration disabled, the exterior tour uses four still angles.</p><p>In Brain Lab, drag the brain and select a region. Cortical folds, boundaries and vascular paths are schematic. The synapse is enlarged and slowed. Stroke examples illustrate mechanisms and cannot diagnose a person. This material awaits clinical review.</p><h3>Reading</h3>'+[
['NINDS · Brain basics','https://www.ninds.nih.gov/health-information/public-education/brain-basics'],
['Cerebral cortex','https://www.ncbi.nlm.nih.gov/books/NBK537247/'],
['Chemical synapses','https://www.ncbi.nlm.nih.gov/books/NBK11009/'],
['Major neurotransmitters','https://www.ncbi.nlm.nih.gov/books/NBK613069/table/ch9nsa.T.major_neurotransmitters/'],
['Cerebral blood supply','https://www.ncbi.nlm.nih.gov/books/NBK532297/'],
['Stroke imaging','https://www.ncbi.nlm.nih.gov/books/NBK546635/'],
['CDC · Stroke','https://www.cdc.gov/stroke/about/']].map(([t,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+t+' ↗</a>').join(''))}
stop();return {enter,stop,notes}
}
