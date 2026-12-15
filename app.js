const $=id=>document.getElementById(id)
sources.push(['NCBI · Femoral region','https://www.ncbi.nlm.nih.gov/books/NBK538501/'],['Lower limb venous anatomy','https://pmc.ncbi.nlm.nih.gov/articles/PMC5381851/'],['Leukocyte recruitment in inflammation','https://pmc.ncbi.nlm.nih.gov/articles/PMC3994997/'])
stops[13][10]+=','+(sources.length-3);stops[16][10]+=','+(sources.length-1);stops[17][10]+=','+(sources.length-2)
const points=[[84,152],[84,110],[88,116],[91,121],[94,97],[74,96],[69,106],[79,111],[99,106],[100,115],[100,124],[96,115],[106,109],[79,202],[77,234],[73,250],[68,245],[72,202],[84,152]]
const speedSteps=[1,1.5,2,.25,.5]
let rig,paused=true,at=0,clock=0,speed=0,current=-1,last=performance.now(),pilot=false,labels=true,started=false,resume=false,answers={},request=false
const panel=$('panel'),content=$('content'),fmt=i=>String(i).padStart(2,'0'),station=()=>at===stops.length&&!selected?0:Math.min(stops.length-1,Math.floor(at))

function info(){
let i=station(),f=at-i,[name,area,wall,desc]=stops[i]
if(at===stops.length&&!selected)f=0
if(i!==current){
current=i;window.updateOrganShortcut?.();window.rememberStation?.();refreshLabels(i)
$('title').textContent=name;$('desc').textContent=desc;$('area').textContent=area
$('chapter').textContent=fmt(i+1)+' / '+stops.length+'  ·  '+area
$('wallTag').textContent=wall;$('cellTag').textContent='Erythrocyte'
let gas=!selected&&(i===6||i===15)
$('oxygen').textContent=gas?(i===6?'O₂ uptake':'O₂ delivery'):(i>=7&&i<15?'O₂-rich blood':'O₂-poor blood')
$('oxygen').style.setProperty('--dot',gas?'#7ff4df':i>=7&&i<15?'#ff8b77':'#8fcfff')
$('zoom').textContent=gas?'Microscopic cutaway':'Illustrative scale'
if(selected){$('area').textContent=active.system;$('oxygen').textContent=selected===6&&i>=6?'Urine':active.medium;$('oxygen').style.setProperty('--dot',active.accent);$('zoom').textContent='Schematic'}
$('up').textContent=selected&&i===stops.length-1?'End of route':stops[(i+1)%stops.length][0];$('quiz').textContent=answers[i]===undefined?'Quiz me':'Review'
Array.from($('dots').children).forEach((d,j)=>d.className=j===i?'past now':j<i?'past':'')
}
let point=points[i].map((n,j)=>n+(points[i+1][j]-n)*f)
if(i===17&&f>.7){point=[84,179-27*(f-.7)/.3]}else if(i===17){point=[72+12*f/.7,202-23*f/.7]}
if(!selected&&i===12){let sub=[[106,109],[95,143],[94,179],[79,202]],k=Math.min(2,Math.floor(f*3));point=sub[k].map((n,j)=>n+(sub[k+1][j]-n)*(f*3-k))}
if(selected)point=stops[i][12].map((v,k)=>v+((stops[i+1]||stops[i])[12][k]-v)*f)
$('pin').setAttribute('transform','translate('+point.join(' ')+')')
$('fill').style.width=(at/stops.length*100)+'%';$('scrub').value=Math.round(at*100)
}
function draw(){
info()
let [cell,wall,hasBlood,flow,path]=rig.update(at,clock,pilot)
let boxes=[],key=$('extra').getBoundingClientRect(),map=$('map').getBoundingClientRect()
if(key.width)boxes.push(key)
if(map.width)boxes.push(map)
for(let [el,pt] of [[$('cellTag'),cell],[$('wallTag'),wall],[$('flowTag'),flow],[$('pathTag'),path]]){
if(!pt||level<2&&pt.layer){el.hidden=true;continue}
let x=(pt.x*.5+.5)*innerWidth,y=(.5-pt.y*.5)*innerHeight-43
el.hidden=(!hasBlood&&el.id==='cellTag')||!labels||rig.looking||x<94||x>innerWidth-95||y<92||y>innerHeight*.69||pt.z>1||!selected&&el.id==='wallTag'&&[2,4,9,11,17].includes(current)&&at-current>.37
let half=el.textContent.length*3.4+15
if(el.id==='wallTag'&&level===2&&!rig.looking&&innerWidth>790&&hasBlood!==undefined){
x=Math.max(x,key.right+half+12);y=Math.max(155,Math.min(y,innerHeight*.43))
if(x>innerWidth*.55)x=innerWidth*.36
}
if(el.id==='pathTag'){x=innerWidth*.50;y=innerHeight*.24}
if(el.id==='flowTag'){x=innerWidth*.635;y=innerHeight*.34}
if(!el.hidden&&boxes.some(b=>x+half>b.left-7&&x-half<b.right+7&&y+44>b.top&&y-17<b.bottom))el.hidden=true
if(!el.hidden)boxes.push({left:x-half,top:y-17,right:x+half,bottom:y+44})
el.style.left=x+'px';el.style.top=y+'px'}
}
function run(on){
paused=!on;if(on){if(heart.flight&&at>=2.31)heart.rewind();started=true;if(at>=stops.length)at=0}
$('play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(on?'M6 4H9V20H6ZM15 4H18V20H15Z':'M6 4L20 12 6 20Z')+'"/></svg>'+(on?'Pause':at>=stops.length?'Replay':started?'Resume':'Dive')
if(!on&&heart.flight&&at>=2.31)heart.finish();last=performance.now();schedule()}
function schedule(){if(!request){request=true;requestAnimationFrame(tick)}}
function tick(t){request=false;let dt=Math.max(0,Math.min(.12,(t-last)/1000));last=t
if(!paused){clock+=dt*speedSteps[speed];at+=dt*speedSteps[speed]/13
if(heart.flight&&at>=2.31){at=2.31;run(false);heart.finish()}
if(at>=stops.length){at=stops.length;run(false)}}
draw();if(!paused)schedule()}
function go(n){if(heart.flight)heart.leave();at=(n+stops.length)%stops.length;rig.reset();if(paused)run(false);draw()}
function jump(n){panel.close();resume=false;go(n);run(false)}
function mode(b){pilot=b;$('pilot').setAttribute('aria-pressed',b);$('chase').setAttribute('aria-pressed',!b);rig.reset();draw()}
$('pilot').onclick=()=>mode(true);$('chase').onclick=()=>mode(false);$('world').ondblclick=()=>{rig.reset();draw()}
$('world').addEventListener('pointermove',e=>{if(e.buttons&&paused)schedule()})
$('play').onclick=()=>run(paused);$('next').onclick=()=>selected&&station()===stops.length-1?indexView():go(station()+1);$('prev').onclick=()=>go(station()-1)
$('speed').onclick=()=>{speed=(speed+1)%speedSteps.length;$('speed').textContent=speedSteps[speed]+'×'}
$('tags').onclick=()=>{level=(level+2)%3;labels=level>0;refreshLabels(station());draw()}
$('scrub').oninput=e=>{if(heart.flight)heart.leave();at=+e.target.value/100;rig.reset();run(false);draw()}
$('expand').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
if(!document.fullscreenEnabled)$('expand').hidden=true
function show(html){
if(!panel.open){resume=!paused;run(false);panel.showModal()}
content.innerHTML=html;panel.scrollTop=0}
$('close').onclick=()=>panel.close()
panel.onclose=()=>{panel.classList.remove('wide');if(resume)run(true);resume=false}
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}}
const refs=ids=>ids.map(n=>'<a target="_blank" rel="noopener noreferrer" href="'+sources[n][1]+'">'+sources[n][0]+' ↗</a>').join('')
installRoute(0)
$('map').style.cursor='pointer'
$('notes').onclick=()=>{
let i=station(),s=stops[i]
show('<div class="caps">Station '+fmt(i+1)+' · '+s[1]+'</div><h2>'+s[0]+'</h2><h3>What to look for</h3><p>'+s[3]+'</p>'+(selected?slice(i):diagram(i))+'<h3>Structure key</h3>'+labelsList(i)+'<h3>Structure and function</h3><p>'+s[4]+'</p>'+(!selected&&[6,15].includes(i)?'<p>In the cutaway, cyan dots represent O₂ and cream dots represent CO₂. Red cells stay inside the vessel.</p>':'')+'<h3>Route position</h3><p>'+(selected&&!i?'Start':stops[(i+stops.length-1)%stops.length][0])+' → <b>'+s[0]+'</b> → '+(selected&&i===stops.length-1?'Finish':stops[(i+1)%stops.length][0])+'</p><button onclick="$(\'quiz\').click()">Test yourself →</button><h3>Reading</h3>'+refs(s[10].split(','))+'<button onclick="$(\'about\').click()">Scale and model limitations</button>')}
function quiz(){
let i=station(),s=stops[i],a=answers[i],score=Object.values(answers).filter(n=>n===0).length
let order=[[1,0,2],[2,1,0],[0,2,1],[2,0,1],[0,1,2],[1,2,0]][(i*5+Math.floor(i/4))%6]
show('<div class="caps">Checkpoint '+fmt(i+1)+' / '+stops.length+'</div><h2>'+(selected&&a===undefined?'Identify the structure':s[0])+'</h2><p>'+s[5]+'</p>'+order.map(n=>'<button '+(a===undefined?'onclick="answer('+n+')"':'disabled class="'+(n===0?'selected':n===a?'missed':'')+'"')+'>'+s[n+6]+'</button>').join('')+(a!==undefined?'<h3>'+(a===0?'Correct':'Review the highlighted answer')+'</h3><p>'+s[9]+'</p><button onclick="nextQuiz()">Next checkpoint →</button>':'')+'<p>'+score+' correct · '+Object.keys(answers).length+' attempted</p><button onclick="$(\'notes\').click()">Review study notes</button>'+(Object.keys(answers).length===stops.length?'<button onclick="answers={};current=-1;draw();quiz()">Start a new attempt</button>':''))}
function nextQuiz(){go(station()+1);quiz()}
function answer(n){answers[station()]=n;current=-1;draw();quiz()}
$('quiz').onclick=quiz
$('about').onclick=()=>show('<div class="caps">Vessel · Anatomy lab</div><h2>About the model</h2><p>Explore independent paths through adult anatomy. Routes opens the atlas. Select the body map for labelled organ shortcuts. The route name opens the current list of stops. Each new route repositions the probe. The camera can represent air, food or fluid, depending on the pathway. It cannot cross an intact organ barrier. In 3D, drag to look around and double-click or select a view to face forward. Without graphics acceleration, still views advance by station. Space plays or pauses. Arrow keys move one station.</p><h3>Reading the visuals</h3><p>The body map is an anterior schematic. R and L refer to the patient. The pinpoint indicates an approximate region. The structure key names related landmarks, including those beyond the visible wall. Tissue colours, textures and openings are symbolic. In the circulation overview blue marks lower oxygen content. Real venous blood is dark red. The submarine, lights and transparent viewing conditions are fictional.</p><h3>Scale and timing</h3><p>Vessels and heart chambers share an exaggerated, curved visual corridor. Branches, flow paths, wall thickness, cell density and relative dimensions are simplified. The tracked red cell is magnified for comparison. In real capillaries red cells can deform and pass in single file. A submarine cannot physically travel this route.</p><p>The animation compresses multiple cardiac cycles. Valves are shown partially open on approach, with stylised movement for passage. Flow speeds, pressures and oxygen changes are qualitative. The colour transitions are illustrative. Microscopic cutaways reveal structures outside the lumen.</p><h3>Educational use</h3><p>This is an introductory study aid, not a clinical simulation or a substitute for a dissection atlas. The model has not undergone independent clinical review.</p><h3>References</h3>'+refs(sources.map((s,i)=>i))+'<p>Rendered with Three.js · MIT licence.</p>')
onkeydown=e=>{if(document.getElementById("academy")?.hidden===false||panel.open||e.target.matches('input')||e.code==='Space'&&e.target.matches('button:focus-visible,a'))return
if(e.code==='Space'){e.preventDefault();run(paused)}
if(e.code==='ArrowRight')$('next').click()
if(e.code==='ArrowLeft')go(station()-1)}
onresize=()=>{if(rig){rig.resize();schedule()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)run(false)})
function studyMode(){
let canvas=$('world'),shown=-1
$('mode').hidden=$('tags').hidden=$('labels').hidden=true
let note=document.createElement('span');note.className='tag';note.textContent='Still views';$('top').append(note)
canvas.style.cursor='default'
rig={reset(){},resize(){},update(){
let key=selected+'-'+current
if(key!==shown){shown=key;canvas.style.background='center / cover no-repeat url("'+(selected?window.atlasImages[selected][current]:window.stationViews[current])+'")'}
return [{x:0,y:0,z:0},{x:0,y:0,z:0}]}}
draw();$('boot')?.remove()}
try{
if(location.hash==='#study')studyMode()
else{rig=dive($('world'));draw();$('boot').remove()
$('world').addEventListener('webglcontextlost',e=>{e.preventDefault();run(false);studyMode()})}}
catch(e){console.warn('3D unavailable. Switching to still views.',e);studyMode()}
if(location.hash==='#heart')heart.open()
