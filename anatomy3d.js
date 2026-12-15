function cardiacModel(canvas){
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.1,50),renderer=canvas&&new T.WebGLRenderer({canvas,alpha:true,antialias:true})
const group=new T.Group(),vent=new T.Group(),atria=new T.Group(),V=(...a)=>new T.Vector3(...a)
scene.add(group);group.add(vent,atria);cam.position.z=10.6
function light(c,x,y,z,k){let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)}
scene.add(new T.HemisphereLight(0xffe0dd,0x542337,1.15));light(0xffe2c0,-4,6,5,2.3);light(0x69dfff,5,3,-3,3.5);light(0xff615c,-4,-2,-3,2.6)
let seed=342,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let cv=document.createElement('canvas');cv.width=cv.height=512
let g=cv.getContext('2d');g.fillStyle='#bbb';g.fillRect(0,0,512,512)
for(let i=0;i<3300;i++){
let x=rnd()*512,y=rnd()*512;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+6,y+4,x+15,y+24,x+25,y+36);g.strokeStyle=rnd()<.5?'#ffffff35':'#10050830';g.lineWidth=.5+rnd()*1.8;g.stroke()}
let tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping
function mat(c,b=.022){return new T.MeshPhongMaterial({color:c,shininess:24,specular:0x503939,bumpMap:tex,bumpScale:b,side:T.DoubleSide})}
let muscle=mat(0xb73741,.05),aur=mat(0x9b303f),red=mat(0xea5944),blue=mat(0x427ba7),ven=mat(0x514a83),fat=mat(0xe3955a),dark=mat(0x471a29)
function mesh(p,geo,m){let o=new T.Mesh(geo,m);p.add(o);return o}
function blob(p,m,x,y,z,a,b,c,r=0){let o=mesh(p,new T.SphereGeometry(1,40,30),m);o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=r;return o}
function tube(p,m,pts,r,ends=false){
let curve=new T.CatmullRomCurve3(pts.map(a=>Array.isArray(a)?V(...a):a))
let geo=new T.TubeGeometry(curve,Math.max(16,pts.length*3),r,r>.09?28:8,false)
if(!ends){let pos=geo.attributes.position,v=V(),u=geo.attributes.uv;for(let i=0;i<pos.count;i++){let t=u.getX(i);v.fromBufferAttribute(pos,i).lerp(curve.getPointAt(t),t**1.75*.92);pos.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals()}
else for(let t of [0,1]){
let n=curve.getTangent(t).multiplyScalar(t?1:-1)
for(let [radius,mtrl,inset] of [[r,m,0],[r*.8,dark,.002]]){let o=mesh(p,new T.CircleGeometry(radius,32),mtrl);o.position.copy(curve.getPoint(t)).addScaledVector(n,inset);o.quaternion.setFromUnitVectors(V(0,0,1),n)}}
return mesh(p,geo,m)}
// Loft the ventricles from the atrioventricular groove to the leftward apex.
function surf(t,a,h=0){
let w=(1.73-.49*t)*Math.pow(Math.max(0,1-t**2.8),.47)*(.78+.22*Math.sin(t*3.15+.14))
let d=1-.059*Math.exp(-50*(a-.31+t*.33)**2)+.022*Math.sin(3*a+4*t)+.009*Math.sin(8*a-3*t)
return V(-.14+.94*t**1.7+(w*d+h)*Math.sin(a),.9-3.14*t+(.16*Math.sin(a)-.098*Math.cos(2*a+.57))*w,(w*.79*d+h)*Math.cos(a))}
let verts=[],uv=[],ix=[],cols=[]
for(let j=0;j<=64;j++)for(let i=0;i<=100;i++){
let a=i*Math.PI/50-Math.PI,t=j/64,p=surf(t,a),n=j*101+i
verts.push(...p.toArray());uv.push(i/100,t)
let c=new T.Color(0xffffff).multiplyScalar(.74+.22*Math.sin(4*t)+.055*Math.sin(a*5+t*11)+.066*rnd()+.032*Math.sin(74*t+7*Math.sin(3*a)+Math.sin(12*t+a*9)))
cols.push(c.r,c.g,c.b)
if(i*j)ix.push(n-102,n-101,n,n-102,n,n-1)}
let geo=new T.BufferGeometry()
for(let [s,v,n] of [['position',verts,3],['uv',uv,2],['color',cols,3]])geo.setAttribute(s,new T.Float32BufferAttribute(v,n))
geo.setIndex(ix);geo.computeVertexNormals();muscle.vertexColors=true;mesh(vent,geo,muscle)
blob(vent,aur,-.12,.76,0,1.34,.41,1.02,.19)
blob(atria,aur,-1.14,1.03,-.18,.76,.82,.91,-.24)
blob(atria,aur,.45,1.21,-.56,1.06,.64,.68,.24)
const trunk=(m,p,r)=>tube(group,m,p,r,true)
trunk(ven,[[-1.29,2.38,-.29],[-1.29,1.53,-.28],[-1.16,1,-.35],[-1.28,.19,-.72],[-1.31,-.51,-.91]],.286)
for(let y of [1.05,1.45])trunk(red,[[-1.93,y,-.93],[.07,y,-.86],[1.84,y+.18,-.83]],.157)
trunk(red,[[-.19,.45,.23],[-.39,1.62,.25],[-.23,2.12,.08],[.39,2.22,-.29],[.76,1.73,-.78],[.65,.5,-1.04],[.52,-.63,-1.12]],.376)
for(let i=0;i<3;i++)trunk(red,[[-.3+i*.34,2.12,.04-i*.18],[-.42+i*.42,2.55,.08-i*.15],[-.55+i*.52,2.82-i*.06,.14-i*.16]],i?.107:.145)
trunk(blue,[[-.22,.43,.73],[.14,1.13,.78],[.49,1.68,.41],[.85,1.78,-.14],[1.75,1.83,-.37]],.315)
trunk(blue,[[.7,1.66,.08],[.17,1.63,-.51],[-1.9,1.75,-.69]],.224)
blob(atria,aur,-.95,1.13,.65,.62,.39,.42,-.28)
blob(atria,aur,1.07,1.19,.48,.54,.35,.5,.28)
function branch(m,a,t,b,u,r,h=.032){
let pts=Array.from({length:14},(_,i)=>{let f=i/13;return surf(t+(u-t)*f,a+(b-a)*f+.026*Math.sin(f*10),h)})
tube(vent,m,pts,r)}
for(let side of [-1,1]){
branch(fat,.18,.066,side*3.24,.075,.047,.008);branch(red,.18,.07,side*3.24,.075,.043,.052)
for(let i=0;i<6;i++){
let a=side*(.64+i*.43),t=.35+rnd()*.48
branch(i%3?red:ven,a,.075,a+.15*side,t,.031)
branch(ven,a+.08,.11,a+.29*side,t*.78,.016)
}}
for(let a of [.26,Math.PI]){
branch(fat,a,.05,a-.24,.95,.058,.018);branch(ven,a+.062,.06,a-.18,.94,.039,.032);branch(red,a,.063,a-.24,.97,.047,.081)
for(let i=0;i<12;i++){
let t=.09+i*.063,b=a-.24*t,dir=i%2?1:-1,end=Math.min(.969,t+.12+rnd()*.17)
branch(red,b,t,b+dir*.56,end,.027)
branch(red,b+dir*.28,(t+end)/2,b+dir*.68,end-.065,.013)
}}
let x=0,y=0,zoom=1,ptr
const anchors=[[group,[-.32,2.05,.4]],[group,[.48,1.59,.67]],[atria,[-1.25,1.12,.73]],[vent,surf(.43,-.73,.06).toArray()],[vent,surf(.65,.79,.08).toArray()],[vent,surf(.42,.16,.12).toArray()],[group,[-1.25,2.06,0]]]

if(!canvas)return group
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);ptr=[e.clientX,e.clientY,x,y]}
canvas.onpointermove=e=>{if(ptr){x=ptr[2]+.013*(e.clientX-ptr[0]);y=Math.min(.9,Math.max(-.9,ptr[3]+.01*(e.clientY-ptr[1])))}}
canvas.onlostpointercapture=()=>ptr=null
let w,h
return {adjust(n){if(n===0){zoom=1;x=y=0}else zoom=Math.max(.7,Math.min(1.9,zoom+n))},render(t,v,a,home){
if(w!==canvas.clientWidth||h!==canvas.clientHeight){w=canvas.clientWidth;h=canvas.clientHeight;if(!h||!w)return;renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
group.scale.setScalar(Math.min(.95,cam.aspect*1.14)*(home?1:zoom));group.position.y=-.16
group.rotation.set(home?.07:y,home?-.14+.035*Math.sin(t*2*Math.PI):x,.065)
vent.scale.set(1-.09*v,1-.072*v,1-.12*v);vent.rotation.y=-.08*v;vent.position.y=.034*v;atria.scale.set(1-.05*a,1-.062*a,1-.05*a)
renderer.render(scene,cam);return anchors.map(([o,p])=>o.localToWorld(V(...p)).project(cam))},front:()=>Math.cos(x)>.82&&Math.abs(y)<.48}
}
