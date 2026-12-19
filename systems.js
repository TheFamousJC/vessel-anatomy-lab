const bodySystems=(()=>{
const files={lymph:'lymph.png',endocrine:'endocrine.png',breathing:'breathing.png',female:'female.png',male:'male.svg'}
const points=(list,w=1024,h=1536)=>list.map(([x,y,n,d])=>[x*w/400,y*h/540,n,d])
const maps={
 lymph:['Lymphatic system','Anterior · Selected drainage territories','21-1-anatomy-of-the-lymphatic-and-immune-systems',points([
 [185,68,'Cervical nodes','Receive lymph from the head and neck.'],[147,122,'Axillary nodes','Receive lymph from the upper limb and much of the breast.'],[199,106,'Thymus','Site of T cell maturation. Size varies with age.'],[203,158,'Thoracic duct','Returns most lymph to the left venous angle. The course is schematic.'],[231,166,'Spleen','Filters blood and supports immune responses to circulating antigens.'],[177,242,'Inguinal nodes','Drain much of the lower limb and superficial lower abdominal wall.'],[276,177,'Upper limb lymphatics'],[160,403,'Lower limb lymphatics'],[239,491,'Foot lymphatics']])],
 breathing:['Respiratory system','Upper airway in section · Lungs anterior','22-1-organs-and-structures-of-the-respiratory-system',points([
 [133,54,'Nasal cavity','Warms, humidifies and filters inspired air.'],[90,72,'External naris'],[190,98,'Pharynx','Shared passage behind the nasal and oral cavities.'],[138,109,'Tongue'],[182,177,'Larynx','Contains the vocal folds.'],[189,244,'Trachea','Cartilage supports the conducting airway.'],[189,292,'Tracheal bifurcation'],[239,320,'Left main bronchus'],[287,362,'Bronchial branches'],[106,296,'Right upper lobe'],[99,359,'Right middle lobe'],[67,410,'Right lower lobe'],[329,403,'Left lung'],[252,469,'Diaphragm','Contraction increases thoracic volume during inspiration.']])],
 urinary:['Urinary / renal system','Anterior · Left kidney in section','25-2-gross-anatomy-of-urine-transport',[]],
 endocrine:['Endocrine system','Anterior · Brain in section · Ovarian example','17-1-an-overview-of-the-endocrine-system',points([
 [193,68,'Pituitary','Connected to the hypothalamus by the infundibulum.'],[185,138,'Thyroid','Thyroid hormones regulate metabolism.'],[200,198,'Thymus'],[159,275,'Right adrenal','The cortex produces steroid hormones. The medulla secretes catecholamines.'],[236,270,'Left adrenal'],[146,311,'Right kidney','Produces erythropoietin and releases renin.'],[207,326,'Pancreas','Endocrine islets include insulin-producing beta cells and glucagon-producing alpha cells.'],[159,426,'Right ovary'],[240,426,'Left ovary'],[199,416,'Uterus','A target of ovarian hormones.']])],
 female:['Female reproductive system','Frontal section · Internal structures','27-chapter-review',points([
 [194,71,'Fundus','Part of the uterus superior to the tubal openings.'],[205,117,'Uterine cavity'],[154,181,'Myometrium','The thick smooth muscle layer of the uterine wall.'],[200,207,'Endometrium','The uterine lining changes during the menstrual cycle.'],[58,102,'Uterine tube','Fertilisation usually occurs in the ampulla.'],[354,178,'Fimbriae','Help direct the oocyte into the tube.'],[68,223,'Ovary','Contains developing follicles.'],[167,300,'Cervix'],[198,326,'Cervical canal'],[198,412,'Vagina']],1254,1254)],
 male:['Male reproductive system','Frontal schematic · T. Kebert · CC BY-SA 4.0','27-chapter-review',points([
 [195,146,'Urinary bladder','Urinary landmark above the prostate.'],[112,117,'Ureter','Conducts urine from kidney to bladder.'],[148,200,'Seminal vesicle','Contributes fluid to semen.'],[204,237,'Prostate','Surrounds the proximal urethra below the bladder.'],[264,274,'Ductus deferens','Carries sperm from the epididymis towards the ejaculatory duct.'],[200,349,'Urethra'],[148,373,'Epididymis','Site of sperm maturation and storage.'],[249,417,'Testis','Contains seminiferous tubules.'],[200,459,'Glans']],703,931)]
}
const regions=[
 ['Skull',151,0,98,68,[[197,15,'Frontal bone'],[187,31,'Orbit'],[215,38,'Zygomatic bone'],[199,37,'Nasal aperture'],[193,46,'Maxilla'],[199,58,'Mandible']]],
 ['Thorax',122,56,155,137,[[159,88,'Clavicle'],[199,99,'Manubrium'],[200,119,'Body of sternum'],[199,137,'Xiphoid region'],[155,123,'Ribs'],[235,150,'Intercostal space'],[174,161,'Costal margin'],[200,166,'Thoracic vertebrae']]],
 ['Arm & hand',35,75,123,235,[[135,100,'Humeral head'],[120,148,'Humeral shaft'],[114,181,'Elbow'],[94,210,'Radius'],[100,226,'Ulna'],[81,248,'Carpals'],[72,265,'Metacarpals'],[65,289,'Phalanges'],[54,262,'Thumb']]],
 ['Pelvis',131,175,137,106,[[199,193,'Lumbar vertebra'],[166,200,'Iliac crest'],[230,211,'Ilium'],[199,222,'Sacrum'],[187,222,'Sacroiliac joint'],[162,244,'Hip joint'],[181,253,'Obturator foramen'],[200,251,'Pubic symphysis'],[222,263,'Ischium']]],
 ['Thigh & knee',122,227,99,162,[[163,244,'Femoral head'],[156,251,'Femoral neck'],[143,251,'Greater trochanter'],[155,307,'Femoral shaft'],[162,356,'Patella'],[172,360,'Medial femoral condyle'],[148,370,'Fibular head'],[163,372,'Proximal tibia']]],
 ['Leg & foot',104,343,106,196,[[161,358,'Patella'],[156,417,'Tibia'],[146,409,'Fibula'],[146,480,'Lateral malleolus'],[160,479,'Medial malleolus'],[153,489,'Tarsals'],[145,503,'Metatarsals'],[148,518,'Toe phalanges']]]
]
function skeleton(src,all){
 return [['Overview','Anterior · Patient right on your left',all,src,1024,1536],...regions.map(([title,x,y,w,h,list])=>[title,'Anterior · Enlarged region · Illustrative boundaries',list.map(([a,b,n])=>[a-x,b-y,n]),'<svg viewBox="'+[x,y,w,h].join(' ')+'"><image width="400" height="540" preserveAspectRatio="none" href="'+src+'"/></svg>',w,h])]
}
return {files,maps,skeleton}
})()
function welcome(root,topics,go){
const layers=['muscles','skeleton','vessels','nerves','lymph']
const model='9b0b079953b840bc9a13f524b60041e4'
root.innerHTML=`<div class="welcome"><div><div class="caps">Medical Media　/　Interactive atlas</div><h1>Explore human<br>anatomy<span>.</span></h1><div class="paths">${topics.slice(0,3).map(([k,t,url,d],i)=>'<button id="to-'+k+'"><img alt="" src="'+url()+'"><div><b>'+t+'</b><small>'+d+'</small></div><span>↗</span></button>').join('')}<button onclick="location.href='test-and-reveal.html'"><img alt="" src="hist1.png"><div><b>Test and Reveal</b><small>Abdomen and thorax · 8 exercises</small></div><span>↗</span></button></div></div>
<section class="whole"><div class="studyTabs" id="bodyModes"><button aria-pressed="true">Illustrations</button><button aria-pressed="false">▶ Animated 3D</button></div><div id="wholeArt"></div><div class="studyTabs" id="bodyLayers">${layers.map((k,i)=>'<button>'+['Muscles','Bones','Vessels','Nerves','Lymph'][i]+'</button>').join('')}</div><small id="modelBy" hidden>Online 3D by <a href="https://sketchfab.com/3d-models/animated-full-human-body-anatomy-${model}" target="_blank" rel="noopener">AVRcontent · Open on Sketchfab ↗</a></small></section></div><div class="hubFoot">For education · Illustrations and labels await clinical review</div>`
topics.slice(0,3).forEach(([k])=>$('to-'+k).onclick=()=>go(k))
let layer=0
function display(animated){
 $('bodyLayers').hidden=animated;$('modelBy').hidden=!animated
 Array.from($('bodyModes').children).forEach((b,i)=>b.setAttribute('aria-pressed',!!i===animated))
 if(animated){$('wholeArt').innerHTML='<iframe title="Animated full human body anatomy by AVRcontent" src="https://sketchfab.com/models/'+model+'/embed?autostart=1" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>';return}
 const k=layers[layer]
 Array.from($('bodyLayers').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===layer))
 $('wholeArt').innerHTML='<img src="'+visuals.files[k]+'" alt="'+visuals.maps[k][0]+'"><button id="viewLabels">Explore labels ↗</button>'
 $('viewLabels').onclick=()=>{go('systems');visuals.open(k)}
}
Array.from($('bodyModes').children).forEach((b,i)=>b.onclick=()=>display(!!i))
Array.from($('bodyLayers').children).forEach((b,i)=>b.onclick=()=>{layer=i;display(false)})
display(false)
}
