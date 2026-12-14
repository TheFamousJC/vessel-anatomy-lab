function createLungLab(desk,change){
const root=document.createElement('div')
root.id='lungLab';root.hidden=true
$('innerAcademy').appendChild(root)
const modes=['Breathing','Airway','Alveoli'],conditions=['Healthy','Asthma','Emphysema','Pneumonia']
const controls=(names,id)=>names.map((n,i)=>'<button id="'+id+i+'">'+n+'</button>').join('')
const landmarks=[['Trachea','Cartilage supports this airway as it carries air between the larynx and bronchi.'],['Carina','The ridge at the division of the trachea into the two main bronchi.'],['Right main bronchus','Usually shorter, wider and more vertical than the left main bronchus.'],['Left main bronchus','Passes under the aortic arch on the way into the left lung.'],['Right lung','The horizontal and oblique fissures separate three lobes.'],['Left lung','Two lobes share the left side of the chest with the heart.'],['Diaphragm','This sheet of muscle contracts and descends during inspiration.']]
let pin=6,pins=true
const entries=[
['Quiet breathing','During inspiration the diaphragm contracts and descends. The chest expands, alveolar pressure falls below atmospheric pressure and air flows in.','During quiet expiration the diaphragm relaxes. Elastic recoil reduces lung volume, raising alveolar pressure above atmospheric pressure and driving air out.'],
['Airway narrowing','Smooth muscle tightens around an inflamed airway. Swelling and mucus can narrow the lumen further. Compare the open space in each cross-section.','Narrow airways resist airflow. Emptying can take longer, especially during expiration. The extra narrowing in this example is exaggerated for visibility.'],
['Loss of elastic recoil','Destruction of the walls between alveoli leaves larger spaces and less surface for gas exchange. The enlarged space represents several merged air sacs.','Reduced recoil and less support for small airways can limit expiratory flow. Air may remain trapped. Compare the air spaces at the end of expiration.'],
['Alveolar filling','Inflammatory fluid can occupy air spaces. Even as the surrounding lung expands, fresh air may reach affected alveoli poorly.','Blood may continue to pass a poorly ventilated region. Oxygen uptake there can fall. The example shows one affected region, not the whole lung.']]
root.innerHTML=`<div class="lungHeading"><div><div class="caps">Respiratory physiology</div><h1>Lung Lab</h1></div><button id="respTest">Test yourself　↗</button></div>
<div id="lungGrid"><div id="lungVisual">
<div id="respTabs">${controls(modes,'lv')}</div>
<div id="respStage"><canvas id="breathCanvas" aria-label="Anterior view of both lungs and diaphragm. Drag to rotate."></canvas><div id="lungSlice"></div><div id="respPins">${landmarks.map(([n],i)=>'<button id="rp'+i+'" aria-label="'+n+'" title="'+n+'">'+(i+1)+'</button>').join('')}</div></div>
<div id="respTools"><button id="pinToggle">Labels</button><button id="airClear">Reveal airways</button><span>Drag to rotate</span><button id="airReset">Reset</button></div>
<div id="respLegend"></div></div>
<div id="respPanel">
<div id="respDx">${controls(conditions,'dx')}</div>
<div class="caps" id="respPhase"></div><h2 id="respTitle"></h2><p id="respCopy"></p>
<div id="respGraph"><div><b>Relative volume</b><span>One illustrative breath</span></div><svg viewBox="0 0 440 99" aria-label="Relative lung volume over a five-second breath"><path d="M0 8V90H440M176 8V90" fill="none" stroke="#345568"/><path d="M0 86C74 86 105 12 176 12S330 86 440 86" id="referenceWave" stroke="#859cb8" stroke-dasharray="4 4" fill="none"/><path id="breathWave" stroke="#82f4dd" fill="none" stroke-width="3"/><line id="bTime" y1="2" y2="95" stroke="#ffffff99"/><circle id="bMark" r="5" fill="white"/></svg>
<input id="breathTime" type="range" min="0" max="5000" aria-label="Time in breath in milliseconds"><div><span>0 s</span><span>2 s · End inspiration</span><span>5 s</span></div></div>
<div class="breathActions"><button id="bPlay">Pause</button><button id="bSlow">Slow</button><button id="bIn">End inspiration</button><button id="bOut">End expiration</button></div>
<div id="breathTip"></div>
<button id="diveLungs">Explore the airways by submarine　→</button>
<small>Teaching model · 12 breaths/min · No diagnostic measurements</small>
</div></div></div>`
let model,view=0,dx=0,t=.85,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,rate=1,clear=false,raf,last=-1,old='',answers={},active=false
const canvas=$('breathCanvas')
function fallback(){return `<svg viewBox="0 0 450 410"><path id="flatD" fill="#a95654" stroke="#fa9b8c" stroke-width="5"/>
<g id="flatL"><path fill="#c85868" stroke="#ffa196" stroke-width="3" d="M200 145Q206 36 147 67Q60 105 45 343Q115 288 207 326Z M248 151Q243 38 304 66Q391 105 405 343Q340 289 300 318L259 268Z"/>
<g fill="none" stroke="#ffd5ad" stroke-width="16"><path d="M225 10V160L133 263M225 160L328 250"/></g>
<g fill="none" stroke="#ffeac3" stroke-width="6"><path d="M171 220L133 130M157 186L110 164M140 255L97 289M154 244L166 302M300 224L325 128M315 170L360 159M314 238L358 288M305 235L311 290"/></g></g></svg>`}
function airway(sick){
let c=sick?'#f39b6d':'#e09b90'
return `<g transform="translate(0 15)"><circle r="91" fill="#623040" stroke="#cc6471" stroke-width="4"/><circle r="80" fill="none" stroke="#ffac8a" stroke-dasharray="6 3" stroke-width="6"/>
<circle r="${sick?65:71}" fill="${c}" stroke="#af4f5d" stroke-width="8"/><path class="airHole" fill="#092338" stroke="#ffe6b3" stroke-width="4"/>
${sick?'<path d="M-19 -25Q-6 -14 16 -17Q35 -19 26 -33Q3 -48 -19 -25" fill="#edd15e"/>':''}
<text y="19" fill="white" font-size="11">Air</text></g>`}
function unit(type,idx){
let noWalls=type===2,wet=type===3
return `<g transform="translate(0 -4)"><g class="airUnit"><path d="M-25 -79V-50Q-103 -60 -93 5Q-82 70 -26 66Q7 93 47 63Q107 61 94 -11Q91 -57 25 -50V-79" fill="#4c2a41" stroke="#f8a191" stroke-width="6"/>
${noWalls?'':`<path d="M-54 -50Q-21 -26 -33 16M-56 62L-31 22M3 76L7 28M57 58Q30 28 45 -12M53 -50L33 -22" stroke="#f09b88" stroke-width="5" fill="none" stroke-linecap="round"/>`}
${wet?'<path d="M-87 6Q-69 -10 -49 4T-8 4T30 9T88 6Q86 56 47 59Q4 87 -26 61Q-77 61 -87 6" fill="#edba5f"/><g fill="#ffebbb"><circle cx="-43" cy="21" r="7"/><circle cx="23" cy="34" r="9"/><circle cx="61" cy="18" r="6"/></g>':''}</g>
<text y="-12" fill="white" font-size="12">${noWalls?'Larger air space':'Air'}</text>
<rect x="-105" y="88" width="210" height="38" rx="19" fill="url(#cap${idx})" stroke="#fb9e98" stroke-width="2"/>
<g class="ery">${Array.from({length:5},()=>'<ellipse rx="13" ry="8" fill="#e35d63" stroke="#ffc4ab" stroke-width="1.5"/>').join('')}</g>
<g class="gases">${Array.from({length:type?2:6},(_,i)=>'<circle r="4.3" fill="'+(i%2?'#ffcf72':'#70ffe3')+'"/>').join('')}</g>
<text y="147" fill="#dfeaf4" font-size="12">Capillary →</text></g>`}
function diagram(){
let micro=view===2,comparison=dx&&view===(dx===1?1:2),types=comparison?[0,dx]:[0]
return '<svg viewBox="'+(comparison?'0 0 500 350':'116 0 268 350')+'" text-anchor="middle" role="img" aria-label="'+(micro?'Alveolar walls, gas transfer and blood in capillary':'Airway wall and lumen')+'">'+types.map((type,i)=>`<defs><linearGradient id="cap${i}"><stop stop-color="#354173"/><stop offset="1" stop-color="${type?'#703b58':'#b6334c'}"/></linearGradient></defs><g class="microUnit" data-type="${type}" transform="translate(${comparison?126+i*248:250} 161)"><text y="-126" font-size="16" font-weight="bold" fill="${type?'#ffbd94':'#87f7df'}">${conditions[type]}</text>${micro?unit(type,i):airway(type)}</g>`).join('')+'</svg>'}
function label(){
 $('pinToggle').setAttribute('aria-pressed',pins)
 if(view||!model)return
 $('respLegend').innerHTML=pins?'<b>'+landmarks[pin][0]+'</b> · '+landmarks[pin][1]:'Anterior view after reset. Patient right is on your left.'
 landmarks.forEach((_,i)=>$('rp'+i).setAttribute('aria-pressed',i===pin))}
landmarks.forEach((_,i)=>$('rp'+i).onclick=()=>{pin=i;label()})
$('pinToggle').onclick=()=>{pins=!pins;label()}
function renderView(){
 old=''
 canvas.hidden=view!==0||!model
 $('lungSlice').hidden=!canvas.hidden
 $('lungSlice').innerHTML=view?diagram():model?'':fallback()
 $('respTools').hidden=canvas.hidden;$('respPins').hidden=canvas.hidden
 $('respLegend').innerHTML=view===0?'Patient right is on your left after reset. The red domes below the lungs represent the diaphragm.':view===1?'The outer ring represents airway muscle. The folded inner surface surrounds the lumen.'+(dx===1?' Yellow marks mucus.':''):'<b style="color:#70ffe3">● O₂</b> enters blood　<b style="color:#ffcf72">● CO₂</b> enters air<br>Red cells stay inside the capillary.'+(dx===3?' Gold shading marks fluid.':'')
 label();modes.forEach((_,i)=>$('lv'+i).setAttribute('aria-pressed',view===i))
 conditions.forEach((_,i)=>$('dx'+i).setAttribute('aria-pressed',dx===i))
 $('respTitle').textContent=dx?entries[dx][0]:['Quiet breathing','The airway lumen','Gas exchange'][view]
 $('breathTip').textContent=['Follow the diaphragm as it flattens on inspiration. Switch to Alveoli to see where oxygen enters the blood.','Focus on the conducting airway. The dashed line shows the healthy reference breath.','Compare the missing partitions. Larger spaces have less exchange surface for the same volume. The dashed line shows the reference breath.','A local exchange problem can exist even with a normal-looking volume curve. Try Alveoli to inspect the affected region.'][dx]
 $('referenceWave').style.display=dx===1||dx===2?'':'none'
 $('breathWave').setAttribute('d',Array.from({length:201},(_,i)=>(i?'L':'M')+(440*i/200)+' '+(86-74*volume(i/40,dx))).join(' '))
 $('diveLungs').textContent=view===2?'Visit the alveolar sac　→':'Explore the airways by submarine　→'
 refresh()
}
function volume(s,k){
 let u=s<2?s/2:(5-s)/3
 let f=.5-.5*Math.cos(Math.PI*u)
 if(k===1)return .085+.79*(s<=2?f:f**.64)
 if(k===2)return .34+.63*(s<=2?f:f**.57)
 return f}
function refresh(){
let v=volume(t,dx),inward=t<2,phase=t===0||t===5?'End expiration':t===2?'End inspiration':inward?'Inspiration':'Expiration'
if(old!==phase){
old=phase;$('respPhase').textContent=phase
$('respCopy').textContent=dx||!view?entries[dx][inward?1:2]:view===1?'Air travels through the trachea, bronchi and bronchioles. The smooth muscle surrounding smaller airways can change their calibre. Select Asthma to compare.':'Oxygen diffuses from alveolar air into blood while carbon dioxide moves in the opposite direction. Gas exchange continues during both phases of breathing.'
}
$('bTime').setAttribute('x1',t*88);$('bTime').setAttribute('x2',t*88);$('bMark').setAttribute('cx',t*88);$('bMark').setAttribute('cy',86-v*74)
$('breathTime').value=Math.round(t*1000)
if(!view){
 if(model){
let dots=model.draw(v,t===5||t===0||t===2?0:inward?1:-1,clear)
$('respPins').hidden=!dots||!pins
if(dots&&pins)dots.forEach((p,i)=>{let s=$('rp'+i).style;s.left=(1+p.x)*50+'%';s.top=(1-p.y)*50+'%'})
}
 else{$('flatD').setAttribute('d','M36 381Q110 '+(190+v*91)+' 225 363Q335 '+(204+v*91)+' 415 381L415 395Q335 '+(232+v*91)+' 225 381Q110 '+(218+v*91)+' 36 395Z');$('flatL').setAttribute('transform','translate('+(-11*v)+' 0) scale('+(1+.05*v)+' '+(1+.09*v)+')')}
 return}
 document.querySelectorAll('#lungSlice .microUnit').forEach(g=>{
 let k=+g.dataset.type,w=volume(t,k)
 if(view===1){
 g.querySelector('.airHole').setAttribute('d',Array.from({length:121},(_,i)=>{
 let a=Math.PI*i/60,r=(k?27+w*12:56+w*6)+(k?4:2)*Math.sin(10*a)
 return(i?'L':'M')+r*Math.cos(a)+' '+r*Math.sin(a)}).join(' ')+'Z')
 }else{
 g.querySelector('.airUnit').setAttribute('transform','scale('+(k===3?.91+.035*w:.90+.109*w)+')')
 g.querySelectorAll('.ery ellipse').forEach((el,i)=>el.setAttribute('transform','translate('+(-88+(t*72+i*36)%180)+' 107) rotate('+Math.sin(i+t*4)*14+')'))
 g.querySelectorAll('.gases circle').forEach((el,i)=>{
 let f=(t*.8+i*.31)%1
 el.setAttribute('cx',i%2?18+Math.floor(i/2)*18:-18-Math.floor(i/2)*18);el.setAttribute('cy',i%2?105-83*f:22+83*f);el.setAttribute('opacity',Math.sin(Math.PI*f))})
 }})
}
function frame(now){if(!active)return
if(!panel.open&&!document.hidden){
 if(play)t=(t+Math.min(.1,(now-(last<0?now:last))/1000)*rate)%5
 if(play||!view)refresh()
}
last=now;raf=requestAnimationFrame(frame)}
function playing(b){play=b;$('bPlay').textContent=b?'Pause':'Play';last=-1;refresh()}
modes.forEach((_,i)=>$('lv'+i).onclick=()=>{
 view=i;if(i&&dx&&i!==(dx===1?1:2))dx=0;renderView()})
conditions.forEach((_,i)=>$('dx'+i).onclick=()=>{dx=i;if(i)view=i===1?1:2;renderView()})
$('airClear').onclick=()=>{clear=!clear;$('airClear').setAttribute('aria-pressed',clear)}
$('airReset').onclick=()=>model.reset()
$('bPlay').onclick=()=>playing(!play)
$('bSlow').onclick=()=>{rate=rate===1?.25:1;$('bSlow').setAttribute('aria-pressed',rate!==1);$('bSlow').textContent=rate===1?'Slow':'¼ speed'}
$('breathTime').oninput=e=>{t=+e.target.value/1000;playing(false)}
$('bIn').onclick=()=>{t=2;playing(false)}
$('bOut').onclick=()=>{t=5;playing(false)}
$('diveLungs').onclick=()=>change('sub',[4,view===2?journeys[4].rows.length-1:view===1?4:0])
const quiz=[
['What does the diaphragm do during quiet inspiration?',['Contracts and descends','Relaxes and ascends','Contracts and ascends'],0,'Contraction flattens the domes, increasing the space available for the lungs to expand.'],
['Which change directly narrows a small airway during an asthma episode?',['Loss of alveolar walls','Contraction of bronchial smooth muscle','Fluid inside alveoli'],1,'Muscle contraction, mucosal swelling and mucus can all contribute to narrowing.'],
['Which finding best explains reduced elastic recoil in emphysema?',['Pleural fluid','Extra airway mucus','Destruction of alveolar walls'],2,'The loss of elastic tissue reduces recoil. Air spaces enlarge and there is less surface for exchange.'],
['Why can blood leave a region of pneumonia with less oxygen?',['Air always bypasses the trachea','Fluid-filled alveoli receive less fresh air despite continued perfusion','Blood cells normally pass into alveoli'],1,'Ventilation may be low relative to blood flow. In completely unventilated but perfused units, blood passes without being oxygenated.'],
['Which path does carbon dioxide take at the lung?',['From blood into alveolar air','From alveoli into blood','Through an intact wall inside a red cell'],0,'Carbon dioxide diffuses down its partial pressure gradient. Red cells remain in capillaries.']]
let i=0
function ask(){
 if(i===quiz.length){
 show('<div class="caps">Lung Lab · Results</div><h2>'+quiz.filter((q,n)=>answers[n]===q[2]).length+' / 5 correct</h2>'+quiz.map((q,n)=>'<details><summary>'+(answers[n]===q[2]?'✓ ':'↻ ')+q[0]+'</summary><p>'+q[3]+'</p></details>').join('')+'<button id="lr">Try again</button>');$('lr').onclick=()=>{i=0;answers={};ask()};return}
 let [q,o,c,why]=quiz[i],a=answers[i]
 show('<div class="caps">Lung Lab · '+(i+1)+' of 5</div><h2>'+q+'</h2>'+o.map((v,n)=>'<button id="lq'+n+'" '+(a===undefined?'':'disabled class="'+(n===c?'selected':n===a?'missed':'')+'"')+'>'+v+'</button>').join('')+(a===undefined?'':'<h3>'+(a===c?'Correct':'Review the highlighted answer')+'</h3><p>'+why+'</p><button id="ln">'+(i===4?'Review results':'Next question')+' →</button>'))
 if(a===undefined)o.forEach((_,n)=>$('lq'+n).onclick=()=>{answers[i]=n;ask()});else $('ln').onclick=()=>{i++;ask()}}
$('respTest').onclick=ask
function notes(){show('<div class="caps">3Sci Medical · Lung Lab</div><h2>How to read the model</h2><p>Start with Breathing. The anterior view places the patient’s right lung on your left. Mint particles indicate incoming air, amber indicates outgoing air. The bronchial branches and lobe boundaries are approximate. The diaphragm is shown as two domed regions of a single muscle.</p><p>Airway and Alveoli switch scales. Each comparison isolates one mechanism. Affected and healthy units can coexist. Moving dots illustrate diffusion, not molecular counts or speed. The comparison curves use a shared time scale and arbitrary volume units. They are not spirometry, clinical recordings or severity predictions.</p><p>The airway submarine uses the reference anatomy. The lesson and quiz are educational illustrations pending clinical review.</p><h3>Further reading · NHLBI</h3>'+[['lungs/breathing-benefits','Breathing mechanics'],['lungs/respiratory-system','Airways and gas exchange'],['asthma/causes','Asthma and airway narrowing'],['copd','Emphysema and COPD'],['pneumonia','Pneumonia']].map(([url,n])=>'<a href="https://www.nhlbi.nih.gov/health/'+url+'" target="_blank" rel="noopener">'+n+' ↗</a>').join('')+'<a href="https://www.ncbi.nlm.nih.gov/books/NBK539907/" target="_blank" rel="noopener">NCBI · Ventilation and perfusion ↗</a>')}
return {notes,enter(){
active=true;root.hidden=false;last=-1
if(model===undefined){try{model=lungModel(canvas)}catch{model=null}}
renderView();playing(play);raf=requestAnimationFrame(frame)
},leave(){active=false;cancelAnimationFrame(raf);root.hidden=true}}
}
