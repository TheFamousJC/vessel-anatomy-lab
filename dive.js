function dive(canvas){
const T=THREE,V=(...a)=>new T.Vector3(...a),TAU=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,S=t=>clamp(t)**2*(3-2*clamp(t)),sin=Math.sin,cos=Math.cos
let seed=474;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.08,84)
scene.background=new T.Color(0x340b17);scene.fog=new T.FogExp2(0x510b1b,.048)
let pulse=0,travel=0,frameTime=0,lookX=0,lookY=0,drag=null
function resize(){let w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(1.6,devicePixelRatio,Math.sqrt(2300000/w/h)));renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.9?79:64;cam.updateProjectionMatrix()}
resize()
const colors=[0x380819,0x5a1123,0x490718,0x560619,0x6c1624,0x561424,0x692b37,0x8a2026,0x811619,0x6e1016,0x7a1013,0x7a1016,0x8f1915,0x7a171a,0x841b23,0x733039,0x491025,0x3c0d22]
const widths=[5.9,9.0,5.4,8.7,5,5.25,3.5,5.4,8.6,5.6,8.5,5.1,6.2,5.1,4.2,3.45,4.7,5.6]
const wrap=n=>(n%18+18)%18
function terrain(s){
if(selected)return geometryAt(s)
let x=(s-11)/30,i=Math.floor(x),a=wrap(i),b=wrap(i+1),k=S((x-i-.33)/.58)
return {a,b,k,r:mix(widths[a],widths[b],k),red:mix(+(a>=7&&a<=15),+(b>=7&&b<=15),k)}}
function loc(s){let d=s-travel;return V(4.6*(sin(s*.087+.22)-sin(travel*.087+.22))+1.2*(cos(.14*s)-cos(.14*travel)),1.78*(cos(s*.123)-cos(travel*.123))+.83*(sin(s*.057)-sin(travel*.057)),-d)}
function edge(s,a,r){return loc(s).add(V(cos(a)*r,sin(a)*r,0))}
function texture(){
let cv=document.createElement('canvas');cv.width=cv.height=1024;let g=cv.getContext('2d');g.fillStyle='#aa6967';g.fillRect(0,0,1024,1024)
for(let i=0;i<1250;i++){
let x=rand()*1024,y=rand()*1024;g.lineWidth=.35+rand()*2;g.strokeStyle=i%2?'#facab426':'#43091e2b'
g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+rand()*50-25,y+46,x+rand()*90-45,y+66,x+rand()*24-12,y+170);g.stroke()}
for(let i=0;i<30;i++)for(let j=0;j<12;j++){
let x=i*1024/30+rand()*15,y=(j+(i%2)*.5)*1024/12+rand()*18
for(let u of [x,x-1024,x+1024])for(let v of [y,y-1024,y+1024]){
if(u< -25||u>1049||v< -65||v>1089)continue
g.save();g.translate(u,v);g.rotate(rand()*.38-.19);g.scale(.45,1);let grad=g.createRadialGradient(-6,-7,2,0,0,43);grad.addColorStop(0,'#ffc6a75a');grad.addColorStop(.85,'#d2828208');grad.addColorStop(1,'#550b2b42')
g.fillStyle=grad;g.beginPath();g.ellipse(0,0,41,45,0,0,TAU);g.fill()
g.fillStyle='#480e354d';g.beginPath();g.ellipse(0,0,11,15,0,0,TAU);g.fill();g.restore()}}
let img=g.getImageData(0,0,1024,1024);for(let i=0;i<img.data.length;i+=4){let n=rand()*26-13;for(let j=0;j<3;j++)img.data[i+j]+=n}g.putImageData(img,0,0)
let t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const B=96,L=150,geo=new T.PlaneGeometry(1,1,B,L),pos=geo.attributes.position,uv=geo.attributes.uv,opts=new T.BufferAttribute(new Float32Array(pos.count*3),3)
geo.setAttribute('tissue',opts)
const lining=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:true,uniforms:{alt:{value:0},hue:{value:new T.Color()},dusk:{value:new T.Color()},skin:{value:texture()},t:{value:0}},
vertexShader:`attribute vec3 tissue; varying vec3 P;varying vec2 U;varying vec3 C;void main(){P=position;U=uv;C=tissue;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 P;varying vec2 U;varying vec3 C;uniform vec3 hue,dusk;uniform float alt;uniform sampler2D skin;uniform float t;
void main(){
vec3 v=normalize(-P);vec3 N=normalize(cross(dFdx(P),dFdy(P)));if(dot(N,v)<0.)N=-N;
vec3 tex=texture2D(skin,U).rgb;vec3 fine=texture2D(skin,U*vec2(3.,2.)).rgb;
N=normalize(N+vec3(tex.r-.65,tex.b-.4,fine.r-.65)*.46);
vec3 lamp=vec3(1.4,2.9,-8.0)-P;vec3 L=normalize(lamp);
float diff=max(0.,dot(N,L));float rim=pow(1.-max(0.,dot(N,v)),3.);
float spec=pow(max(0.,dot(N,normalize(L+v))),26.)*.3+pow(max(0.,dot(N,normalize(L+v))),120.)*.52;
float rich=C.r;vec3 base=mix(vec3(.53,.114,.18),vec3(.77,.18,.113),rich);
base=mix(base,vec3(.65,.19,.22),C.g);
base=mix(base,hue,alt);
if(alt>0.5){
base=mix(base,vec3(.96,.65,.36),smoothstep(.02,.34,C.g));
base=mix(base,mix(vec3(.53,.016,.082),vec3(.98,.095,.16),fine.r),smoothstep(.008,.12,C.b));
}float crease=smoothstep(.5,.86,tex.r);base*=.5+crease*.64+fine.r*.18;
float light=1./(1.+.013*dot(lamp,lamp));
vec3 col=base*(.46+1.9*light*diff)+vec3(1.,.63,.51)*(spec*light+.09*rim);
float far=smoothstep(13.,48.,-P.z);
col=mix(col,mix(vec3(.19,.022,.071),vec3(.43,.047,.058),rich),far);
col+=vec3(.26,.045,.01)*exp(-abs(P.z+20.)*.13);
if(alt>0.)col=mix(base*(.46+1.76*light*diff)+vec3(1.,.93,.78)*(spec*light+.07*rim),dusk,far)+hue*.24*exp(-abs(P.z+20.)*.13);
float win=(1.-alt)*C.b* smoothstep(.13,.77,N.y*-.45+N.x*.95);
gl_FragColor=vec4(col,1.-win*.83);
}`})
let tube=new T.Mesh(geo,lining);tube.frustumCulled=false;tube.renderOrder=1;scene.add(tube)
const chamber=n=>[1,3,8,10].includes(n)?1:0,exchange=n=>n===6||n===15?1:0
function walls(){
for(let j=0;j<=L;j++){
let s=Math.floor(travel/.41)*.41-4+j*.41,pt=loc(s),{a,b,k,r,red}=terrain(s),h=mix(chamber(a),chamber(b),k),ex=mix(exchange(a),exchange(b),k)
let pulseRadius=r*(1+(.023+.047*h)*sin(pulse-s*.15))
for(let i=0;i<=B;i++){
let A=TAU*i/B,rr=pulseRadius*(1+.032*sin(A*5+s*.5)+.023*cos(A*9-s*.25)+.021*sin(s*1.22+sin(A*4))+.008*sin(s*3+cos(A*5))+h*.054*cos(17*A+s*.54))
if(selected)rr+=r*mix(sculpt(a,A,s),sculpt(b,A,s),k)
let n=j*(B+1)+i
if(selected){h=ex=0
if(heart.flight&&heart.stage&&s>61&&s<87){
h=heart.shape(s,A,1);ex=heart.stage===2?heart.shape(s,A,2):0
rr=mix(rr,pulseRadius,S((h+ex)*3)*.95)*(1-h-ex)
}}
pos.setXYZ(n,pt.x+rr*cos(A),pt.y+rr*sin(A),pt.z);uv.setXY(n,i/B,s/23);opts.setXYZ(n,red,h,ex)
}}
pos.needsUpdate=uv.needsUpdate=opts.needsUpdate=true}
const hemi=new T.HemisphereLight(0xffe5d6,0xb097aa,1.37);scene.add(hemi)
const light=new T.DirectionalLight(0xffe5cd,2.35);light.position.set(4,9,3);scene.add(light)
const side=new T.DirectionalLight(0xff7d55,2.4);side.position.set(-3,1,-5);scene.add(side)
const head=new T.PointLight(0xd5faff,44,12);head.position.set(-1,0,-3);scene.add(head)
const mat=(color,roughness=.46,metalness=.08)=>new T.MeshStandardMaterial({color,roughness,metalness})
function add(g,m,parent=scene){let mesh=new T.Mesh(g,m);parent.add(mesh);return mesh}
const unit=new T.SphereGeometry(1,36,22)
function oval(parent,m,x,y,z,w,h,d){let o=add(unit,m,parent);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
function bar(parent,m,a,b,r,r2=r,n=12){let d=b.clone().sub(a),o=add(new T.CylinderGeometry(r2,r,d.length(),n),m,parent);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function pipe(parent,m,points,r){return add(new T.TubeGeometry(new T.CatmullRomCurve3(points),22,r,9),m,parent)}
const bloodProfile=[]
for(let i=0;i<=32;i++){let u=Math.PI*i/32,x=sin(u),y=.5*cos(u)*(.207+2.003*x*x-1.123*x**4);bloodProfile.push(new T.Vector2(x,y))}
const cells=new T.InstancedMesh(new T.LatheGeometry(bloodProfile,44),new T.MeshStandardMaterial({roughness:.39,side:T.DoubleSide}),158)
cells.frustumCulled=false;scene.add(cells)
let obj=new T.Object3D(),corpuscles=Array.from({length:158},(_,i)=>[rand()*56,TAU*rand(),.16+.69*rand(),.37+rand()*.47,.18+rand()*.78,TAU*rand()]),color=new T.Color(),poor=new T.Color(0x99091c),rich=new T.Color(0xf32420)
function blood(){
for(let [i,[offset,angle,fraction,size,spin,rx]] of corpuscles.entries()){
let d=((offset+frameTime*(.68+spin*.74)-travel)%56+56)%56-2,s=travel+d,{a,b,k,r,red}=terrain(s),ex=mix(exchange(a),exchange(b),k)
let A=angle+.15*sin(s*.36+rx)+.13*sin(frameTime*.46+rx),f=fraction*r
if(heart.flight)f*=1-heart.loss(s,A)
let near=S((d-1)/3),fade=S((d-.65)/1.8)*S((52-d)/7)
let rad=size*(.50+.42*near)*(1+.19*ex)
let p=edge(s,A,f);
if(d<12){let view=p.clone().project(cam);fade*=mix(1,S((Math.hypot(view.x*cam.aspect+.19,view.y+.14)-.40)/.32)*S((1.8-Math.abs(view.x))/.5),S((12-d)/3))*mix(1,S((Math.hypot((view.x-(cam.aspect<.9?.19:.37))*cam.aspect,view.y-.15)-.24)/.3),S((11-d)/4))}
obj.position.copy(p);obj.rotation.set(rx+frameTime*spin*.38,A*.7+frameTime*.19,rx*3+sin(frameTime*.5)*.42)
obj.scale.set(rad*(1-.17*ex),rad,rad*(1+.23*ex)).multiplyScalar(Math.max(.0001,fade));obj.updateMatrix()
cells.setMatrixAt(i,obj.matrix);cells.setColorAt(i,color.copy(poor).lerp(rich,red).multiplyScalar(.73+.3*spin))}
cells.instanceMatrix.needsUpdate=cells.instanceColor.needsUpdate=true}
let moteGeo=new T.BufferGeometry(),motePos=new T.BufferAttribute(new Float32Array(1152*3),3);moteGeo.setAttribute('position',motePos)
const motes=new T.Points(moteGeo,new T.PointsMaterial({size:.027,color:0xffcb9e,transparent:true,opacity:.43,depthWrite:false,blending:T.AdditiveBlending}));motes.frustumCulled=false;scene.add(motes)
let specks=Array.from({length:motePos.count},()=>[rand()*30,TAU*rand(),Math.sqrt(rand())*4])
function flecks(){specks.forEach(([o,a,r],i)=>{let d=((o+frameTime*.93-travel)%30+30)%30+.25;motePos.setXYZ(i,cos(a)*r+.06*sin(frameTime+a),sin(a)*r,-d)});motePos.needsUpdate=true}
const {sub,rotor,ring,white,glow}=makeExplorer(scene)
// Flow landmarks in a vessel-centred coordinate system
let structures=[],pick=[],liquid=mat(0x9d3947,.38),sinew=mat(0xffc69e,.46),flap=mat(0xd98476,.31);flap.side=T.DoubleSide
const groupAt=(index,offset=13)=>{let g=new T.Group();scene.add(g);structures.push({g,s:index*30+offset,i:index});return g}
let valves=[]
for(let [i,n] of [[2,3],[4,3],[9,2],[11,3],[17,2]]){
let av=i===2||i===9,r=widths[i],root=groupAt(i,16)
ring(root,liquid,0,0,0,r*.98,.34)
for(let m=0;m<n;m++){
let patch=new T.PlaneGeometry(1,1,24,12),leaf=add(patch,flap,root);leaf.frustumCulled=false
let a=m*TAU/n+.36
valves.push({patch,n,a,r,av,i,root})
if(av){
let x=r*.72*cos(a),y=r*.72*sin(a)
bar(root,liquid,V(x*1.43,y*1.43,-10),V(x,y,-5),.76,.29)
for(let k=-2;k<=2;k++){let ang=a+k*.18;bar(root,sinew,V(x,y,-5),V(r*.65*cos(ang),r*.65*sin(ang),-2.5),.042)}
}
}}
function animateValves(){
for(let v of valves){
let {patch,n,a,r,av,i}=v,p=patch.attributes.position,dist=i*30+16-travel
if(dist< -4||dist>45)continue
let open=1-S((dist-5)/7)*(.44-.32*sin(pulse+(av?Math.PI:0)))
for(let j=0;j<=12;j++)for(let k=0;k<=24;k++){
let f=j/12,u=k/12-1,theta=a+u*Math.PI/n,bend=1-u*u
let rad=r*(.98-f*(.92-open*.57)*(.35+.65*bend)-.06*Math.sin(f*Math.PI)*bend)
let z=-f*(av?2.5:2.03)*(.35+.65*open)*(.5+.5*bend)+.42*Math.cos(u*Math.PI)*sin(f*Math.PI)
p.setXYZ(j*25+k,rad*cos(theta),rad*sin(theta),z)}
p.needsUpdate=true;patch.computeVertexNormals()}}
for(let i of [1,3,10]){
let group=groupAt(i),atrial=i===1
for(let j=0;j<(atrial?15:42);j++){
let a=(atrial?2.48+2.05*rand():TAU*rand()),z=rand()*13-7,points=[]
for(let k=0;k<=7;k++){
let w=k/7,d=z+6-12*w,A=a+w*(atrial?.45:.68)+.06*sin(w*7+j),r=widths[i]*(1.035-.12*sin(w*Math.PI))-.2
points.push(edge(i*30+13-d,A,r).sub(loc(i*30+13)))}
pipe(group,liquid,points,(atrial?.16:.24)+rand()*.37)}}
let sacs=groupAt(6),bubbles=mat(0xf1b9a8,.54);bubbles.side=T.DoubleSide
for(let i=0;i<84;i++){
let a=Math.PI*.2+rand()*2.45,r=5.5+rand()*1.45
let o=oval(sacs,bubbles,cos(a)*r,sin(a)*r,rand()*25-13,1.15,1.21,1.3);o.rotation.z=a
ring(sacs,liquid,o.position.x,o.position.y,o.position.z,.94,.075).rotation.x=rand()*2}
let tissue=groupAt(15)
for(let i=0;i<11;i++){
let a=.24+i*.24,p=V(cos(a)*5.25,sin(a)*5.25,0)
bar(tissue,liquid,p.clone().setZ(-15),p.clone().setZ(15),.8,.83,22)
for(let k=-15;k<15;k++)ring(tissue,sinew,p.x,p.y,k,.79,.046)}
let gas=[]
for(let idx of [6,15]){
let g=groupAt(idx)
for(let i=0;i<62;i++){
let oxygen=i%2===0,matl=oxygen?glow:white
let dot=oval(g,matl,0,0,0,.065,.065,.065)
gas.push({dot,i:idx,dir:oxygen===(idx===6),angle:.76+rand()*1.87,z:rand()*19-10,offset:rand()})}}
let marker=add(new T.LatheGeometry(bloodProfile,48),mat(0xd80f1b,.32));marker.material.side=T.DoubleSide
let anchor=V(),focus=V()
// Injected into the renderer at build time. All coordinates here are illustrative.
const sizes={artery:5.5,vein:5.9,duct:4.7,narrow:3.6,iris:4.1,sac:8.1,plexus:6.8,alveoli:6.8,colon:6.7,web:6.9,gland:5.7,sinus:6.1,fold:6.3,lymphoid:6.7}
const phase=i=>active.rows[Math.max(0,Math.min(i,active.rows.length-1))][11]
const dimensions=k=>sizes[k]||5.35
function geometryAt(s){
let t=s/30-.28,i=Math.floor(t),a=phase(i),b=phase(i+1),k=S((t-i-.42)/.45)
return {a,b,k,r:mix(dimensions(a),dimensions(b),k),red:selected===8?0.14:active.theme==='blood'?1-S((s/30/active.rows.length-.4)*3):0}
}
function sculpt(type,a,z){
switch(type){
case 'cartilage':return .062*cos(z*2.65)*(.5+.5*S((sin(a)+1)*2))
case 'spiral':return .117*sin(3*a-z*1.4)
case 'fold':case 'sac':return .12*sin(9*a+sin(z*.56))+.04*sin(18*a+cos(z))
case 'colon':return .125*cos(z*1.37+sin(3*a))+.06*cos(a*3)
case 'villi':return .078*cos(z*2.33+.6*cos(a*3))
case 'elastic':return .05*cos(z*3.1)
case 'iris':return .22*cos(z*.61)+.04*sin(36*a)
case 'sinus':return .12*cos(3*a+.4*sin(z))
case 'web':case 'tuft':case 'plexus':return .088*sin(5*a+sin(z)+.3*sin(11*a))
default:return .018*sin(11*a+z*.24)
}}
let organParts=new T.Group(),previous=-1,handles=[],ridges=[]
scene.add(organParts)
let blob=new T.SphereGeometry(1,12,9),blade=new T.CylinderGeometry(.03,.075,1,6)
function rebuildLayers(){
for(let o of organParts.children){o.dispose();o.material.dispose()}
organParts.clear();handles=[];ridges=[]
previous=selected
if(!selected)return
let index=selected*167,random=()=>((index=index*16807%2147483647)/2147483647)
let cols=palettes[active.theme],tint=new T.Color(cols[1]),ink=new T.Color(cols[0])
for(let [idx,stop] of active.rows.entries()){
let kind=stop[11],length=idx===active.rows.length-1?48:30,start=idx*30,items=[],hairs=[]
let sample=(z,a,h=0)=>{
let s=z+start,{a:l,b:r,k,r:rad}=geometryAt(s)
return edge(s,a,rad*(1+mix(sculpt(l,a,s),sculpt(r,a,s),k))-h).sub(loc(start))}
function bead(a,z,h,w,l,d,c,tilt=0){
let p=sample(z,a,h)
obj.position.copy(p);obj.rotation.set(0,tilt,a);obj.scale.set(l,w,d);obj.updateMatrix()
items.push([obj.matrix.clone(),new T.Color(c)])}
function strand(a,b,w,c,hair=false){
obj.position.copy(a).lerp(b,.5);obj.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())
obj.scale.set(w,a.distanceTo(b)*(hair?1:.57),w);obj.updateMatrix()
;(hair?hairs:items).push([obj.matrix.clone(),new T.Color(c)])}
const tone=(k)=>tint.clone().lerp(ink,k)
for(let i=0;i<length*9;i++){
let z=random()*length,a=random()*TAU
bead(a,z,.045,.11,.11,.32,tone(.13+random()*.18))}
if(['villi','brush','cilia'].includes(kind)){
let count=kind==='villi'?34:71
for(let i=0;i<length*count;i++){
let a=random()*TAU,z=random()*length,h=(kind==='villi'?1.25:kind==='brush'?.52:.67)*(.55+.65*random())
let from=sample(z,a,-.13),to=sample(z+.19,a+.03,h)
strand(from,to,kind==='villi'?.155:.42,tone(.24+random()*.57),kind!=='villi')
if(kind==='villi')bead(a+.03,z+.19,h,.074,.092,.075,tone(.78))
}}
if(['tuft','web','brain','plexus','muscle','liver','marrow','lymphoid'].includes(kind)){
for(let i=0;i<(kind==='muscle'?28:17);i++){
let a=random()*TAU,thick=kind==='web'?.051:kind==='muscle'?.24:kind==='plexus'?.36:.146
let p=sample(0,a,0),c=kind==='tuft'?new T.Color('#bc2e42'):tone(.14+.52*random())
for(let j=1;j<=length*2;j++){
let z=j*.5,ang=a+(kind==='muscle'?.028:.39)*sin(z*.72+i*.4)+(kind==='web'?.36:.04)*z
let h=kind==='muscle'?.18:.38+.49*sin(z*.58+i)
let v=sample(z,ang,h);strand(p,v,thick,c);if(j%6===0&&kind==='brain')for(let k=0;k<5;k++)strand(v,sample(z+sin(k*2)*1.8,ang+.18*cos(k*2),.1),.054,tone(.54))
p=v
}}}
if(['alveoli','lymphoid','gland','marrow','tuft','liver','plexus'].includes(kind)){
let sac=kind==='alveoli',size=sac?1.18:kind==='liver'?.36:.58
for(let i=0;i<length*(sac?6:13);i++){
let a=random()*TAU,z=random()*length,r=size*(.55+random()*.68)
let c=kind==='marrow'?['#ffcd87','#96335a','#d89179'][i%3]:kind==='lymphoid'?'#9596c6':tone(.15+random()*.57)
bead(a,z,0,r,r*.93,r,c)
if(sac){bead(a,z,r*.83,r*.74,r*.17,r*.75,'#542230')}
else bead(a,z,r*.86,r*.33,r*.2,r*.36,kind==='gland'?'#71295a':tone(.09))
}}
if(kind==='cartilage'||kind==='elastic'||kind==='colon'){
for(let z=1;z<length;z+=kind==='colon'?4.59:kind==='cartilage'?2.37:2.03){
let last;for(let j=0;j<=56;j++){
let a=(kind==='cartilage'?-.98:0)+j/56*(kind==='cartilage'?5.1:TAU),v=sample(z,a,.11)
if(last)strand(last,v,kind==='elastic'?.093:.19,tone(.54))
last=v}}}
if(kind==='iris'){
for(let j=0;j<140;j++){let a=j/140*TAU
strand(sample(6,a,-.12),sample(7,a,1.5+random()*.4),.085,tone(.18+.78*random()))}}
function batch(list,shape,moving){
if(!list.length)return
let mesh=new T.InstancedMesh(shape,mat(0xffffff,.53,.03),list.length)
list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
mesh.frustumCulled=false;mesh.userData={start,length,moving}
organParts.add(mesh)}
batch(items,blob,false);batch(hairs,blade,true)
}}
function layered(n){
if(previous!==selected)rebuildLayers()
let u=lining.uniforms
u.alt.value=selected?1:0
organParts.visible=!!selected
if(!selected){side.color.set(0xff7d55);return}
let pal=palettes[active.theme]
side.color.set(pal[0]);u.hue.value.set(pal[1]).convertLinearToSRGB();u.dusk.value.set(pal[2]).convertLinearToSRGB()
scene.fog.color.set(pal[2])
for(let mesh of organParts.children){
let {start,length,moving}=mesh.userData
mesh.visible=start-travel<47&&start+length>travel-1
if(mesh.visible){mesh.position.copy(loc(start));if(moving)mesh.position.z+=.09*sin(frameTime*4)}
}}


function update(t,time,pilot){
travel=t*30;frameTime=time;pulse=time*3.18
let n=Math.min(17,Math.floor(t)),u=t-n
cam.position.set(0,0,0);cam.lookAt(loc(travel+9));cam.rotateY(lookX);cam.rotateX(lookY);cam.rotateZ(.035*sin(travel*.105))
cam.updateMatrixWorld()
scene.background.set(selected?palettes[active.theme][2]:0x340b17);scene.fog.color.set(colors[n]).lerp(color.set(colors[wrap(n+1)]),S((u-.65)/.35))
layered(n)
sub.visible=!pilot
let q=loc(travel+6.65);q.x-=cam.aspect<.9?.29:.44;q.y-=.45+.12*sin(time*1.1);sub.position.copy(q)
sub.scale.setScalar(Math.min(.83,cam.aspect*.9));sub.lookAt(q.clone().sub(loc(travel+10).sub(loc(travel+6.65))));sub.rotateY(-.64+.13*sin(time*.5));sub.rotateX(-.14);sub.rotateZ(.085*sin(time*1.2));rotor.rotation.z=time*9
for(let {g,s,i} of structures){
let d=s-travel;g.visible=!selected&&d> -16&&d<55
if(g.visible){g.position.copy(loc(s));g.rotation.set(0,0,0);g.scale.setScalar(1+.018*sin(pulse-s*.15))}}
for(let v of gas){
let w=(v.offset+time*.36)%1,r=v.dir?4.7-3.6*w:1.1+3.6*w
v.dot.position.set(r*cos(v.angle),r*sin(v.angle),v.z);v.dot.scale.setScalar(.083*sin(w*Math.PI))}
walls();if(!selected)animateValves();cells.visible=marker.visible=!selected||active.medium==='Blood';if(cells.visible)blood();flecks()
let d=cam.aspect<.9?6.8:6.35,frame=V(cam.aspect<.9?.19:.37,.155+.035*sin(time*.96),.5).unproject(cam).normalize()
if(heart.flight)marker.visible=false;marker.position.copy(frame.multiplyScalar(d));marker.scale.setScalar(Math.min(.79,cam.aspect*.93));marker.rotation.set(1.34+.14*sin(time*.74),time*.22,.49+.15*sin(time*.58))
marker.material.color.copy(poor).lerp(rich,terrain(travel+7).red)
anchor.copy(marker.position).project(cam)
let projection=V(-.38,.28,.5).unproject(cam).normalize(),direction=loc(travel+9)
let a=Math.atan2(projection.y*9-direction.y,projection.x*9-direction.x)
let w=terrain(travel+10).r;focus.copy(edge(travel+12,a,w*.94))
if(!selected&&[2,4,9,11,17].includes(n)&&u<.45)focus.copy(edge(n*30+16,2.72,widths[n]*.74))
focus.project(cam)
renderer.render(scene,cam)
let flow=loc(travel+6).add(V(1.25,1.48,0)).project(cam),path=loc(travel+18).project(cam)
flow.layer=1;path.layer=2
return [anchor,focus,marker.visible,flow,path]}
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,lookX,lookY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){lookX=Math.max(-1.12,Math.min(1.12,drag[2]+(e.clientX-drag[0])*.004));lookY=Math.max(-.92,Math.min(.92,drag[3]+(e.clientY-drag[1])*.004))}}
canvas.onlostpointercapture=()=>drag=null
return {update,resize,reset(){lookX=lookY=0},get looking(){return Math.abs(lookX)+Math.abs(lookY)>.12}}
}
function makeExplorer(scene){
const T=THREE,V=(...v)=>new T.Vector3(...v),TAU=Math.PI*2,cos=Math.cos,sin=Math.sin
const mat=(color,roughness=.46,metalness=.08)=>new T.MeshStandardMaterial({color,roughness,metalness})
function add(g,m,parent=scene){let mesh=new T.Mesh(g,m);parent.add(mesh);return mesh}
const unit=new T.SphereGeometry(1,36,22)
function oval(parent,m,x,y,z,w,h,d){let o=add(unit,m,parent);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
function bar(parent,m,a,b,r,r2=r,n=12){let d=b.clone().sub(a),o=add(new T.CylinderGeometry(r2,r,d.length(),n),m,parent);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
const sub=new T.Group();scene.add(sub)
let gold=mat(0xffa11a,.3,.23),ivory=mat(0xfff2d4,.25,.27),graphite=mat(0x1c2e39,.28,.55),metal=mat(0x8ca8ae,.26,.59),glass=mat(0x144f68,.14,.48),glow=new T.MeshBasicMaterial({color:0x9ffef8}),white=new T.MeshBasicMaterial({color:0xfff6ce})
const ring=(par,m,x,y,z,r,w)=>{let t=add(new T.TorusGeometry(r,w,10,44),m,par);t.position.set(x,y,z);return t}
oval(sub,gold,0,0,0,.82,.69,1.45)
oval(sub,graphite,0,.31,-.35,.74,.64,.96)
oval(sub,glass,0,.37,-.41,.69,.605,.91)
oval(sub,ivory,0,.025,.65,.752,.635,.86)
ring(sub,graphite,0,0,.71,.702,.053).scale.y=.86
ring(sub,metal,0,0,.64,.73,.024).scale.y=.85
for(let side of [-1,1]){
let p=side
bar(sub,graphite,V(.41*p,-.1,.45),V(1.07*p,-.23,.71),.13)
bar(sub,metal,V(.52*p,-.2,-.52),V(.99*p,-.23,-.45),.12)
oval(sub,gold,1.04*p,-.19,.01,.274,.271,1.01)
oval(sub,graphite,1.04*p,-.19,.65,.304,.303,.49)
ring(sub,ivory,1.04*p,-.19,.94,.255,.045)
ring(sub,glow,1.04*p,-.19,1.04,.202,.031)
oval(sub,glow,1.04*p,-.19,1.125,.12,.12,.05)
bar(sub,graphite,V(.41*p,-.34,-.57),V(.535*p,-.67,-.46),.065)
bar(sub,metal,V(.52*p,-.67,-1),V(.52*p,-.67,.92),.053)
for(let i=0;i<3;i++){let o=ring(sub,metal,p*.77,.05,-.36+i*.29,.106,.025);o.rotation.y=Math.PI/2;oval(sub,glass,p*.77,.05,-.36+i*.29,.033,.097,.097)}
for(let i=0;i<4;i++)bar(sub,graphite,V(p*.27,.38+i*.05,.98-i*.108),V(p*.41,.33+i*.05,.98-i*.108),.023)
oval(sub,white,p*.45,-.12,-1.19,.148,.148,.11)
}
bar(sub,metal,V(0,.69,.13),V(0,1.21,.13),.042)
bar(sub,graphite,V(0,1.21,.15),V(0,1.21,-.14),.089)
oval(sub,glow,0,1.31,.13,.057,.057,.057)
ring(sub,graphite,0,0,1.33,.392,.072)
ring(sub,metal,0,0,1.395,.358,.023)
oval(sub,graphite,0,0,1.33,.39,.39,.13)
let rotor=new T.Group();sub.add(rotor);rotor.position.z=1.47
for(let i=0;i<6;i++){let a=TAU*i/6;oval(rotor,metal,.198*cos(a),.198*sin(a),0,.145,.051,.025).rotation.set(.3,.3,a+.4)}
oval(rotor,gold,0,0,0,.102,.102,.1)
const ledger=document.createElement('canvas');ledger.width=256;ledger.height=80
let pen=ledger.getContext('2d');pen.fillStyle='#e8ead9';pen.fillRect(0,0,256,80);pen.fillStyle='#132e41';pen.textAlign='center';pen.font='bold 62px Arial';pen.fillText('V–01',128,63)
let decal=add(new T.PlaneGeometry(.42,.13),new T.MeshBasicMaterial({map:new T.CanvasTexture(ledger)}),sub);decal.position.set(0,.451,1.28);decal.rotation.x=-.82
return {sub,rotor,ring,white,glow}}

