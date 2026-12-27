"use strict";
const $=s=>document.getElementById(s),T=THREE, PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),V=(...p)=>new T.Vector3(...p);
let renderer;
try{renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'})}catch(e){$('error').textContent='3D görünüm için WebGL destekli bir tarayıcıda donanım hızlandırmayı açın.';throw e}
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,500),sun=new T.DirectionalLight(0xffe0ac,2.25);
scene.background=new T.Color(0xb5bfbe);scene.fog=new T.Fog(0xc7c5ad,235,345);
scene.add(new T.HemisphereLight(0xfff6e9,0xbabfce,1.67),sun);sun.position.set(-75,86,-46);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-107,right:107,top:105,bottom:-105,near:1,far:260});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00025;sun.shadow.normalBias=.045;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
let seed=132,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(r()*a.length)];
const geos=[new T.BoxGeometry(),new T.ConeGeometry(.5,1,7),new T.DodecahedronGeometry(.5),new T.CylinderGeometry(.5,.5,1,10)],mat=new T.MeshStandardMaterial({roughness:1,flatShading:true}),obj=new T.Object3D(),col=new T.Color(),batches=geos.map(()=>[]);
function block(x,y,z,w,h,d,c,rx=0,ry=0,rz=0,g=0){
 obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(rx,ry,rz,'YXZ');obj.updateMatrix();batches[g].push([obj.matrix.clone(),c])
}
function flush(){batches.forEach((a,i)=>{if(!a.length)return;let mesh=new T.InstancedMesh(geos[i],mat,a.length);a.forEach(([m,c],j)=>{mesh.setMatrixAt(j,m);mesh.setColorAt(j,col.set(c))});mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);a.length=0})}
const tex=document.createElement('canvas');tex.width=tex.height=2048;let p=tex.getContext('2d');p.scale(8,8);p.translate(128,128);
function rect(c,x,z,w,d){p.fillStyle=c;p.fillRect(x,z,w,d)}
rect('#878252',-128,-128,256,256);
for(let i=0;i<22000;i++){let x=r()*245-123,z=r()*245-123;p.fillStyle=pick(['#e6ca8022','#4f603925','#433e2b14','#bcc47c24']);p.beginPath();p.arc(x,z,.2+r()*4,0,7);p.fill()}
for(let [x,z] of [[-76,10],[25,-50],[-65,-58],[40,21]]){rect('#816442',x,z,29,23);for(let i=0;i<32;i++)rect('#50392488',x+i*.9,z,.38,23)}
for(let x of [-24,51]){rect('#95866d',x-3,-110,6,220);rect('#685e4d',x-2,-110,4,220)}
rect('#a49174',-128,-5.7,256,11.4);rect('#555554',-128,-4.5,256,9);
for(let z of [-4,4])rect('#ddd3b3',-128,z,256,.13);
for(let x=-128;x<128;x+=5)rect('#d3cdbd',x,0,2.6,.13);
for(let i=0;i<320000;i++){rect(pick(['#19171424','#fffddb22','#edeac11a']),r()*230-115,r()*230-115,r()*.42,.16)}
for(let i=0;i<220;i++){let x=r()*180-90,z=r()*150-75;if(Math.abs(z)<6)continue;for(let j=0;j<18;j++)rect('#eceee9ae',x+r()*3,z+r()*2,r()*1.6,r()*.7)}
let groundTex=new T.CanvasTexture(tex);groundTex.colorSpace=T.SRGBColorSpace;groundTex.anisotropy=4;
for(let s of [-1,1]){let land=new T.Mesh(new T.PlaneGeometry(256,256),new T.MeshStandardMaterial({map:groundTex}));land.rotation.x=-PI/2;let pos=land.geometry.attributes.position;for(let i=0;i<4;i++){let x=pos.getX(i);if(s*x<0){pos.setX(i,s*9);land.geometry.attributes.uv.setX(i,.5+s*9/256)}}land.receiveShadow=true;scene.add(land);block(s*10,-1.1,0,2,2.18,246,0x726046)}
block(0,-1.75,0,19,1,250,0x35646d);
for(let i=0;i<780;i++)block(r()*18-9,-1.238,r()*180-90,.04+r()*.22,.02,r()*2,pick([0x558491,0x97b8b2,0x315464]));
for(let s of [-1,1]){
for(let i=0;i<380;i++){let z=r()*180-90;if(Math.abs(z)<6)continue;let h=r()*2.1;block(s*(7.8+r()*1.8),-.68,z,1+r()*2,h+1,1+r()*2,pick([0x706f66,0x85847a,0xa29d8f,0xdedcd4]),0,r()*4,r(),2)}
block(0,.28,s*4.7,20,.48,.6,0x9c9788);block(0,1.15,s*4.7,20,.14,.14,0xe5a634);
for(let x=-10;x<=10;x+=2)block(x,.81,s*4.7,.1,.8,.1,0xe2ad3f);
block(0,.075,s*4,19,.025,.12,0xdddcd6);block(6*s,-1,0,1,2,9,0x867d6d)}
block(0,-.36,0,19,.8,10,0x565756);for(let x=-7;x<9;x+=5)block(x,.07,0,2.6,.03,.12,0xeedbb8);
const houses=[];
function house(x,z,w,d,h){
 houses.push({x,z,w,d});let roof=pick([0x9c4930,0xa55339,0x684338,0xb26543]);
 block(x,h/2,z,w,h,d,pick([0xc4ae92,0xe2d3b8,0xd0c2ac,0xb2a793]));block(x,.34,z,w+.2,.68,d+.2,0x807869);
 for(let s of [-1,1]){
 block(x,h+d*.115,z+s*d*.26,w+.85,.32,d*.62,roof,s*.44);
 for(let k=-1;k<=1;k++)for(let y=1.7;y<h;y+=2.8){let xx=x+k*w*.32;block(xx,y,z+s*(d/2+.04),1.23,1.44,.14,0x353936);block(xx,y-.73,z+s*(d/2+.1),1.5,.1,.28,0xddd1bb);block(xx,y,z+s*(d/2+.12),.065,1.4,.1,0x97866d)}
 for(let j=-1;j<=1;j+=2)block(x+s*(w/2+.03),1.7,z+j*1.65,.12,1.4,1,0x323637);
 for(let j=0;j<10;j++)block(x,h+.19+j*d*.025,z+s*d*(.51-j*.052),w+.84,.065,.09,0x703427,s*.44);
 if(s===1)for(let j=0;j<7;j++)block(x,h+j*d*.033,z,w,.28,d*(1-j/7),0xbaa38d)
 }
 block(x+w*.3,h+1.3,z-.8,.85,3,.86,0x795948);block(x-2,1.2,z+d*.5,1.4,2.4,.23,0x614732)
}
for(let [x,z] of [[-15,-14],[-34,-14],[-50,-17],[-66,-14],[-34,15],[-15,24],[-39,-30],[-15,-35],[-36,35],[17,-18],[34,-14],[61,-12],[39,14],[18,28],[63,23],[33,44],[-65,46],[69,-42]])house(x,z,7+r()*4,6+r()*2,r()>.5?5.8:3.4);
function inside(x,z,pad=0){return houses.some(b=>Math.abs(x-b.x)<b.w/2+pad&&Math.abs(z-b.z)<b.d/2+pad)}
for(let i=0;i<800;i++){
 let x=r()*204-102,z=r()*174-87;if(Math.abs(x)<10||Math.abs(z)<7||Math.abs(x+24)<4||Math.abs(x-51)<4||inside(x,z,2)|| (Math.abs(x)<72&&Math.abs(z)<42&&r()<.79))continue;
 let h=4+r()*7;block(x,h*.27,z,.36,h*.55,.36,0x513e2b);
 if(r()<.62){for(let j=0;j<3;j++)block(x,h*(.44+j*.19),z,h*(.55-j*.1),h*.56,h*(.55-j*.1),[0x263f32,0x375239,0x506944][j],0,r()*5,0,1)}
 else block(x,h*.7,z,h*.39,h*.69,h*.41,pick([0x929044,0xa77435,0x857434,0x536132]),0,r(),.1,2)
}
for(let i=0;i<2600;i++){let x=r()*156-78,z=r()*124-62;if(Math.abs(x)>9&&Math.abs(z)>6)block(x,.12,z,.23,.2+r()*.52,.23,0x77733e,0,r(),r()-.5,1)}
for(let x of [-64,-52,-40,-28,-16,15,27,39,51,63]){
 for(let s of [-1,1]){block(x,.41,5.1*s,.15,.82,.15,0xe6ddd1);block(x,.67,5.1*s,.17,.14,.17,0x332f25)}
}
for(let x of [-44,-19,24,59]){
 for(let i=0;i<4;i++){block(x+i*1.25,.63,7.7,1.18,1.23,1.23,0xb78a4b,0,0,PI/2,3);block(x+i*1.25,.65,7.7,1.25,.065,1.25,0x866836,0,0,PI/2,3)}
}
flush();
const W=157,N=W*125,idx=(x,z)=>Math.round(x)+78+(Math.round(z)+62)*W,X=i=>i%W-78,Z=i=>Math.floor(i/W)-62;
const grids=[.65,1.9].map(b=>Uint8Array.from({length:N},(_,i)=>+(Math.abs(X(i))<78&&Math.abs(Z(i))<62&&!(Math.abs(X(i))<9+b&&Math.abs(Z(i))>4.45-b)&&!inside(X(i),Z(i),b))));
function route(u,x,z){
 let grid=grids[+u.car],from=idx(u.x,u.z),dest=idx(clamp(x,-77,77),clamp(z,-61,61));
 let q=new Int32Array(N),prev=new Int32Array(N),n=1,best=from,d=Infinity;q[0]=from;prev[from]=-1;
 for(let j=0;j<n;j++){let i=q[j],dd=(X(i)-X(dest))**2+(Z(i)-Z(dest))**2;if(dd<d){best=i;d=dd}if(!dd)break;
 for(let a of [1,-1,W,-W,W+1,W-1,1-W,-1-W]){let k=i+a;if(!grid[k]||prev[k])continue;if(Math.abs(a)>1&&Math.abs(a)!=W&&(!grid[i+Math.sign(a)*W]||!grid[k-Math.sign(a)*W]))continue;prev[k]=i;q[n++]=k}}
 u.path=[];for(let i=best;i!=from;i=prev[i])u.path.push(i);u.goal=best
}
let units=[],traces=[],elapsed=0,wave=0,control=100,state='menu',selected=0,speed=1,sound=true,ctx,hold=[],kills=0,notice=0;
const names=['ALFA','BRAVO','DELTA','ZIRH','TÜMÜ'],dyn=new T.Group();scene.add(dyn);
const mobileMeshes=geos.map(g=>{let m=new T.InstancedMesh(g,mat,1600);m.count=0;m.frustumCulled=false;m.receiveShadow=true;scene.add(m);return m});
dyn.visible=false;
function updateModels(){
 mobileMeshes.forEach(m=>m.count=0);
 dyn.updateMatrixWorld(true);
 for(let root of dyn.children)if(root.visible)root.traverse(b=>{
 if(!b.isMesh)return;let m=mobileMeshes[geos.indexOf(b.geometry)];m.setMatrixAt(m.count,b.matrixWorld);m.setColorAt(m.count++,b.material.color)
 });
 for(let m of mobileMeshes)if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
}
const paints=new Map();
function part(parent,x,y,z,w,h,d,color,g=0){
 if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({color,flatShading:true}));
 let b=new T.Mesh(geos[g],paints.get(color));b.position.set(x,y,z);b.scale.set(w,h,d);parent.add(b);return b
}
function spawn(id,x,z){
 let red=id>4,car=id===3,root=new T.Group(),body=new T.Group(),legs=[],c=red?0x944535:0x515737,dark=0x25261f;
 root.add(body);dyn.add(root);root.position.set(x,.08,z);body.rotation.y=red?-PI/2:PI/2;
 let shade=part(root,0,.005,0,car?3.35:1.01,.03,car?5.9:.84,0x39392c,3);
 if(car){
 part(body,0,1.34,0,2.8,1.32,5.8,c);part(body,0,2,.2,2.54,.42,4.6,0x65684b);
 for(let s of [-1,1]){for(let j=0;j<4;j++){part(body,s*1.38,.68,-2.16+j*1.42,1.23,.52,1.23,dark,3).rotation.z=PI/2;part(body,s*1.67,.68,-2.16+j*1.42,.68,.1,.68,c,3).rotation.z=PI/2}
 part(body,s*.93,1.5,2.92,.46,.18,.1,0xffeba2);part(body,s*1.41,1.57,0,.07,.4,.63,0x79dfc4)}
 part(body,0,2.35,-.3,1.85,.72,1.86,c,3);part(body,0,2.54,1.43,.18,.2,3,dark);part(body,.89,2.79,-1.9,.04,1.4,.04,dark)
 }else{
 for(let s of [-1,1]){let l=new T.Group();body.add(l);l.position.set(.158*s,.83,0);legs.push(l);part(l,0,-.36,0,.253,.71,.29,c);part(l,0,-.72,.04,.27,.2,.42,dark);part(body,s*.37,1.26,.19,.18,.24,.67,c).rotation.x=.27}
 part(body,0,1.1,0,.61,.72,.44,c);part(body,0,1.1,-.29,.54,.62,.29,dark);part(body,0,1.58,.03,.38,.39,.38,0x87644a);part(body,0,1.79,0,.58,.38,.58,c,2);
 part(body,0,1.4,-.01,.91,.12,.49,red?0xff5746:0x45ffc4);part(body,.2,1.29,.64,.14,.16,1.05,dark)
 }
 units.push({id,red,car,x,z,root,body,legs,shade,hp:car?260:100,path:[],wait:r()*2,t:r()*7,v:car?5.6:(red?2.45:3.8)+r()*.8})
}
function living(id){return units.filter(u=>u.hp>0&&(id===4?!u.red:u.id===id))}
function command(x,z){
 let a=living(selected);if(!a.length)return;
 a.forEach((u,i)=>{let k=selected===4?5:3;let ox=u.car?0:(i%k-(k-1)/2)*1.85,oz=u.car?(a.length>1?4:0):(Math.floor(i/k)-Math.floor((a.length-1)/k)/2)*2.1;route(u,x+ox,z+oz);hold[u.id]=false});
 tell('İntikal emri  ·  '+a.length+' birim');tone(680,.055)
}
function tone(f,d,shot=false){
 if(!ctx||!sound)return;let a=ctx.createOscillator(),g=ctx.createGain();a.type=shot?'triangle':'sine';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(shot?32:f*.8,ctx.currentTime+d);g.gain.value=shot?.09:.045;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);a.connect(g).connect(ctx.destination);a.start();a.stop(ctx.currentTime+d)
}
function tell(t){$('notice').textContent=t;notice=2.2}
function newGame(){
 dyn.clear();units=[];traces=[];elapsed=wave=kills=0;control=100;hold=[];speed=1;$('speed').textContent='1×';
 for(let j=0;j<3;j++)for(let i=0;i<6;i++)spawn(j,[-14,-28,-20][j]-(i%3)*1.73,[-5,2,11][j]+Math.floor(i/3)*2.05+r()*.6);
 spawn(3,-21,0);focus.set(innerWidth<innerHeight?-10:-5,0,0);angle=.34;span=initial();select(0);resume();tell('İlk dalga 8 saniye sonra • Köprüye ilerle')
}
function incoming(){
 wave++;let size=[0,8,12,16][wave];for(let i=0;i<size;i++){
 let z=(i%5-2)*2.4+(wave===2?5:0),x=53+Math.floor(i/5)*2;if(inside(x,z,1))z=3;
 spawn(5+wave,x,z);let u=units.at(-1);route(u,-2+r()*7,r()*6-3)
 }tell('Dalga '+wave+' / 3  •  Doğudan temas');tone(230,.38)
}
function tick(dt){
 elapsed+=dt;notice-=dt;if(wave<3&&elapsed>=[8,43,78][wave])incoming();
 let enemies=0,allies=0,reds=0,blues=0;
 for(let u of units){
 if(u.hp<=0)continue;
 let target=null,dist=u.car?26:18;
 for(let v of units){
 if(v.hp<=0||v.red===u.red)continue;
 let d=Math.hypot(v.x-u.x,v.z-u.z);if(d>=dist)continue;
 let clear=true;for(let j=1;j<d;j+=1.25)if(inside(u.x+(v.x-u.x)*j/d,u.z+(v.z-u.z)*j/d)){clear=false;break}
 if(clear){dist=d;target=v}
 }
 u.contact=!!target;let move=u.path.length&&(!u.red||!target||Math.abs(u.x)>9||dist>5);
 if(move){
 let k=u.path.at(-1),dx=X(k)-u.x,dz=Z(k)-u.z,d=Math.hypot(dx,dz),s=Math.min(1,dt*u.v/(d||.001));u.x+=dx*s;u.z+=dz*s;if(s===1)u.path.pop();
 u.t+=dt*10;u.body.rotation.y=Math.atan2(dx,dz);u.shade.rotation.y=u.body.rotation.y
 }else if(target)u.body.rotation.y=Math.atan2(target.x-u.x,target.z-u.z);
 u.legs.forEach((l,i)=>l.rotation.x=move?Math.sin(u.t+i*PI)*.62:0);
 u.body.scale.y=!u.car&&hold[u.id]?.72:1;
 u.root.position.set(u.x,.08,u.z);u.wait-=dt;
 if(target&&u.wait<=0){
 u.wait=(u.car?.9:1.24)+r()*.42;
 target.hp-=(u.car?21:u.red?11:10)*(hold[target.id]?.64:1)*(target.car?.7:1)*(move?.78:1);
 let a=V(u.x,u.car?2.55:1.25,u.z),b=V(target.x,1,target.z),m=part(dyn,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,.044,.044,a.distanceTo(b),u.red?0xff7229:0xffda75);m.lookAt(b);traces.push({m,life:.088});
 tone(u.car?112:195,u.car?.24:.085,true);
 if(target.hp<=0){target.root.visible=false;if(target.red)kills++}
 }
 let zone=Math.abs(u.x)<10&&Math.abs(u.z)<5.5;
 if(u.red){enemies++;if(zone)reds++}else{allies++;if(zone)blues++}
 }
 for(let i=traces.length-1;i>=0;i--)if((traces[i].life-=dt)<=0){dyn.remove(traces[i].m);traces.splice(i,1)}
 control=clamp(control+dt*(reds&&!blues?-5:blues&&!reds?1.8:0),0,100);
 if(!allies||!control)finish(false);else if(wave===3&&!enemies)finish(true)
}
const focus=V(0,0,0),initial=()=>Math.max(46,54*innerHeight/innerWidth),overlay=$('labels'),pen=overlay.getContext('2d'),mini=$('map').getContext('2d'),ray=new T.Raycaster(),plane=new T.Plane(V(0,1,0),0);
let angle=.34,span=initial(),keys={},buttons=[],tags=[],last=0;
let portrait=innerHeight>innerWidth;function resize(){
 if(portrait!==(innerHeight>innerWidth)){portrait=!portrait;span=initial()}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight,false);
 let d=Math.min(devicePixelRatio,2);overlay.width=innerWidth*d;overlay.height=innerHeight*d;pen.setTransform(d,0,0,d,0,0)
}
resize();window.addEventListener('resize',resize);
function camera(){
 let h=span/2,w=h*innerWidth/innerHeight;
 Object.assign(cam,{left:-w,right:w,top:h,bottom:-h});
 focus.x=clamp(focus.x,-74,74);focus.z=clamp(focus.z,-59,59);
 cam.position.set(focus.x+Math.sin(angle)*150,150,focus.z+Math.cos(angle)*150);cam.lookAt(focus);cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function project(x,y,z){let v=V(x,y,z).project(cam);return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]}
function unproject(x,y){ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam);return ray.ray.intersectPlane(plane,V())}
function marker(x,y,t,c){
 pen.font='bold 11px Arial';pen.textAlign='center';let w=pen.measureText(t).width+14;pen.fillStyle='#0b110ee3';pen.fillRect(x-w/2,y-15,w,19);pen.fillStyle=c;pen.fillText(t,x,y-2);pen.beginPath();pen.moveTo(x-5,y+5);pen.lineTo(x+5,y+5);pen.lineTo(x,y+10);pen.fill()
}
function hud(){
 let g='#8affce',red='#ff6656';tags=[];pen.clearRect(0,0,innerWidth,innerHeight);
 mini.fillStyle='#293329';mini.fillRect(0,0,312,248);mini.fillStyle='#3a606b';mini.fillRect(138,0,36,248);mini.fillStyle='#77776b';mini.fillRect(0,115,312,18);
 for(let b of houses)mini.fillRect(156+b.x*2-b.w,124+b.z*2-b.d,b.w*2,b.d*2);
 let [mx,my]=project(0,0,0);pen.strokeStyle=mini.strokeStyle='#ffbf45';pen.lineWidth=3;pen.beginPath();pen.moveTo(mx,my-10);pen.lineTo(mx+10,my);pen.lineTo(mx,my+10);pen.lineTo(mx-10,my);pen.closePath();pen.stroke();mini.strokeRect(138,113,36,22);
 for(let u of units){if(u.hp<=0)continue;let c=u.red?red:g;mini.fillStyle=c;mini.fillRect(154+2*u.x,122+2*u.z,5,5);
 let [x,y]=project(u.x,0,u.z);
 if(!u.red&&(selected===4||selected===u.id)){
 pen.strokeStyle='#8affcebd';pen.lineWidth=1.5;pen.beginPath();let s=clamp(innerHeight/span*(u.car?3:.7),4,60);pen.ellipse(x,y,s,s*.7,0,0,7);pen.stroke();
 if(u.path.length){pen.strokeStyle='#b4ffe479';pen.setLineDash([4,6]);pen.beginPath();pen.moveTo(x,y);for(let i=u.path.length-1;i>=0;i-=4)pen.lineTo(...project(X(u.path[i]),0,Z(u.path[i])));pen.lineTo(...project(X(u.goal),0,Z(u.goal)));pen.stroke();pen.setLineDash([])}
 }
 let [a,b]=project(u.x,u.car?3.5:2.4,u.z);if(u.red||u.hp<100){pen.fillStyle='#161a17';pen.fillRect(a-6,b-2,12,3);pen.fillStyle=c;pen.fillRect(a-6,b-2,12*u.hp/(u.car?260:100),2)}
 }
 for(let j=0;j<4;j++){let a=living(j);buttons[j].lastChild.textContent=j===3?Math.ceil((a[0]?.hp||0)/2.6)+'%':a.length+'/6';buttons[j].disabled=!a.length;if(!a.length)continue;
 let [x,y]=project(a.reduce((v,u)=>v+u.x,0)/a.length,3,a.reduce((v,u)=>v+u.z,0)/a.length);y-=18;
 for(let tag of tags)if(Math.abs(tag.x-x)<58&&Math.abs(tag.y-y)<30)y=tag.y-31;
 tags.push({x,y,id:j});marker(x,y,names[j],selected===j||selected===4?g:'#fff')
 }
 mini.strokeStyle='#fff';mini.lineWidth=2;mini.beginPath();for(let [x,y] of [[0,0],[1,0],[1,1],[0,1]]){let v=unproject(x*innerWidth,y*innerHeight);mini.lineTo(156+v.x*2,124+v.z*2)}mini.closePath();mini.stroke();
 let a=living(selected);$('status').textContent=names[selected]+'　·　'+(!a.length?'Birlik kaybedildi':a.some(u=>u.path.length)?'İlerliyor':a.every(u=>hold[u.id])?'Savunmada':a.some(u=>u.contact)?'Temasta':'Emir bekliyor');
 $('notice').hidden=notice<=0;$('notice').style.display=notice>0?'block':'none';
 $('wave').textContent='DALGA '+wave+'/3';$('clock').textContent=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(Math.floor(elapsed%60)).padStart(2,'0');$('pct').textContent=Math.ceil(control)+'%';$('hp').style.width=control+'%';
}
function select(i){selected=i;buttons.forEach((b,j)=>b.classList.toggle('on',i===j))}
for(let i=0;i<6;i++){let b=document.createElement('button');b.innerHTML=(names[i]||'KALKAN')+'<small>'+['6/6','6/6','6/6','100%','SEÇ','DUR'][i]+'</small>';$('row').append(b);buttons.push(b);b.onclick=()=>{if(i===5){for(let u of living(selected)){u.path=[];hold[u.id]=true}tell('Savunma • Hasar azaldı')}else{if(selected===i&&living(i).length){let u=living(i)[0];focus.set(u.x,0,u.z)}select(i)}tone(500,.04)}}
function resume(){state='play';$('screen').style.display='none';$('ui').hidden=false;last=performance.now()}
function dialog(title,desc,paused){
 state=paused?'pause':'end';$('screen').className='pause';$('screen').style.display='flex';$('title').textContent=title;$('desc').textContent=desc;$('guide').hidden=!paused;$('again').hidden=!paused;$('start').textContent=paused?'DEVAM ET　→':'TEKRAR OYNA　→';keys={};points.clear()
}
function finish(win){dialog(win?'KÖPRÜ KORUNDU':control?'BİRLİKLER KAYBEDİLDİ':'KÖPRÜ KAYBEDİLDİ','Süre '+Math.floor(elapsed)+' sn　·　Durdurulan rakip '+kills+'　·　Kalan birlik '+living(4).length,false)}
function pause(){if(state==='play')dialog('DURAKLATILDI','Köprü kontrolü %'+Math.ceil(control)+' • Birlik düğmesine tekrar dokunarak kamerayı birliğe taşı.',true);else if(state==='pause')resume()}
$('start').onclick=()=>{try{ctx??=new AudioContext();ctx.resume()}catch{}if(state==='pause')resume();else newGame()};
$('again').onclick=newGame;$('pause').onclick=pause;$('audioBtn').onclick=()=>{sound=!sound;$('audioBtn').textContent=sound?'Ses açık':'Ses kapalı'};$('speed').onclick=()=>{speed=speed===1?2:speed===2?.5:1;$('speed').textContent=speed+'×'};
function zoom(f){span=clamp(span*f,13,125)}
$('plus').onclick=()=>zoom(.8);$('minus').onclick=()=>zoom(1.25);$('left').onclick=()=>angle-=PI/8;$('right').onclick=()=>angle+=PI/8;
$('map').onpointerdown=e=>{let m=$('map').getBoundingClientRect();focus.set((e.clientX-m.x)/m.width*156-78,0,(e.clientY-m.y)/m.height*124-62)};
const points=new Map();let dragged=false;
function gap(){let [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)||1}
overlay.oncontextmenu=e=>e.preventDefault();overlay.onwheel=e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))};
overlay.onpointerdown=e=>{if(state!=='play')return;overlay.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});dragged=points.size>1};
overlay.onpointermove=e=>{
 let t=points.get(e.pointerId);if(!t)return;
 if(points.size===2){let d=gap();t.x=e.clientX;t.y=e.clientY;zoom(d/gap());return}
 if(!dragged&&Math.hypot(t.x-e.clientX,t.y-e.clientY)<5)return;
 dragged=true;focus.add(unproject(t.x,t.y).sub(unproject(e.clientX,e.clientY)));t.x=e.clientX;t.y=e.clientY
};
overlay.onpointercancel=e=>points.delete(e.pointerId);
overlay.onpointerup=e=>{
 if(!points.delete(e.pointerId)||dragged||state!=='play')return;
 let x=e.clientX,y=e.clientY,v=unproject(x,y);
 if(e.button===0){let a=tags.find(t=>Math.abs(t.x-x)<29&&Math.abs(t.y-y-5)<17)||living(4).find(u=>Math.hypot(u.x-v.x,u.z-v.z)<(u.car?2.3:1.1));if(a){select(a.id);return}}
 if(Math.abs(v.x)>77||Math.abs(v.z)>61||inside(v.x,v.z)||Math.abs(v.x)<9&&Math.abs(v.z)>4.5){tell('Geçilemez alan • Açık zemin seç');return}command(v.x,v.z)
};
window.onkeydown=e=>{if(e.code==='Space'||e.code==='Escape'){e.preventDefault();if(!e.repeat)pause();return}if(state!=='play')return;keys[e.code]=1;if(/^[1-5]$/.test(e.key))select(+e.key-1)};
window.onkeyup=e=>keys[e.code]=0;window.onblur=()=>{if(state==='play')pause()};
function frame(t){
 let dt=clamp((t-last)*.001,0,.1);last=t;
 if(state==='play'){
 let key=k=>keys['Key'+k]||0,x=key('D')-key('A'),z=key('S')-key('W');
 angle+=(key('E')-key('Q'))*dt*1.7;focus.x+=(x*Math.cos(angle)+z*Math.sin(angle))*dt*span;focus.z+=(z*Math.cos(angle)-x*Math.sin(angle))*dt*span;
 for(let d=dt*speed;d>0&&state==='play';d-=.033)tick(Math.min(.033,d));
 camera();updateModels();renderer.render(scene,cam);hud()
 }requestAnimationFrame(frame)
}
$('start').textContent='GÖREVE BAŞLA　 →';$('start').disabled=false;requestAnimationFrame(frame)
