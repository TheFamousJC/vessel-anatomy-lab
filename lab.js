const organSVG=`<g stroke-width="1" stroke="#aac2cc66">
<path fill="#9d82bf" d="M75 29Q70 12 88 11T106 30L99 39 90 34 79 36Z"/>
<path d="M90 12V33M78 19l7 4-6 6M102 19l-7 4 6 6" stroke="#5e4772" fill="none"/>
<path fill="#9885ac" d="M88 37H92V171H88Z"/>
<path fill="#ca7366" d="M82 60Q89 65 90 63Q100 56 98 66L90 68Q80 70 82 60"/>
<path fill="#843939" d="M60 133Q76 120 100 131L95 139 61 149Z"/>
<path fill="#dc967b" d="M96 126Q99 135 106 129Q122 129 107 146L87 149 87 144Q105 144 94 129Z"/>
<ellipse fill="#95688e" cx="116" cy="136" rx="4" ry="9"/>
<path fill="none" stroke="#d6a462" stroke-width="4" d="M86 149Q84 141 113 144"/>
<g fill="#b65a51"><ellipse cx="71" cy="151" rx="5" ry="9"/><ellipse cx="110" cy="151" rx="5" ry="9"/></g>
<g stroke="#d4a395" fill="none" stroke-linejoin="round" stroke-width="3.5"><path d="M68 174V155Q90 152 111 155V170L92 178V192"/><path d="M78 159H104L78 166H103L78 173H98"/></g>
<path stroke="#efc569" d="M71 154L87 190H93L110 154" fill="none"/><ellipse cx="90" cy="190" rx="7" ry="6" fill="#deb668"/>
<g fill="#b9dfed"><circle cx="80" cy="31" r="2.5"/><circle cx="100" cy="31" r="2.5"/></g></g>`
const keys=[
'Inferior vena cava · Caval lumen · Tunica intima · Tunica media · Adventitia',
'Right atrial appendage · Pectinate muscles · Crista terminalis · Sinus venarum · Fossa ovalis',
'Anterior leaflet · Septal leaflet · Posterior leaflet · Chordae tendineae · Papillary muscles',
'Trabeculae carneae · Moderator band · Papillary muscle · Infundibulum · Ventricular septum',
'Anterior cusp · Left cusp · Right cusp · Pulmonary trunk',
'Pulmonary trunk · Pulmonary arteries · Arterioles · Alveolar capillaries',
'Type I pneumocyte · Type II pneumocyte · Basal lamina · Capillary endothelium · Erythrocyte',
'Pulmonary venule · Superior pulmonary vein · Inferior pulmonary vein · Left atrium',
'Left atrial appendage · Pectinate muscle · Pulmonary venous ostia · Mitral orifice',
'Anterior leaflet · Posterior leaflet · Annulus · Chordae tendineae · Papillary muscles',
'Myocardium · Trabeculae carneae · Papillary muscles · Left ventricular outflow tract',
'Right coronary cusp · Left coronary cusp · Noncoronary cusp · Coronary ostia',
'Ascending aorta · Aortic arch · Brachiocephalic trunk · Left common carotid · Left subclavian',
'Femoral artery · Internal elastic lamina · Muscular media · Inguinal ligament',
'Endothelium · Smooth muscle · Adventitia · Downstream capillaries',
'Endothelium · Basal lamina · Pericyte · Interstitium · Skeletal muscle fibre',
'Venular lumen · Endothelium · Pericyte · Leukocyte',
'Valve pocket · Valve leaflets · Venous lumen · Muscle pump · External iliac vein']
const glossary=[
[],
['Carotid canal · Internal carotid · Carotid siphon','M1 segment · Lenticulostriate branches · Lateral sulcus','Tight junction · Pericyte · Astrocyte endfoot','Cortical tributary · Bridging vein · Dura mater','Falx cerebri · Arachnoid granulation · Confluence','Transverse sinus · Sigmoid sinus · Jugular foramen'],
['Choroid plexus · Ependyma · Foramen of Monro','Thalamus · Hypothalamus · Posterior outlet','Midbrain · Periaqueductal grey · Ependyma','Cerebellum · Pons · Magendie · Luschka','Cerebellum · Medulla · Subarachnoid space','Arachnoid · Pia mater · Lumbar cistern · Cauda equina'],
['Left coronary ostium · Aortic cusp · Sinus wall','Left main · LAD · Circumflex','Septal perforators · Diagonal branch · Anterior groove','Sarcolemma · Cardiomyocytes · Capillary','Anterior groove · AV groove · Venous tributaries','Coronary sinus ostium · Right atrium · IVC'],
['Conchae · Meatuses · Olfactory region','Vocal ligament · Vocal folds · Rima glottidis','Trachealis · Hyaline cartilage · Carina','Main bronchus · Lobar bronchi · Segmental bronchi','Club cells · Ciliated cells · Smooth muscle','Alveolar opening · Alveolar duct · Septum','Type I cell · Type II cell · Surfactant · Alveolar air'],
['Hilum · Segmental · Interlobar · Arcuate arteries','Granular cells · Macula densa · Vascular pole','Endothelium · Basement membrane · Podocyte slit','Glomerular outlet · Efferent lumen · Vasa recta','Tubule · Interstitium · Capillary endothelium','Left renal vein · Aorta · Superior mesenteric artery'],
['Parietal layer · Urinary pole · Podocytes','Brush border · Apical membrane · Cuboidal cells','Thin limb · Squamous cell · Medullary interstitium','NKCC2 · Apical membrane · Medullary gradient','NCC · Distal epithelium · Connecting tubule','Principal cell · Intercalated cell · Aquaporin-2','Papilla · Minor calyx · Major calyx','Urothelium · Muscularis · Intramural segment','Detrusor · Trigone · Ureteric orifices · Urethra'],
['Tongue · Hard palate · Soft palate · Bolus','Mucosa · Muscularis · Lower sphincter region','Rugae · Cardia · Fundus · Body · Pylorus','Brunner glands · Major papilla · Villi','Circular fold · Villus · Lacteal · Capillary','Peyer patches · Villi · Ileocaecal junction','Appendix · Colonic crypts · Goblet cells','Hepatic flexure · Haustra · Splenic flexure','Taeniae coli · Sigmoid mesocolon · Rectosigmoid junction','Rectal ampulla · Internal sphincter · External sphincter'],
['Enterocyte · Lacteal · Villus capillary','Jejunal tributaries · Splenic vein · Portal confluence','Portal venule · Hepatic arteriole · Bile duct','Kupffer cell · Space of Disse · Hepatocyte · Canaliculus','Sinusoidal outlet · Central vein · Collecting vein','Right hepatic vein · Middle hepatic vein · Left hepatic vein'],
['Fundus · Body · Neck · Mucosa','Spiral folds · Cystic duct · Common hepatic duct','Supraduodenal segment · Pancreatic head · Distal duct','Duct junction · Ampulla of Vater · Sphincter of Oddi','Papillary orifice · Duodenal mucosa · Villi'],
['Acinar cells · Zymogen granules · Acinar lumen','Centroacinar cells · Cuboidal cells · Duct lumen','Intralobular branch · Septum · Interlobular duct','Tail · Body · Head · Duct of Wirsung','Major papilla · Brush border · Enteropeptidase'],
['Coeliac trunk · Hilum · Trabecular artery','T-cell sheath · B-cell follicle · Penicillar branches','Cord of Billroth · Reticular fibre · Macrophage','Stave cell · Slit · Pulp vein','Trabecular veins · Splenic hilum · Portal confluence'],
['Enterocyte · Chylomicron · Central lacteal','Collecting valve · Capsule · Subcapsular sinus','Cortical follicle · Paracortex · Medullary sinus','Hilum · Efferent vessel · Intestinal trunk','Lumbar trunks · Intestinal trunk · Thoracic duct','Aortic hiatus · Posterior mediastinum · Terminal arch','Left internal jugular · Left subclavian · Brachiocephalic vein'],
['Internal carotid · Upper stalk · Median eminence','Axon terminal · Releasing hormone · Fenestrated capillary','Infundibulum · Portal vein · Pars distalis','Corticotroph · Thyrotroph · Somatotroph'],
['External carotid · Superior pole · Inferior thyroid artery','Colloid · Follicular cell · Capillary','Superior thyroid vein · Middle thyroid vein · Inferior veins','Carotid sheath · Internal jugular · Subclavian'],
['Capsule · Cortical vessel · Medullary artery','Cell clusters · Aldosterone · Cortical sinusoid','Radial cords · Lipid droplets · Cortisol','Reticular cords · Sinusoid · DHEA','Chromaffin cell · Central vein · Catecholamines','Right adrenal vein · IVC · Left renal vein'],
['Ciliary body · Nonpigmented epithelium · Aqueous humour','Posterior iris · Lens · Zonules','Iris margin · Sphincter pupillae · Dilator pupillae','Cornea · Iris · Iridocorneal angle','Trabecular beams · Juxtacanalicular tissue · Inner wall','Limbus · Collector channels · Episcleral veins'],
['Stapes · Footplate · Vestibule','Vestibular membrane · Perilymph · Cochlear duct','Cochlear apex · Scala vestibuli · Scala tympani','Basilar membrane · Organ of Corti · Perilymph','Round window membrane · Middle ear · Basal turn'],
['Serous cells · Myoepithelial cells · Acinus','Cuboidal epithelium · Intralobular passage · Lumen','Basal folds · Mitochondria · Duct cells','Masseter · Buccinator · Upper second molar'],
['Nutrient foramen · Nutrient canal · Cortex','Ascending branch · Medulla · Inner cortex','Endothelial wall · Blood precursors · Marrow fat','Sinusoid · Venule · Medullary vein'],
['Clear cells · Dark cells · Myoepithelial cells','Duct lumen · Cuboidal layers · Dermis','Keratinocytes · Epidermis · Spiral duct','Stratum corneum · Pore · Surface film'],
['Fimbriae · Abdominal ostium · Ovarian surface','Ciliated cells · Secretory cells · Mucosal folds','Muscularis · Intramural segment · Uterine ostium','Endometrium · Myometrium · Fundus','Internal os · Endocervix · External os · Transformation zone'],
['Sertoli cells · Germ cells · Leydig cells','Straight tubules · Mediastinum testis · Efferent ductules','Head · Body · Tail · Stereocilia','Spermatic cord · Inguinal canal · Ampulla','Seminal vesicle duct · Prostate · Seminal colliculus','Bladder neck · Prostatic ducts · Membranous urethra']]
const terms=(i)=>[...new Set([stops[i][2],...(selected?glossary[selected][i]:keys[i]).split(' · ')])]
function section(i){
let labels=terms(i),c=active.accent
return '<h3>Route landmarks</h3><div class="sectionMap">'+stops.map((s,k)=>'<button class="'+(k===i?'selected':'')+'" onclick="go('+k+');quiz()"><b>'+fmt(k+1)+'</b>'+s[0]+'</button>').join('')+'</div>'}
function labelsList(i){return '<div class="key">'+terms(i).map((s,k)=>'<span><b>'+fmt(k+1)+'</b> '+s+'</span>').join('')+'</div>'}
const sectionTypes={
villi:['Intestinal lumen','Villus epithelium','Lamina propria','Crypt','Muscularis mucosae'],
cilia:['Lumen','Cilia','Epithelial cell','Nucleus','Basal lamina'],
brush:['Lumen','Apical projections','Epithelial cell','Nucleus','Basal lamina'],
gland:['Gland lumen','Apical surface','Secretory cell','Nucleus','Basal lamina'],
cartilage:['Airway lumen','Epithelium','Lamina propria','Submucosa','Cartilage'],
colon:['Lumen','Crypt opening','Colonic crypt','Lamina propria','Muscularis mucosae'],
sac:['Lumen','Mucosal surface','Epithelium','Lamina propria','Muscle'],
artery:['Blood','Endothelium','Inner elastic layer','Smooth muscle','Adventitia'],
vein:['Blood','Endothelium','Intima','Media','Adventitia'],
cap:['Blood','Endothelium','Basal lamina','Interstitial space','Adjacent tissue'],
general:['Luminal space','Apical border','Epithelial cell','Nucleus','Basal lamina']}
function slice(i){
let plate=specialPlate(i);if(plate)return plate
let f=stops[i][11],mode=active.medium==='Blood'?(['artery','vein'].includes(f)?f:'cap'):f
if(selected===12)mode='cap'
if([1,2,3,5,8,11,13,14,15,19].includes(selected))mode=active.medium==='Blood'?(['artery','vein'].includes(f)?f:'cap'):mode
if(selected===4&&i>4)return diagram(6)
if(selected===4&&i===0)mode='cilia'
if(selected===7&&i===7)mode='colon'
if(selected===7&&i===4)mode='villi'
if(selected===20&&i===0)mode='gland'
if(selected===10&&i===4)mode='villi'
if((selected===6&&i>=6)||(selected===21&&i>=3)||selected===7&&i<3)mode='sac'
if(({1:[4,5],3:[0,5],11:[1,3],4:[1],5:[2],6:[0],7:[9],8:[3],13:[1],14:[1],15:[0,1,2,3,4],19:[1,2],20:[2,3],25:[0,1,2],26:[0]})[selected]?.includes(i))return section(i)
if([2,16,17,23,24].includes(selected)||selected===11&&i===2||selected===12||selected===22&&i===0)return section(i)
let layers=sectionTypes[mode]||sectionTypes.general
if(selected===27)layers=["Gastric lumen","Mucosa","Submucosa","Muscularis externa","Serosa"]
if(selected===28||selected===6&&i>=6)layers=['Urine','Urothelium','Lamina propria','Smooth muscle','Outer tissue']
if(selected===6&&i===1)layers=['Filtrate','Microvilli','Proximal tubular cell','Nucleus','Basal lamina']
if(selected===22&&i===2)layers=['Lumen','Stereocilia','Principal cell','Nucleus','Basal lamina']
if(selected===20&&i===1)layers=['Sweat','Luminal border','Cuboidal epithelium','Nucleus','Basal lamina']
let blood=['artery','vein','cap'].includes(mode),projection=['brush','cilia','villi'].includes(mode)
let art='<svg viewBox="0 0 400 181" class="slice" role="img" aria-label="Schematic section through a representative wall">'
const box=(x,y,w,h,c)=>art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const oval=(x,y,rx,ry,c)=>art+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>'
box(10,12,190,155,blood?'#622c3f':'#173e51')
let blocks=blood||['sac','cartilage','colon'].includes(mode)
if(blocks){
for(let [n,y,h,c] of [[1,48,17,'#dfa279'],[2,65,19,'#ad6590'],[3,84,53,'#b95e61'],[4,137,30,'#917793']])box(10,y,190,h,c)
for(let j=0;j<6;j++){
if(blood){oval(29+j*30,29+(j%2)*6,12,7,'#f3545a');oval(29+j*30,29+(j%2)*6,7,3,'#b62241')}
oval(27+30*j,56,10,3,'#834259')
if(mode==='colon'){box(19+j*30,48,14,45,'#173e51');oval(26+j*30,93,7,8,'#173e51')}
if(mode==='artery'||mode==='vein')for(let k=0;k<3;k++)oval(27+30*j,93+17*k,12,4,'#883f5c')
}
}else{
box(10,134,190,33,'#79667d')
for(let j=0;j<10;j++){
let x=20+j*19,y=58+3*Math.sin(j)
box(x-9,y,18,135-y,'#cb8384');oval(x,110,6,12,'#733f64')
if(projection)for(let k=0;k<5;k++)box(x-8+k*3.6,y-14,2,15,'#ffe2a6')
}
if(mode==='villi'){box(10,12,190,134,'#173e51');for(let j=0;j<6;j++){let x=26+j*30;box(x-12,56,24,80,'#cb8384');oval(x,56,12,21,'#cb8384');box(x-6,62,12,74,'#f4ba83');oval(x,62,6,14,'#f4ba83')}box(10,136,190,20,'#a94e76')}
}
layers.forEach((name,k)=>{let x=mode==='villi'?[65,106,86,71,80][k]:mode==='colon'?[65,56,86,68,80][k]:[76,110,127,105,145][k],y=(blocks?[28,54,73,112,152]:[25,55,86,110,145])[k]
art+='<path d="M'+x+' '+y+' L214 '+y+'" stroke="#fff" opacity=".86"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#fff"/><text x="223" y="'+(y+4)+'" fill="white" font-size="12">'+name+'</text>'})
return '<h3>Representative section</h3>'+art+'</svg><p class="fine">Simplified teaching diagram. Relative thickness and cell counts are illustrative.</p>'}
function indexView(){
panel.classList.add('wide')
show('<div class="caps">Vessel · Human atlas</div><h2>Explore the body</h2><p>'+journeys.length+' routes · '+total+' stations. Each route starts a separate journey. Pick an organ or search by structure.</p><button onclick="bodyAtlas()">Explore labelled body map ↗</button><input id="find" type="search" placeholder="Search organs, vessels or structures…" aria-label="Search atlas"><div id="results"></div>')
$('find').oninput=()=>catalog($('find').value);catalog('')}
function catalog(term){
let q=term.toLowerCase().trim(),html=''
journeys.forEach((j,n)=>{
let match=(j.name+' '+j.system+' '+j.medium).toLowerCase().includes(q)
let found=j.rows.map((s,i)=>[s,i]).filter(([s,i])=>[s[0],s[2],s[3],s[4],n?glossary[n][i]:keys[i]].join(' ').toLowerCase().includes(q))
if(!match&&!found.length)return
html+='<div class="entry"><button style="--accent:'+j.accent+'" class="'+(n===selected?'selected':'')+'" onclick="showRoute('+n+')"><small>'+j.system+'</small><strong>'+j.name+'</strong><span>'+j.rows.length+' stops · '+j.medium+' →</span></button>'
if(q)html+=found.map(([s,i])=>'<button class="hit" onclick="choose('+n+','+i+')">'+s[0]+' ↗</button>').join('')
html+='</div>'})
$('results').innerHTML=html||'<p>No match. Try “mitral”, “brain” or “kidney”.</p>'}
function showRoute(n){
panel.classList.remove('wide')
let j=journeys[n]
show('<div class="caps">'+j.system+'</div><h2>'+j.name+'</h2><button onclick="indexView()">← All routes</button><p>'+j.intro+'</p><button class="selected" onclick="choose('+n+',0,true)">▶ Start this route · '+j.rows.length+' stops</button>'+j.rows.map(([title],i)=>'<button class="'+(selected===n&&current===i?'selected':'')+'" onclick="choose('+n+','+i+')"><b>'+fmt(i+1)+'</b> '+title+'</button>').join(''))}
let scores={},level=2
function installRoute(n){
heart.leave()
scores[selected]=answers;selected=n;active=journeys[n];stops=active.rows;answers=scores[n]||{};at=clock=0;started=false;current=-1
$('scrub').max=stops.length*100
$('dots').innerHTML=stops.map((s,i)=>'<i style="left:'+i/stops.length*100+'%"></i>').join('')
$('originalRoute').style.display=n?'none':''
$('organs').innerHTML=n?organSVG:''
$('trace').setAttribute('stroke',active.accent)
$('trace').setAttribute('d',n?'M'+stops.map(s=>s[12].join(' ')).join('L'):'')
$('pick').textContent=active.name+'  ▾'
$('pick').onclick=()=>showRoute(selected)
$('route').onclick=indexView;$('map').onclick=bodyAtlas
document.body.style.setProperty('--accent',active.accent)
}
function choose(n,i,play=false){
resume=false;panel.close();installRoute(n);go(i);run(play)}
function refreshLabels(i){
$('flowTag').textContent=active.medium==='Blood'?'Blood plasma':selected===6&&i>=6?'Urine':active.medium;$('pathTag').textContent=[17,23].includes(selected)?'Viewing path':selected===4?'Airway axis':'Route ahead'
$('extra').innerHTML='<div class="caps">Structure key</div>'+labelsList(i)
$('extra').onclick=null
$('extra').hidden=level!==2
$('labels').hidden=level===0||$('mode').hidden
$('tags').textContent=['Labels · Off','Labels · Pins','Labels · Full'][level]
$('tags').setAttribute('aria-pressed',level>0)}
glossary.push(
['Quadriceps tendon · Femur · Synovial membrane','Patella · Trochlea · Hyaline cartilage','Medial condyle · Medial meniscus · Tibial plateau','Lateral meniscus · Popliteus tendon · Fibular collateral ligament'],
['Lower lid · Medial canthus · Lacrimal lake','Vertical segment · Horizontal segment · Common canaliculus','Lacrimal fossa · Sac fundus · Medial orbital wall','Bony canal · Hasner fold · Inferior meatus'],
['Capsule · Septum · Lobule','Cortex · Medulla · Thymocytes','Tight junction · Macrophage · Epithelial reticular cell','Corticomedullary junction · T lymphocyte · Venule'],
['Trigone · Detrusor · Urinary outlet','Urothelium · Smooth muscle · Submucosa','Striated muscle · Urethral lumen · Pelvic support','Distal epithelium · Vestibule · Vaginal orifice'])
glossary[27]=['Cardia · Oesophagus','Dome · Parietal cells','Gastric glands · Chief cells','G cells · Gastrin','Circular muscle · Duodenum']
glossary[28]=['Ureter · Smooth muscle','Intramural ureter · Ostium','Detrusor · Urothelium','Ureteric openings · Bladder neck','Outlet · Urethra']
const anatomyLinks=[
[[1,0,76,20,'Cerebrum'],[16,0,78,31,'Eye'],[18,0,72,41,'Parotid'],[14,0,81,64,'Thyroid'],[4,2,90,76,'Trachea'],[4,6,67,111,'Right lung'],[8,3,72,135,'Liver'],[9,0,73,144,'Gallbladder'],[15,3,72,139,'Adrenal'],[12,0,80,162,'Lymphatics'],[20,0,32,144,'Sweat gland'],[21,0,74,181,'Uterine tube'],[22,0,82,217,'Testis'],[0,13,77,211,'Femoral artery'],[23,1,73,278,'Knee']],
[[2,0,99,20,'Ventricles'],[13,3,91,32,'Pituitary'],[17,1,109,35,'Cochlea'],[24,3,87,41,'Tear duct'],[2,5,90,70,'Spinal CSF'],[25,0,92,90,'Thymus'],[0,10,100,115,'Heart'],[3,2,100,123,'Coronaries'],[11,1,116,136,'Spleen'],[7,2,106,136,'Stomach'],[10,1,103,144,'Pancreas'],[5,2,110,151,'Kidney'],[7,4,100,163,'Small bowel'],[7,8,109,177,'Colon'],[6,8,90,190,'Bladder'],[26,1,90,196,'Urethra'],[19,2,105,215,'Bone marrow']]]
function bodyAtlas(){
panel.classList.add('wide')
let side=$('map').querySelector('svg').innerHTML.split('<g id="originalRoute"')[0].replaceAll('id="t"','id="anatomyTint"').replaceAll('url(#t)','url(#anatomyTint)')
let svg='<svg viewBox="0 0 558 502" class="bodyPlan" aria-label="Anatomical route selector"><g transform="translate(135 7) scale(1.6)">'+side+organSVG+'<path d="M72 139l5-4 -8-1Z M73 144l5 6 -6 -1Z" fill="#b8cd6a"/><path d="M90 53V96L70 108M90 96l15 12" fill="none" stroke="#d8caba" stroke-width="2"/></g>'
anatomyLinks.forEach((list,right)=>list.forEach(([n,i,x,y,label],j)=>{
let a=135+x*1.6,b=7+y*1.6,z=19+461*j/(list.length-1),c=right?431:127,t=right?440:118,k=right?422:136
svg+='<g role="button" tabindex="0" onclick="choose('+n+','+i+')" onkeydown="if(event.key===\'Enter\')this.dispatchEvent(new MouseEvent(\'click\'))"><path d="M'+a+' '+b+' L'+k+' '+z+'H'+c+'" fill="none" stroke="#8bacb8" opacity=".66" stroke-width=".9"/><circle cx="'+a+'" cy="'+b+'" r="3.2" fill="'+journeys[n].accent+'"/><rect x="'+(right?432:0)+'" y="'+(z-12)+'" width="126" height="24" rx="6"/><text x="'+t+'" y="'+(z+4)+'" text-anchor="'+(right?'start':'end')+'">'+label+'</text></g>'}))
show('<div class="caps">Anterior · patient facing you</div><h2>Body landmarks</h2><p>Choose a label to pause at that station. Pins show approximate regions. Alternative reproductive pathways share this schematic outline.</p><div class="planWrap">'+svg+'</svg></div><button onclick="indexView()">Browse all routes →</button>')}
function specialPlate(i,raw=false,selectedRoute=window.selected){
let track=raw?selectedRoute:selected
let name,art='',marks=[],hint
if((track===5||track===6)&&i<=5){
name='Nephron · two distinct pathways'
art=`<path fill="#352838" d="M8 124H392V222H8Z"/><path stroke="#876171" stroke-dasharray="3 5" d="M8 124H392"/>
<path stroke="#fbd182" stroke-width="7" fill="none" d="M75 61A31 31 0 1 0 126 37M118 82Q147 106 156 71 Q168 40 181 72 Q193 104 162 106L162 188Q162 221 187 197V109Q183 92 146 64Q127 38 163 30Q197 26 206 53H247M247 34V212"/>
<path d="M23 50H83Q125 46 104 74Q83 88 81 58Q81 35 105 45Q128 55 103 66Q79 72 91 46L57 24H23" stroke="#f16d73" stroke-width="6" fill="none"/>
<path d="M247 217l-7-10h14z" fill="#fbd182"/><path d="M43 44l10 6-10 6zM44 18l-10 6 10 6z" fill="white"/>`
marks=[[37,24,12,9,'Efferent'],[32,50,12,84,'Afferent'],[99,57,10,103,'Glomerulus'],[103,89,10,116,'Capsular space'],[164,77,265,88,'Proximal tubule'],[180,33,265,20,'Distal tubule'],[247,64,265,51,'Collecting duct'],[162,150,10,153,'Descending limb'],[187,181,265,184,'Ascending limb'],[176,202,10,212,'Loop of Henle']]
hint='Red traces blood. Gold traces filtrate. The dashed line separates cortex above from medulla below. Peritubular vessels are omitted.'
}else if(track===2){
name='CSF · ventricular system'
art=`<path d="M23 108Q-2 39 86 16Q192 -6 222 68Q236 138 153 134L128 151 131 220H99L98 131Q39 144 23 108Z" fill="#4a4569" stroke="#918abc"/><path d="M152 116Q218 89 225 142Q201 183 146 151Z" fill="#915578"/>
<path d="M54 61Q134 8 166 78Q172 99 139 88L140 68Q129 42 86 58L57 84Z" fill="#6fcddd"/>
<path d="M96 48L102 80 116 97 139 128 139 156 142 213" fill="none" stroke="#70e4ed" stroke-width="5"/>
<ellipse cx="105" cy="86" rx="12" ry="15" fill="#79dddc"/><path d="M132 114L155 139 132 148Z M130 154L166 164 139 181Z" fill="#7fd6e9"/>`
marks=[[73,59,247,19,'Lateral ventricle'],[100,65,247,46,'Foramen of Monro'],[105,87,247,73,'Third ventricle'],[125,109,247,100,'Aqueduct'],[143,132,247,127,'Fourth ventricle'],[196,144,247,154,'Cerebellum'],[147,165,247,181,'Cisterna magna'],[142,204,247,209,'Spinal CSF']]
hint='Simplified sagittal projection. The two lateral ventricles overlap in this view. The spinal CSF path is outside the cord.'
}else if(track===16){
name='Eye · anterior segment'
art=`<path d="M189 25Q74 23 29 109Q75 202 189 201" fill="#154657" stroke="#9bd2e5" stroke-width="8"/><ellipse cx="176" cy="112" rx="36" ry="72" fill="#9baea6"/><path d="M149 32L124 83M149 194L124 140" stroke="#c18757" stroke-width="12"/><path d="M171 32L147 53 160 55 177 41M171 192L147 171 161 168 177 184" fill="#d59b98"/><circle cx="127" cy="38" r="7" fill="#76ffe4"/>
<path d="M145 60Q138 89 132 103Q76 118 90 79L117 47" fill="none" stroke="#74fede" stroke-width="3"/><path d="M118 44L108 50 118 55Z" fill="#74fede"/>`
marks=[[168,38,233,21,'Ciliary processes'],[146,73,233,66,'Posterior chamber'],[127,82,233,89,'Iris'],[174,108,233,112,'Lens'],[123,111,233,137,'Pupil'],[80,130,233,165,'Anterior chamber'],[59,151,233,195,'Cornea'],[127,38,10,12,'Schlemm’s canal']]
hint='Aqueous moves from behind the iris through the pupil towards the angle. The anterior surface is on the left.'
}else return ''
if(raw)return {name,art,marks,width:track===2?240:track===16?223:276}
for(let [x,y,u,v,label] of marks){
let right=u>210
art+='<path d="M'+x+' '+y+' L'+(right?u-5:u+4)+' '+v+'" stroke="#e4faff" opacity=".72" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="#fff"/><text x="'+u+'" y="'+(v+4)+'" fill="white" stroke="#061522" stroke-width="3" paint-order="stroke" font-size="11.5">'+label+'</text>'}
return '<h3>'+name+'</h3><svg class="slice" viewBox="0 0 400 225" role="img" aria-label="'+name+'">'+art+'</svg><p class="fine">'+hint+'</p>'}
