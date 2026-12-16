const medicalPlates=['plate0.png','plate1.png','plate2.png',...Object.values(visuals.files),...Object.values(abdomen.labs).map(lab=>lab.image)]
const anatomyQuiz=(()=>{
const names=['Brain','Heart','Lung']
const sets=[
[
['Cerebral lobes','Left lateral view · Anterior to the left',[
[121,192,'Frontal lobe','Anterior to the central sulcus. Includes primary motor cortex and prefrontal association areas.'],
[398,117,'Parietal lobe','Posterior to the central sulcus. Includes primary somatosensory cortex.'],
[273,306,'Temporal lobe','Inferior to the lateral sulcus. Includes auditory cortex and medial temporal memory networks.'],
[531,264,'Occipital lobe','Posterior cerebral cortex. Primary visual cortex is mainly on the medial surface.'],
[447,386,'Cerebellum','Inferior to the posterior cerebrum. Coordinates movement and motor learning.'],
[312,449,'Brainstem','Connects the forebrain with the spinal cord through the midbrain, pons and medulla.']]],
['Sulci & brainstem','Left lateral view · Selected surface landmarks',[
[246,242,'Lateral sulcus','Separates the temporal lobe from the frontal and parietal lobes. The insula lies deep to it.'],
[137,316,'Temporal pole','The most anterior end of the temporal lobe.'],
[565,281,'Occipital pole','The posterior extremity of the cerebral hemisphere.'],
[301,402,'Pons','Prominent bulge anterior to the cerebellum, above the medulla.'],
[325,470,'Medulla oblongata','The lower brainstem continues into the spinal cord.'],
[343,43,'Superior cerebral margin','Upper contour of the cerebral hemisphere.'],
[407,406,'Cerebellar folia','Narrow folds of cerebellar cortex, finer than the cerebral gyri.']]],
],
[
['External anatomy','Anterior view · Patient right is on your left',[
[164,115,'Superior vena cava','Returns systemic venous blood from above the diaphragm to the right atrium.'],
[291,85,'Aortic arch','Curves over the pulmonary arterial tree and gives off systemic branches.'],
[292,205,'Pulmonary trunk','Carries blood from the right ventricle towards the pulmonary arteries.'],
[167,236,'Right auricle','Muscular appendage of the right atrium.'],
[381,225,'Left auricle','Appendage projecting from the left atrium beside the pulmonary trunk.'],
[240,391,'Right ventricle','Forms most of the anterior surface.'],
[439,423,'Left ventricle','Forms the left border and apex of the heart.'],
[390,566,'Apex','The inferior tip of the left ventricle.']]],
['Vessels & grooves','Anterior view · Trace the arch and coronary vessels',[
[244,30,'Brachiocephalic trunk','First branch in the typical three-branch aortic arch.'],
[311,29,'Left common carotid artery','Usually the second arch branch.'],
[365,29,'Left subclavian artery','Usually the third arch branch.'],
[239,153,'Ascending aorta','Arises from the left ventricle. The coronary arteries originate near its root.'],
[405,154,'Left pulmonary artery','Runs towards the left lung from the pulmonary trunk.'],
[364,360,'Anterior interventricular artery','Also called the LAD. It descends in the anterior interventricular groove.'],
[399,397,'Great cardiac vein','Accompanies the anterior interventricular artery in the groove.']]],
],
[
['Lobes & airway','Anterior view · Patient right is on your left',[
[299,128,'Trachea','Cartilage supports this conducting airway above its division into the main bronchi.'],
[166,195,'Right superior lobe','Above the horizontal fissure.'],
[172,339,'Right middle lobe','Between the horizontal and oblique fissures.'],
[109,459,'Right inferior lobe','Below the oblique fissure. Most of this lobe lies posteriorly.'],
[420,209,'Left superior lobe','Includes the lingula near its lower anterior edge.'],
[508,470,'Left inferior lobe','Separated from the superior lobe by the oblique fissure.']]],
['Fissures & borders','Anterior view · Examine the margins of both lungs',[
[221,91,'Right apex','The upper end of the lung projects into the root of the neck.'],
[145,284,'Horizontal fissure','Divides the superior and middle lobes of the right lung.'],
[172,409,'Right oblique fissure','Separates the inferior lobe from both upper lobes on this side.'],
[273,237,'Right main bronchus','Conducts air towards the three lobes of the right lung.'],
[335,239,'Left main bronchus','Passes beneath the aortic arch to the left lung.'],
[363,375,'Cardiac notch','Indentation of the anterior margin of the left lung adjacent to the heart.'],
[388,451,'Lingula','Tongue-like projection of the left superior lobe inferior to the cardiac notch.'],
[474,398,'Left oblique fissure','Separates the superior and inferior lobes of the left lung.']]]
]]
const sectional=(n)=>{
let d=specialPlate(0,true,n)
return [d.name,'Sectional diagram · Relationships simplified',d.marks.map(([x,y,u,v,label])=>[x,y,label]),'<svg viewBox="0 0 '+d.width+' 225">'+d.art+'</svg>',d.width,225]}
function chambers(){
let svg=$('cut').cloneNode(true)
svg.removeAttribute('id');svg.querySelectorAll('text,#flowLines,#wire,g[stroke="#b4cedd"]').forEach(e=>e.remove())
svg.querySelector('#cavities').removeAttribute('transform')
svg.querySelector('#leaf').innerHTML='<path d="M94 188H182M308 188H389M197 161H232M252 161H288"/>'
svg.querySelectorAll('[id]').forEach(el=>{let id=el.id;el.id='mm'+id;svg.querySelectorAll('[fill="url(#'+id+')"]').forEach(e=>e.setAttribute('fill','url(#mm'+id+')'))})
return ['Chambers & valves','Schematic cutaway · Outflow tracts separated',[[136,131,'Right atrium'],[349,131,'Left atrium'],[176,260,'Right ventricle'],[311,260,'Left ventricle'],[138,188,'Tricuspid valve'],[349,188,'Mitral valve'],[213,160,'Pulmonary valve'],[271,160,'Aortic valve']],svg.outerHTML,490,420]}
function micro(){
return ['Alveolar exchange','Microanatomy · Diagram enlarged',[[198,131,'Alveolar air space'],[92,258,'Type I pneumocyte'],[319,237,'Type II pneumocyte'],[223,301,'Capillary endothelium'],[171,366,'Erythrocyte'],[340,338,'Blood plasma'],[121,101,'Alveolar macrophage']],`<svg viewBox="0 0 440 440">
<path fill="#14475b" stroke="#60c7c3" stroke-width="4" d="M145 30V72C-15 75 10 240 87 260Q220 282 346 258C436 183 391 66 284 72V30"/>
<path d="M54 236Q92 275 284 258L295 271Q105 293 54 250Z" fill="#71ddc1"/>
<ellipse cx="93" cy="260" rx="24" ry="10" fill="#4bb598"/>
<path d="M283 257Q283 198 326 214Q366 222 346 261Z" fill="#f4c286" stroke="#ffd5a8" stroke-width="4"/><circle cx="320" cy="237" r="14" fill="#bf794f"/>
<path d="M49 351C48 270 395 263 393 345S50 429 49 351" fill="#73314a" stroke="#e89799" stroke-width="11"/>
<ellipse cx="217" cy="296" rx="27" ry="9" fill="#ffc5bb"/>
${[102,174,257,316].map((x,i)=>'<ellipse cx="'+x+'" cy="'+(i%2?366:337)+'" rx="30" ry="17" fill="#f95f60" stroke="#ffb29c" stroke-width="3"/>').join('')}
<path d="M90 105Q75 81 110 82Q143 49 142 88Q168 96 148 115Q139 149 110 125Q76 126 90 105" fill="#a891d8"/><ellipse cx="128" cy="99" rx="13" ry="18" fill="#67519b"/></svg>`,440,440]}
const extra={
5:[[98,33,'Superior pole'],[95,141,'Inferior pole'],[154,81,'Renal vein'],[155,136,'Ureter']],
7:[[93,19,'Oesophagus'],[134,52,'Stomach'],[117,126,'Small intestine'],[172,120,'Descending colon'],[115,167,'Rectum']],
8:[[92,75,'Right hepatic lobe'],[162,73,'Left hepatic lobe'],[100,126,'Gallbladder'],[122,141,'Bile duct']],
10:[[57,101,'Head'],[114,91,'Body'],[183,76,'Tail'],[151,85,'Pancreatic duct']],
11:[[79,74,'Splenic artery'],[146,47,'Superior pole'],[101,136,'Inferior pole']],
12:[[87,39,'Afferent lymphatic'],[138,82,'Lymph node'],[118,149,'Efferent lymphatic']],
13:[[119,52,'Pituitary stalk'],[99,110,'Anterior pituitary'],[145,106,'Posterior pituitary']],
14:[[86,84,'Right thyroid lobe'],[144,86,'Left thyroid lobe'],[120,102,'Isthmus'],[120,44,'Trachea']],
15:[[86,64,'Adrenal limb'],[117,35,'Adrenal body'],[125,116,'Kidney']],
16:[[105,100,'Pupil'],[126,86,'Iris'],[147,115,'Sclera']],
17:[[177,83,'Basal turn'],[145,77,'Middle turn'],[101,85,'Apical turn']],
18:[[83,70,'Glandular lobule'],[135,90,'Duct emerging from gland'],[180,87,'Distal duct']],
19:[[117,36,'Shaft'],[98,73,'Bone end'],[117,95,'Marrow']],
20:[[65,46,'Epidermis'],[78,102,'Dermis'],[112,67,'Sweat duct'],[113,141,'Secretory coil']],
21:[[117,51,'Fundus'],[119,90,'Uterine body'],[117,139,'Cervix'],[61,88,'Right ovary'],[164,57,'Left uterine tube']],
22:[[113,117,'Testis'],[155,102,'Epididymis'],[138,41,'Ductus deferens']],
23:[[118,36,'Femur'],[111,86,'Patella'],[118,144,'Tibia']],
24:[[73,55,'Lacrimal gland'],[104,101,'Pupil'],[143,117,'Sclera'],[172,143,'Nasolacrimal duct']],
25:[[91,64,'Right thymic lobe'],[148,72,'Left thymic lobe'],[134,122,'Inferior pole of left lobe']],
26:[[75,44,'Right ureter'],[170,43,'Left ureter'],[118,78,'Urinary bladder'],[117,134,'Urethra']]}
extra[6]=extra[5];extra[9]=extra[8]
function tissue(i){
let art,points,title
if(i===0){
title='Chemical synapse'
art='<path d="M153 8V90C12 150 38 272 142 270H305C413 265 402 151 282 90V8" stroke="#8be5dd" fill="#205a6b" stroke-width="7"/><path d="M34 428V346Q202 329 405 346V428" fill="#533e77" stroke="#ae95ec" stroke-width="7"/>'
for(let [x,y] of [[143,166],[217,221],[299,154]])art+='<circle cx="'+x+'" cy="'+y+'" r="30" stroke="#a7dde8" stroke-width="3" fill="#153146"/>'+Array.from({length:6},(_,j)=>'<circle fill="#ffcd87" cx="'+(x+14*Math.cos(j))+'" cy="'+(y+14*Math.sin(j))+'" r="5"/>').join('')
for(let x of [125,217,308])art+='<path transform="translate('+x+' 331)" d="M-19 -14L-8 -14Q0 10 8 -14H19L11 28H-10Z" fill="#e2c3ff"/>'
for(let x=0;x<7;x++)art+='<circle cx="'+(176+x*9)+'" cy="'+(284+16*Math.sin(x*2))+'" r="5" fill="#ffd17d"/>'
points=[[215,50,'Axon','Conducts the action potential towards the presynaptic terminal.'],[138,167,'Synaptic vesicle','A membrane-bound compartment containing neurotransmitter.'],[313,269,'Presynaptic membrane'],[146,301,'Synaptic cleft'],[210,292,'Released neurotransmitter'],[307,335,'Postsynaptic receptor'],[173,387,'Postsynaptic cell']]
}else if(i===1){
title='Coronary plaque'
art='<circle cx="220" cy="220" r="201" fill="#a2645c"/><circle cx="220" cy="220" r="175" fill="#be4656"/><circle cx="220" cy="220" r="136" fill="#f8af8d"/><path d="M212 105Q399 147 327 286Q293 344 220 336C339 233 205 166 212 105" fill="#ee973d"/><ellipse cx="180" cy="220" rx="94" ry="118" fill="#ffe2bc"/><ellipse cx="175" cy="220" rx="82" ry="111" fill="#52152c"/>'
for(let a=0;a<45;a++)art+='<ellipse transform="rotate('+8*a+' 220 220)" cx="220" cy="64" rx="8" ry="3" fill="#7f3440"/>'
points=[[218,31,'Adventitia','Connective tissue around the smooth muscle layer.'],[67,221,'Tunica media','Smooth muscle helps regulate vessel calibre.'],[301,183,'Lipid core','A deposit within the intima, beneath the cap.'],[265,226,'Fibrous cap','Separates the blood from the plaque core.'],[164,208,'Lumen','Channel through which blood flows.']]
}else{
title='Bronchial wall'
art='<rect x="20" y="22" width="400" height="390" rx="17" fill="#274555"/><path fill="#a88ba9" d="M20 151H420V411H20Z"/><path fill="#be5764" d="M20 185H420V329H20Z"/><path fill="#ed9687" d="M20 105H420V212H20Z"/><path fill="#754968" d="M20 191H420V201H20Z"/>'
for(let x=34;x<410;x+=26){art+='<ellipse cx="'+x+'" cy="165" rx="8" ry="17" fill="#8b465f"/>';for(let j=-9;j<=9;j+=4)art+='<path d="M'+(x+j)+' 107l4 -17" stroke="#ffd4a6" stroke-width="3"/>'}
for(let x of [79,220,360])art+='<rect x="'+(x-50)+'" y="344" width="100" height="56" rx="24" fill="#83c8cf"/>'
art+='<path d="M20 227H420V269H20Z" fill="#90374f"/>'
for(let x=43;x<411;x+=40)art+='<ellipse cx="'+x+'" cy="249" rx="15" ry="5" fill="#632544"/>'
points=[[209,56,'Bronchial lumen'],[110,97,'Cilia','Coordinated beating moves mucus towards the pharynx.'],[263,142,'Respiratory epithelium'],[144,196,'Basement membrane'],[215,249,'Smooth muscle'],[112,302,'Submucosa'],[356,372,'Cartilage plate','Cartilage helps support bronchi and is absent in bronchioles.']]
}
return [title,'Teaching section · Relative sizes exaggerated',points,'<svg viewBox="0 0 440 440">'+art+'</svg>',440,440]}
function plates(n){
if(Object.hasOwn(extraLabs.atlas,n))return extraLabs.deck(n)
if(extraLabs.atlas[abdomen.key(n)])return extraLabs.deck(abdomen.key(n))
if(/^scan[0-7]$/.test(n))return studies.scanQuiz(+n.slice(-1))
if(Object.hasOwn(visuals.data,n))return visuals.deck(n)
let organ=n===1||n===2?0:n===4?2:n===0||n===3?1:-1
if(organ>=0)return sets[organ].map(([title,caption,items])=>[title,caption,items,medicalPlates[organ],600,600]).concat([organ===0?sectional(2):organ===1?chambers():micro(),tissue(organ)]).concat((organ===0?['synapse','cerebral']:organ===1?['chambers','mitral','coronary']:['airway','airspaces']).flatMap(visuals.deck))
let data=[[journeys[n].name,'External model · Schematic view',extra[n],surfaceImages[n][0],235,185]]
if([5,6,16].includes(n))data.unshift(sectional(n))
if(n===5||n===6)data.push(...visuals.deck('glomerulus'))
if(abdomen.key(n))data.unshift(abdomen.plate(n))
return data}
function shuffle(a){let b=a.slice();for(let j=b.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[b[k],b[j]]=[b[j],b[k]]}return b}
function start(route,round=0,inspect=false,layout){
if(route==='muscles')history.replaceState(history.state,'',round?'#map-muscles-rear':'#map-muscles')
const scan=/^scan[0-7]$/.test(route)
let deck=plates(route),[name,orientation,parts,img,w,h]=deck[round],picked=-1,placed=new Set(),errors=0,missed=new Set()
let order=layout||shuffle(parts.map((_,i)=>i)),numbers=parts.map((_,i)=>order.indexOf(i)+1)
let bank=shuffle(order)
panel.classList.add('wide','practical')
show(`<div id="labelling" data-view="${route}" class="${visuals.maps[route]?'mapPractical':''}"><div class="caps">Medical Media　 /　 ${inspect?'Anatomy atlas':'Label practical'}</div>
<h2>${route==='muscles'?'Muscles · '+name:name}</h2><div id="plateMenu" ${deck.length===1?'hidden':''}>${deck.map(([n],i)=>'<button aria-pressed="'+(i===round)+'" data-round="'+i+'">'+n+'</button>').join('')}</div>
<div class="plateGrid"><div><div id="board" style="aspect-ratio:${w}/${h}">${img.startsWith('<')?img:'<img src="'+img+'" alt="'+name+'" draggable="false">'}
${parts.map(([x,y],i)=>'<button class="target" data-spot="'+i+'" aria-label="Target '+numbers[i]+'" style="left:'+100*x/w+'%;top:'+100*y/h+'%">'+numbers[i]+'</button>').join('')}</div>
<div class="plateCaption">${orientation} · ${scan?'Teaching scan':route==='male'?'Anatomical diagram':route==='skin'&&round===2?'Vector diagram':extraLabs.atlas[route]||extraLabs.atlas[abdomen.key(route)]||route==='alimentary'||route==='skeleton'?'AI illustration':medicalPlates.includes(img)?'AI illustration':'Teaching model'}</div></div>
<div class="tray"><div id="meter"></div><progress max="${parts.length}" value="0"></progress><p id="feedback" aria-live="polite"></p><div id="bank">${(inspect?order:bank).map(i=>'<button draggable="'+!inspect+'" data-word="'+i+'"><span>'+(inspect?numbers[i]:'＋')+'</span>'+parts[i][2]+'</button>').join('')}</div>
<div id="qActions"><button id="magnify">Magnify</button><button id="qRetry">Restart</button><button id="qReveal">${inspect?'Quiz me':'Show labels'}</button><button id="qNext" hidden>Next plate →</button></div></div></div>
<div class="plateCaption">Illustrative anatomy · Pending clinical review · ${scan?studies.scanSource(+route.slice(-1)):extraLabs.atlas[route]?abdomen.references(abdomen.labs[route]):visuals.data[route]?visuals.link(route):abdomen.key(route)?abdomen.references(abdomen.labs[abdomen.key(route)]):`<a href="https://www.ncbi.nlm.nih.gov/books/NBK470197/" target="_blank" rel="noopener">Lung anatomy ↗</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK482375/" target="_blank" rel="noopener">Coronary anatomy ↗</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK537247/" target="_blank" rel="noopener">Cortex ↗</a>`}</div></div>`)
const spot=i=>content.querySelector('[data-spot="'+i+'"]'),word=i=>content.querySelector('[data-word="'+i+'"]'),say=s=>$('feedback').textContent=s
function update(){
$('meter').textContent=inspect?parts.length+' labelled structures':placed.size+' / '+parts.length+' placed　·　'+errors+' retries'
$('labelling').querySelector('progress').value=inspect?parts.length:placed.size
for(let i of order){
let done=placed.has(i)
word(i).setAttribute('aria-pressed',picked===i);spot(i).classList.toggle('lit',inspect&&picked===i)
if(done||inspect){word(i).firstElementChild.textContent=numbers[i];spot(i).classList.add('placed');word(i).classList.add('placed');word(i).draggable=false;spot(i).title=parts[i][2];spot(i).setAttribute('aria-label',numbers[i]+' '+parts[i][2])}}
if(placed.size===parts.length){$('qNext').hidden=deck.length<2;$('qReveal').textContent='Review labels';say('Complete · '+(parts.length-missed.size)+' of '+parts.length+' correct on the first try. Select a number to review its label.')}}
const canZoom=scan||medicalPlates.includes(img)
$('magnify').hidden=!canZoom
let lens
function zoomAt(x,y){if(!lens)return
lens.style.left=x>.5?'2%':'62%';lens.style.top=y>.5?'4%':'60%'
lens.style.backgroundPosition=(x*100-6)*100/88+'% '+(y*100-6)*100/88+'%'}
$('magnify').onclick=()=>{if(lens){lens.remove();lens=null;$('magnify').textContent='Magnify';return}
lens=document.createElement('div');lens.className='detailLens';lens.style.backgroundImage='url("'+img+'")';lens.style.backgroundSize='833.333%';$('board').append(lens);$('magnify').textContent='Close lens';zoomAt(.5,.5)}
function zoomPointer(e){let b=$('board').getBoundingClientRect();zoomAt((e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height)}
$('board').onpointermove=zoomPointer;$('board').onpointerdown=zoomPointer
function describe(i){zoomAt(parts[i][0]/w,parts[i][1]/h);picked=i;update();say(numbers[i]+' · '+parts[i][2]+(parts[i][3]?' — '+parts[i][3]:''))}
function pick(i){
if(inspect||placed.has(i))return describe(i)
picked=i;update();say('Place “'+parts[i][2]+'” on the correct target.')}
function place(i){
if(inspect||placed.size===parts.length)return describe(i)
if(placed.has(i)){if(picked===-1||placed.has(picked))describe(i);else say('That target is filled. Choose another.');return}
if(picked<0||placed.has(picked)){say('Select a label first, then choose its target.');return}
if(i!==picked){errors++;missed.add(picked);update();spot(i).classList.add('wrong');setTimeout(()=>spot(i)?.classList.remove('wrong'),550);say('Try another target for '+parts[picked][2]+'.');return}
placed.add(i);picked=-1;say('Correct · '+(parts[i][3]||parts[i][2]));update()}
for(let i of order){
let t=spot(i),b=word(i)
b.onclick=()=>pick(i);t.onclick=()=>place(i)
b.ondragstart=e=>{pick(i);e.dataTransfer.setData('text/plain',parts[i][2])}
t.ondragover=e=>{e.preventDefault();t.classList.add('dragover')}
t.ondragleave=()=>t.classList.remove('dragover')
t.ondrop=e=>{e.preventDefault();t.classList.remove('dragover');place(i)}
}
$('board').ondragover=e=>e.preventDefault()
$('board').ondrop=e=>{e.preventDefault();if(e.target.closest('.target'))return
let rect=$('board').getBoundingClientRect(),d=parts.map(([x,y])=>Math.hypot(e.clientX-rect.left-x*rect.width/w,e.clientY-rect.top-y*rect.height/h))
let m=Math.min(...d);if(m<35)place(d.indexOf(m));else say('Drop directly on a numbered target.')}
for(let el of content.querySelectorAll('[data-round]'))el.onclick=()=>{if(+el.dataset.round!==round)start(route,+el.dataset.round,inspect)}
$('qRetry').hidden=inspect;$('qRetry').onclick=()=>start(route,round)
$('qReveal').onclick=()=>start(route,round,!inspect,order)
if(route==='muscles')$('qNext').textContent=round?'Front view →':'Rear view →'
$('qNext').onclick=()=>start(route,(round+1)%deck.length)
update();say(inspect?'Select a name or a number to highlight its location.':'Drag a label onto a number, or tap the label and then the number.')
}
return {start,plates}
})()
