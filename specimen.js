function specimen(n,paint=-1){
if(n===3||!n)return cardiacModel()
if(n===4)return lungModel()
const T=THREE,G=new T.Group(),V=(...a)=>new T.Vector3(...a),{sin,cos,abs,exp,pow}=Math
let flesh=0xd1666c,rose=0xee9183,pale=0xffce9c,blue=0x4785b5,red=0xd8373e
const add=(g,color)=>{let m=new T.Mesh(g,new T.MeshPhongMaterial({color,shininess:21,specular:0x363030}));G.add(m);return m}
function ball(x,y,z,a,b,c,h=flesh,r=0){let q=add(new T.SphereGeometry(1,40,28),h);q.position.set(x,y,z);q.scale.set(a,b,c);q.rotation.z=r;return q}
function pipe(color,r,...pts){return add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),Math.max(25,pts.length*6),r,12),color)}
function box(x,y,z,a,b,c,h){let o=add(new T.BoxGeometry(a,b,c),h);o.position.set(x,y,z);return o}
const sides=[-1,1]
if(n<3){
const shades=[0xf59683,0xc592f2,0x49cbbd,0x76a2ec,0xf5b65f,0xf2daae]
for(let s of sides){
let geo=new T.SphereGeometry(1,200,140),p=geo.attributes.position,cols=[]
for(let i=0;i<p.count;i++){
let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
let h=.92+.1*y,xx=(.032+.91*(x+Math.sqrt(x*x+.035))+.018*x)*h,yy=.42+y*1.57+.16*z,zz=z*2.55
let lateral=yy+.2-.25*zz,central=zz-.26+.28*yy
let region=zz< -1.52?3:lateral<0&&zz<1.48?2:central>0?0:1
let a=xx*6+2*sin(yy*3+zz*1.3)+.7*cos(zz*6),b=yy*7+2*sin(zz*3+xx)+.45*sin(xx*6),c=zz*6+1.4*sin(xx*3+yy)+.6*cos(yy*6)
let f=sin(a)*cos(b)+sin(b)*cos(c)+sin(c)*cos(a)
let furrow=exp(-7*f*f),groove=exp(-60*lateral*lateral)*Math.min(1,Math.max(0,1.6-abs(zz-.26)))+exp(-85*central*central)*Math.max(0,Math.min(1,lateral*4))
let d=1+Math.min(1,Math.max(0,x*5))*(-.052*furrow-.053*groove+.013*sin(b+c))
p.setXYZ(i,s*xx*d,yy*d,zz*d)
let col=new T.Color(paint<0?0xe99888:shades[region]);col.multiplyScalar((.97-.39*furrow-.31*groove)*(paint<0||paint===region?1:.48));cols.push(col.r,col.g,col.b)
}
geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
let o=add(geo,0xffffff);o.material.vertexColors=true;o.material.side=T.DoubleSide
let cb=ball(.63*s,-.95,-1.12,.93,.7,1.03,paint===4?shades[4]:0xbe756b)
for(let j=-5;j<=5;j++){let q=j/6,rad=Math.sqrt(1-q*q)
pipe(paint===4?0xf8a856:0x9d5354,.022,...Array.from({length:30},(_,k)=>[s*(.63+.93*rad*cos(k*.17-2.4)),-.95+.7*q+.028*sin(k*.8),-1.12+1.03*rad*sin(k*.17-2.4)]))}
}
let stem=paint===5?0xffdf85:0xd99572
pipe(stem,.3,[0,-.12,.2],[0,-1,.02],[0,-1.67,-.23],[0,-2.22,-.31]);ball(0,-1.13,.16,.55,.46,.45,stem)
}else if(n===5||n===6){
let q=ball(-.5,0,0,1.54,2.21,1.13,0xb5484a,-.12),p=q.geometry.attributes.position
for(let i=0;i<p.count;i++){let x=p.getX(i);p.setX(i,x-.49*exp(-9*p.getY(i)**2)*Math.max(0,x))}q.geometry.computeVertexNormals()
pipe(pale,.19,[.14,.1,0],[1,-.6,0],[1.27,-2.4,0]);for(let s of sides)pipe(s<0?red:blue,.17,[0,.18,s*.21],[1,.3,s*.32],[2.04,.53,s*.4])
}else if(n===27){
const path=new T.CatmullRomCurve3([[.82,1.96,0],[.98,1.18,0],[.79,.22,0],[.18,-.58,0],[-.65,-.89,0],[-1.53,-.7,0],[-2.12,-.9,0]].map(a=>V(...a)))
const radii=[.06,.79,1.05,1.1,1,.86,.68,.55,.33,.25,.24]
const profile=new T.SplineCurve(radii.map((r,i)=>new T.Vector2(i,r)))
const geom=new T.TubeGeometry(path,100,1,56,false),v=geom.attributes.position
for(let i=0;i<=100;i++){
let p=path.getPointAt(i/100),r=profile.getPoint(i/100).y
for(let l=0;l<=56;l++){let a=i*57+l;v.setXYZ(a,p.x+r*(v.getX(a)-p.x),p.y+r*(v.getY(a)-p.y),p.z+.82*r*(v.getZ(a)-p.z))}}
geom.computeVertexNormals();add(geom,rose)
pipe(flesh,.24,[-.26,2.54,0],[-.26,1.42,0],[.43,.84,0])
pipe(red,.034,[-.36,1.95,.22],[-.19,1.2,.31],[.39,.76,.72],[.33,.12,.83],[-.22,-.56,.72],[-.63,-.79,.55])
}else if(n===7){
pipe(rose,.34,[-.8,2.8,0],[-.8,1.4,0],[.62,.62,0],[-.55,.09,0])
ball(.2,1,0,1.1,.71,.73,rose,.38)
pipe(flesh,.27,[-1.52,-1.65,0],[-1.49,.07,0],[0,-.16,0],[1.58,0,0],[1.56,-1.87,0],[0,-2.1,0],[0,-2.65,0])
pipe(pale,.18,...Array.from({length:16},(_,i)=>[.89*sin(i*1.6),-.41-i*.085,.08+.19*cos(i*1.6)]))
}else if(n===8||n===9){
ball(-.61,.24,0,1.87,1.5,1.14,0xa24243,.1);ball(.92,.41,0,1.65,1.01,.89,0xaf4841,.24);ball(-.45,-.76,.72,.37,.84,.38,0x79944a,.31);pipe(0x84963e,.096,[-.51,-.78,.72],[0,-.71,.59],[.25,-1.85,.25])
}else if(n===10){for(let i=0;i<27;i++)ball(-2.17+i*.16,-.21+.025*i+.1*sin(i),0,.51,.71-.014*i,.55,0xeeaa67);pipe(pale,.062,[-2,-.97,.3],[-1.6,-.1,.48],[1.85,.42,.49])
}else if(n===11){ball(0,0,0,1.29,2.18,.83,0x9d395b,-.49);pipe(red,.1,[-1.67,.8,0],[-.89,.55,.53],[0,0,.71])
}else if(n===12){for(let s of sides){pipe(0x81c2a0,.1,[.87*s,2.3,0],[.42*s,.6,0],[0,0,0],[0,-2.4,0]);for(let j=0;j<3;j++)ball(s*(.35+.31*j),.64*j-.38,0,.43,.61,.32,0x8aa763,-.5*s)}
}else if(n===13){ball(-.3,-.51,0,1.15,.9,.91);ball(.69,-.39,0,.78,.78,.79,rose);pipe(pale,.24,[.66,-.36,0],[.24,.57,0],[0,2.05,0])
}else if(n===14||n===25){for(let s of sides)ball(.83*s,.1,0,.66,1.72,.69,n===14?flesh:rose,-.23*s);if(n===14){ball(0,-.32,0,.69,.4,.38);for(let i=-5;i<=5;i++)ball(0,i*.4,-.55,.53,.31,.54,0xe4c5aa)}
}else if(n===15){ball(0,-.73,0,1.14,1.49,.86);for(let i=-6;i<=6;i++)ball(i*.19,.58+1.07*(1-abs(i)/6),0,.27,.56,.56,0xecaf66)
}else if(n===16||n===24){ball(0,0,0,1.7,1.7,1.7,0xe1d7c6);ball(0,0,1.45,.88,.88,.41,0x368695);ball(0,0,1.79,.41,.41,.12,0x12202b);pipe(pale,.28,[0,0,-1],[0,0,-2.3]);if(n===24){ball(-1.2,1.18,.7,.56,.35,.43);pipe(blue,.1,[1.36,0,1],[1.7,-.15,.92],[1.79,-2,.56])}
}else if(n===17){pipe(rose,.32,...Array.from({length:64},(_,i)=>{let r=2-.027*i;return[r*cos(i*.245),r*sin(i*.245),i*.028]}))
}else if(n===18){for(let i=0;i<15;i++)ball(-.87+.48*cos(i*2),.72*sin(i),.38*cos(i),.58,.65,.43,rose);pipe(pale,.115,[-.62,.24,.02],[.64,.07,0],[2.25,.27,0])
}else if(n===19||n===23){for(let s of sides){pipe(pale,.55,[0,s*2.5,0],[0,s*.55,0]);for(let d of sides)ball(d*.49,s*.6,0,.66,.54,.75,pale)}if(n===23)ball(0,.25,.77,.55,.71,.25,0xfdf1cc);else pipe(red,.36,[0,-.57,.07],[0,.56,.07])
}else if(n===20){box(0,-.15,0,4,3.15,1.6,rose);box(0,1.48,0,4,.24,1.6,pale);pipe(0xe6ba7c,.09,[0,1.66,.75],[0,0,.87],...Array.from({length:35},(_,i)=>[.53*cos(i),-.86+.46*sin(i),.9+.11*sin(i*.4)]))
}else if(n===21){ball(0,.21,0,1.08,1.38,.75);pipe(rose,.39,[0,0,0],[0,-1.84,0]);for(let s of sides){ball(s*1.9,.16,0,.48,.31,.4,pale);pipe(rose,.12,[s*.5,.91,0],[s*1.65,1.18,0],[s*2.23,.47,0])}
}else if(n===22){ball(0,-.51,0,1.1,1.59,1,rose);pipe(pale,.21,[.22,-1.76,0],[1.13,-.52,.12],[.6,1.2,0],[.9,2.42,0])
}else{ball(0,.48,0,1.41,1.49,1.19,rose);pipe(flesh,.22,[0,.13,0],[0,-2.02,0]);for(let s of sides)pipe(pale,.11,[s*1.13,0,-.53],[s*1.73,2.21,-.6])}
return G}
function tourViewer(canvas){
const T=THREE,sc=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,60),r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
cam.position.z=11
sc.add(new T.HemisphereLight(0xffefec,0x564061,1.6))
for(let [x,y,z,c] of [[-4,5,5,0xffe1c8],[4,3,-2,0x72daff],[-3,-2,-3,0xff998a]]){
let light=new T.DirectionalLight(c,2.05);light.position.set(x,y,z);sc.add(light)}
let {sub,rotor}=makeExplorer(sc),obj,old='',w,h
const ring=new T.Mesh(new T.TorusGeometry(3.21,.009,6,130),new T.MeshBasicMaterial({color:0x6cdccf,transparent:true,opacity:.46}));ring.rotation.x=1.35;ring.position.y=-1.47;sc.add(ring)
return function(n,angle,tilt,orbit,paint=-1,zoom=1,wide=false){
if(old!==n+'-'+paint){
 if(obj){sc.remove(obj);obj.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.bumpMap?.dispose();o.material.dispose()}})}
 obj=specimen(n,paint);sc.add(obj);old=n+'-'+paint}
if(w!==canvas.clientWidth||h!==canvas.clientHeight){w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(1.65,devicePixelRatio));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
let fit=Math.min(1,cam.aspect*1.11)
obj.rotation.set(tilt,wide?-.17:angle,0);obj.scale.setScalar((orbit?.85:1.04)*fit*zoom);obj.position.y=orbit?.24:0
ring.visible=sub.visible=orbit
if(orbit){ring.scale.setScalar(fit);sub.scale.setScalar(.32*fit);sub.position.set(-1.42*fit,-1.33+.13*Math.sin(angle*4),3.45);sub.rotation.set(.18,-.59,-.06*Math.cos(angle*4));rotor.rotation.z=angle*41
if(wide){
obj.scale.multiplyScalar(.87);ring.position.y=-.96;ring.rotation.x=1.22;ring.scale.setScalar(fit*.78)
let a=-angle
sub.position.set(2.5*Math.sin(a)*fit,-.96-.86*Math.cos(a)*fit,2.35*Math.cos(a)*fit)
sub.scale.setScalar(.235*fit);sub.rotation.set(0,a-1.571,0)
}else{ring.position.y=-1.47;ring.rotation.x=1.35}}
r.render(sc,cam)
}}
