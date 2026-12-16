(()=>{
const desk=document.createElement('div')
desk.id='academy'
document.body.appendChild(desk)
const button=(id,label)=>'<button id="'+id+'">'+label+'</button>'
const phases=['Atrial contraction','Pressure rises','Ejection','Pressure falls','Filling']
const edges=[0,.15,.21,.48,.55,.8]
const labels=['The P wave precedes atrial contraction, which tops up ventricular filling. The mitral and tricuspid valves are open.','Isovolumetric contraction · Mitral and tricuspid closure contributes to S1. All valves are closed as pressure rises.','Ventricular pressure opens the aortic and pulmonary valves. Blood enters the great arteries.','Isovolumetric relaxation · Aortic and pulmonary closure contributes to S2. All valves are closed as pressure falls.','Ventricular pressure falls below atrial pressure. The atrioventricular valves open and passive filling begins.']
const stations=['SA node → atria','AV nodal delay','His → bundle branches','Purkinje network','Ventricular plateau','Ventricular recovery','Electrical baseline']
const signals=['SA','AV','His','Purkinje','Plateau','T wave']
const soundNames=['Normal','Aortic stenosis','Mitral regurgitation']
const pins=[['Aorta','Carries blood from the left ventricle into the systemic circulation.'],['Pulmonary trunk','Carries blood from the right ventricle towards the lungs.'],['Right atrial appendage','A muscular pouch extending from the right atrium.'],['Right ventricle','Forms much of the anterior surface and pumps into the pulmonary trunk.'],['Left ventricle','Forms the apex and pumps into the aorta.'],['Left anterior descending artery','Runs in the anterior interventricular groove towards the apex.'],['Superior vena cava','Returns systemic venous blood from above the diaphragm to the right atrium.']]
const cut=`<svg viewBox="0 0 490 420" id="cut" role="img" aria-label="Schematic of four chambers and outflow tracts. Patient right appears on the left.">
<defs><linearGradient id="muscle"><stop stop-color="#8c3655"/><stop offset="1" stop-color="#e36b60"/></linearGradient>
<linearGradient id="rightBlood" x2=".3" y2="1"><stop stop-color="#347fac"/><stop offset="1" stop-color="#123960"/></linearGradient>
<linearGradient id="leftBlood" x2=".6" y2="1"><stop stop-color="#cc484f"/><stop offset="1" stop-color="#732137"/></linearGradient>
<marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L8 4L0 8" fill="#b8f9ef"/></marker></defs>
<path fill="url(#muscle)" d="M75 170C31 50 194 27 237 108Q335 9 400 102C452 213 390 351 304 397Q71 350 75 170"/>
<g stroke-width="36" fill="none"><path stroke="#3d89b2" d="M185 255Q220 202 214 116L214 62Q214 36 156 35"/><path stroke="#d76362" d="M299 251Q259 155 270 63C274 4 346 12 342 62"/></g>
<path fill="url(#rightBlood)" d="M94 188Q58 81 132 80Q192 78 192 145L182 188Z"/>
<path fill="url(#leftBlood)" d="M308 188Q280 82 355 85Q426 94 389 188Z"/>
<g id="cavities"><path fill="url(#rightBlood)" d="M94 188H182L197 161H232L246 349Q82 270 94 188"/>
<path fill="url(#leftBlood)" d="M252 161H288L308 188H389Q382 303 302 360Q251 308 252 161"/></g>
<g font-size="14" font-weight="bold" fill="#fff" text-anchor="middle"><text x="136" y="134">RA</text><text x="352" y="134">LA</text><text x="181" y="267">RV</text><text x="309" y="282">LV</text>
<text x="117" y="39">Lungs</text><text x="382" y="39">Body</text></g>
<g id="leaf" stroke="#fff2cd" stroke-width="6" stroke-linecap="round" fill="none"></g>
<g id="flowLines" stroke="#b8f9ef" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#arr)" fill="none"></g>
<g stroke="#b4cedd" stroke-width="1" fill="none"><path d="M16 199H76L94 188M470 199H410L389 188M112 61H174L197 161M380 61H305L288 161"/></g>
<g fill="#e0eef6" font-size="13"><text x="9" y="186">Tricuspid</text><text x="423" y="186">Mitral</text><text x="103" y="77">Pulmonary</text><text x="333" y="77">Aortic</text></g>
<g id="wire" fill="none" stroke-width="3.5" stroke-linecap="round"><g><path d="M100 100Q125 50 233 103T375 103M100 100Q110 155 191 160"/><circle cx="100" cy="100" r="7"/></g><circle cx="191" cy="160" r="7"/><path d="M191 160Q240 177 241 214L232 315M241 214L278 333"/><path d="M232 315Q130 269 117 220M218 306L207 265M278 333Q307 384 370 222M335 310L349 259"/></g>
<text id="nodes" x="77" y="95" fill="#ffdd94" font-size="13">SA<tspan x="164" y="164">AV</tspan></text>
</svg>`
desk.innerHTML=`<div id="innerAcademy"><div class="aNav"><a class="medLink" href="https://www.3sci.com" target="_blank" rel="noopener"><img src="${document.querySelector('.clinic img').src}" alt="">Medical <b>Media</b></a>
<div>${button('aBack','← Back')}${button('aHome','Home')}${button('aAbout','Sources')}</div></div>
<div id="aGrid">
<div id="heroText"><div class="caps">Vessel　 /　 Anatomy Lab</div><h1>The beating<br> heart<span>.</span></h1><p>Follow a single heartbeat from the first electrical signal to the closing of the valves.</p>
${button('launchBeat','Explore the cardiac cycle　→')}<div id="continueSlot"></div></div>
<div id="aModel"><div id="aViews">${['Surface','Valves','Conduction'].map((s,i)=>button('aview'+i,s)).join('')}</div>
<div id="aStage"><canvas id="heartCanvas" aria-label="Rotatable 3D heart. Drag to turn."></canvas><div id="aPins">${pins.map(([n],i)=>'<button title="'+n+'" aria-label="'+n+'" id="pinA'+i+'">'+(i+1)+'</button>').join('')}</div><div id="cutBox">${cut}</div></div>
<div id="aTools">${button("showPins","Labels")}<span>Drag to rotate</span>${button('minusZoom','−')}${button('zeroZoom','Reset')}${button('plusZoom','+')}</div>
<div id="pinText"></div><div id="cutCaption"></div><div id="signals">${signals.map((name,i)=>button('signal'+i,name)).join('')}</div></div>
<div id="aRead"><div class="caps">Cardiac cycle　 /　 75 bpm</div>
<div class="aRow"><select id="aDisease" aria-label="Compare valve conditions">${soundNames.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select>${button('aSound','Sound off')}</div>
<h2 id="aPhase"></h2><p id="aExplain"></p>
<div id="aGraph"><canvas id="ecg" aria-label="Schematic ECG above left heart pressure traces"></canvas><input type="range" id="aScrub" min="0" max="799" aria-label="Time in cardiac cycle, milliseconds"></div>
<div id="pressures"></div>
<div class="aRow">${button('aPlay','Pause')}${button('aSlow','¼ speed')}${button('aStep','Step →')}<b id="aTime"></b></div>
<div id="phaseList">${phases.map((n,i)=>button('phase'+i,n)).join('')}</div>
<div id="aDetail"></div><small>Illustrative values in mmHg · Synthesised sounds</small></div>
</div><div id="aChoices">
<button id="goLung"><b>Lung Lab</b><span>Breathing · Gas exchange · Disease</span><em>↗</em></button>
<button id="goSub"><b>Submarine explorer</b><span>27 routes · 160 stations</span><em>↗</em></button>
<button id="goCase"><b>Coronary Heart Lab</b><span>Compare plaque and clot · Patient case</span><em>↗</em></button>
<button id="goReview"><b>Label the heart</b><span id="aScore">Anatomy labelling</span><em>↗</em></button></div></div>`
document.querySelector('.brand').firstElementChild.outerHTML='<button id="backAcademy" aria-label="Medical Media home" title="Home">Home</button>'
const homeNav=$('backAcademy'),stage=$('heartCanvas'),cutBox=$('cutBox')
let model,screen='',playing=true,slow=true,view=0,disease=0,time=.265,prev=0,raf=0,ctx,sound=false,oldPhase=-1
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
try{model=cardiacModel(stage)}catch(e){view=1;console.warn('Using cardiac section',e)}
const read=()=>{try{return JSON.parse(localStorage.getItem('vessel.last')||'null')}catch{return null}}
const remember=(dest)=>{try{localStorage.setItem('vessel.last',JSON.stringify(dest))}catch{}}
let pinOn=true
function selectPin(i){
$('pinText').innerHTML='<b>'+pins[i][0]+'</b> · '+pins[i][1]
pins.forEach((_,j)=>$('pinA'+j).setAttribute('aria-pressed',i===j))}
pins.forEach((_,i)=>$('pinA'+i).onclick=()=>selectPin(i))
selectPin(5)
$('showPins').onclick=()=>{pinOn=!pinOn;drawView()}
let lastStop=''
homeNav.insertAdjacentHTML('beforebegin',button('subBack','← Back'))
$('close').insertAdjacentHTML('afterend',button('panelBack','← Back'))
let trail=Array.isArray(history.state?.trail)?history.state.trail:[],lesson=''
function record(entry){
 trail.push(entry)
 if(trail.length>60)trail.shift()
}
const abdominal=k=>Object.hasOwn(abdomen.labs,k)
function previous(){
 const entry=trail.pop()
 if(entry)return change(entry.dest,entry.stop,true,entry.tab)
 if(['radiology','pathology','histology'].includes(screen))return change('labs',null,true)
 const n=screen==='sub'?selected:validOrbit(screen)?+screen.slice(5):-1
 change(lesson?'beat':n===1||n===2?'brain':n===4?'lung':n===0||n===3?'beat':abdomen.key(n)||'home',null,true)
}
$('aBack').onclick=$('subBack').onclick=previous
$('panelBack').onclick=()=>lesson?previous():panel.close()
function insidePath(path){
 const m=/^sub\/(\d{1,2})\/(\d{1,2})$/.exec(path)
 if(m&&journeys[+m[1]]?.rows?.[+m[2]])return [+m[1],+m[2]]
}
function address(dest){
 if(location.hash==='#study'||location.hash==='#'+dest)return
 try{history.replaceState({trail},'','#'+dest)}catch{location.replace('#'+dest)}
}
window.rememberStation=()=>{
 if(screen!=='sub')return
 let key=selected+'-'+station()
 if(lastStop!==key){
 if(lastStop&&+lastStop.split('-')[0]!==selected)record({dest:'sub',stop:lastStop.split('-').map(Number)})
 lesson=''
 lastStop=key;remember([selected,station()]);address('sub/'+selected+'/'+station())}
}
const lungs=createLungLab(desk,change),school=createSchool(desk,change,read)
const validOrbit=d=>/^orbit\d{1,2}$/.test(d)&&+d.slice(5)<journeys.length
$('goLung').onclick=()=>change('lung')
function change(dest,restore,back=false,tab=0){
if(screen&&!back){
 if(screen==='sub'&&!lesson){
  if(dest!=='sub'||!restore||restore[0]!==selected||restore[1]!==station())record({dest:screen,stop:[selected,station()]})
 }else if(!lesson&&screen!==dest)record({dest:screen,tab:studies.routes(screen)?studies.snapshot():validOrbit(screen)?+$('organBar').dataset.topic:screen==='brain'||abdominal(screen)?[0,1,2].find(i=>$('nt'+i)?.getAttribute('aria-pressed')==='true'):0})
}
lesson=dest==='heart'||dest==='review'?dest:''
$('aBack').disabled=dest==='home'&&!trail.length
school.stop();lungs.leave()
cancelAnimationFrame(raf);resume=false;panel.close();run(false);screen=dest
if(dest!=='beat')setSound(false)
let visible=studies.routes(dest)||abdominal(dest)||validOrbit(dest)||dest==='brain'||dest==='home'||dest==='beat'||dest==='lung'
desk.hidden=!visible
for(let el of document.body.children)if(![desk,panel].includes(el)&&el.tagName!=='SCRIPT')el.inert=visible
if(dest!=='sub')address(dest)
if(!visible){
lastStop=''
if(dest==='heart'||dest==='review'){dest==='review'?anatomyQuiz.start(3):heart.page(0);remember(dest)}
else if(restore)choose(...restore)
else if(dest==='sub'){let saved=read();if(Array.isArray(saved)&&journeys[saved[0]]?.rows?.[saved[1]])choose(...saved);else $('subAll').click()}
screen='sub';return}
desk.dataset.screen=dest;desk.scrollTop=0;school.enter(dest,tab)
if(abdominal(dest)){remember(dest);return}
if(validOrbit(dest)||studies.routes(dest))return
if(dest==='brain'){if(tab)$('nt'+tab).click();remember(dest);return}
if(dest==='lung'){remember(dest);lungs.enter();return}
remember(dest);playing=!reduced
prev=0;oldPhase=-1;drawView();raf=requestAnimationFrame(frame)
}
$('launchBeat').onclick=()=>change('beat')
$('goSub').onclick=()=>change('sub')
$('goCase').onclick=()=>change('heart')
$('goReview').onclick=()=>change('review')
homeNav.onclick=$('aHome').onclick=()=>change('home')
$('aAbout').onclick=()=>{if(studies.routes(screen))return studies.sources();if(abdominal(screen))return abdomen.notes(screen);if(validOrbit(screen)&&abdomen.key(+screen.slice(5)))return abdomen.notes(abdomen.key(+screen.slice(5)));if(screen==='brain'||screen==='home'||validOrbit(screen))return school.notes();if(screen==='lung')return lungs.notes();stopTones();show(`<div class="caps">Medical Media · Teaching model</div><h2>Read the cardiac cycle</h2><p>One example beat lasts 800 ms at 75 beats per minute. Pause, scrub the ECG or select a phase. A quarter speed stretches the intervals between sounds. Use Valves for flow and Conduction for the electrical sequence.</p>
<h3>What is simplified?</h3><p>The 3D surface is a procedural illustration, not a patient scan. Coronary branches and vessel positions are approximate. The section rearranges the outflow tracts and omits inflow vessels. RA and LA are the right and left atria. RV and LV are the ventricles. Cyan arrows indicate flow. Gold marks conduction.</p><p>ECG shape, pressures, timing and sounds are teaching examples. Right and left valve events are grouped. The two disorders isolate selected valve, flow, pressure and murmur changes. The rhythm and external model are held constant. Murmurs are synthesised, not clinical recordings. No diagnosis or severity grading is possible. Pending clinical review.</p><h3>Further reading</h3>
<a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/books/NBK459327/">NCBI · Cardiac cycle ↗</a>
<a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/books/NBK549803/">NCBI · ECG and conduction ↗</a>
<a target="_blank" rel="noopener" href="https://www.msdmanuals.com/professional/cardiovascular-disorders/approach-to-the-cardiac-patient/cardiac-auscultation">MSD Manual · Heart sounds ↗</a>
<a target="_blank" rel="noopener" href="https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-stenosis">MSD Manual · Aortic stenosis ↗</a>
<a target="_blank" rel="noopener" href="https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/mitral-regurgitation">MSD Manual · Mitral regurgitation ↗</a>`)}
const phase=t=>edges.findLastIndex(n=>n<=t)
function drawView(){
visuals.cardiac(view)
let surface=model&&(screen==='home'||view===0)
$('showPins').setAttribute('aria-pressed',pinOn)
$('pinText').hidden=$('aPins').hidden=!surface||screen==='home'||!pinOn
$('signals').hidden=screen==='home'||view!==2
stage.hidden=!surface;cutBox.hidden=!!surface
$('aTools').hidden=!surface||screen==='home'
$('wire').style.display=$('nodes').style.display=view===2?'':'none'
for(let i=0;i<3;i++)$('aview'+i).setAttribute('aria-pressed',i===view)
$('aview0').disabled=!model
$('cutCaption').hidden=!!surface||screen==='home'
$('aPlay').textContent=playing?'Pause':'Play'
$('aSlow').textContent=slow?'¼ speed':'1× speed'
$('aSlow').setAttribute('aria-pressed',slow)
oldPhase=-1
}
signals.forEach((_,i)=>$('signal'+i).onclick=()=>seek([.023,.086,.12,.147,.28,.394][i]))
for(let i=0;i<3;i++)$('aview'+i).onclick=()=>{view=i;drawView()}
for(let [el,d] of [['minusZoom',-.14],['plusZoom',.14],['zeroZoom',0]])$(el).onclick=()=>model.adjust(d)
$('aDisease').onchange=e=>{disease=+e.target.value;trace.cache=null;view=1;drawView();stopTones()}
function stopTones(){if(ctx)for(let node of activeAudio){try{node.stop()}catch{}}activeAudio.clear()}
const activeAudio=new Set()
function setSound(enabled){
try{
if(enabled){if(!ctx)ctx=new AudioContext();ctx.resume()}else stopTones()
sound=enabled;$('aSound').textContent=sound?'Sound on':'Sound off';$('aSound').setAttribute('aria-pressed',sound)
}catch{$('aSound').textContent='Audio unavailable';sound=false}}
$('aSound').onclick=()=>setSound(!sound)
function tone(second){
if(!sound||!ctx)return
const start=ctx.currentTime
function source(n,gain,duration,delay=0){
let at=start+delay
n.connect(gain);gain.connect(ctx.destination);activeAudio.add(n)
n.onended=()=>{activeAudio.delete(n);n.disconnect();gain.disconnect()}
n.start(at);n.stop(at+duration)}
for(let j=0;j<2;j++){
let o=ctx.createOscillator(),g=ctx.createGain()
o.frequency.value=(second?88:58)+j*35
g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(.135/(j+1),start+.008+j*.018);g.gain.exponentialRampToValueAtTime(.0001,start+(second?.104:.145))
source(o,g,.16,j*.012)}
if(!second&&disease){
let sten=disease===1,duration=(sten?.269:.33)*(slow?4:1),delay=sten?(slow?.24:.06):0
let buf=ctx.createBuffer(1,Math.ceil(duration*ctx.sampleRate),ctx.sampleRate),samples=buf.getChannelData(0),noise=ctx.createBufferSource()
let y=0
for(let i=0;i<samples.length;i++){let x=i/samples.length;y+=((Math.random()*2-1)-y)*(sten?.035:.084);samples[i]=y*(sten?Math.sin(x*Math.PI):Math.min(1,x*30,(1-x)*30))}
noise.buffer=buf;let gain=ctx.createGain();gain.gain.value=.42;source(noise,gain,duration,delay)}
}
function seek(t){time=t;playing=false;stopTones();drawView()}
$('aStep').onclick=()=>seek(edges[(phase(time)+1)%5]+.003)
$('aPlay').onclick=()=>{playing=!playing;stopTones();drawView()}
$('aSlow').onclick=()=>{slow=!slow;stopTones();drawView()}
$('aScrub').oninput=e=>seek(+e.target.value/1000)
for(let i=0;i<5;i++)$('phase'+i).onclick=()=>seek(edges[i]+.004)
function pressure(t){
let nodes=[[0,6,10,86],[.092,10,14,83],[.15,12,12,81],[.18,39,13,80],[.21,80,10,80],[.26,110,8,108],[.31,122,8,120],[.39,114,9,113],[.48,99,12,99],[.488,90,12,96],[.5,63,13,99],[.55,13,13,96],[.615,3,8,93],[.72,5,7,89],[.8,6,10,86]]
let i=nodes.findIndex(n=>n[0]>t);if(i<1)i=nodes.length-1
let a=nodes[i-1],b=nodes[i],f=(t-a[0])/(b[0]-a[0])
let v=a.slice(1).map((x,j)=>x+f*(b[j+1]-x))
if(disease===1&&t>.21&&t<.48)v[0]+=54*Math.sin(Math.PI*(t-.21)/.27)
if(disease===2&&t>.15&&t<.55){let b=Math.max(0,Math.min((t-.15)/.33,(.55-t)/.07));v[1]+=16*b}
return v}
const graph=$('ecg'),brush=graph.getContext('2d'),colorsP=['#ff887e','#ffcf77','#92bbff']
function trace(){
let w=graph.clientWidth,h=graph.clientHeight;if(!w)return
if(graph.width!==w*2||graph.height!==h*2){graph.width=w*2;graph.height=h*2;brush.scale(2,2)}
let g=brush
g.clearRect(0,0,w,h);g.fillStyle='#182e3c'
for(let x=0;x<w;x+=w/20)g.fillRect(x,0,1,h)
for(let y=0;y<h;y+=h/10)g.fillRect(0,y,w,1)
let wave=(t,c,d)=>Math.exp(-((t-c)**2)/(d*d))
function line(c,fn){g.beginPath();g.lineWidth=1.7;g.strokeStyle=c;for(let i=0;i<=360;i++){let t=i/450;g.lineTo(t*w/.8,fn(t)*h)}g.stroke()}
line('#81f3d8',t=>.282-.055*wave(t,.036,.022)+.045*wave(t,.116,.008)-.236*wave(t,.132,.008)+.085*wave(t,.149,.01)-.085*wave(t,.394,.052))
let vals=trace.cache??=Array.from({length:361},(_,i)=>pressure(i/450))
colorsP.forEach((c,j)=>line(c,t=>.977-vals[Math.round(t*450)][j]/342))
g.fillStyle='#cbdded';g.font='bold 10px Arial'
for(let [s,t,y] of [['P',.035,.184],['QRS',.175,.098],['T',.39,.15],['S1',.15,.445],['S2',.48,.445]])g.fillText(s,t*w/.8-4,y*h)
for(let t of [.15,.48]){g.fillStyle='#d7e5fa52';g.fillRect(t*w/.8,.48*h,1,.52*h)}
g.fillStyle='#ffffffcc';g.fillRect(time*w/.8,0,1.6,h)
}
function section(v,p,signal){
let av=p===0||p===4,out=p===2,mr=disease===2&&!av&&p!==3
visuals.beat(signal,av,out,mr,disease,time)
let leaflet=(x,y,r,f)=>[-1,1].map(k=>'<path d="M'+(x+k*r)+' '+y+' l'+(-k*r*Math.cos(f))+' '+(r*Math.sin(f))+'"/>').join('')
$('leaf').innerHTML=leaflet(138,188,44,av?1.1:0)+leaflet(348.5,188,40.5,av?1.1:mr?.61:0)+leaflet(214.5,161,17.5,out?-1.28:0)+leaflet(270,161,18,out?(disease===1?-.59:-1.28):0)
let flow=av?['M138 147V237','M349 147V237']:out?['M214 215V87','M270 215V87']:[]
if(mr)flow.push('M348 226V145')
$('flowLines').innerHTML=flow.map(d=>'<path stroke-dashoffset="'+(-time*180)+'" d="'+d+'"/>').join('')
$('cavities').setAttribute('transform','translate(0 '+(161*.12*v)+') scale(1 '+(1-.12*v)+')')
Array.from($('wire').children).forEach((n,i)=>n.setAttribute('stroke',i===signal?'#ffe060':'#ffc26062'))
$('cutCaption').textContent=view===2?stations[signal]:(av?'AV valves open · Filling':out?'Semilunar valves open':'Semilunar valves closed')+(mr?' · Mitral leak':'')
}
function frame(now){
let dt=prev?Math.min(.1,(now-prev)/1000):0;prev=now
const home=screen==='home'
if(!desk.hidden&&!panel.open&&!document.hidden){
let before=time
if(home?!reduced:playing)time=(time+dt*(home?1:slow?.25:1))%.8
let p=phase(time),signal=[.068,.11,.13,.16,.34,.47,.81].findIndex(n=>time<n)
if(!home&&playing){for(let at of [.15,.48])if(before<at&&time>=at)tone(at===.48)}
let smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
let v=smooth((time-.21)/.27)*(1-smooth((time-.55)/.21)),a=Math.sin(Math.PI*Math.min(1,time/.17))
if(view===2&&screen==='beat')signals.forEach((_,i)=>$('signal'+i).setAttribute('aria-pressed',i===signal))
if(stage.hidden)section(v,p,signal)
else {
let dots=model.render(time/.8,v,a,home)
if(!home&&pinOn){$('aPins').hidden=!model.front()
dots.forEach((q,i)=>{let el=$('pinA'+i);el.style.left=(q.x+1)*50+'%';el.style.top=(1-q.y)*50+'%';el.hidden=Math.abs(q.x)>.93||Math.abs(q.y)>.92})}
}
if(!home){
if(p!==oldPhase){
$('aPhase').textContent=phases[p];$('aExplain').textContent=disease===2&&[1,3].includes(p)?(p===1?'S1 marks the start of systole. In this example the mitral leaflets fail to seal. Blood moves back into the left atrium.':'S2 marks semilunar closure. A leaking mitral valve alters the normal constant-volume phases.'):labels[p]
for(let i=0;i<5;i++)$('phase'+i).setAttribute('aria-pressed',i===p)
$('aDetail').textContent=['S1 comes just after ventricular depolarisation begins. S2 marks the end of ejection.','Aortic stenosis · The narrowed valve creates a pressure gradient during ejection. Listen for a murmur that grows and fades between S1 and S2.','Mitral regurgitation · A leaking valve allows systolic backflow into the left atrium. Listen for a sustained murmur from S1 to S2.'][disease];oldPhase=p}
trace();$('aScrub').value=Math.floor(time*1000);$('aTime').textContent=Math.floor(time*1000)+' ms'
$('pressures').innerHTML=pressure(time).map((n,i)=>'<span style="color:'+colorsP[i]+'">'+['LV','LA','Aorta'][i]+' <b>'+Math.round(n)+'</b></span>').join('')}
}
if(!desk.hidden)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{prev=0;if(document.hidden)stopTones()})
document.addEventListener('keydown',e=>{if(!desk.hidden&&!panel.open&&e.target===document.body&&screen==='beat'){if(e.code==='Space'){e.preventDefault();$('aPlay').click()}if(e.code==='ArrowRight')$('aStep').click()}})
function navigate(){
 const target=location.hash.slice(1),inside=insidePath(target)
 if(target==='maps')return change('systems')
 if(target==='map-muscles-rear'){change('systems');visuals.open('muscles',1);return}
 if(target.startsWith('map-')&&Object.hasOwn(visuals.maps,target.slice(4))){change('systems');visuals.open(target.slice(4));return}
 if(inside){if(screen!=='sub'||selected!==inside[0]||station()!==inside[1])change('sub',inside);return}
 if(target==='study'){desk.hidden=true;screen='sub';return}
 change(studies.routes(target)||abdominal(target)||validOrbit(target)||['brain','lung','beat','home','sub','review','heart'].includes(target)?target:'home')
}
window.addEventListener('hashchange',navigate)
navigate()
})()
