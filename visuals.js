const visuals=(()=>{
const files={...atlasExtension.files,...bodySystems.files,posterior:'posterior.png',mitral:'mitral.png',coronary:'coronary.png',glomerulus:'glomerulus.png',spine:'spine.png',skeleton:'skeleton.png',muscles:'muscles.png',vessels:'vessels.png',nerves:'nerves.png',chambers:'chambers.png',airway:'airway.png',airspaces:'airspaces.png',synapse:'synapse.png',cerebral:'cerebral.png'}
const maps={
 spine:['Spine','Lateral · Anterior to the left · Regional guide only, not for counting levels','7-3-the-vertebral-column',[
 [394,47,'Atlas region','The first cervical vertebra supports the skull.'],[390,202,'Cervical spine','The neck normally has seven vertebrae.'],[555,368,'Spinous process','Posterior projection for attachment of muscles and ligaments.'],[494,484,'Thoracic spine','The thoracic region articulates with ribs.'],[493,642,'Intervertebral foramen','Opening between adjacent vertebrae for a spinal nerve.'],[431,750,'Intervertebral disc','A fibrocartilaginous joint between vertebral bodies.'],[395,855,'Vertebral body','Anterior weight-bearing portion.'],[379,1015,'Lumbar spine','Large vertebral bodies support the trunk.'],[395,1143,'Lumbosacral disc','Between the final lumbar vertebra and sacrum.'],[515,1242,'Sacrum','Fused vertebrae forming the posterior pelvis.'],[548,1448,'Coccyx','Terminal segment of the vertebral column.']]],
 skeleton:['Skeleton','Anterior · Patient right on your left','7-1-divisions-of-the-skeletal-system',[
 [510,51,'Cranium'],[511,160,'Mandible'],[412,247,'Clavicle'],[511,329,'Sternum'],[615,400,'Ribs'],[320,411,'Humerus'],[247,585,'Radius','Thumb side of the forearm.'],[771,638,'Ulna','Little finger side of the forearm.'],[421,605,'Ilium'],[511,650,'Sacrum'],[804,714,'Carpals'],[177,804,'Hand phalanges'],[392,853,'Femur'],[608,1012,'Patella'],[398,1165,'Tibia','Larger medial bone of the leg.'],[643,1197,'Fibula','Lateral bone of the leg.'],[394,1388,'Tarsals'],[633,1432,'Metatarsals']]],
 muscles:['Muscles','Anterior · Superficial muscle groups','11-chapter-review',[
 [510,137,'Orbicularis oris'],[541,206,'Sternocleidomastoid'],[335,310,'Deltoid'],[575,327,'Pectoralis major'],[322,426,'Biceps brachii'],[537,470,'Rectus abdominis'],[425,555,'External oblique'],[763,539,'Brachioradialis'],[405,803,'Rectus femoris'],[649,866,'Vastus lateralis'],[569,938,'Vastus medialis'],[363,1153,'Tibialis anterior'],[566,1139,'Gastrocnemius','Medial head visible on the inner calf.']]],
 vessels:['Veins & arteries','Anterior · Selected systemic vessels · Branches simplified','20-5-circulatory-pathways',[
 [491,223,'Common carotid artery'],[550,217,'Jugular vein'],[415,286,'Subclavian artery'],[495,322,'Superior vena cava'],[547,400,'Heart'],[326,447,'Brachial artery'],[524,500,'Abdominal aorta'],[485,574,'Inferior vena cava'],[498,644,'Common iliac artery'],[420,830,'Femoral artery'],[562,767,'Femoral vein'],[190,733,'Palmar vessels'],[653,1430,'Dorsal foot vessels']]],
 nerves:['Nervous system','Posterior · Selected nerve pathways · Branches simplified','13-4-the-peripheral-nervous-system',[
 [493,60,'Cerebrum'],[548,120,'Cerebellum'],[507,216,'Spinal cord'],[408,281,'Brachial plexus'],[572,396,'Intercostal nerves'],[501,614,'Cauda equina','Lumbar, sacral and coccygeal nerve roots below the cord.'],[795,752,'Digital nerves'],[409,856,'Sciatic nerve'],[350,1081,'Common fibular nerve'],[624,1150,'Tibial nerve']]]
}
Object.assign(maps,bodySystems.maps,atlasExtension.maps)
const details={
 mitral:['Mitral apparatus','Illustrative ventricular view','19-1-heart-anatomy',[[300,68,'Atrial wall'],[187,157,'Mitral leaflet'],[369,244,'Chordae tendineae'],[194,360,'Papillary muscle'],[533,292,'Ventricular wall'],[282,439,'Trabeculae carneae']]],
 glomerulus:['Renal corpuscle','Schematic microanatomy · Relative diameters illustrative','25-4-microscopic-anatomy-of-the-kidney',[[205,47,'Afferent arteriole'],[389,56,'Efferent arteriole'],[91,272,'Glomerular capsule'],[299,262,'Glomerular tuft'],[302,455,'Urinary space'],[243,530,'Proximal tubule']]],
 coronary:['Coronary disease','Healthy · Plaque · Thrombus','20-1-structure-and-function-of-blood-vessels',[[98,92,'Open lumen'],[99,25,'Muscular wall'],[294,111,'Fibrous cap'],[335,139,'Lipid core'],[484,90,'Thrombus']]],
 
 chambers:['Heart chambers','Frontal cutaway · Outflow tracts simplified','19-1-heart-anatomy',[[180,95,'Superior vena cava'],[316,65,'Aortic arch'],[188,223,'Right atrium'],[385,212,'Left atrium'],[193,318,'Tricuspid valve'],[380,290,'Mitral valve'],[408,354,'Chordae tendineae'],[345,411,'Papillary muscle'],[201,416,'Right ventricle'],[295,424,'Interventricular septum'],[374,464,'Left ventricle'],[460,432,'Left ventricular wall']]],
 synapse:['Chemical synapse','Enlarged synaptic terminal · Molecular scale simplified','12-5-communication-between-neurons',[[302,73,'Axon'],[216,179,'Mitochondrion'],[335,273,'Synaptic vesicle'],[298,392,'Fusing vesicle'],[225,449,'Synaptic cleft'],[299,443,'Neurotransmitter'],[409,500,'Postsynaptic receptor'],[242,550,'Postsynaptic cell']]],
 cerebral:['Cerebral vessels','Lateral · Surface vessels illustrative','14-2-central-processing',[[156,153,'Frontal lobe'],[330,100,'Parietal lobe'],[530,284,'Occipital lobe'],[261,330,'Temporal lobe'],[212,258,'Lateral sulcus'],[406,421,'Cerebellum'],[310,424,'Pons'],[343,519,'Medulla']]],
 airway:['Airways','Healthy and asthmatic bronchioles','22-1-organs-and-structures-of-the-respiratory-system',[[148,150,'Patent lumen'],[147,45,'Ciliated epithelium'],[26,145,'Airway muscle'],[450,148,'Narrow lumen'],[449,36,'Contracted muscle'],[405,153,'Mucus'],[503,140,'Swollen mucosa']]],
 airspaces:['Alveoli','Healthy · Emphysema · Pneumonia','22-4-gas-exchange',[[88,95,'Alveolar air space'],[117,145,'Alveolar septum'],[320,97,'Enlarged air space'],[254,95,'Residual septum'],[494,136,'Inflammatory exudate']]]
}
const data={...maps,...details}
const rear=[
 [476,246,'Trapezius','Broad superficial muscle of the neck and upper back.'],
 [680,303,'Posterior deltoid','Posterior fibres help extend the arm at the shoulder.'],
 [411,313,'Infraspinatus','A rotator cuff muscle that laterally rotates the arm.'],
 [691,406,'Triceps brachii','Extends the forearm at the elbow.'],
 [446,443,'Latissimus dorsi','Extends, adducts and medially rotates the arm.'],
 [761,570,'Forearm extensors','Posterior forearm group acting on the wrist and digits.'],
 [574,687,'Gluteus maximus','Extends and laterally rotates the thigh.'],
 [392,866,'Biceps femoris','Lateral hamstring muscle that flexes the knee.'],
 [580,842,'Semitendinosus','A medial hamstring that extends the hip and flexes the knee.'],
 [590,1128,'Medial gastrocnemius','The inner head of the superficial calf muscle.'],
 [370,1112,'Lateral gastrocnemius','The outer head of the superficial calf muscle.'],
 [650,1252,'Soleus','Deep to gastrocnemius, visible here beside the tendon.'],
 [392,1360,'Achilles tendon','Connects the calf muscles to the calcaneus.']]
function deck(k){
 if(Object.hasOwn(atlasExtension.maps,k))return atlasExtension.deck(k)
 if(k==='skeleton')return bodySystems.skeleton(files.skeleton,maps.skeleton[3])
 if(k==='urinary')return [['Urinary system',maps.urinary[1],abdomen.labs.kidneys.landmarks,abdomen.labs.kidneys.image,600,600]]
 if(k==='female'||k==='male')return [[maps[k][0],maps[k][1],maps[k][3],files[k],k==='male'?703:1254,k==='male'?931:1254]]
 if(k==='muscles')return [['Front','Anterior · Patient right on your left',maps.muscles[3],files.muscles,1024,1536],['Rear','Posterior · Patient right on your right',rear,files.posterior,1024,1536]]
 const [title,caption,,points]=data[k];return [[title,caption,points,files[k],maps[k]?1024:600,maps[k]?1536:k==='airway'?300:k==='airspaces'||k==='coronary'?200:600]]}
function link(k){const ref=(slug,t)=>'<a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/'+slug+'" target="_blank" rel="noopener">'+t+' ↗</a> · ';return (k==='skin'?ref('5-2-accessory-structures-of-the-skin','Hair, nails & glands'):k==='alimentary'?ref('23-3-the-mouth-pharynx-and-esophagus','Upper tract')+ref('23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder','Accessory organs'):'')+(k==='male'?'<a href="https://commons.wikimedia.org/wiki/File:Male_reproductive_frontal_without_labels.svg" target="_blank" rel="noopener">T. Kebert ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> · ':'')+'<a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/'+data[k][2]+'">OpenStax · Anatomy & Physiology ↗</a>'}
function home(el){
 el.insertAdjacentHTML('beforeend','<section id="mapShelf"><div class="caps">Interactive atlas</div><h2>Body systems</h2><div>'+Object.entries(maps).map(([k,[name,,,parts]])=>'<button id="map-'+k+'"><img loading="lazy" src="'+(k==='urinary'?abdomen.labs.kidneys.image:files[k])+'" alt=""><b>'+name+'</b><small>'+(k==='skin'?'3 views · ':k==='alimentary'?'4 views · ':k==='skeleton'?'6 regions · ':k==='muscles'?'Front & rear · ':'')+deck(k).reduce((a,v)=>a+v[2].length,0)+' labels ↗</small></button>').join('')+'</div></section>')
 el.querySelector('p').insertAdjacentHTML('beforeend','<button id="jumpMaps">Body systems ↓</button>')
 $('jumpMaps').onclick=()=>{$('mapShelf').tabIndex=-1;$('mapShelf').focus();$('mapShelf').scrollIntoView({block:'start'})}
 for(const k in maps)$('map-'+k).onclick=()=>open(k)
}
function open(k,round=0){
 if(!Object.hasOwn(maps,k))return
 history.replaceState(history.state,'','#map-'+k)
 anatomyQuiz.start(k,round,true)
 panel.addEventListener('close',()=>{if(location.hash==='#map-'+k||(k==='muscles'&&location.hash==='#map-muscles-rear'))history.replaceState(history.state,'','#systems')},{once:true})
}

// Keep the original animated models available under each illustration.
function layer(id,key,art,caption,label='Motion model',onToggle=()=>{}){
 const stage=$(id)
 $(id+'Art')?.remove();$(id+'Menu')?.remove()
 if(!key)return
 stage.insertAdjacentHTML('beforeend','<div class="vArt" id="'+id+'Art">'+art+'</div>')
 stage.insertAdjacentHTML('afterend','<div class="vMenu" id="'+id+'Menu"><button>Illustration</button><button>'+label+'</button><button>Labels ↗</button><span>'+caption+'</span></div>')
 const menu=$(id+'Menu'),buttons=menu.querySelectorAll('button')
 function toggle(on){
 $(id+'Art').hidden=!on;menu.lastChild.hidden=!on
 buttons[0].setAttribute('aria-pressed',on);buttons[1].setAttribute('aria-pressed',!on)
 onToggle(on)}
 buttons[0].onclick=()=>toggle(true);buttons[1].onclick=()=>toggle(false)
 buttons[2].onclick=()=>anatomyQuiz.start(key,0,true)
 toggle(true)
 return toggle
}
const plate=(src,marks)=>'<svg viewBox="0 0 600 600"><image href="'+src+'" width="600" height="600"/>'+marks+'</svg>'
function lung(view,dx){
 if(!view)return layer('respStage')
 const k=view===1?'airway':'airspaces',labels=view===1?['Healthy','Asthma']:['Healthy','Emphysema','Pneumonia']
 const choice=view===1?dx===1?1:0:dx>1?dx-1:0
 const text=view===1?['Open lumen and thin lining.','Muscle contraction, mucosal swelling and mucus narrow the lumen.','Healthy airway reference. Loss of elastic support can promote small airway collapse during expiration.','Healthy airway reference. See Alveoli for inflammatory filling.']:['Thin septa separate open air spaces.','Preserved alveoli shown for reference. Airway obstruction reduces ventilation downstream.','Septal destruction enlarges air spaces and reduces surface area.','Inflammatory material fills affected air spaces and limits ventilation.']
 const legend=$('respLegend'),before=legend.innerHTML
 layer('respStage',k,'<div class="vLung"><img src="'+files[k]+'" alt="'+labels.join(', ')+'"><div>'+labels.map((n,i)=>'<b class="'+(choice===i?'marked':'')+'">'+n+'</b>').join('')+'</div></div>',text[dx],'Motion model',on=>legend.innerHTML=on?'AI illustration · Representative sections at different scales':before)
}
function brain(orbit,mode,region,stroke,artery){
 if(orbit)return layer('nStage')
 const k=['cerebral','synapse','cerebral'][mode]
 const [x,y]=details.cerebral[3][[0,1,3,2,5,6][region]]
 let marks=mode===0?'<circle cx="'+x+'" cy="'+y+'" r="21" fill="#79ffe388" stroke="white" stroke-width="4"/>':mode===1?'<circle id="synDot" r="11" fill="#ffdf69" stroke="#353342" stroke-width="3"/>':'<path id="cortexLine" d="M145 301Q160 275 203 263T295 227Q313 217 337 176" fill="none" stroke="#80ffe6" stroke-width="6" stroke-dasharray="12 19"/>'
 if(mode===2&&artery!==1)marks=marks.replace('M145 301Q160 275 203 263T295 227Q313 217 337 176',artery===0?'M201 114Q290 33 377 49':'M478 306Q524 259 558 299')
 const toggle=layer('nStage',k,plate(files[k],marks),['Left lateral view · Selected region marked in mint','Gold marker follows transmission · Timing simplified','Approximate cortical territory · Use the motion model for stroke'][mode],mode?'Motion model':'Rotate 3D',on=>{
 if(mode===0)$('nControls').hidden=on
 if(mode===1)$('nInfo').querySelector('small').hidden=on})
 if(mode!==0)$('nControls').hidden=false
 if(mode===2&&stroke)toggle(false)
}
function pulse(phase){
 if($('synDot')){
 const [x,y]=[[295,82],[337,272],[298,395],[298,454],[299,499]][Math.min(4,Math.floor(phase*5))]
 $('synDot').setAttribute('cx',x);$('synDot').setAttribute('cy',y)}
 if($('cortexLine'))$('cortexLine').setAttribute('stroke-dashoffset',-phase*320)
}
const wire=['M156 171Q182 202 242 259 M156 171Q300 147 410 209','M242 259L253 266','M253 266Q282 317 296 420L312 493','M312 493Q228 501 154 375 M312 493Q404 518 446 352']
function cardiac(view){
 if(!view)return layer('aStage')
 const marks=view===2?wire.map((d,i)=>'<path d="'+d+'" class="impulse" fill="none" stroke-linecap="round" stroke-width="7"/><circle cx="'+[156,242,274,312][i]+'" cy="'+[171,259,310,493][i]+'" r="9" fill="#ffdb68" stroke="#442c20" stroke-width="3"/>').join(''):
 '<g id="valveFilling"><path d="M184 249L187 368M381 212L381 358"/></g><g id="valveOut"><path d="M234 390Q235 280 288 213M351 391Q316 303 252 176"/></g><path id="valveLeak" d="M409 367L409 229"/>'
 layer('aStage','chambers',plate(files.chambers,marks),view===2?'Gold · Approximate activation sequence. Select a stage below.':'Mint · Flow direction. Gold · Regurgitation. Fixed cutaway, schematic outflow paths.',view===2?'Conduction model':'Valve model')
 if(view===1){const btn=document.createElement('button');btn.id='mitralDetail';btn.textContent='Mitral close-up';btn.onclick=()=>anatomyQuiz.start('mitral',0,true);$('aStageMenu').lastChild.before(btn)}
}
function beat(signal,av,out,mr,disease,t){
 if($('valveFilling')){
 for(const [id,show] of [['valveFilling',av],['valveOut',out],['valveLeak',mr]]){
 const el=$(id);el.style.display=show?'':'none';el.setAttribute('stroke-dashoffset',-t*480)}
 $('valveOut').style.strokeWidth=disease===1?'4':'9'
 }
 if($('aStageArt'))$('aStageArt').querySelectorAll('.impulse').forEach((el,i)=>el.setAttribute('stroke',i===signal?'#ffed78':i<signal&&signal<5?'#ffc052ad':'#ffbd6355'))
}
const paths={
 liver:['M308 435Q307 380 292 347L270 308','M364 86L364 47','M137 430Q175 365 223 375Q255 356 281 380L285 481'],
 kidneys:['M316 48L315 140Q327 169 404 161','', 'M484 188Q431 168 396 239C369 312 405 361 374 428L357 509'],
 digestive:['M334 10Q324 86 396 92Q411 151 279 139Q211 87 219 158L300 192','M239 177Q317 182 312 251Q282 295 202 254C140 213 170 353 259 345S453 264 413 357S193 458 133 421','M118 446Q82 144 160 176Q300 272 449 168Q491 189 468 394Q457 489 346 454Q281 441 287 579']}
function flow(k,i,lab){
 const d=paths[k][i]
 if(k==='kidneys'&&i===1)return plate(files.glomerulus,'')
 return plate(lab.image,d?'<path d="'+d+'" fill="none" stroke="#b3fff4" stroke-opacity=".7" stroke-width="4" stroke-dasharray="5 7"/><circle r="10" fill="#8fffe6" stroke="#071723" stroke-width="3"><animateMotion path="'+d+'" dur="5s" repeatCount="indefinite"/></circle>':'')
}
return {files,maps,data,home,open,deck,link,lung,brain,pulse,cardiac,beat,flow}
})()
