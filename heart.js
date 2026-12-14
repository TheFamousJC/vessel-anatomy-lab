const heart=(()=>{
const names=['Healthy','Plaque','Thrombus'], key='vessel.lad.1'
let stage=1,flight=false,exercise=false,focus=4,tab=0,records={},saved=true
try{records=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{saved=false}
const shape=(s,a,k)=>k===1?.52*Math.exp(-(((s-74)/5.6)**2)-1.45*(1-Math.cos(a-.38))):.35*Math.exp(-(((s-74)/2.7)**2)-4*(1-Math.cos(a-.38)))*(.97+.03*Math.sin(a*9+s*1.5))
const loss=(s,a)=>stage?shape(s,a,1)+(stage===2?shape(s,a,2):0):0
function leave(){if(flight){flight=false;document.body.classList.remove('lesion');$('cardio').lastChild.textContent='Heart lab';current=-1}}
function rewind(){at=2.01;clock=0;rig.reset()}
function finish(){$('play').lastChild.textContent='Replay'}
function fly(){
if($('mode').hidden)return
choose(3,2)
flight=true;document.body.classList.add('lesion')
$('cardio').lastChild.textContent='Heart lab'
rewind();draw()
document.querySelectorAll('#compareFlight button').forEach((b,i)=>b.setAttribute('aria-pressed',i===stage))
$('desc').textContent=['Follow the open lumen. Compare the right wall with the plaque view.','The pale bulge on the right represents an intact cap over plaque.','The red mass on the right represents a clot on disrupted plaque.'][stage]
$('chapter').textContent='LAD  /  '+names[stage]+'  ·  Illustrative view'
$('up').textContent='Lesion study · Heart lab'
run(true)
}
const parts=[
['Lumen','The channel carrying blood. Compare its outline across all three views.'],
['Intima','The inner layer includes the endothelium facing the blood. Atherosclerotic plaque forms within the intima.'],
['Media','Smooth muscle in the middle layer regulates vessel calibre. Downstream arterioles help match flow to cardiac work.'],
['Adventitia','This outer connective tissue supports the artery and links it to surrounding structures.'],
['Lipid core','Lipid, dead cells and debris can accumulate beneath the cap. The gold colour marks material inside the wall.'],
['Fibrous cap','Collagen and smooth muscle help separate the core from flowing blood. Disruption can expose thrombogenic material.'],
['Thrombus','Platelets and fibrin form a clot projecting into the lumen. The example shows partial obstruction after plaque disruption.']]
function plate(){
const path=(fn)=>Array.from({length:181},(_,j)=>{let a=j*Math.PI/90,r=fn(a);return (j?'L':'M')+(164+r*Math.cos(a)).toFixed(1)+' '+(164-r*Math.sin(a)).toFixed(1)}).join('')+'Z'
const circle=(n,r,fill)=>'<circle data-part="'+n+'" cx="164" cy="164" r="'+r+'" fill="'+fill+'"/>'
const layer=(n,fn,fill)=>'<path data-part="'+n+'" d="'+path(fn)+'" fill="'+fill+'"/>'
const holes=Array.from({length:54},(_,i)=>{return '<ellipse transform="rotate('+i*360/54+' 164 164)" cx="164" cy="39" rx="4.6" ry="1.5" fill="#81223d" opacity=".6"/>'}).join('')
const core=a=>shape(74,a,1)
return `<svg viewBox="0 0 328 328" role="img" aria-label="LAD cross-section, ${names[stage]}. Highlighted structure: ${parts[focus][0]}">
<defs>
<radialGradient id="lum"><stop stop-color="#240d23"/><stop offset=".82" stop-color="#641631"/><stop offset="1" stop-color="#9f2439"/></radialGradient>
<linearGradient id="mus" x2=".8" y2="1"><stop stop-color="#ff9b82"/><stop offset="1" stop-color="#b23951"/></linearGradient>
<linearGradient id="lip"><stop stop-color="#ffc359"/><stop offset="1" stop-color="#e17d36"/></linearGradient>
<radialGradient id="clot"><stop stop-color="#ff7763"/><stop offset="1" stop-color="#b21439"/></radialGradient>
<pattern id="fibre" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 8L7 1" stroke="#ffcba9" stroke-width="2"/></pattern>
</defs>
<style>.beat [data-part="${focus}"]{stroke:#8affea;stroke-width:2.5}</style><g class="beat" style="animation-duration:${exercise?'.66':'1.05'}s">
${circle(3,150,'#aa604f')}${circle(3,149,'url(#fibre)')}${circle(2,137,'url(#mus)')}${holes}
${circle(1,115,'#ffe3bd')}${circle(1,110,'#e7916b')}
${stage?layer(4,a=>102-3*core(a),'url(#lip)')+layer(5,a=>102-78*core(a),'#ffd9a3'):''}
${stage===2?layer(6,a=>102-102*core(a)+(Math.cos(a-.38)>.98?19:0),'url(#clot)'):''}
${layer(0,a=>102*(1-loss(74,a)),'url(#lum)')}
${[[121,111,25],[154,182,-34],[108,199,16],[137,231,31],[175,95,-12],[92,154,-37],[144,143,19]].map(([x,y,a])=>`<g pointer-events="none" transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="12" ry="7" fill="#df4041" stroke="#ff9075"/><ellipse rx="7" ry="3.4" fill="#90223a"/></g>`).join('')}
</g></svg>`
}
const concept=[
['An open artery','The left anterior descending artery (LAD) runs towards the apex and supplies much of the anterior left ventricle and septum.'],
['A fixed narrowing','Compare the pale cap with the gold core beneath it. How might a smaller lumen affect the ability to increase flow?'],
['A clot in the lumen','This alternative scenario shows clot after plaque disruption. A clot can form rapidly, even on a previously modest lesion. Plaque does not inevitably rupture.']]
const copy=[
['Oxygen supply meets resting demand. Most left ventricular coronary flow occurs during diastole.','Working myocardium needs more oxygen. Arterioles dilate to increase flow. A faster heart rate also shortens diastole.'],
['In this example, downstream dilation maintains resting flow, using some of the available reserve.','Demand now exceeds the limited supply. Transient ischaemia can produce exertional chest pressure even when resting flow was adequate.'],
['An abrupt reduction in supply can cause ischaemia even at rest. Prolonged severe ischaemia can lead to myocardial necrosis.','Higher demand can widen an existing shortfall. This is a thought experiment. Suspected acute coronary symptoms require emergency assessment.']]
const btn=(label,action,cls='',attrs='')=>`<button type="button" class="${cls}" onclick="heart.${action}" ${attrs}>${label}</button>`
function segment(list,value,method){return '<div class="segments">'+list.map((n,i)=>btn(n,method+'('+i+')','','aria-pressed="'+(value===i)+'"')).join('')+'</div>'}
function explore(){
let demand=exercise?82:42,supply=[[42,82],[42,56],[26,30]][stage][+exercise]
return `<div class="hgrid"><div class="specimen">${segment(names,stage,'setStage')}
<div class="plate">${plate()}</div>
<div class="chips">${parts.slice(0,[4,6,7][stage]).map(([n],i)=>btn(n,'part('+i+')','','aria-pressed="'+(i===focus)+'"')).join('')}</div>
<p class="definition" aria-live="polite"><b>${parts[focus][0]}</b> · ${parts[focus][1]}</p></div>
<div class="htext"><div class="caps">LAD · Transverse section</div><h2>${concept[stage][0]}</h2><p>${concept[stage][1]}</p>
${segment(['At rest','Higher demand'],+exercise,'stress')}
<div class="bars">${[['Oxygen need',demand],['Delivery',supply]].map(([n,v])=>`<div>${n}<i><b style="width:${v}%"></b></i></div>`).join('')}</div>
<p aria-live="polite"><b>${supply<demand?'Supply shortfall':'Demand met'}</b> · ${copy[stage][+exercise]}</p>
${$('mode').hidden?'<p>3D fly-through unavailable in still mode. Compare the sections here.</p>':btn('Fly through the LAD  →','fly()','primary')}
${btn('Take the patient case','page(1)')}
<small>Illustrative proportions and pulse. Bars compare one scenario, without clinical units. Vessel appearance alone cannot predict flow.</small></div></div>`
}
const qs=[
['Symptoms','Sam, 58, describes a month of predictable central chest pressure when climbing a hill. It fades within a few minutes of stopping.','Which pattern best fits this history?',['Predictable exertional angina','Pain only on deep inspiration','New, persistent pain at rest'],0,['Effort triggers symptoms and rest relieves them. This supports an anginal pattern but cannot confirm a diagnosis.','Inspiration is not the trigger described. Look for the relationship to cardiac work.','Persistent symptoms at rest would change the urgency. Sam reports relief on stopping.']],
['Localisation','Stress imaging suggests reversible ischaemia in the anterior left ventricular wall and anterior septum.','Which artery typically supplies both regions?',['Right coronary artery','Left anterior descending artery','Left circumflex artery'],1,['The right coronary artery more often supplies the inferior wall in right dominance.','The LAD gives diagonal branches to the anterior wall and septal branches to the anterior septum. Territories vary.','The circumflex more typically supplies the lateral left ventricle.']],
['Flow reserve','Imaging shows a fixed LAD narrowing. Resting perfusion is preserved.','Why might perfusion become inadequate uphill?',['Resting perfusion excludes a flow problem','A faster pulse prolongs diastole','Flow cannot rise enough to match demand'],2,['Resting perfusion tells us little about the ability to increase flow.','Increasing heart rate shortens diastole, reducing filling time for the left ventricular coronary circulation.','Arterioles may already be partially dilated at rest, limiting further increases in flow.']],
['Cardiac cycle','Sam asks why a faster heartbeat can reduce the time available for muscle perfusion.','When does most left ventricular coronary blood flow occur?',['During diastole','During peak systolic contraction','Equally throughout the cycle'],0,['Relaxation relieves compression of intramyocardial vessels.','Contracting muscle compresses intramyocardial vessels during systole.','Flow varies across the cardiac cycle with changing compression and pressure.']],
['Histology','In a teaching section of the LAD you see a lipid-rich core under a fibrous cap.','Which layer contains the primary lesion?',['Adventitia','Intima','Media'],1,['The adventitia is the outer connective tissue layer.','Atherosclerotic plaque forms in the intima beneath the endothelial surface.','Smooth muscle cells can migrate from the media into the intima and contribute to the cap.']],
['Acute change','In an alternative scenario Sam develops persistent pressure at rest with sweating. Emergency assessment is underway. Imaging shows a disrupted cap with a new intraluminal mass.','Which mechanism explains the abrupt reduction in flow?',['Gradual enlargement of the outer wall','Dilation of downstream arterioles','Platelet activation and fibrin formation'],2,['Gradual remodelling does not explain the sudden appearance of a mass in the lumen.','Arteriolar dilation usually supports flow and cannot account for the mass.','Exposure of thrombogenic material promotes clot formation. Symptoms alone cannot establish myocardial infarction.']]]
let queue=qs.map((_,i)=>i),step=0,pick=null
function patient(){
const done=step===queue.length
if(done)return summary()
const i=queue[step],[topic,context,q,options,correct,why]=qs[i]
return `<div class="hcase"><div class="caps">Fictional case · ${step+1} of ${queue.length}</div><progress max="${queue.length}" value="${step+(pick!==null)}"></progress><h2>${topic}</h2><p>${context}</p><h3>${q}</h3>
${options.map((o,j)=>btn('ABC'[j]+'　'+o,'answer('+j+')',pick===null?'':j===correct?'good':pick===j?'bad':'',pick!==null?'disabled':'')).join('')}
${pick===null?'':`<div aria-live="polite" class="feedback"><b>${pick===correct?'Correct':'Reconsider · '+options[correct]}</b><p>${why[pick]} ${pick===correct?'':why[correct]}</p></div>`+btn(step===queue.length-1?'View results':'Next question  →','next()','primary')}</div>`
}
function summary(){
let missed=Object.keys(records).map(Number).filter(i=>qs[i]&&records[i]!==qs[i][4])
let completed=qs.filter((_,i)=>Number.isInteger(records[i])).length
return `<div class="hcase"><div class="caps">Latest answers · ${completed} of 6 attempted</div><h2>${completed-missed.length} / 6 correct</h2>
${qs.map(([topic,,,,c,why],i)=>`<details><summary>${records[i]===undefined?'○':records[i]===c?'✓':'↻'}　${topic}</summary><p>${records[i]===undefined?'Try the case to unlock the explanation.':why[c]}</p></details>`).join('')}
<p>${saved?'Progress stays in this browser.':'Progress is available for this session.'}</p>
${missed.length?btn('Practise missed questions · '+missed.length,'retry(true)','primary'):''}
${btn('Start full case','retry(false)')}${btn('Trace the full coronary route','route()')}</div>`
}
function reading(){return `<div class="hcase"><h2>What this model shows</h2><p>Compare three possible sections of the left anterior descending artery. The cutaway and the 3D camera show the same narrowing. The intact cap and the clot are tinted for visibility. The surface view does not expose the lipid core.</p>
<p>The lesion is eccentric. Its size, blood cell motion, pulse and oxygen bars are schematic. Exercise changes the teaching diagram only. These views cannot determine a stenosis grade, predict symptoms or diagnose infarction.</p>
<h3>Further reading</h3>${[
['Coronary anatomy and LAD branches','https://www.ncbi.nlm.nih.gov/books/NBK482375/'],
['Coronary perfusion and oxygen demand','https://www.ncbi.nlm.nih.gov/books/NBK482413/'],
['Microvascular adaptation to stenosis','https://pmc.ncbi.nlm.nih.gov/articles/PMC8289363/'],
['Mechanisms of plaque rupture','https://www.ncbi.nlm.nih.gov/books/NBK534259/'],
['Angina patterns · NHLBI','https://www.nhlbi.nih.gov/health/angina/types'],
['Causes of heart attack · NHLBI','https://www.nhlbi.nih.gov/health/heart-attack/causes']].map(([t,u])=>'<a target="_blank" rel="noopener" href="'+u+'">'+t+' ↗</a>').join('')}
<p>For teaching only. The case is fictional and has not undergone clinical review. Suspected heart attack symptoms require immediate emergency help.</p></div>`}
function open(){
let y=panel.open?panel.scrollTop:0,prev=document.activeElement?.getAttribute('onclick')
panel.classList.add('wide')
show('<div id="hl"><div class="caps">Heart lab　 /　 Coronary circulation</div>'+segment(['Compare','Case','Review','Sources'],tab,'page')+[explore,patient,summary,reading][tab]()+'</div>')
panel.scrollTop=y
if(prev)Array.from(content.querySelectorAll('button')).find(b=>b.getAttribute('onclick')===prev&&!b.disabled)?.focus({preventScroll:true})
}
function page(n){tab=n;panel.scrollTop=0;open()}
document.getElementById('content').addEventListener('click',e=>{
const t=e.target.closest('#hl [data-part]')
if(t){focus=Number(t.dataset.part);open()}
})
document.querySelector('#caption .row').insertAdjacentHTML('beforeend','<div id="compareFlight">'+names.map((name,i)=>btn(name,'compare('+i+')')).join('')+btn('Case →','page(1)')+'</div>')
document.getElementById('cardio').onclick=()=>page(0)
return {open,page,fly,compare(n){stage=n;focus=[0,4,6][n];fly()},finish,rewind,leave,shape,loss,get stage(){return stage},get flight(){return flight},
setStage(n){stage=n;focus=[0,4,6][n];if(flight){leave();resume=false;draw()}open()},
part(i){focus=i;open()},stress(i){exercise=!!i;open()},
answer(j){if(pick!==null)return;pick=j;records[queue[step]]=j;try{localStorage.setItem(key,JSON.stringify(records))}catch{saved=false}open();$('hl').querySelector('.primary')?.scrollIntoView({block:'nearest'})},
retry(errors){queue=qs.map((_,i)=>i).filter(i=>!errors||records[i]!==qs[i][4]&&records[i]!==undefined);step=0;pick=null;page(1)},
next(){step++;pick=null;page(1)},route(){choose(3,0,true)}}
})()
