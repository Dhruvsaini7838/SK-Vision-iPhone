// Original SK Championship. All measurements use the workspace's millimetre scale.
// A short seated wrist motion or explicit Action swings; never require a full physical swing.
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export class CricketMatch {
 constructor(overs=5, random=Math.random){this.overs=overs;this.random=random;this.reset()}
 reset(){this.innings=0;this.runs=0;this.wickets=0;this.balls=0;this.opponent=0;this.target=0;this.done=false;this.result='';this.log=[];this.last='Get ready';}
 record(runs,wicket=false){
  if(this.done||this.innings!==0)return;
  this.balls++;this.runs+=runs;this.wickets+=+wicket;
  this.last=wicket?'WICKET':runs===6?'SIX!':runs===4?'FOUR!':runs===0?'Dot ball':runs+' run'+(runs===1?'':'s');
  this.log.push(wicket?'W':String(runs));
  if(this.balls>=this.overs*6||this.wickets>=10){this.innings=1;this.target=this.runs+1;this.chaseBalls=0;this.chaseWickets=0;}
 }
 chase(outcome){if(this.innings!==1||this.done)return;this.chaseBalls++;const r=this.random();
  if(outcome&&typeof outcome==='object'){this.chaseWickets+=+!!outcome.wicket;this.opponent+=clamp(Math.round(outcome.runs||0),0,6);this.last=outcome.wicket?'WICKET!':outcome.runs===0?'Dot ball':outcome.runs+' conceded'}
  else if(r<.045)this.chaseWickets++;else this.opponent+=r<.25?0:r<.60?1:r<.77?2:r<.92?4:6;
  if(this.opponent>=this.target||this.chaseBalls>=this.overs*6||this.chaseWickets>=10){
   this.done=true;this.result=this.opponent>=this.target?'Opposition wins':this.opponent===this.runs?'Match tied':'SK XI wins by '+(this.runs-this.opponent)+' runs';
  }
 }
 get scorecard(){return this.innings===0?`SK XI ${this.runs}/${this.wickets} | ${Math.floor(this.balls/6)}.${this.balls%6}/${this.overs} overs`:`SK XI ${this.runs}/${this.wickets} | Rival ${this.opponent}/${this.chaseWickets} | ${Math.floor(this.chaseBalls/6)}.${this.chaseBalls%6}/${this.overs} | Target ${this.target}`;}
}
const seeded=()=>{let s=193801;return()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296};
export class CricketArena {
 constructor(g,overs){Object.assign(this,{g,T:g.T,root:g.root,match:new CricketMatch(overs),phase:'ready',t:0,next:1.6,swing:0,played:false,velocity:0,lastAim:null,chaseClock:0,style:0,difficulty:1,history:[],lastBall:[],replayAt:0,replayReturn:null,fielders:[],practice:false});this.build()}
 make(geo,mat,x=0,y=0,z=0,parent=this.root){const m=new this.T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
 mat(color,roughness=.75,metalness=0){return new this.T.MeshStandardMaterial({color,roughness,metalness})}
 mesh(geo,c,x,y,z,p){return this.make(geo,this.mat(c),x,y,z,p)}
 box(w,h,d,c,x,y,z,p){return this.mesh(new this.T.BoxGeometry(w,h,d),c,x,y,z,p)}
 createPlayer(color,x,z,scale=1){
  const T=this.T,p=new T.Group();p.position.set(x,-1325,z);p.scale.setScalar(scale);this.root.add(p);
  const skin=this.mat(0xc58a62,.65);const jersey=this.mat(color,.73);
  const piece=(geo,mat,px,py,pz)=>this.make(geo,mat,px,py,pz,p);
  piece(new T.CapsuleGeometry(220,480,6,12),jersey,0,1110,0);
  piece(new T.SphereGeometry(150,18,12),skin,0,1630,0);
  const hat=piece(new T.SphereGeometry(158,18,10,0,Math.PI*2,0,Math.PI*.53),jersey,0,1650,0);
  piece(new T.BoxGeometry(255,24,180),jersey,0,1664,109);
  const limbs=[];
  for(const s of [-1,1]){
   const leg=new T.Group();leg.position.set(s*108,805,0);p.add(leg);
   this.make(new T.CapsuleGeometry(85,540,5,10),this.mat(0xf0e9da),0,-300,0,leg);
   this.box(192,114,290,0x192334,0,-640,66,leg);
   const arm=new T.Group();arm.position.set(s*270,1350,0);p.add(arm);
   this.make(new T.CapsuleGeometry(80,370,5,10),jersey,0,-240,0,arm);this.make(new T.SphereGeometry(83,12,8),skin,0,-460,0,arm);
   limbs.push(arm);
  }p.userData.arms=limbs;return p;
 }
 build(){
  const T=this.T,r=seeded(),root=this.root;
  const field=new T.ShaderMaterial({vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
  varying vec3 p;float h(vec2 x){return fract(sin(dot(x,vec2(12.9898,78.233)))*43758.5453);}
  void main(){float stripe=step(.0,sin(p.y*.00094));float grain=h(floor(p.xy*.22));vec3 col=mix(vec3(.025,.17,.045),vec3(.072,.30,.09),stripe*.55+grain*.33);float d=length(vec2(p.x,p.y*.85));float rope=1.-smoothstep(35.,80.,abs(d-57500.));gl_FragColor=vec4(mix(col,vec3(.85,.9,.73),rope),1.);#include <colorspace_fragment>
  }`.replace(';#include',';\n#include')});
  const grass=this.make(new T.PlaneGeometry(129000,129000),field,0,-1330,-10000);grass.rotation.x=-Math.PI/2;
  const pitchMat=new T.ShaderMaterial({vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;void main(){float n=fract(sin(dot(floor(p*0.16),vec2(12.1,78.4)))*41583.);float marks=1.-smoothstep(22.,34.,min(abs(p.y-8200.),abs(p.y+8200.)));vec3 c=mix(vec3(.43,.27,.13),vec3(.82,.65,.40),n*.41+.40);gl_FragColor=vec4(mix(c,vec3(.95),marks),1.);
  #include <colorspace_fragment>
  }`});
  const pitch=this.make(new T.PlaneGeometry(3050,20120),pitchMat,0,-1318,-10600);pitch.rotation.x=-Math.PI/2;
  for(const z of [-2100,-19000])for(const x of [-115,0,115])this.box(40,710,40,0xe8d3aa,x,-965,z);
  for(const z of [-2100,-19000])this.box(288,30,38,0xc8a878,0,-595,z);
  // Ring stands rendered with batches. Crowd heads and coloured jerseys are instanced.
  const seats=new T.InstancedMesh(new T.BoxGeometry(330,550,420),this.mat(0xffffff,.9),3456);
  const heads=new T.InstancedMesh(new T.SphereGeometry(125,8,6),this.mat(0xffffff,.84),3456);
  const dummy=new T.Object3D(),color=new T.Color();let k=0;
  for(let row=0;row<9;row++)for(let i=0;i<384;i++){
   const a=i/384*Math.PI*2,rad=59100+row*850,px=Math.cos(a)*rad,pz=Math.sin(a)*rad-10000;
   dummy.position.set(px,-600+row*480,pz);dummy.rotation.set(0,-a+Math.PI*.5,0);dummy.updateMatrix();seats.setMatrixAt(k,dummy.matrix);
   color.setHSL(r(),.33+r()*.4,.25+r()*.4);seats.setColorAt(k,color);
   dummy.position.y+=340;dummy.updateMatrix();heads.setMatrixAt(k,dummy.matrix);color.setHSL(.065+r()*.055,.28+r()*.3,.32+r()*.35);heads.setColorAt(k,color);k++;
  }root.add(seats,heads);
  for(let i=0;i<48;i++){
   const a=i*Math.PI/24,rad=63300,x=Math.cos(a)*rad,z=Math.sin(a)*rad-10000;
   const tier=this.box(8400,9500,9000,0x193040,x,1450,z);tier.rotation.y=-a;
   const roof=this.box(10000,300,12000,0xb9cbd1,x,6600,z);roof.rotation.y=-a;
  }
  // Four floodlight gantries and radial perimeter advertising (original SK branding colours).
  for(const a of [.65,2.5,3.8,5.5]){
   const x=Math.cos(a)*57000,z=Math.sin(a)*57000-10000;
   this.box(430,11500,430,0xa5afbc,x,4600,z);
   const g=new T.Group();g.position.set(x,10500,z);g.rotation.y=-a+Math.PI/2;root.add(g);
   this.box(5100,2300,400,0x354252,0,0,0,g);
   const em=new T.MeshBasicMaterial({color:0xfff6dc});
   for(let i=0;i<10;i++)for(let j=0;j<4;j++)this.make(new T.BoxGeometry(420,420,150),em,(i-4.5)*490,(j-1.5)*520,270,g);
  }
  const sky=this.make(new T.SphereGeometry(98000,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.87,.48,.25),vec3(.035,.11,.25),smoothstep(-.06,.66,y));gl_FragColor=vec4(c,1.);#include <colorspace_fragment>
  }`.replace(';#include',';\n#include') }),0,0,-10000);
  this.bowler=this.createPlayer(0x124f7b,0,-17800);this.keeper=this.createPlayer(0x1d3667,0,550);
  for(let i=0;i<9;i++){const a=(i+.4)*Math.PI*2/9,rd=12000+(i%3)*7000;this.fielders.push(this.createPlayer(0x124f7b,Math.sin(a)*rd,-8500-Math.cos(a)*rd,.95))}
  this.rival=this.createPlayer(0xcaa26b,340,-19000);this.rival.rotation.y=Math.PI;this.rival.visible=false;this.fielders.forEach(f=>{f.userData.home=f.position.clone()});
  this.ball=this.mesh(new T.SphereGeometry(74,22,16),0xc02731,0,-125,-17000);
  const seam=this.make(new T.TorusGeometry(74,3.7,6,36),this.mat(0xffe4be),0,0,0,this.ball);seam.rotation.x=Math.PI/2;
  this.shadow=this.make(new T.CircleGeometry(98,20),new T.MeshBasicMaterial({color:0x141b12,transparent:true,opacity:.32}),0,-1310,-2000);this.shadow.rotation.x=-Math.PI/2;
  this.bat=new T.Group();this.bat.position.set(420,-300,-900);root.add(this.bat);
  this.box(126,820,95,0xe3b86a,0,-250,0,this.bat);this.box(138,750,19,0xfadba0,0,-240,54,this.bat);
  this.make(new T.CylinderGeometry(34,28,410,14),this.mat(0x26364b,.6),0,355,0,this.bat);
  for(let i=0;i<8;i++){this.make(new T.TorusGeometry(34,5,5,12),this.mat(0x697989),0,185+i*43,0,this.bat).rotation.x=Math.PI/2}
  const target=this.make(new T.RingGeometry(130,154,40),new T.MeshBasicMaterial({color:0x6bfbd1,side:T.DoubleSide}),0,-650,-1800);this.target=target;
 }
 delivery(){
  this.phase='bowling';this.t=0;this.history=[];this.played=false;this.swing=0;this.lane=(Math.random()-.5)*670;this.ball.position.set(this.lane*.25,160,-17500);this.ball.visible=true;
  this.styleIn=(this.match.balls%3);this.vx=this.lane/1.2;this.vy=-250;this.vz=(this.styleIn===2?10000:12300)+Math.random()*3200+(this.difficulty-1)*1600;this.bounced=false;this.target.material.color.set(0x6bfbd1);this.match.last='Watch the ball';
 }
 strike(aim,assist){
  if(this.phase!=='bowling'||this.played)return false;
  this.played=true;this.swing=.38;const z=this.ball.position.z,dx=Math.abs(this.ball.position.x-aim*850);
  const timing=Math.abs(z+1800);const d=[1.3,1,.74][this.difficulty];const ok=timing<(assist?4300:2100)*d&&dx<(assist?820:380)*d;
  if(!ok){this.match.last='Mistimed swing';return false}
  const quality=clamp(1-timing/4700-dx/1700,0,1);const runs=quality>.78?6:quality>.50?4:quality>.29?2:1;
  this.phase='flight';this.t=0;this.hitRuns=runs;this.vz=-9500-runs*1500;this.vy=1800+runs*520;this.vx=aim*3700;this.g.sound();this.target.material.color.set(0xffc778);return true;
 }
 get styleName(){return ['Pace','Swing','Spin'][this.style]}
 get difficultyName(){return ['Rookie','Club','Pro'][this.difficulty]}
 cycleStyle(){this.style=(this.style+1)%3}
 cycleDifficulty(){this.difficulty=(this.difficulty+1)%3}
 togglePractice(){if(this.match.innings!==0||!['ready','bowling'].includes(this.phase))return false;this.practice=!this.practice;return true}
 remember(){if(this.history.length<200)this.history.push(this.ball.position.toArray())}
 finishDelivery(){this.lastBall=this.history.slice();this.history=[];this.phase='ready';this.t=0;this.next=1.25;this.shadow.visible=false}
 replay(){if(!this.lastBall.length||!['ready','bowlReady','finished'].includes(this.phase))return false;this.replayReturn=this.phase;this.replayAt=0;this.phase='replay';this.ball.visible=true;return true}
 throwBall(aim,assist){
  if(this.phase!=='bowlReady')return false;
  this.history=[];this.t=0;this.phase='bowlFlight';this.ball.visible=true;this.ball.position.set(aim*350,-320,-1300);this.vz=-[14800,13300,10800][this.style];this.vy=1350;this.vx=aim*380;this.bounced=false;
  // A moving timing marker rewards a deliberate release and a straight line toward the stumps.
  const quality=clamp(1-Math.abs(aim)*.65-Math.abs(this.releaseMeter-.75)*.9+(assist?.13:0),0,1);const r=Math.random(),d=this.difficulty*.06;
  this.bowlOutcome=quality>.73&&r<.31-d?{runs:0,wicket:true}:{runs:r<quality*.49-d?0:r<.65?1:r<.82?2:r<.96?4:6,wicket:false};
  this.g.sound();return true
 }
 action(aim,assist){return this.match.innings===1?this.throwBall(aim,assist):this.strike(aim,assist)}
 update(dt,aim,assist,pointer){
  this.t+=dt;this.swing=Math.max(0,this.swing-dt);
  this.bat.position.x=420+aim*560;this.bat.rotation.z=-.32+Math.sin(this.swing/.38*Math.PI)*1.6;this.bat.rotation.x=-.22;
  // A deliberate small lateral wrist sweep, only near the hitting zone.
  if(pointer&&Number.isFinite(pointer.x)&&this.lastAim!=null&&this.phase==='bowling'&&this.ball.position.z>-4500&&this.ball.position.z<-700){
    const rate=Math.abs(pointer.x-this.lastAim)/Math.max(dt,.012);if(rate>.95&&rate<16)this.strike(aim,assist);
  }
  this.lastAim=pointer?.x??null;
  this.target.position.x=aim*850;
  if(this.phase==='replay'){this.replayAt+=dt*30;const f=Math.min(this.lastBall.length-1,Math.floor(this.replayAt));this.ball.position.fromArray(this.lastBall[f]);if(f>=this.lastBall.length-1){this.phase=this.replayReturn;this.t=0;this.ball.visible=false}return}
  if(this.match.done){this.phase='finished';return}
  if(this.match.innings===1){
    this.bat.visible=false;this.rival.visible=true;this.bowler.visible=false;
    if(!['bowlReady','bowlFlight','rivalHit'].includes(this.phase)){this.phase='bowlReady';this.t=0;this.releaseMeter=0;this.ball.visible=false;this.target.position.set(0,-650,-1800)}
    if(this.phase==='bowlReady'){
      this.releaseMeter=.5+.5*Math.sin(this.t*2.6);this.target.material.color.set(this.releaseMeter>.62&&this.releaseMeter<.9?0x70efb1:0xffbe73);this.target.position.x=aim*850;
      if(pointer&&this.lastBowlAim!=null){const v=Math.abs(pointer.x-this.lastBowlAim)/Math.max(dt,.012);if(v>1.15&&v<12)this.throwBall(aim,assist)}this.lastBowlAim=pointer?.x??null;return
    }
    const p=this.ball.position;p.x+=this.vx*dt;p.y+=this.vy*dt;p.z+=this.vz*dt;this.vy-=6500*dt;
    if(this.style===1)this.vx+=Math.sin(this.t*2)*170*dt;
    if(p.y<-1240){p.y=-1240;this.vy=Math.abs(this.vy)*.55;if(!this.bounced&&this.style===2)this.vx+=aim>=0?350:-350;this.bounced=true}
    this.remember();this.shadow.visible=true;this.shadow.position.set(p.x,-1310,p.z);
    if(this.phase==='bowlFlight'&&p.z<-18400){this.rival.userData.arms[1].rotation.x=-1.9;this.phase='rivalHit';this.t=0;this.vz=this.bowlOutcome.runs?12000:2500;this.vx=this.bowlOutcome.runs*(aim>=0?510:-510);this.vy=1200+this.bowlOutcome.runs*450}
    if(this.phase==='rivalHit'&&this.t>1.2){this.match.chase(this.bowlOutcome);this.lastBall=this.history.slice();this.history=[];this.phase='bowlReady';this.t=0;this.ball.visible=false;this.shadow.visible=false;this.rival.userData.arms[1].rotation.x=0;this.g.sound(!this.bowlOutcome.wicket)}
    return
  }
  if(this.phase==='ready'){this.ball.visible=false;if(this.t>this.next)this.delivery();return}
  const p=this.ball.position;if(this.phase==='bowling'&&this.styleIn===1)this.vx+=Math.sin(this.t*3)*280*dt;p.x+=this.vx*dt;p.y+=this.vy*dt;p.z+=this.vz*dt;this.vy-=8500*dt;this.ball.rotation.x+=dt*18;
  if(p.y<-1240){p.y=-1240;this.vy=Math.abs(this.vy)*.56;if(!this.bounced&&this.phase==='bowling'&&this.styleIn===2)this.vx+=this.lane>=0?380:-380;this.bounced=true;if(this.phase==='flight'){this.vz*=.89;this.vx*=.9}}
  this.remember();this.shadow.position.set(p.x,-1310,p.z);this.shadow.visible=this.ball.visible;
  for(const f of this.fielders){const home=f.userData.home;const dest=this.phase==='flight'?p:home;const dx=dest.x-f.position.x,dz=dest.z-f.position.z,dd=Math.hypot(dx,dz);if(dd>100){const step=Math.min(dd,dt*2800);f.position.x+=dx/dd*step;f.position.z+=dz/dd*step;f.rotation.y=Math.atan2(dx,dz);f.userData.arms[0].rotation.x=Math.sin(this.t*10)*.6;f.userData.arms[1].rotation.x=-f.userData.arms[0].rotation.x}}
  this.bowler.userData.arms[1].rotation.x=this.phase==='bowling'?-Math.max(0,1-this.t*2)*2.6:0;
  if(this.phase==='bowling'&&p.z>-1450){const wicket=Math.abs(p.x)<220&&Math.random()<(this.played?.48:.65);if(!this.practice)this.match.record(0,wicket);else this.match.last=wicket?'Practice: wicket':'Practice: dot ball';this.finishDelivery();this.g.sound(false)}
  if(this.phase==='flight'&&this.t>1.65){if(!this.practice)this.match.record(this.hitRuns);else this.match.last='Practice: '+this.hitRuns+' runs';this.finishDelivery()}
 }
 get hint(){return this.phase==='replay'?'Last delivery replay':this.match.done?this.match.result:this.match.innings===1?(this.phase==='bowlReady'?'BOWL · '+this.styleName+' · '+Math.round((this.releaseMeter||0)*100)+'% release · aim then Action':this.phase==='rivalHit'?'Opponent plays the ball':'Delivery travelling'):this.phase==='bowling'?(this.ball.position.z>-4900?'SWING NOW · short wrist movement / Action':['Track the pace delivery','Watch for swing','Watch the spin delivery'][this.styleIn||0]):this.phase==='flight'?'Ball in play':this.match.last+' · next delivery soon'}
}
