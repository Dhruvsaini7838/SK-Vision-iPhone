// Original seated precision games. Uses bounded ball dynamics and simplified
// aerodynamic controls; all game sessions are finite and replayable.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class PrecisionGame {
 constructor(g,id){Object.assign(this,{g,T:g.T,id,root:g.root,t:0,phase:'aim',done:false,score:0,shots:0,round:1,flightX:0,flightY:0,flightZ:0,gateIndex:0});this.objects=[];this.build()}
 mat(c,r=.54,m=.13){return new this.T.MeshStandardMaterial({color:c,roughness:r,metalness:m})}
 mesh(geo,c,x,y,z,r=.54,m=.13){const o=new this.T.Mesh(geo,this.mat(c,r,m));o.position.set(x,y,z);this.root.add(o);return o}
 box(w,h,d,c,x,y,z){return this.mesh(new this.T.BoxGeometry(w,h,d),c,x,y,z)}
 ball(r,c,x,y,z){return this.mesh(new this.T.SphereGeometry(r,28,18),c,x,y,z,.37)}
 ring(r,t,c,x,y,z){return this.mesh(new this.T.TorusGeometry(r,t,8,48),c,x,y,z,.28,.42)}
 build(){
  const T=this.T;
  if(this.id==='golf'){
    const grass=new T.ShaderMaterial({vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){float n=fract(sin(dot(floor(v.xy*.4),vec2(23.31,67.15)))*48791.);float strip=sin(v.y*.0017)*.5+.5;float green=exp(-length(vec2(v.x,v.y-5100.))*.00046);vec3 col=mix(vec3(.035,.15,.04),vec3(.17,.36,.075),strip*.20+n*.27+green*.3);gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    }`});
    const floor=new T.Mesh(new T.PlaneGeometry(30000,30000),grass);floor.rotation.x=-Math.PI/2;floor.position.set(0,-1350,-9000);this.root.add(floor);
    this.pin=this.mesh(new T.CylinderGeometry(17,17,1300,14),0xf1e8d2,0,-680,-10000);
    this.flag=this.box(570,300,40,0xde6546,278,-110,-10000);this.hole=this.mesh(new T.CircleGeometry(160,32),0x111b14,0,-1329,-10000);this.hole.rotation.x=-Math.PI/2;
    this.playerBall=this.ball(58,0xf8f4e4,0,-1290,-2200);this.marker=this.ring(190,17,0xf2d575,0,-1295,-4200);this.marker.rotation.x=Math.PI/2;
    this.ballStart=this.playerBall.position.clone();
    for(let i=0;i<5;i++){const a=this.mesh(new T.CircleGeometry(850+120*i,40),0xbda96b,(i%2?1:-1)*(1400+i*160),-1330,-5500-i*1100);a.rotation.x=-Math.PI/2;a.scale.set(1.5,.65,1)}
    this.club=this.box(120,900,75,0x9daab2,460,-620,-1100);
  }else if(this.id==='snooker'){
   this.box(3250,240,5600,0x4c241e,0,-1000,-3450);this.box(2950,36,5300,0x116b54,0,-850,-3450);
   for(const side of [-1,1]){this.box(180,130,5500,0x733b25,side*1530,-760,-3450);this.box(3100,130,180,0x733b25,0,-760,-3450+side*2680)}
   this.pockets=[];for(const x of [-1370,1370])for(const z of [-920,-3450,-5980]){const p=this.mesh(new T.CircleGeometry(155,24),0x061311,x,-822,z);p.rotation.x=-Math.PI/2;this.pockets.push(p.position.clone())}
   this.cue=this.ball(72,0xfdf9e8,0,-760,-1700);this.cue.userData.v=new T.Vector3();
   this.balls=[this.cue];for(let row=0;row<5;row++)for(let n=0;n<=row;n++){const o=this.ball(72,0xc72c42,(n-row*.5)*153,-760,-4180-row*134);o.userData.v=new T.Vector3();this.balls.push(o)}
   for(const [c,x,z] of [[0xedd141,-670,-2200],[0x2aab67,670,-2200],[0x87553a,0,-2200],[0x426fc8,0,-3450],[0xd98aa5,0,-3970],[0x23242b,0,-5700]]){const o=this.ball(72,c,x,-760,z);o.userData.v=new T.Vector3();this.balls.push(o)}
   this.stick=this.box(42,42,1500,0xa77a4c,0,-750,-700);
   this.marker=this.ring(160,14,0x69e4ce,0,-805,-2900);this.marker.rotation.x=Math.PI/2;
  }else{
   // A stationary cockpit eliminates camera roll; rings translate through the view.
   this.box(2250,150,1200,0x1e3346,0,-870,-1150);
   for(const s of [-1,1]){this.box(130,1300,130,0x39485a,s*1200,-150,-1600).rotation.z=s*.20;this.box(430,100,450,0x53677c,s*740,-740,-1130)}
   this.yoke=this.ring(270,34,0x293644,0,-510,-1150);this.yoke.scale.x=1.35;
   this.gates=[];for(let i=0;i<12;i++){const a=(i%3-1)*950,b=Math.sin(i*1.7)*500,z=-5500-i*2800;const gate=this.ring(850,34,0x58e6d2,a,b,z);gate.material.emissive.set(0x226f67);gate.material.emissiveIntensity=.7;this.gates.push({gate,x:a,y:b,z,passed:false})}
   for(let i=0;i<6;i++){const instrument=this.ring(85,11,0x68daab,(i-2.5)*270,-760,-950);instrument.material.emissive.set(0x2b6b4e)}
   this.speed=3000;
  }
 }
 target(){return this.phase==='aim'&&!this.done&&this.id!=='flight'?this.id:null}
 action(aim,ay,assist){
  if(this.done||this.phase!=='aim')return;
  if(this.id==='golf'){
   this.shots++;this.phase='rolling';this.t=0;
   const p=this.playerBall.position,dz=this.hole.position.z-p.z,dx=this.hole.position.x-p.x;
   const a=assist?aim*.55:aim;this.vx=dx*.65+a*1650;this.vz=dz*.63*(1+ay*.35);this.vy=1050+Math.abs(ay)*900;this.timer=0;
  }else if(this.id==='snooker'){
   this.shots++;this.phase='rolling';this.t=0;this.cue.userData.v.set(aim*1700,0,-(1800+ay*680));this.stick.visible=false;this.timer=0;
  }
 }
 update(dt,aim,ay,assist){
  if(this.done)return;this.t+=dt;
  if(this.id==='flight'){
   this.flightZ+=this.speed*dt;this.flightX+=(aim*2300-this.flightX)*Math.min(1,dt*2.5);this.flightY+=(ay*1350-this.flightY)*Math.min(1,dt*2.5);this.yoke.rotation.z=-aim*.8;
   for(const o of this.gates){o.gate.position.set(o.x-this.flightX,o.y-this.flightY,o.z+this.flightZ);if(!o.passed&&o.gate.position.z>-850){o.passed=true;o.gate.visible=false;if(Math.hypot(o.gate.position.x,o.gate.position.y)<(assist?1000:740)){this.score+=100;this.g.sound()}else this.g.sound(false);this.gateIndex++}}
   if(this.gateIndex===this.gates.length)this.done=true;return;
  }
  if(this.id==='golf'){
   if(this.phase==='aim'){this.marker.position.set(this.playerBall.position.x+aim*1000,-1328,this.playerBall.position.z-1800);this.club.rotation.z=-.25-aim*.7}
   else {
    this.timer+=dt;const p=this.playerBall.position;p.x+=this.vx*dt;p.y+=this.vy*dt;p.z+=this.vz*dt;this.vy-=4500*dt;
    if(p.y<-1290){p.y=-1290;this.vy=Math.max(0,-this.vy*.20);const f=Math.pow(.54,dt);this.vx*=f;this.vz*=f}
    const d=Math.hypot(p.x-this.hole.position.x,p.z-this.hole.position.z);
    if(d<(assist?400:160)&&p.y<-1120){this.score+=Math.max(10,100-this.shots*10);this.g.sound();this.round++;if(this.round>3){this.done=true;return}this.playerBall.position.copy(this.ballStart);this.playerBall.position.x=(this.round-2)*650;this.phase='aim'}
    else if(this.timer>3.6||Math.hypot(this.vx,this.vz)<110){this.phase='aim';p.x=clamp(p.x,-4500,4500);p.z=clamp(p.z,-13000,-1600);if(this.shots>=18)this.done=true;}
   }
   return;
  }
  if(this.phase==='aim'){this.marker.position.set(this.cue.position.x+aim*850,-805,this.cue.position.z-1400);this.stick.position.copy(this.cue.position).add(new this.T.Vector3(-aim*250,20,800));this.stick.rotation.y=aim*.6;return}
  this.timer+=dt;const active=this.balls.filter(b=>b.visible);
  for(const b of active){const v=b.userData.v;b.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.45,dt));
    if(this.pockets.some(p=>Math.hypot(b.position.x-p.x,b.position.z-p.z)<142)){
      if(b===this.cue){b.position.set(0,-760,-1700);v.set(0,0,0);this.score=Math.max(0,this.score-4)}else{b.visible=false;v.set(0,0,0);this.score+=b.material.color.r>b.material.color.g?1:3;this.g.sound()}continue
    }
    if(Math.abs(b.position.x)>1380){b.position.x=clamp(b.position.x,-1380,1380);v.x*=-.83}
    if(b.position.z>-900||b.position.z<-5990){b.position.z=clamp(b.position.z,-5990,-900);v.z*=-.83}
  }
  for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){const a=active[i],b=active[j],d=b.position.clone().sub(a.position),len=d.length();if(len>0&&len<144){d.divideScalar(len);const shift=(144-len)*.51;a.position.addScaledVector(d,-shift);b.position.addScaledVector(d,shift);const impact=a.userData.v.clone().sub(b.userData.v).dot(d);if(impact>0){a.userData.v.addScaledVector(d,-impact*.91);b.userData.v.addScaledVector(d,impact*.91)}}}
  if(this.timer>7||active.every(b=>b.userData.v.length()<45)){this.balls.forEach(b=>b.userData.v.set(0,0,0));this.phase='aim';this.stick.visible=true;if(this.shots>=20||this.balls.slice(1).every(b=>!b.visible))this.done=true}
 }
 get info(){return this.id==='flight'?`Rings ${this.gateIndex}/12 · Score ${this.score}`:this.id==='golf'?`Hole ${Math.min(3,this.round)}/3 · Strokes ${this.shots} · Score ${this.score}`:`Points ${this.score} · Shots ${this.shots}/20 · ${this.balls.slice(1).filter(b=>b.visible).length} balls left`}
 get hint(){return this.done?'Session complete · Restart for another round':this.id==='flight'?'Point or steer toward the next ring':this.phase==='aim'?'Aim, then use Action or hold the target':'Ball in motion'}
}
