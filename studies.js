const studies=(()=>{
const pages=['home','organs','systems','labs','radiology','pathology','histology']
const routes=k=>pages.includes(k)
const img={ctfig:'ctfig.png',bodyxr:'bodyxr.jpg',bodyct:'bodyct.png',bodymr:'bodymr.png',zones:'zones.jpg',hepatic:'hepatic.jpg',cortex:'cortex.jpg',ileum:'ileum.jpg',chest:'chest.jpg',axial:'axial.png',brainmr:'brainmr.jpg',sagittal:'sagittal.jpg',lungstages:'lungstages.png',liverstages:'liverstages.png'}
const mike='Mikael Häggström'
const credits={
 chest:['Normal_posteroanterior_(PA)_chest_radiograph_(X-ray).jpg',mike],
 axial:['CT_of_a_normal_brain,_axial_14.png',mike],
 sagittal:['MRI_brain_sagittal_section.jpg',"everyone’s idle",'by-sa/2.0'],
 brainmr:['MRI_of_Human_Brain.jpg','Asnaebsa','by-sa/4.0'],
 cortex:['Kidney_cortex_(947_22)_Human.jpg','Doc. RNDr. Josef Reischig, CSc.','by-sa/3.0'],
 zones:['Histopathology_of_liver_zones.jpg','Alexander Boyd, Owen Cain, Abhishek Chauhan & Gwilym James Webb','by/4.0'],
 hepatic:['Liver-H&E.jpg','Paulo Abrahamsohn','by-sa/4.0'],
 ileum:['Cross-section_histology_of_small_intestinal_villi_of_the_terminal_ileum.jpg',mike],bodyxr:['Whole_body_radiograph_in_trauma.jpg','D. S. Evangelopoulos, S. Deyle, H. Zimmermann & A. K. Exadaktylos','by/2.0'],bodyct:['Volume_Rendering_and_Cinematic_Rendering_of_a_whole-body_CT_scan.png','Franz A. Fellner','by/4.0'],bodymr:['Whole-body_sodium_magnetic_resonance_images_of_female_human.png','SodiumMRI','by-sa/4.0'],ctfig:['','Pierro et al. · Life (2021), Fig. 1','by/4.0']}
const link=(href,title)=>'<a target="_blank" rel="noopener" href="'+href+'">'+title+' ↗</a>'
function credit(key){
 const [file,author,license]=credits[key]
 return link(key==='ctfig'?'https://doi.org/10.3390/life11121320':'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),author)+' · '+(license?link('https://creativecommons.org/licenses/'+license+'/','CC '+license.replace('/',' ').toUpperCase()):link('https://creativecommons.org/publicdomain/zero/1.0/','CC0'))
}
const topics=[
 ['organs','Organs',()=>medicalPlates[1],'Explore eleven organ labs and follow a submarine inside or around them.'],
 ['systems','Systems',()=>visuals.files.muscles,'Identify landmarks in 13 atlas topics and test your recall.'],
 ['labs','Labs',()=>img.brainmr,'Read scans, compare disease patterns and examine tissue.'],
 ['radiology','Radiology',()=>img.chest,'Match X-ray, CT and MRI landmarks with anatomical illustrations.'],
 ['pathology','Pathology',()=>visuals.files.coronary,'Compare reference anatomy with eight disease examples.'],
 ['histology','Histology',()=>img.ileum,'Explore 15 topics from organ anatomy to microscopic detail.']]
const scans=[
 ['Body X-ray','bodyxr','skeleton','Whole-body trauma','Frontal radiograph with fractures of both femurs. Compare the limb alignment with the illustrated skeleton.','systems',[
 ['Skull',48,7,50,5,'Identify the cranial vault above the face.'],['Chest',51,23,50,23,'Follow the ribs around the chest.'],['Pelvis',50,45,50,42,'Locate the pelvic ring above the femoral heads.'],['Femur',63,60,60,56,'Trace the shaft from hip to knee. Look for a break in the cortex.'],['Ankle',61,90,60,89,'Follow the tibia down to the ankle.']]],
 ['Body CT','ctfig','skeleton','Whole-body low-dose CT','A shows a positioning scout from skull to lower legs. B shows selected axial slices. C shows the spine in sagittal section. Feet are outside the image.','systems',[
 ['Skull',18,10,50,5,'Compare the skull on the scout with the top slice in B.'],['Rib cage',18,28,50,22,'Trace the ribs on A and find their cross sections around the lungs in B.'],['Pelvis',18,52,50,42,'The hands overlap the pelvis on the scout. Look for the paired iliac bones in B.'],['Knee',25,80,60,66,'Find the junction between femur and tibia on the scout.'],['Lower leg',55,92,60,79,'In the lowest slice in B, identify the larger tibia beside the smaller fibula.'],['Lumbar spine',87,63,50,35,'Follow the vertebral bodies above the sacrum on the sagittal reconstruction in C.']]],
 ['Torso CT','bodyct','muscles','CT · Torso only','Two renderings of one whole-body CT acquisition. The published figure covers the torso only. Compare surface contours with the full muscular reference.','systems',[
 ['Neck',75,6,50,14,'Locate the base of the neck in the right rendering.'],['Chest',83,23,57,21,'Compare the outline of the pectoral region.'],['Abdominal wall',76,62,52,32,'Trace the midline below the sternum.'],['Groin',85,85,58,44,'Identify the transition between the abdominal wall and upper thigh.']]],
 ['Body MRI','bodymr','skeleton','Whole-body sodium MRI','Three coronal views from a specialised research sequence. Use the centre panel for orientation. Signal differs from conventional proton MRI.','systems',[
 ['Head',51,7,50,5,'Find the head at the top of the central image.'],['Thorax',51,25,50,24,'Use the rib cage on the right to estimate thoracic extent.'],['Pelvis',50,46,50,42,'Locate the pelvis between the trunk and thighs.'],['Knee',55,68,60,66,'Compare the joint level with the patella on the skeleton.'],['Foot',55,94,62,94,'Follow the leg to the end of the field of view.']]],

 ['Chest X-ray','chest',2,'Chest · PA projection','Face the patient. Dx marks the patient’s right and Sin marks the left. Air-filled lungs look dark against the ribs.','lung',[
 ['Trachea',48.5,21,50,17,'Follow the central dark air column towards its division into the main bronchi.'],
 ['Right lung field',24,45,25,42,'On this frontal view the right lung is on the left of the image. The ribs project over it.'],
 ['Left lung field',77,41,73,39,'The cardiac silhouette partly overlaps this lung. Compare the indentation along the medial border of the illustration.'],
 ['Right lung base',27,77,24,82,'Follow the lung to the dome of the right hemidiaphragm. The diaphragm itself is omitted from the illustration.']]],
 ['Head CT','axial',0,'Head · Axial CT','The main image is a transverse section. The line in the sagittal locator shows its level. The bright outer ring is bone.','brain',[
 ['Frontal region',22,33,22,42,'The front of the head is at the top of the axial section. Find the anterior cortex just inside the skull.'],
 ['Parietal region',39,63,65,21,'Use the lateral illustration for approximate lobe position. Precise lobe boundaries are not visible on this slice.'],
 ['Cerebral surface',13,57,16,47,'Look for shallow dark grooves along the outer contour of the brain. These are sulci.']]],
 ['MRI · sagittal','sagittal',0,'Brain · Near the midline','The face points right in this MRI and left in the lateral illustration. Use the cerebellum to orient yourself.','brain',[
 ['Frontal region',74,29,20,42,'Find the cortex behind the forehead. The two views show opposite facing directions.'],
 ['Cerebellum',29,49,75,67,'Look behind the brainstem for the fine branching pattern in the cerebellum.'],
 ['Pons',44,48,51,66,'The pons forms the rounded prominence on the anterior surface of the brainstem.'],
 ['Medulla',37,62,55,80,'Follow the tapering brainstem down towards the cervical spinal cord.']]],
 ['MRI · axial','brainmr',0,'Brain · Axial T1, 7 T','This is a separate examination. Compare darker cortical grey matter with brighter white matter beneath it.','brain',[
 ['Anterior cortex',34,24,23,41,'Trace the folded band of grey matter at the frontal pole.'],
 ['Posterior cortex',60,82,88,45,'The occipital region lies at the back of the brain, near the bottom of this section.'],
 ['Cortical fold',22,64,70,28,'Trace a gyrus between neighbouring sulci. The external view shows a representative fold.']]]]
const patterns=[
 ['Coronary artery',()=>visuals.files.coronary,'beat','Atherosclerosis','Plaque can remain stable. Disruption and thrombosis are possible complications.','https://www.nhlbi.nih.gov/health/atherosclerosis',[
 ['Healthy','The lumen is wide and the wall is relatively thin.','Look for the open space inside the vessel.'],
 ['Plaque','Lipid and fibrous tissue accumulate in the arterial wall, narrowing the lumen in this example.','Find the pale cap covering the yellow lipid core.'],
 ['Thrombus','Disruption of a plaque can trigger clot formation. A thrombus may sharply reduce coronary flow.','Identify the red clot projecting into the lumen.']]],
 ['Liver',()=>img.liverstages,'liver','Steatotic liver disease','Only some people develop inflammation, progressive fibrosis and cirrhosis. Gross appearance alone cannot establish the stage.','https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/definition-facts',[
 ['Healthy','A smooth capsule covers the reddish-brown liver.','Trace the even surface and thin inferior margin.'],
 ['Steatosis','Fat accumulates in hepatocytes. The liver can become enlarged with a pale yellow appearance.','Compare the colour and rounded margins with the reference.'],
 ['Cirrhosis','Advanced scarring distorts normal liver architecture and surrounds regenerative nodules.','Look for a nodular surface and intervening fibrous bands.']]],
 ['Lung',()=>img.lungstages,'lung','Emphysema','These examples illustrate extent of tissue loss. Clinical severity requires separate assessment.','https://www.nhlbi.nih.gov/health/copd',[
 ['Healthy','Thin alveolar walls separate numerous small air spaces.','Trace the partitions between adjacent spaces.'],
 ['Focal loss','Local destruction of alveolar walls produces enlarged air spaces alongside relatively preserved tissue.','Find the enlarged spaces near intact smaller alveoli.'],
 ['Extensive loss','Coalescing air spaces leave less surface for gas exchange. Elastic recoil is reduced.','Compare the remaining tissue partitions with the healthy field.']]]]
const slides=[
 ['Kidney','kidneys','cortex','cortex','Renal cortex','Locate the outer cortex on the cut kidney. It contains renal corpuscles and convoluted tubules.','The green-stained vessel wall stands out among tubule profiles. Find the pale lumina surrounded by epithelial cells.','Inspect the dark oval nuclei around a tubular lumen. Small red blood cells occupy nearby vessels.',[87,22],[68,32],[35,42]],
 ['Liver','liver','zones','hepatic','Hepatic tissue','Blood from the portal vein and hepatic artery reaches sinusoids between plates of hepatocytes.','This reticulin stain shows the portal area and central vein. Follow the numbered zones from portal inflow to venous outflow.','This separate H&E field shows pink cytoplasm and purple nuclei. Look for the darker nucleolus within a nucleus.',[32,38],[70,81],[31,59]],
 ['Small intestine','digestive','ileum','ileum','Terminal ileum','The ring shows the approximate region of the distal small bowel. The terminal ileum connects the small bowel to the caecum. Villi increase the surface available for absorption.','Each island is a cross-section of a villus. Trace the epithelial border around its connective tissue core.','Compare the dark epithelial nuclei with the pale mucus-filled portions of goblet cells along the border.',[36,68],[46,59],[45,54]]]
addFields(slides,patterns,img,credits)
const refs=['https://www.radiologyinfo.org/en/info/chestrad','https://www.radiologyinfo.org/en/info/headct','https://www.radiologyinfo.org/en/info/mri-brain','https://openstax.org/books/anatomy-and-physiology-2e/pages/25-4-microscopic-anatomy-of-the-kidney','https://openstax.org/books/anatomy-and-physiology-2e/pages/23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder','https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines']
const root=document.createElement('section')
root.id='studyHub';root.hidden=true
let go,subject=0,step=0,active='',pins=true
const button=(id,name)=>'<button id="'+id+'">'+name+'</button>'
const tabs=(entries,idx,id)=>'<div class="studyTabs" id="'+id+'">'+entries.map((label,j)=>'<button aria-pressed="'+(j===idx)+'">'+label+'</button>').join('')+'</div>'
const bind=(id,fn)=>Array.from($(id).children).forEach((b,i)=>b.onclick=()=>fn(i))
function menu(home){
 if(home)return welcome(root,topics,go)
 const rows=topics.slice(home?0:3,home?3:6)
 root.innerHTML='<div class="hubHeading"><div class="caps">Medical Media　 /　 Anatomy Academy</div><h1>'+(home?'Explore human anatomy':'Choose a lab')+'</h1><p>'+(home?'Start with an organ, explore a body system or study clinical images.':'Practise reading images from whole organs to individual cells.')+'</p></div><div class="hubCards">'+rows.map(([k,title,url,desc])=>'<button id="to-'+k+'"><div class="hubPic '+k+'"><img src="'+url()+'" alt=""></div><b>'+title+' <span>↗</span></b><em>'+desc+'</em></button>').join('')+'</div><div style="text-align:center;margin:14px"><button onclick="location.href=\'test-and-reveal.html\'">Test and Reveal ↗</button></div><div class="hubFoot">Educational use · Illustrations and labels await clinical review</div>'
 rows.forEach(([k])=>$('to-'+k).onclick=()=>go(k))
}
function enter(dest,change,saved){
 go=change;active=dest;root.hidden=false
 if(!root.parentNode)$('innerAcademy').append(root)
 if(dest==='systems'){root.append($('mapShelf'));$('mapShelf').hidden=false;return}
 if($('mapShelf').parentNode===root){$('organHome').append($('mapShelf'));$('mapShelf').hidden=true}
 if(dest==='home'||dest==='labs')return menu(dest==='home')
 subject=saved?.organ?Math.max(0,(dest==='pathology'?patterns:slides).findIndex(v=>v[dest==='pathology'?2:1]===saved.organ)):saved?.subject??0;step=saved?.step??(dest==='pathology'?1:0);pins=true;render()
}
function leave(){clear()
 if($('mapShelf')?.parentNode===root){$('organHome').append($('mapShelf'));$('mapShelf').hidden=true}
 root.replaceChildren();root.hidden=true
}

const frame=(title,src,id='main')=>'<div class="sFrame"><div class="sFrameTitle">'+title+'</div><div id="scope-'+id+'" class="sScope" tabindex="0" aria-label="Image viewer. Use arrow keys to pan when zoomed."><div class="sLayer"><img draggable="false" alt="'+title+'" src="'+src+'"></div></div></div>'
let cleanup=[]
function clear(){cleanup.splice(0).forEach(fn=>fn())}
function viewer(id,points=[],zoom=1,centre=[50,50],select){
 const el=$('scope-'+id),layer=el.firstChild,image=layer.firstChild
 let z=zoom,x=0,y=0,w,h,grab
 points.forEach(([a,b,name],i)=>{
 const pin=document.createElement('button');pin.className='sPin';pin.style.left=a+'%';pin.style.top=b+'%';pin.textContent=i+1;pin.title=name;pin.setAttribute('aria-label',name);pin.setAttribute('aria-pressed',i===step)
 if(select)pin.onclick=()=>select(i)
 else{pin.textContent='';pin.disabled=true;pin.classList.add('sRing')}
 layer.append(pin)})
 function draw(){
 if(!w)return
 const limit=(v,d,m)=>Math.min(Math.max(0,(d*z-m)/2),Math.max(-Math.max(0,(d*z-m)/2),v))
 x=limit(x,w,el.clientWidth);y=limit(y,h,el.clientHeight)
 Object.assign(layer.style,{width:w*z+'px',height:h*z+'px',transform:'translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px))'})
 el.style.cursor=z>1?'grab':'default'
 if(id==='main')$('sZoom').textContent=Number(z.toFixed(2))+'×'
 }
 function fit(){
 if(!image.naturalWidth||!el.isConnected)return
 const scale=Math.min(el.clientWidth/image.naturalWidth,el.clientHeight/image.naturalHeight)
 w=image.naturalWidth*scale;h=image.naturalHeight*scale
 x=(.5-centre[0]/100)*z*w;y=(.5-centre[1]/100)*z*h;draw()
 }
 el.focusPoint=(a,b)=>{centre=[a,b];fit()}
 image.onload=fit;fit()
 const observer=new ResizeObserver(fit);observer.observe(el);cleanup.push(()=>observer.disconnect())
 el.onpointerdown=e=>{if(e.target.tagName==='BUTTON'||z<=1)return;el.setPointerCapture(e.pointerId);grab=[e.clientX-x,e.clientY-y]}
 el.onpointermove=e=>{if(grab){x=e.clientX-grab[0];y=e.clientY-grab[1];draw()}}
 el.onlostpointercapture=()=>grab=null
 el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();x+=e.key==='ArrowLeft'?35:e.key==='ArrowRight'?-35:0;y+=e.key==='ArrowUp'?35:e.key==='ArrowDown'?-35:0;draw()}}
 return val=>{const prev=z;z=val?Math.min(8,Math.max(1,z*val)):1;if(prev===1&&z>1)fit();else{x*=z/prev;y*=z/prev;draw()}}
}
function crop(src,index,name){
 return '<div class="sFrame"><div class="sFrameTitle">'+name+'</div><div class="sCrop"><img alt="'+name+'" src="'+src+'" style="transform:translateX(-'+index*100/3+'%)"></div></div>'
}
function diseaseFrame(k,i,title){return '<div class="sFrame"><div class="sFrameTitle">'+title+'</div><div class="compareCut">'+extraLabs.art(k,true,i)+'</div></div>'}
function render(){
 clear()
 const radio=active==='radiology',path=active==='pathology',items=radio?scans:path?patterns:slides
 let title,figures,desc,note,keys,info,src,organ,setup
 const choose=i=>{
 step=i
 if(!radio){render();return}
 const points=items[subject][6]
 root.querySelectorAll('.sPin').forEach((el,j)=>el.setAttribute('aria-pressed',j%points.length===i))
 Array.from($('sStep').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('sRead').firstChild.textContent=points[i][0];$('sRead').lastChild.textContent=points[i][5]
 root.querySelectorAll('.sScope').forEach((el,j)=>el.focusPoint(points[i][j*2+1],points[i][j*2+2]))
 }
 if(radio){
 const [label,key,ref,t,d,k,points]=items[subject]
 title=t;desc=d;organ=k;keys=points.map(v=>v[0]);info=points[step][5];note='Markers show approximate regions across different views and subjects. The reference is an AI illustration.'
 figures=frame(label,img[key])+frame('Anatomy reference',(visuals.files[ref]||medicalPlates[ref]),'ref')
 setup=()=>[viewer('main',points.map(v=>[v[1],v[2],v[0]]),1,undefined,choose),viewer('ref',points.map(v=>[v[3],v[4],v[0]]),1,undefined,choose)]
 src=credit(key)+' · '+link(refs[subject<4?[0,1,1,2][subject]:Math.min(subject-4,2)],'RadiologyInfo')
 }else if(path){
 const [name,file,k,t,n,url,steps]=items[subject]
 title=t;desc=n;organ=k;keys=steps.map(v=>v[0]);info=steps[step][1]+' '+steps[step][2];note='AI teaching illustrations · Selected appearances, not a clinical staging scale.'
 figures=extraLabs.atlas[k]?diseaseFrame(k,0,'Reference')+diseaseFrame(k,step,steps[step][0]):crop(file(),0,'Healthy reference')+crop(file(),step,steps[step][0])
 src=link(url,extraLabs.atlas[k]?(k==='spleen'?'Cleveland Clinic':'NIDDK'):subject===1?'NIDDK':'NHLBI')
 }else{
 const [name,k,tissue,cell,t,a,b,c,...targets]=items[subject]
 const spec=targets[3];title=t;organ=k;keys=[k==='systems'?'Region':'Whole organ','Tissue',spec?.detail||'Cells'];desc='Choose a scale, then zoom and drag to inspect the field.';info=[a,b,c][step]
 note='The organ is an AI illustration. Micrographs are separate teaching examples. Zoom is digital and does not indicate optical magnification.'
 if(spec&&step===2)note='Digital enlargement of the tissue image. No additional optical resolution. '+note
 const key=step===2?cell:tissue
 figures=frame(name+' · '+(keys[step]),step===0?(spec?spec.context():abdomen.labs[k].image):img[key])
 setup=()=>[viewer('main',[[...targets[step],keys[step]]],step===2?(spec?.zoom||[3,1.6,4][subject]):key==='hist9'&&step===1?3:1,targets[step])]
 src=(step?credit(key)+' · ':'')+link(spec?.url||refs[subject+3],'Anatomy reference')
 }
 const heading=topics.find(v=>v[0]===active)[1]
 root.innerHTML='<div class="sTop"><h1>'+heading+' Lab</h1>'+tabs(items.map(v=>v[0]),subject,'sSubject')+'</div><div class="sBody"><div class="sImages '+(radio||path?'sPair':'')+'">'+figures+'</div><aside><div class="caps">'+(radio?'Find a landmark':path?'Compare changes':'Explore by scale')+'</div><h2>'+title+'</h2><p>'+desc+'</p>'+tabs(keys,step,'sStep')+'<div id="sRead" aria-live="polite"><b>'+keys[step]+'</b><p>'+info+'</p></div>'+button('sOpen',organ==='systems'?'Open systems ↗':'Open organ lab ↗')+'</aside><div class="sBottom">'+(path?'<label>Compare <input id="stageRange" type="range" min="0" max="2" step="1" value="'+step+'"></label>':button('sLess','−')+'<b id="sZoom">1×</b>'+button('sMore','+')+button('sReset','Fit')+button('sPins',pins?'Hide markers':'Show markers'))+'</div></div><p class="sNote">'+note+' Pending clinical review.</p><div class="sCredit">'+src+'</div>'
 root.classList.toggle('sNoPins',!pins)
 bind('sSubject',i=>{subject=i;step=path?1:0;render()})
 bind('sStep',choose)
 if(!radio&&!path)root.querySelector('.sImages').before($('sStep'))
 if(radio){
 const quiz=document.createElement('button')
 quiz.id='sQuiz';quiz.textContent='Quiz me'
 quiz.onclick=()=>anatomyQuiz.start('scan'+subject)
 $('sOpen').before(quiz)
 }
 $('sOpen').onclick=()=>go(organ)
 if(setup){
 const handles=setup()
 $('sLess').ariaLabel='Zoom out';$('sMore').ariaLabel='Zoom in'
 $('sLess').onclick=()=>handles.forEach(fn=>fn(.8));$('sMore').onclick=()=>handles.forEach(fn=>fn(1.25));$('sReset').onclick=()=>handles.forEach(fn=>fn(0))
 $('sPins').onclick=()=>{pins=!pins;root.classList.toggle('sNoPins',!pins);$('sPins').textContent=pins?'Hide markers':'Show markers'}
 }else $('stageRange').oninput=e=>{const index=+e.target.value;const wrap=$('sStep');Array.from(wrap.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index));step=index;const item=items[subject][6][index];const fig=root.querySelector('.sImages').lastElementChild;if(extraLabs.atlas[organ]){fig.outerHTML=diseaseFrame(organ,index,item[0]);$('sRead').innerHTML='<b>'+item[0]+'</b><p>'+item[1]+'</p>';return}fig.querySelector('img').style.transform='translateX(-'+index*100/3+'%)';fig.querySelector('img').alt=item[0];fig.firstChild.textContent=item[0];$('sRead').innerHTML='<b>'+item[0]+'</b><p>'+item[1]+' '+item[2]+'</p>'}
}
function scanQuiz(index){
 const [label,key,,heading,,,points]=scans[index]
 const [w,h]=[[1200,2675],[2989,3863],[1188,822],[2144,1564],[1929,2207],[646,468],[645,702],[1433,1534]][index]
 return [[heading,'Clinical image · '+label,points.map(([text,x,y,,,detail])=>[x*w/100,y*h/100,text,detail]),img[key],w,h]]
}
function sources(){
 show('<div class="caps">Medical Media · Teaching collection</div><h2>Images and sources</h2><p>Teaching images come from Wikimedia Commons and Life. Some images use resized copies or WebP encoding. Original licences apply. Specimen species is unspecified where the source does not report it. Select a credit to see the original and its licence. Markers, display zoom and comparisons are educational overlays. The anatomy and pathology illustrations are AI-generated and await clinical review. Use for learning only.</p>'+Object.keys(credits).map((key,i)=>'<p>'+['Chest X-ray','Head CT','Sagittal MRI','Axial MRI','Renal cortex','Liver zones','Hepatocytes','Ileal villi','Trauma X-ray','CT renderings','Sodium MRI','Whole-body CT',...slides.slice(3).map(v=>v[0])][i]+' · '+credit(key)+'</p>').join('')+'<h3>Reading</h3>'+refs.map((r,i)=>link(r,['Chest radiography','Head CT','Brain MRI','Nephron','Liver','Intestines','Trauma X-ray','CT renderings','Sodium MRI','Whole-body CT'][i])).join(' · ')+'<p>'+patterns.map(v=>link(v[5],v[3])).join(' · ')+'</p>')
}
return {routes,enter,leave,sources,scanQuiz,scanSource:i=>credit(scans[i][1]),snapshot:()=>({subject,step})}
})()
