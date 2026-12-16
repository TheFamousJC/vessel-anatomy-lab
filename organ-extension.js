const extraLabs=(()=>{
const open='https://openstax.org/books/anatomy-and-physiology-2e/pages/',nih='https://www.ncbi.nlm.nih.gov/books/',niddk='https://www.niddk.nih.gov/health-information/digestive-diseases/'
const atlas={
pancreas:['Pancreas','Acini, islets and the duct system',10,0,'pancreas.png',nih+'NBK532912/',
'The head sits within the curve of the duodenum. Follow the tapering gland towards the spleen.',
'Acini release digestive enzymes into small ducts. Duct cells supply bicarbonate-rich fluid. Islets release hormones into blood.',
[[24,117,'Duodenum','The first segment of the small intestine receives pancreatic juice.'],[82,135,'Head','The wide end lies within the duodenal curve.'],[123,112,'Neck','Short segment anterior to the formation of the portal vein.'],[177,114,'Body','Extends across the posterior abdominal wall.'],[262,106,'Tail','Approaches the splenic hilum.'],[101,169,'Distal duodenal limb','Continues towards the jejunum.']],
[[49,138,'Duct outlet region','Pancreatic secretions enter the descending duodenum. The biliary junction is omitted.'],[115,120,'Main pancreatic duct','Collects juice from branches along the gland.'],[167,103,'Side branch','Small tributaries drain lobules into the main duct.'],[84,148,'Pancreatic lobules','Contain clusters of enzyme-secreting acini.'],[221,115,'Distal duct','Follow this channel from the tail towards the head.'],[26,104,'Duodenal wall','The duct traverses this wall before entering the lumen.']],
'Pancreatitis',niddk+'pancreatitis/treatment',['Gland','Inflammation','Fluid collection'],['Identify the main duct and neighbouring duodenum.','The shaded region represents inflamed tissue. Acute pancreatitis may cause swelling of the gland.','Fluid may collect around the pancreas. Only some collections mature into pseudocysts.'],
['<ellipse cx="160" cy="114" rx="75" ry="34" fill="#ec5044" fill-opacity=".48"/>','<ellipse cx="163" cy="157" rx="38" ry="25" fill="#682e29" stroke="#e6aa78" stroke-width="4"/>']],
spleen:['Spleen','Splenic circulation and immune tissue',11,0,'spleen.png',nih+'NBK537307/',
'The spleen lies beneath the left diaphragm. Its visceral surface carries the hilum where vessels enter and leave.',
'White pulp surrounds arterial branches and supports immune responses. Red pulp filters blood and removes ageing erythrocytes.',
[[102,117,'Visceral surface','Faces adjacent abdominal organs.'],[160,21,'Superior notch','A notch may persist along the superior border.'],[202,125,'Hilum','Vessels and nerves pass through this region.'],[251,120,'Splenic artery','Supplies arterial blood from the coeliac trunk.'],[249,140,'Splenic vein','Drains towards the portal circulation.'],[129,232,'Inferior border','The margin curves around the inferior part of the organ.']],
[[116,19,'Capsule','Fibroelastic connective tissue encloses the spleen.'],[134,64,'White pulp','Paler lymphoid nodules are enlarged for clarity.'],[79,157,'Red pulp','Cords and venous sinuses support blood filtration.'],[158,171,'Trabecular region','Connective tissue extensions carry vessels into the organ.'],[181,128,'Arterial branches','Distribute blood within splenic segments.'],[238,141,'Venous outflow','Blood leaves through the splenic vein.']],
'Splenic infarction','https://my.clevelandclinic.org/health/diseases/splenic-infarction',['Perfused spleen','Branch obstruction','Infarct'],['Trace an arterial branch from the hilum.','An arterial blockage can interrupt blood flow to a segment.','A wedge of tissue may lose its blood supply. Its broad base faces the capsule.'],
['<circle cx="155" cy="131" r="6" fill="#722023" stroke="#ffb7ac"/>','<path d="M155 131L37 105Q26 142 40 175Z" fill="#efc692" opacity=".8"/>']],
stomach:['Stomach','Gastric folds, mixing and emptying',27,0,'stomach.png',open+'23-4-the-stomach',
'Food passes through the cardia into a muscular reservoir. Trace the short concave lesser curvature and the long convex greater curvature.',
'Rugae flatten as the stomach fills. Muscular contractions mix the contents and the pylorus regulates delivery to the duodenum.',
[[149,39,'Oesophagus','Propels food towards the stomach.'],[166,76,'Cardia','Region surrounding the oesophageal opening.'],[224,57,'Fundus','Dome above the level of the cardia.'],[223,118,'Body','Main region for storage and mixing.'],[151,131,'Lesser curvature','Short concave margin.'],[173,215,'Greater curvature','Long convex margin.'],[91,168,'Antrum','Distal region involved in grinding.'],[26,159,'Duodenum','Receives chyme through the pylorus.']],
[[158,76,'Cardiac opening','Entry into the gastric lumen.'],[221,65,'Fundic mucosa','Contains glands with acid-secreting parietal cells.'],[193,137,'Rugae','Folds of mucosa and submucosa allow expansion.'],[111,181,'Antral mucosa','Contains gastrin-producing G cells.'],[57,163,'Pylorus','Circular muscle regulates gastric outflow.'],[20,176,'Duodenal lumen','The channel beyond the pylorus.'],[260,153,'Cut wall','The muscular wall mixes and propels contents.']],
'Gastric ulcer',niddk+'peptic-ulcers-stomach-ulcers/symptoms-causes',['Intact mucosa','Ulcer','Bleeding'],['Follow the intact folds towards the antrum.','An ulcer extends through the muscularis mucosae. Depth cannot be determined from a surface diagram.','Erosion of a vessel can cause gastrointestinal bleeding. This is a possible complication.'],
['<ellipse cx="135" cy="164" rx="14" ry="10" fill="#ebc894" stroke="#ac3733" stroke-width="5"/>','<path d="M136 159q9 20 31 23t18 10q-28 4-49-22Z" fill="#820919"/>']],
gallbladder:['Gallbladder','Bile storage and drainage',9,0,'gallbladder.png',nih+'NBK459288/',
'The gallbladder lies on the inferior surface of the liver. Its narrow neck continues into the cystic duct.',
'The mucosa absorbs water and electrolytes to concentrate bile. After a meal, contraction helps deliver bile to the small intestine.',
[[151,218,'Fundus','Rounded blind end.'],[151,156,'Body','Main reservoir for bile.'],[177,62,'Neck','Narrow transition into the duct.'],[206,24,'Cystic duct','Connects to the common hepatic duct.'],[106,183,'Outer surface','The free surface has a serosal covering.']],
[[127,211,'Fundic mucosa','The lining continues around the blind end.'],[146,157,'Mucosal folds','The folded lining forms an irregular network.'],[186,183,'Cut wall','Smooth muscle contributes to emptying.'],[139,70,'Spiral folds','Folds occur at the neck and in the cystic duct.'],[182,24,'Cystic duct','Bile may move in either direction.']],
'Gallstones',niddk+'gallstones/',['Open neck','Mobile stones','Impacted stone'],['Follow the lumen towards the cystic duct.','Stones in the gallbladder may be asymptomatic.','A stone lodged at the neck may obstruct drainage. Persistent obstruction can lead to cholecystitis.'],
['<g fill="#c49937" stroke="#745828"><circle cx="121" cy="213" r="11"/><circle cx="146" cy="209" r="13"/></g>','<circle cx="145" cy="63" r="11" fill="#e1bf4e" stroke="#9d4422" stroke-width="4"/>']],
bladder:['Urinary bladder','Urine storage and the bladder outlet',28,0,'bladder.png',open+'25-2-gross-anatomy-of-urine-transport',
'The ureters carry urine into the bladder. The detrusor relaxes during filling and contracts during voiding.',
'The two ureteric openings and internal urethral opening define the trigone. The dive follows filling and voiding, ending at the bladder neck.',
[[23,34,'Right ureter','Carries urine from the right renal pelvis.'],[273,34,'Left ureter','Carries urine from the left renal pelvis.'],[146,43,'Dome','The superior surface expands during filling.'],[139,109,'Body','Muscular reservoir for urine.'],[147,193,'Bladder neck','Inferior narrowing at the outlet.'],[146,225,'Urethra','Carries urine out of the bladder.']],
[[147,41,'Detrusor','Interlacing smooth muscle bundles contract during voiding.'],[147,87,'Mucosal folds','Flatten as the bladder distends.'],[108,134,'Right ureteric opening','Urine enters on the patient’s right.'],[190,134,'Left ureteric opening','Second upper corner of the trigone.'],[148,151,'Trigone','Relatively smooth triangular area.'],[146,183,'Internal urethral opening','Lower corner of the trigone.'],[145,221,'Urethral lumen','Outflow channel.']],
'Cystitis','https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/',['Resting lining','Inflamed lining','More extensive involvement'],['Identify the mucosa and smooth trigone.','Bacterial infection can inflame the bladder lining. Colour alone cannot diagnose infection.','Inflammation can involve a broader area. Symptoms may include urgency, frequency and burning during urination.'],
['<ellipse cx="110" cy="103" rx="39" ry="27" fill="#f22b38" opacity=".45"/>','<ellipse cx="169" cy="108" rx="72" ry="42" fill="#db1c30" opacity=".38"/>']]
}
function art(k,inside,stage=0){
const a=atlas[k]
return '<svg viewBox="0 0 300 300" role="img" aria-label="'+a[0]+(inside?' in section':' exterior')+'"><g transform="scale(1 1.2)"><image preserveAspectRatio="none" x="'+(inside?-300:0)+'" width="600" height="250" href="'+a[4]+'"/>'+a[14].slice(0,stage).join('')+'</g></svg>'
}
function deck(k){return ['Exterior','Inside'].map((s,i)=>[atlas[k][0]+' · '+s,'Illustrative section · Relative scale simplified',atlas[k][8+i].map(([x,y,...d])=>[x,y*1.2,...d]),art(k,i),300,300])}
function register(labs){
for(const [k,[name,caption,r,s,image,ref,,,,,disease,url]] of Object.entries(atlas)){
labs[k]={name,caption,image,tabs:[['Exterior',r,s],['Inside',r,s]],refs:[['Anatomy',ref],[disease,url]],extended:true}
}}
function enter(k,box,nav,change,tab){
const [name,,r,s]=atlas[k]
nav.innerHTML='<strong>'+name+' Lab</strong><div id="organSteps"><button id="nt0">Exterior</button><button id="nt1">Inside</button><button id="toDisease">Pathology</button><button id="toSlide">Histology</button></div><div id="subBtns"><button id="goIn">Dive inside</button><button id="goOut">Travel around</button></div>'
function render(i){
const parts=atlas[k][8+i]
box.innerHTML='<div><div id="abFigure">'+art(k,i)+parts.map(([x,y,n],j)=>'<button aria-label="'+n+'" style="left:'+x/3+'%;top:'+y/2.5+'%">'+(j+1)+'</button>').join('')+'</div><div id="abViews"><button id="abLabels">Hide labels</button><button id="anatomyDetail">Detailed view</button></div><div id="abKey">AI illustration · Anatomy simplified · Pending clinical review</div></div><div id="abInfo"><div class="caps">'+(i?'Internal view':'External anatomy')+'</div><h2>'+name+'</h2><p>'+atlas[k][6+i]+'</p><div id="abNames">'+parts.map(([,,n],j)=>'<button>'+(j+1)+'　'+n+'</button>').join('')+'</div><p id="abExplain" aria-live="polite"></p><div class="nb"><button id="nQuiz">Quiz me</button><button id="abStart">Dive · '+journeys[r].rows[s][0]+' →</button></div></div>'
const pins=box.querySelectorAll('#abFigure button'),names=box.querySelectorAll('#abNames button')
function select(j){parts.forEach((_,a)=>[pins[a],names[a]].forEach(el=>el.setAttribute('aria-pressed',j===a)));$('abExplain').textContent=parts[j][2]+' · '+parts[j][3]}
pins.forEach((el,j)=>el.onclick=names[j].onclick=()=>select(j));select(0)
$('abLabels').onclick=()=>{pins.forEach(el=>el.hidden=!el.hidden);$('abLabels').textContent=pins[0].hidden?'Show labels':'Hide labels'}
for(let j=0;j<2;j++){$('nt'+j).onclick=()=>render(j);$('nt'+j).setAttribute('aria-pressed',i===j)}
$('anatomyDetail').onclick=()=>anatomyQuiz.start(k,i,true)
$('nQuiz').onclick=()=>anatomyQuiz.start(k,i)
$('goIn').onclick=$('abStart').onclick=()=>change('sub',[r,s])
$('goOut').onclick=()=>change('orbit'+r,null,false,i)
}
$('toDisease').onclick=()=>change('pathology',null,false,{organ:k})
$('toSlide').onclick=()=>change('histology',null,false,{organ:k})
render(tab===1?1:0)
}
return {atlas,register,art,deck,enter}
})()
