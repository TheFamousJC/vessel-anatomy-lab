const atlasExtension=(()=>{
const files={skin:'skin.png',alimentary:'alimentary.png'}
const nailArt=`<svg viewBox="0 0 600 370" role="img" aria-label="Longitudinal section through the fingertip">
<defs>
<linearGradient id="pad" x2="0" y2="1"><stop stop-color="#b65057"/><stop offset=".52" stop-color="#ea9a72"/><stop offset="1" stop-color="#b54a4c"/></linearGradient>
<linearGradient id="keratin" x2="0" y2="1"><stop stop-color="#fff2d7"/><stop offset="1" stop-color="#cda18f"/></linearGradient>
<pattern id="trab" width="23" height="20" patternUnits="userSpaceOnUse"><path d="M0 4L11 18L23 4M10 0L18 11" stroke="#fff1c6" stroke-width="2" fill="none"/></pattern>
<pattern id="lipid" width="32" height="24" patternUnits="userSpaceOnUse"><ellipse cx="9" cy="9" rx="9" ry="7" fill="#f9c67d"/><ellipse cx="24" cy="19" rx="8" ry="5" fill="#f4b565"/></pattern>
</defs>
<path d="M22 87 Q116 72 188 109L488 126 C569 130 610 254 511 302 Q428 342 244 310 L22 281" fill="url(#pad)" stroke="#f4bd93" stroke-width="12"/>
<path d="M25 239Q236 219 430 204Q537 152 547 234Q515 340 236 293L25 268" fill="url(#lipid)"/>
<path d="M20 173Q58 179 109 142Q143 129 170 155Q283 183 401 151Q458 123 470 185Q470 214 434 205Q285 192 180 218Q115 242 101 208L20 213" fill="#ce955f" stroke="#fff1ca" stroke-width="12"/>
<path d="M107 181Q122 142 163 167Q300 200 420 151Q456 144 462 194Q330 175 160 212Q105 226 107 181" fill="url(#trab)"/>
<path d="M206 106Q335 91 485 117L480 139Q330 117 206 133" fill="#d34c55" stroke="#ff9188" stroke-width="4"/>
<path d="M23 76Q164 49 227 88L238 94L150 108L23 127" fill="#e5967e" stroke="#f7be95" stroke-width="6"/>
<path d="M115 117Q186 97 255 103Q226 137 137 134Z" fill="#8a4267" stroke="#fa9fa7" stroke-width="4"/>
<path d="M115 112Q290 74 558 104L556 125Q307 96 115 122Z" fill="url(#keratin)" stroke="#ffe6b6" stroke-width="3"/>
<path d="M203 78L275 93L224 95Z" fill="#f9cdab"/>
<path d="M468 117L515 121L499 145L469 136Z" fill="#ffd48f"/>
<path d="M25 253Q184 242 316 268T520 246M413 277L451 239M305 267L341 240" fill="none" stroke="#c14345" stroke-width="6"/>
</svg>`
const skin=['Skin layers','Hair-bearing skin · Depths exaggerated',[
[96,102,'Stratum corneum','Outer barrier of flattened, keratinised cells.'],
[272,124,'Epidermis','Avascular stratified squamous epithelium nourished by diffusion from the dermis.'],
[56,158,'Papillary dermis','Superficial loose connective tissue projects into the epidermis.'],
[95,262,'Reticular dermis','Dense irregular connective tissue supplies tensile strength.'],
[227,468,'Hypodermis','Subcutaneous tissue beneath the skin contains adipose lobules.'],
[74,343,'Lamellated corpuscle','Also called a Pacinian corpuscle. Responds to deep pressure changes and vibration.'],
[271,318,'Sensory nerve','Afferent fibres carry sensory information towards the central nervous system.'],
[304,396,'Blood vessels','Dermal vessels supply nutrients and help regulate heat exchange.']]]
const hair=['Hair & glands','Follicle and eccrine gland · Schematic ducts',[
[238,41,'Hair shaft','Keratinised portion extending above the surface.'],[179,221,'Hair root','Portion of the hair below the skin surface.'],[129,320,'Hair follicle','Epithelial sheath surrounding the root.'],[168,359,'Hair bulb','Enlarged base containing the growing hair matrix.'],[151,391,'Hair papilla','Vascular connective tissue supports the matrix.'],[226,205,'Sebaceous gland','Releases sebum into the follicle.'],[249,254,'Arrector pili','Smooth muscle contraction raises the hair.'],[313,339,'Eccrine sweat gland','Coiled secretory portion produces watery sweat for cooling.'],[323,222,'Sweat duct','Conducts sweat towards the skin surface.'],[325,89,'Sweat pore','Surface opening of the duct.']]]
const nail=['Nail','Longitudinal section · Fingertip to the right',[
[137,79,'Proximal nail fold','Fold of skin covering the nail root.'],[172,106,'Nail root','Proximal part of the plate hidden under the fold.'],[207,122,'Nail matrix','Dividing cells produce most of the nail plate.'],[247,90,'Cuticle','Helps seal the junction of fold and plate.'],[348,99,'Nail plate','Hard keratin protects the underlying tissue.'],[417,120,'Nail bed','Vascular tissue supporting the attached plate.'],[489,132,'Hyponychium','Thickened epidermis beneath the distal edge.'],[542,113,'Free edge','Distal plate extending beyond its attachment.'],[314,186,'Distal phalanx','Bone supporting the fingertip.'],[411,246,'Finger pad','Fibrous partitions and fat cushion the tip.']],nailArt,600,370]
const tract=['Overview','Anterior abdomen · Head in section · Proportions simplified',[
[145,61,'Mouth','Chewing and saliva prepare food for swallowing.'],[202,153,'Oesophagus','Peristalsis propels a bolus towards the stomach.'],[112,222,'Liver','Produces bile. Food does not pass through the liver.'],[266,239,'Stomach','Mixes food with acid and enzymes to form chyme.'],[199,290,'Pancreas','Exocrine secretions enter the duodenum.'],[180,381,'Small intestine','Major site of nutrient absorption.'],[295,358,'Large intestine','Absorbs water and electrolytes and forms faeces.'],[191,516,'Anal canal','Terminal passage below the rectum. The internal and external anal sphincters contribute to continence.'],[189,465,'Rectum','Stores faeces before defecation.']]]
const mouth=['Mouth & throat','Sagittal orientation · Salivary glands projected',[
[125,54,'Teeth','Break food into smaller particles.'],[147,42,'Hard palate','Bony partition between oral and nasal cavities.'],[181,52,'Soft palate','Elevates during swallowing to close the nasopharynx.'],[151,72,'Tongue','Manipulates food and propels the bolus backwards.'],[214,60,'Parotid gland','Paired salivary gland near the ear. Its duct opens opposite the upper second molar.'],[146,88,'Sublingual gland','Lies beneath the tongue in the floor of the mouth.'],[164,94,'Submandibular gland','Drains into the floor of the mouth beside the lingual frenulum.'],[196,82,'Oropharynx','Shared passage behind the mouth.'],[203,133,'Oesophagus','Muscular tube posterior to the trachea.']]]
const upper=['Accessory organs','Upper abdomen · Ducts and stomach simplified',[
[119,219,'Liver','Hepatocytes secrete bile into canaliculi.'],[114,265,'Gallbladder','Stores and concentrates bile between meals.'],[147,267,'Bile duct','Carries bile towards the duodenum.'],[213,202,'Distal oesophagus','Passes through the diaphragm before joining the stomach.'],[267,236,'Stomach body','Acid and pepsin begin gastric digestion of protein.'],[187,265,'Pyloric region','The distal stomach regulates emptying into the duodenum.'],[140,291,'Duodenum','First segment of the small intestine receives chyme, bile and pancreatic juice.'],[198,289,'Pancreas','Releases digestive enzymes and bicarbonate into the duodenum.'],[231,325,'Transverse colon','Crosses anterior to much of the duodenum and pancreas.']]]
function plate([title,caption,items],src,sw,sh,x=0,y=0,w=400,h=540){
const scale=400*sh/sw/540
return [title,caption,items.map(([a,b,...rest])=>[a-x,(b-y)*scale,...rest]),w===400?src:'<svg viewBox="'+[x,y*scale,w,h*scale].join(' ')+'"><image width="400" height="'+540*scale+'" href="'+src+'"/></svg>',w,h*scale]
}
const maps={skin:['Integumentary system',skin[1],'5-1-layers-of-the-skin',skin[2]],alimentary:['Digestive system',tract[1],'23-1-overview-of-the-digestive-system',tract[2]]}
function deck(k){
if(k==='skin')return [plate(skin,files.skin,1,1),plate(hair,files.skin,1,1),nail]
const digest=abdomen.labs.digestive
return [plate(tract,files.alimentary,2,3),plate(mouth,files.alimentary,2,3,78,0,170,152),plate(upper,files.alimentary,2,3,45,172,284,178),['Gut & rectum','Anterior · Small bowel loops illustrative',digest.landmarks.concat([[382,287,'Jejunal region','Jejunum follows the duodenum. Loops tend to occupy the upper left abdomen, with no sharp external transition to ileum.'],[216,408,'Ileal region','Distal small bowel tends to lie lower and to the right. The terminal ileum empties into the caecum.']]),digest.image,600,600]]
}
return {files,maps,deck}
})()
