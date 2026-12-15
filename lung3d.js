function lungModel(canvas){
 const T=THREE,V=(...v)=>new T.Vector3(...v),pi=Math.PI
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,40),render=canvas&&new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 cam.position.z=11
 const root=new T.Group(),lungs=new T.Group()
 scene.add(root);root.add(lungs)
 scene.add(new T.HemisphereLight(0xffefee,0x784360,1.45))
 for(let [x,y,z,c] of [[-5,6,5,0xffe4ce],[4,2,-1,0x8af3ff]]){
 let l=new T.DirectionalLight(c,2);l.position.set(x,y,z);scene.add(l)}
 const mat=(color,opacity=1)=>new T.MeshPhongMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1,side:T.DoubleSide,shininess:24,specular:0x483132})
 const tissue=mat(0xff8188,.31),fissure=mat(0x8e3a57,.74),bronchus=mat(0xd3a18a),ring=mat(0xffe4bd),tip=mat(0xfdbd9d),muscle=mat(0xb54b59),line=mat(0xffac88)
 function mesh(p,geo,m){let o=new T.Mesh(geo,m);p.add(o);return o}
 function tube(p,m,pts,r){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.max(8,pts.length*2),r,r>.06?14:6,false),m)}
 function grid(n,k,fn,m,p){
 let a=[],idx=[]
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
 let b=a.length/3;a.push(...fn(i/n,j/k).toArray())
 if(i*j)idx.push(b-n-2,b-n-1,b,b-n-2,b,b-1)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setIndex(idx);geo.computeVertexNormals()
 return mesh(p,geo,m)}
 const branches=[],halves=[],skin=[]
 let seed=963,random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const particle=mesh(lungs,new T.SphereGeometry(.048,10,8),new T.MeshBasicMaterial({color:0x86fff4}))
 function path(a,b,r,depth,side,points){
 let d=b.clone().sub(a),mid=a.clone().lerp(b,.49);mid.z+=.04
 let curve=new T.CatmullRomCurve3([a,mid,b])
 mesh(lungs,new T.TubeGeometry(curve,8,r,depth>2?10:6),depth>1?bronchus:tip)
 if(depth>=3)for(let q=.16;q<.95;q+=.22){
 let o=mesh(lungs,new T.TorusGeometry(r,.012,5,16),ring);o.position.copy(curve.getPoint(q));o.quaternion.setFromUnitVectors(V(0,0,1),curve.getTangent(q))}
 const hist=points.concat([b])
 if(depth===2)branches.push(new T.CatmullRomCurve3(hist))
 if(depth<1)return
 for(let sign of [-1,1]){
 let dir=d.clone().normalize().add(V((random()-.5)*.78,sign*.51,sign*.7+(random()-.5)*.7)).normalize()
 let c=b.clone().addScaledVector(dir,.105+depth*.095)
 c.y=T.MathUtils.clamp(c.y,-1.46,1.59)
 let m=1.01-.17*c.y
 c.x=side*T.MathUtils.clamp(Math.abs(c.x),.59+.21*Math.max(0,-c.y),m+.59-.13*c.y)
 c.z=T.MathUtils.clamp(c.z,-.47,.47)
 path(b,c,r*.665,depth-1,side,hist)
 }}
 const top=V(0,2.8,0),fork=V(0,.56,0)
 tube(lungs,bronchus,[top,fork],.172)
 for(let i=0;i<15;i++){let o=mesh(lungs,new T.TorusGeometry(.17,.024,7,22),ring);o.rotation.x=pi/2;o.position.y=.68+.144*i}
 for(let s of [-1,1]){
 function surf(a,t){
 let q=Math.sin(a),z=Math.cos(a),e=Math.pow(Math.max(0,1-(1-t)**3.2),.55),notch=s===1?Math.exp(-((t-.72)**2)/.038)*.48*Math.max(0,-q)*Math.max(0,z+.87):0
 let width=(.79+.337*t)*e
 let x=.89+.34*t+q*width+notch,y=2.15-3.81*t-.28*t**9*(q*q+.15*q+.12*z)+(s===-1?.085:0)
 return V(s*x,y,z*width*1.03-.08+.09*Math.cos(t*5))}
 skin.push(grid(72,60,(a,t)=>surf(2*pi*a,t),tissue,lungs))
 grid(72,12,(a,t)=>surf(2*pi*a,1).lerp(V(s*1.23,-1.52,0),t),tissue,lungs)
 tube(lungs,fissure,Array.from({length:54},(_,i)=>{let a=i/53*2*pi;return surf(a,.56+.229*Math.cos(a)-.076*Math.sin(a))}),.019)
 if(s<0)tube(lungs,fissure,Array.from({length:24},(_,i)=>surf(-1.42+i*.122,.505)),.017)
 let hub=V(s*(s<0?.6:.81),s<0?-.11:.13,-.06)
 path(fork,hub,.131,0,s,[top])
 for(let [x,y,z] of [[1.04,.94,.06],[1.26,.42,-.09],[1.23,-.44,.14],[1.04,-1.05,-.12],[1.49,-.81,-.05]])
 path(hub,V(s*x,y,z),.087,3,s,[top,fork])
 let dome=new T.Group();root.add(dome);dome.position.set(s*1.17,-2.36+(s<0?.08:0),0);halves.push(dome)
 function diaphragm(u,v){return V(1.24*Math.cos(u)*v,.72*(1-v*v),1.12*Math.sin(u)*v)}
 grid(64,22,(u,v)=>diaphragm(2*pi*u,v),muscle,dome)
 for(let i=0;i<32;i++)tube(dome,line,Array.from({length:9},(_,j)=>diaphragm(i*pi/16,.22+.096*j)),.009)
 }
 let dots=branches.map((c,i)=>{let o=particle.clone();lungs.add(o);return o});particle.visible=false
 const anchors=[[lungs,V(0,1.96,.16)],[lungs,V(0,.56,.15)],[lungs,V(-.48,.04,.12)],[lungs,V(.62,.24,.12)],[lungs,V(-1.42,1,.62)],[lungs,V(1.54,-.78,.88)],[halves[0],V(0,.47,.69)]]
 particle.material.depthTest=false;particle.renderOrder=3
 let angle=0,tilt=0,start,w,h
 if(!canvas){dots.forEach(d=>d.visible=false);return root}
 canvas.onpointerdown=e=>{start=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onlostpointercapture=()=>start=null
 canvas.onpointermove=e=>{if(start){angle=start[2]+.012*(e.clientX-start[0]);tilt=T.MathUtils.clamp(start[3]+.009*(e.clientY-start[1]),-.75,.75)}}
 return {reset(){angle=tilt=0},draw(v,d,clear){
 if(!canvas.clientWidth)return
 if(w!==canvas.clientWidth||h!==canvas.clientHeight){w=canvas.clientWidth;h=canvas.clientHeight;render.setPixelRatio(Math.min(devicePixelRatio,1.5));render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 root.rotation.set(tilt,angle,0);root.scale.setScalar(Math.min(1,cam.aspect*1.2))
 lungs.scale.set(1+.063*v,1+.086*v,1+.06*v);lungs.position.y=-.11*v
 halves.forEach(g=>{g.scale.y=1-.38*v;g.scale.x=1+.065*v})
 tissue.opacity=clear?.115:.48;fissure.opacity=clear?.26:.8
 dots.forEach((o,i)=>{o.position.copy(branches[i].getPointAt((v*.93+i*.151)%1));o.visible=!!d;o.renderOrder=3;o.scale.setScalar(.88)})
 particle.material.color.set(d>0?0x8affed:0xffcd72)
 render.render(scene,cam);return Math.abs(tilt)<.5&&Math.cos(angle)>.77?anchors.map(([obj,v])=>obj.localToWorld(v.clone()).project(cam)):null}}
}
