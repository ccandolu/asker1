"use strict";
setting("will9","Birlik inisiyatifi","Bağımsız davran|Emir bekle");
setting("length9","Mücadele","Uzun · 3 yedek grup|Dengeli · 1 yedek grup|Klasik · yedeksiz");
setting("sense9","Kamera dönüş hızı",{type:"range",min:30,max:190,value:100});
setting("invert9","Dönüş yönünü ters çevir",{type:"checkbox"});
pages6[3].unshift("will9","length9");
prefs6.push("sense9","invert9");
apply6(read6("prefs8"));
const sensitivity9=()=>num6("sense9")*.01*(check6("invert9")?-1:1);
let reserve9, pilot9=null,pilotYaw9=0,treeCells9=new Map(),lastTraffic9=0;
function start9(save){
  rebuildTime9=0;
  stopPilot9(); treeCells9.clear();fly=(save?.fly9||[]).map(([p,a,t,s])=>({p:V(...p),a,t,s}));lastTraffic9=elapsed;
  reserve9=save?.nine||[0,1].map(i=>{
    let count=living(5,i).filter(u=>!u.med&&!u.heli).length;
    return {count,left:count>=4&&$i("preset")<2?[3,1,0][$i('length9')]:0,next:elapsed+18};
  });
  for(let u of units)if(u.car&&blocked9(u.x,u.z,2.68))clearSpawn9(u);
  for(let a of patrols)if(!a.rail){a.x9=undefined;a.hidden9=true}
  closeCard9();
}
function clearSpawn9(u){
 for(let radius=1;radius<=22;radius+=1.5)for(let k=0;k<16;k++){
   let x=u.x+radius*Math.sin(k*PI/8),z=u.z+radius*Math.cos(k*PI/8);
   if(!blocked9(x,z,2.88)&&!units.some(v=>v!==u&&v.hp&&!v.heli&&Math.hypot(x-v.x,z-v.z)<(v.car?6:3.2))){
      u.x=x;u.z=z;return true
   }
 }
}
// Match the terrain generator even when the camera leaves a tile.
function trunks9(a,b){
 let key=a*100000+b;if(treeCells9.has(key))return treeCells9.get(key);
 let points=[];
 for(let {i,count} of forest){
   if(cold?i===2:i===3)continue;
   let s=(Math.imul(a+5113,73856093)^Math.imul(b+721,19349663)^(worldCode^(i*83492791)))>>>0;
   const rng=()=> (s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
   for(let n=0;n<Math.floor(count*wood6/25);n++){
     let x=a+rng()*40-20,z=b+rng()*40-20;rng();
     if(exclude7(x,z)||Math.abs(x)<10||Math.abs(wrap(z))<7||(cold&&Math.abs(wrap(z+30))<7)||inside(x,z,2))continue;
     points.push([x,z]);
   }
 }
 if(treeCells9.size>800)treeCells9.clear();
 treeCells9.set(key,points);return points
}
const low9=[[-31,-8],[-20,-9],[13,9],[29,-9],[-37,9],[24,16]];
function blocked9(x,z,p){
 if(hitProp9(x,z,p)||Math.abs(x)>edge-p||Math.abs(z)>edge-p||river(x,z)||inside(x,z,p))return true;
 if(Math.abs(x)<65&&Math.abs(z)<22){
  for(let [a,b] of low9)if(Math.abs(x-a-3.42)<3.8+p&&Math.abs(z-b)<p+.25)return true;
  if(Math.abs(z+6)<p+.1&&[-55,-30,-11,12,31,53].some(a=>Math.abs(x-a)<p+.1))return true;
 }
 if(Math.abs(wrap(z))>4){
   for(let a=Math.round((x-p-.4)/40)*40;a<=x+p+20.4;a+=40)
    for(let b=Math.round((z-p-.4)/40)*40;b<=z+p+20.4;b+=40)
     for(let q of trunks9(a,b))if((x-q[0])**2+(z-q[1])**2<(p+.23)**2)return true
 }
 return false
}
function segment9(x,z,a,b,p=2.81){
 let n=Math.max(1,Math.ceil(Math.hypot(a-x,b-z)/.56));
 for(let i=1;i<=n;i++)if(blocked9(x+(a-x)*i/n,z+(b-z)*i/n,p))return false;
 return true
}
// A bounded local grid search leaves distant bridge waypoints in the global route.
function detour9(u){
 if(u.auto&&u.goal&&u.path.length>1){
    // Skip blocked intermediate corners, keep the nearest water crossing.
    let crossing=u.path.findLastIndex(q=>Math.abs(q[0])===11||Math.abs(q[0]-area8.side)===area8.width+2);
    if(crossing>=0)u.path.length=crossing+1;
    else u.path=[u.goal];
 }
 let [a,b]=u.path.at(-1),start={i:0,j:0,x:u.x,z:u.z,c:0,f:0},open=[start],seen=new Set([0]),best=start,min=Infinity;
 for(let n=0;n<500&&open.length;n++){
   let index=0;for(let j=1;j<open.length;j++)if(open[j].f<open[index].f)index=j;
   let q=open.splice(index,1)[0],dist=Math.hypot(q.x-a,q.z-b);
   if(dist<min){min=dist;best=q}
   if(dist<1.55||q.c>=48||q.c>2&&dist<Math.hypot(u.x-a,u.z-b)&&segment9(q.x,q.z,q.x+(a-q.x)*Math.min(1,21/dist),q.z+(b-q.z)*Math.min(1,21/dist))){best=q;break}
   for(let [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
     let i=q.i+di,j=q.j+dj,key=i*1024+j;
     if(seen.has(key))continue;
     let x=u.x+i*1.6,z=u.z+j*1.6;
     if(!segment9(q.x,q.z,x,z,q.parent?2.82:2.68))continue;
     seen.add(key);
     let c=q.c+Math.hypot(di,dj)*1.6;
     open.push({i,j,x,z,c,f:c+1.22*Math.hypot(x-a,z-b),parent:q});
   }
 }
 if(!best.parent||min<1.55)u.path.pop();
 let way=[];
 for(let q=best;q.parent;q=q.parent)way.push([q.x,q.z]);
 let x=u.x,z=u.z;
 while(way.length){
   let n=way.findIndex(k=>segment9(x,z,k[0],k[1],2.76));
   if(n<0)n=way.length-1;
   [x,z]=way[n];way.length=n;
   u.path.splice(u.path.length-(u.bends9||0),0,[x,z]);u.bends9=(u.bends9||0)+1;
 }
 if(u.bends9)u.refresh=Math.max(u.refresh||0,elapsed+10);
 u.bends9=0;
}
function pass9(u,dx,dz){
 let x=u.x+dx,z=u.z+dz;
 if(!segment9(u.x,u.z,x,z,2.68)){
   u.speed5=0;
   if(u!==pilot9&&elapsed>=(u.replan9||0)){
     u.replan9=elapsed+.85;detour9(u);
     if(!u.path.length&&u.team===current&&!u.auto)tell("Geçiş kapalı · En yakın noktada durdu");
   }
   return false;
 }
 if(!area8.ruin&&laneBusy9(x,z)){
   u.speed5=0;
   if(u!==pilot9&&elapsed>=(u.merge9||0)){
     u.merge9=elapsed+2;
     for(let side of [Math.sign(u.z)||1,-Math.sign(u.z)||-1]){
       let tz=side*6.6,tx=x+Math.sign(dx)*11;
       if(Math.abs(tz-u.z)<.5||laneBusy9(x,(z+tz)*.5))continue;
       if(segment9(u.x,u.z,u.x,tz)&&segment9(u.x,tz,tx,tz)){
          u.path.push([tx,tz],[u.x,tz]);break
       }
     }
   }
   return false
 }
 return true
}
function laneBusy9(x,z){
 return patrols.some(a=>!a.rail&&!a.hidden9&&Math.abs(x-a.x9)<(a.i===8?7.3:5.2)&&Math.abs(z-a.z9)<3.06)
}
function traffic9(dt){
 for(let a of patrols)if(!a.rail){
   let d=a.i%2?-1:1,b=a.i===8?4.6:2.45;
   a.x9??=d*((a.i*97+edge)%(2*edge)-edge);
   a.z9??=d*2;
   let x=a.x9+d*dt*(prep?6:9),z=a.z9;
   if(Math.abs(x)>edge){
    x=-d*edge;a.hidden9=true;a.pull9=false;a.wait9=0;
    z=a.z9=d*2+(prep?0:(a.i%3===1?-400:400));
   }
   let free=(x,z)=>!river(x,z)&&!inside(x,z,1.15)&&!inside(x+b*d,z,1.15)&&
     !units.some(u=>u.hp&&!u.heli&&!u.trip&&!u.aboard&&Math.abs(u.z-z)<(u.car?3.2:1.6)&&Math.abs(u.x-x)<b+(u.car?3.1:.62))&&
     !patrols.some(v=>v!==a&&!v.rail&&!v.hidden9&&Math.abs(v.z9-z)<2.38&&Math.abs(v.x9-x)<b+(v.i===8?5:3));
   if(a.hidden9){a.x9=x;a.hidden9=!free(x,z);continue}
   if(!a.pull9&&free(x,z)){a.x9=x;a.wait9=0;continue}
   a.wait9=(a.wait9||0)+dt;
   if(a.wait9<1.4)continue;
   let tz=z+d*dt*2;
   if(Math.abs(wrap(tz))<7.6&&free(a.x9,tz)&&!hitProp9(a.x9,tz,1.27)){
    a.pull9=true;a.z9=tz;
   }
   if(a.wait9>6&&Math.hypot(focus.x-x,focus.z-z)>155){
     a.hidden9=true;a.pull9=false;a.x9=-d*(edge-1);a.z9=2*d+(a.i%3===1?-400:400);a.wait9=0
   }
 }
}
function free9(u){return !$i("will9")&&!u.explicit9&&!demo&&$i("preset")<2&&$i("control")!==4&&!u.yielded}
function scale9(){return $i('preset')<2?[.52,.78,1][$i('length9')]:1}
function mind9(u){
 if(!free9(u)||u===pilot9||u.stop||u.patient||u.job||u.garrison||u.enter||u.evac||u.retreat||u.trip||u.path.length||u.towed)return;
 if(prep){
   if(u.heavy||u.manual9||u.team!==current||observing||u.prepared)return;
   u.origin9??=[u.x,u.z];
   u.idle9??=elapsed+r()*8;
   if(elapsed>u.idle9){
     u.idle9=elapsed+5+r()*17;
     let [x,z]=u.origin9;x+=r()*9-4.5;z+=r()*9-4.5;
     if(!inside(x,z,.8)&&!river(x,z)){route(u,x,z);u.roam9=true}
   }
 }else if(!cease){
    if(u.heavy&&u.manual9)return;
    if(u.manual9){u.manual9=false;u.rest9=elapsed+2+r()*3}
    if(!u.auto&&elapsed>=(u.rest9||0))u.auto=true;
    if(!u.aim&&!u.med&&r()<.07)u.rest9=elapsed+.7+r()*1.6;
 }
}
function advance9(u,v){
 let d=length(u,v),phase=u.uid*2.4+worldCode*.017,side=Math.sin(phase);
 let spread=Math.min(18,d*.22);
 let x=v.x+(r()-.5)*4,z=v.z+(r()-.5)*4;
 if(!u.heavy&&!u.med&&d>24){
   let k=Math.min(.81,48/d);
   x=u.x+(v.x-u.x)*k+side*spread*(v.z-u.z)/d;
   z=u.z+(v.z-u.z)*k-side*spread*(v.x-u.x)/d;
   if(!dry&&Math.abs(x)<12)x=Math.sign(v.x||1)*13;
   if(inside(x,z,1)||river(x,z)){x=v.x;z=v.z}
 }
 route(u,x,z)
}
function shift9(u){
 if(u.shift9>elapsed)return;
 u.path=[];
 if(u.heavy||u.med||elapsed<(u.peek9||0))return;
 u.peek9=elapsed+3+r()*8;
 if(r()<.46)return;
 let x=u.x+r()*6-3,z=u.z+r()*6-3;
 if(!inside(x,z,.8)&&!river(x,z)){route(u,x,z);u.shift9=elapsed+1.6}
}
function step9(dt){
 if(!reserve9)return; rebuild9(dt);
 if(elapsed-lastTraffic9>=.08){traffic9(elapsed-lastTraffic9);lastTraffic9=elapsed}
 if(demo||prep||cease||$i("control")===4||$i('difficulty')===3)return;
 reserve9.forEach((s,i)=>{
   if(!s.left||elapsed<s.next)return;
   s.next=elapsed+2;
   if(living(5,i).filter(u=>!u.med&&!u.heli&&!u.yielded).length>s.count*.56)return;
   let n=0;
   for(let j=0;j<Math.min(8,Math.ceil(s.count*.53));j++){
     let x=home(i)+(i?-1:1)*(6+j%4*2),z=-3+Math.floor(j/4)*4;
     if(inside(x,z,.5)||river(x,z))continue;
     let u=spawn(i,0,x,z,j%2);u.auto=i!==current||observing||!$i("will9");u.rest9=elapsed+r()*5;n++
   }
   if(n){s.left--;s.next=elapsed+35;tell((i===current?"Dost":"Rakip")+" yedek grup geldi · "+n+" kişi")}
 })
}
function patrolFlight9(a){
 let index=patrol8.indexOf(a),seed=worldCode*.17+index*2.41+a.team*PI;
 let speed=.098+.022*(index%3),phi=a.time*speed+seed;
 function point(t){return [home(a.team)*.53+Math.cos(t)*(138+40*Math.sin(.47*t))+41*Math.sin(.68*t+seed),Math.sin(t)*(135+36*Math.cos(t*.39))+53*Math.cos(.57*t+seed)]}
 let [x,z]=point(phi),[nx,nz]=point(phi+.01);
 a.g.position.set(x,Math.max(natural(x,z)+30,73+(index%6)*14+Math.sin(phi*1.7)*16),z);
 a.g.rotation.set(.04*Math.cos(phi),Math.atan2(nx-x,nz-z),.19*Math.sin(phi*.73),"YXZ")
}
let stick9={x:0,y:0},prior9,cardUnit9,lastHud9=0;
$("ui").insertAdjacentHTML("beforeend",`
 <div id="card9" hidden><header><strong id="title9"></strong><button id="x9">✕</button></header>
 <div id="data9"></div><div id="action9">
 <button id="take9">Kendin sür</button><button id="toggle9">Otonom</button>
 <button id="hold9">Bekle</button><button id="track9">İzle</button><button id="full9">Ayrıntılar</button></div>
 <div id="list9"></div></div>
 <div id="ride9" hidden><div id="read9"></div><button id="out9">Bırak</button><div id="pad9"><i></i></div></div>`);
function closeCard9(){$("card9").hidden=true;cardUnit9=null}
function card9(u){
 if(!u)return closeCard9();
 cardUnit9=u;
 $("card9").hidden=false;$("title9").textContent=u.call;
 $("take9").textContent=u.heli?"Uçur":u.car?"Kendin sür":"Yönet";
 $("take9").disabled=!!(u.trip||u.aboard||u.yielded||u.evac||u.patient||u.job||u.towed||u.garrison);
 $("list9").replaceChildren();
 for(let v of living(u.id)){
  let b=document.createElement("button");b.textContent=v.call;b.classList.toggle("picked9",u===v);
  b.onclick=()=>{solo=[v];focus.set(v.x,0,v.z);card9(v)};$("list9").append(b)
 }
 lastHud9=0;hud9()
}
const fullInfo9=$("unit5").onclick;
$("unit5").onclick=()=> $("card9").hidden?card9(squad()[0]):closeCard9();
$("x9").onclick=closeCard9;
$("full9").onclick=()=>{closeCard9();fullInfo9()};
for(let [b,id] of [["toggle9","auto"],["hold9","stop"],["track9","follow"]]){
 $(b).onclick=()=>{solo=[cardUnit9];$(id).click();closeCard9()}
}
for(let [i,b] of buttons.entries()){
 b.addEventListener("click",()=>{if(!$("card9").hidden)card9(squad()[0])})
}
$("take9").onclick=()=>{
 let u=cardUnit9;if(!u||!u.hp)return;if(observing)return tell("Önce izleyici modundan çık");
 closeCard9();prior9={angle,span,tilt,auto:u.auto,stop:u.stop};
 solo=[u];pilot9=u;setView(u.heavy?3:0);solo=[u];follow=true;
 pilotYaw9=u.body.rotation.y;angle=u.heavy?0:PI+pilotYaw9;span=zoomTarget=u.heli?23:u.car?10:6;tilt=.36;
 u.stop=false;u.auto=false;u.roam9=false;u.path=[];u.landed=false;
 $("ride9").hidden=false;$("ui").classList.add("manual9");
}
function stopPilot9(){
 if(!pilot9)return;
 pilot9.path=[];pilot9.auto=prior9.auto;pilot9.stop=prior9.stop;
 pilot9=null;stick9={x:0,y:0};$("ride9").hidden=true;$("ui").classList.remove("manual9");
 setView(0);angle=prior9.angle;span=zoomTarget=prior9.span;tilt=prior9.tilt;
}
$("out9").onclick=stopPilot9;
let pad9=$("pad9");
pad9.onpointerdown=e=>{pad9.setPointerCapture(e.pointerId);pad9.onpointermove(e)};
pad9.onpointermove=e=>{
 if(!pad9.hasPointerCapture(e.pointerId))return;
 let b=pad9.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,k=Math.max(36,Math.hypot(x,y));
 stick9={x:x/k,y:-y/k};pad9.firstChild.style.transform='translate('+stick9.x*36+'px,'+(-stick9.y*36)+'px)'
};
pad9.onlostpointercapture=()=>{stick9={x:0,y:0};pad9.firstChild.style.transform=""};
function control9(dt){
 if(!pilot9)return;let u=pilot9;
 if(!u.hp||u.yielded||u.aboard||squad()[0]!==u)return stopPilot9();
 follow=true;
 let turn=stick9.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),throttle=stick9.y+(keys.KeyW?1:0)-(keys.KeyS?1:0);
 pilotYaw9-=clamp(turn,-1,1)*dt*(u.heavy?1.55:2.7);
 u.body.rotation.y=pilotYaw9;
 if(!u.heavy)angle=PI+pilotYaw9;
 let d=clamp(throttle,-1,1)*5;
 u.path=Math.abs(d)>.59?[[clamp(u.x+d*Math.sin(pilotYaw9),-edge,edge),clamp(u.z+d*Math.cos(pilotYaw9),-edge,edge)]]:[];
 u.goal=u.path[0];
 if(prep&&$i("preset")<3&&u.goal&&u.goal[0]*(u.team?1:-1)<0)u.path=[];
 if(!u.heavy&&u.path.length&&blocked9(u.x+d*.085*Math.sin(pilotYaw9),u.z+d*.085*Math.cos(pilotYaw9),.24))u.path=[];
}
function hud9(){
 if(performance.now()<lastHud9)return;
 lastHud9=performance.now()+150;
 let u=pilot9||cardUnit9;if(!u)return;
 if(!u.hp){closeCard9();return}
 let data='Can %'+Math.ceil(u.hp*100/u.max)+'　•　'+u.ammo+' mermi　•　'+(u.heavy?'Yakıt %'+Math.floor(u.fuel):'Moral %'+Math.floor(u.morale));
 if(pilot9){$("read9").textContent=u.call+'　'+data;return}
 if(!$("drawer").hidden||!squad().includes(u)){closeCard9();return}
 $("data9").textContent=data+'\n'+(u.stop?'Bekliyor':u.aim?'Temas':u.path.length?'Hareket halinde':u.auto?'Serbest':'Hazır')+'　·　Yedek grup '+(reserve9?.[current]?.left||0);
 $("toggle9").textContent=u.auto?'Emir bekle':'Bağımsız';
 $("track9").textContent=follow?'Takibi bırak':'Takip et';
}
const props9=new Map();
function prop9(x,z,w,d,yaw){
 let c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw)),a=(c*w+s*d)*.5,b=(s*w+c*d)*.5;
 for(let i=Math.floor((x-a-3)/16);i<=Math.floor((x+a+3)/16);i++)for(let j=Math.floor((z-b-3)/16);j<=Math.floor((z+b+3)/16);j++){
  let key=i*65536+j,arr=props9.get(key)||[];
  arr.push([x,z,a,b]);props9.set(key,arr)
 }
}
function hitProp9(x,z,p){
 let arr=props9.get(Math.floor(x/16)*65536+Math.floor(z/16));
 return arr&&arr.some(o=>Math.abs(x-o[0])<o[2]+p&&Math.abs(z-o[1])<o[3]+p)
}
let rebuildTime9=0;
setting("repair9","Ateşkeste yapı onarımı",{type:"checkbox",checked:false});
pages6[3].push("repair9");
function rebuild9(dt){
 if(!cease||demo||!check6("repair9"))return;
 rebuildTime9+=dt;if(rebuildTime9<3)return;rebuildTime9=0;
 for(let b of houses){
   if(b.hp>=100||fires.some(f=>length(f,b)<6)||units.some(u=>u.hp&&!u.heli&&Math.abs(u.x-b.x)<b.w*.5+3&&Math.abs(u.z-b.z)<b.d*.5+3))continue;
   if(!b.hp){
    b.colliders=[];
    for(let i of [-1,1]){
      b.colliders.push(physics.createCollider(R.ColliderDesc.cuboid(.15,b.h/2,b.d/2).setTranslation(b.x+i*b.w*.5,b.h/2,b.z)));
      b.colliders.push(physics.createCollider(R.ColliderDesc.cuboid(b.w/2,b.h/2,.15).setTranslation(b.x,b.h/2,b.z+i*b.d*.5)));
    }
   }
   b.hp=Math.min(100,b.hp+5);
   let stage=Math.floor((100-b.hp)/10);
   while(b.stage>stage){let panel=b.panels.find(o=>!o.visible);if(!panel)break;panel.visible=true;b.stage--}
   b.roof.visible=b.hp>=65;
   for(let o of b.rubble9||[])o.visible=b.hp<35;
   renderer.shadowMap.needsUpdate=true;
 }
}
let film9=null;
btn6($("camera5"),"history9","3B hareket tekrarı",()=>{
 if(!history5.length)return tell("Önce sahada biraz zaman geçir");
 if(pilot9)stopPilot9();
 film9={saved:units.map(u=>[u.root,u.model,u.body].map(o=>o&&[o.position.clone(),o.rotation.clone(),o.visible])),t:history5[0].time,playing:true,follow};
 follow=false;$("drawer").hidden=true;$("film9").hidden=false;$("ui").classList.add("film9");$("play9").textContent="Duraklat";
});
$("ui").insertAdjacentHTML("beforeend",'<div id="film9" hidden><button id="play9">Duraklat</button><input aria-label="Zaman" id="time9" type="range" min="0" max="1000" value="0"><button id="end9">Canlıya dön</button></div>');
$("play9").onclick=()=>{if(!film9)return;film9.playing=!film9.playing;if(film9.t>=history5.at(-1).time)film9.t=history5[0].time;$("play9").textContent=film9.playing?"Duraklat":"Oynat"};
$("time9").oninput=()=>{film9.playing=false;$("play9").textContent="Oynat";film9.t=history5[0].time+(history5.at(-1).time-history5[0].time)*num6("time9")/1000};
$("end9").onclick=endFilm9;
function endFilm9(){
 if(!film9)return;
 units.forEach((u,i)=>[u.root,u.model,u.body].forEach((o,k)=>{
 let s=film9.saved[i]?.[k];if(!s||!o)return;o.position.copy(s[0]);o.rotation.copy(s[1]);o.visible=s[2]
 }));
 follow=film9.follow;film9=null;$("film9").hidden=true;$("ui").classList.remove("film9")
}
function rewind9(dt){
 if(!film9)return;
 let f=film9,first=history5[0],last=history5.at(-1);
 if(f.playing)f.t=Math.min(last.time,f.t+dt);
 if(f.t>=last.time){f.playing=false;$("play9").textContent="Oynat"}
 $("time9").value=1000*(f.t-first.time)/Math.max(.001,last.time-first.time);
 let j=history5.findIndex(a=>a.time>=f.t),b=history5[j]||last,a=history5[Math.max(j-1,0)],k=(f.t-a.time)/Math.max(.0001,b.time-a.time);
 let before=new Map(a.p.map(d=>[d[6],d])),after=new Map(b.p.map(d=>[d[6],d]));
 for(let u of units){
  let q=before.get(u.uid),r=after.get(u.uid)||q;
  if(!q||q[3]<=0){u.root.visible=false;if(u.model)u.model.visible=false;continue}
  let x=q[0]+k*(r[0]-q[0]),z=q[1]+k*(r[1]-q[1]),y=ground(x,z),yaw=q[5]+k*Math.atan2(Math.sin(r[5]-q[5]),Math.cos(r[5]-q[5]));
  u.root.position.set(x,u.heli?0:y+.026,z);u.body.rotation.y=yaw;
  if(u.heli)u.body.position.y=q[7];
  u.root.visible=Math.hypot(x-focus.x,z-focus.z)<155;
  if(u.model){u.model.visible=u.root.visible;u.model.position.set(x,y+.02,z);u.model.rotation.y=yaw}
 }
}
function formation9(h){
 const key="formation9", fields=teamFields.flatMap(f=>Array.from(f.querySelectorAll("input,select"))).filter(e=>e.id);
 btn6(h,null,"Ordu düzenini kaydet",()=>{
   try{localStorage.setItem(key,JSON.stringify(config6([...fields.map(e=>e.id),"country80","country81","era8","mix8"])));note.textContent="Ordu düzeni kaydedildi."}catch{note.textContent="Tarayıcı kayıt izni vermedi."}
 });
 btn6(h,null,"Ordu düzenini getir",()=>{
   let save=read6(key);if(!save){note.textContent="Henüz düzen kaydetmedin.";return}
   for(let e of [...fields,$("country80"),$("country81"),$("era8"),$("mix8")])if(e.id in save)e[e.type==="checkbox"?"checked":"value"]=save[e.id];
   note.textContent="Kayıtlı ordu düzeni uygulandı.";preview6()
 });
 let note=el6("p",null,h,"Ülkeler ve birlik sayıları bu tarayıcıda saklanır.")
}
let blur9=setting("tilt9","Maket odağı",{type:"range",min:0,max:6,value:0});
$("photo6").append(blur9.parentNode);
let mask9=el6("div","mask9",document.body);
blur9.oninput=()=>mask9.style.backdropFilter="blur("+num6("tilt9")+"px)";
function tiltPhoto9(c,b){
 if(!num6("tilt9"))return;
 let o=document.createElement("canvas");o.width=c.width;o.height=c.height;
 let ctx=o.getContext("2d");ctx.filter="blur("+num6("tilt9")*c.width/innerWidth+"px)";ctx.drawImage(c,0,0);
 let m=ctx.createLinearGradient(0,0,0,c.height);for(let t of [0,.36,.64,1])m.addColorStop(t,t===0||t===1?"black":"transparent");
 ctx.globalCompositeOperation="destination-in";ctx.fillStyle=m;ctx.fillRect(0,0,c.width,c.height);b.filter="none";b.drawImage(o,0,0)
}
function trim9(u){
 if(!u.car)return;
 let b=u.body;
 for(let side of [-1,1]){
   let z=u.tank?-3.08:-2.93;
   part(b,side*.89,1.08,z,.26,.12,.09,0xa33222);
   part(b,side*.89,.96,z,.26,.08,.09,0xd38a35);
   if(u.kind===2||u.kind===6){
    part(b,side*1.31,1.96,1.69,.39,.043,.07,0x222622);
    part(b,side*1.52,1.96,1.69,.13,.32,.16,0x585e55,5);
   }
 }
 if(!u.tank)return;
 let t=u.turret||b,name=u.model8||"";
 let color=nations8[u.origin8]?.color||u.c;
 let len=1.45+(name.length%5)*.13;
 for(let side of [-1,1]){
   part(t,side*.91,1.04,-1.23,.035,len,.035,0x1d231f).rotation.z=-side*.065;
   part(t,side*1.16,.15,-1.23,.38,.38,.8,color,5);
 }
 for(let j=-3;j<=3;j++)part(b,j*.195,1.44,-2.39,.123,.076,.83,0x202623);
}
