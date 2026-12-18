// Interactive, original educational and creative experiences. Assets use original meshes
// and the existing licensed Earth texture. Models are illustrative, not clinical scans.
export const STUDIOS=[
 ['universe','Universe Observatory','Solar system models, orbits and planet facts','station'],
 ['earth','Earth Explorer','Rotate Earth and highlight continental regions','station'],
 ['anatomy','Anatomy Studio','Illustrative organ models and labels','station'],
 ['museum','Time Gallery','Original reconstructions of historical objects','mountain'],
 ['room','Room Designer','Arrange a virtual room with furniture','station'],
 ['cyber','Cyber Defence Lab','Interactive simulated network incidents','station'],
 ['music','Music Workshop','Play original tones and build a sequence','station'],
 ['creator','Creator Workshop','Build and manipulate a sculpture','station']
];
const PLANETS=[['Mercury',0x9b9186,.38,'Smallest planet; a rocky, heavily cratered surface.'],['Venus',0xe2be80,.95,'Dense carbon dioxide atmosphere and bright clouds.'],['Earth',0x287cde,1,'Our ocean-bearing home planet.'],['Mars',0xb95935,.53,'Iron-rich dust gives Mars its reddish colour.'],['Jupiter',0xc5a67f,1.75,'Largest planet; bands of clouds and powerful storms.'],['Saturn',0xddc48d,1.55,'A gas giant surrounded by extensive icy rings.'],['Uranus',0x92dce0,1.12,'An ice giant with an unusually tilted rotation axis.'],['Neptune',0x517bc8,1.1,'A distant ice giant with extremely fast winds.']];
const catalog={
 anatomy:[['Heart','Pumps blood through pulmonary and systemic circulation.'],['Lungs','Exchange oxygen and carbon dioxide; the model is illustrative.'],['Brain','Coordinates perception, movement and many body functions.'],['Kidneys','Filter blood and regulate fluid balance.']],
 museum:[['Ancient amphora','Storage vessels transported food, oil and wine in the Mediterranean.'],['Sundial','A shadow indicates the Sun’s apparent movement.'],['Column capital','Classical architecture uses decorative capitals above columns.'],['Armillary sphere','Rings represent celestial coordinates.']],
 earth:[['Europe','Continental region · view rotates to approximately 15°E.'],['Asia','Continental region · view rotates to approximately 100°E.'],['Africa','Continental region · view rotates to approximately 20°E.'],['North America','Continental region · view rotates to approximately 100°W.'],['South America','Continental region · view rotates to approximately 60°W.'],['Oceania','Continental region · view rotates to approximately 145°E.']]
};
const palette=[0x54d5d2,0xffb75d,0x8399ff,0xeae2d4,0xf178a4,0x92cc79];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class SpatialStudio{
 constructor(T,scene,camera,notify){Object.assign(this,{T,scene,camera,notify});this.id=null;this.root=null;this.audio=null;this.sequence=[];this.t=0;}
 start(id){
  const app=STUDIOS.find(a=>a[0]===id);if(!app)return false;this.clear();this.id=id;this.app=app;this.index=0;this.angle=0;this.zoom=1;this.items=[];this.events=0;this.selectedIndex=-1;this.blocked=false;this.playing=false;this.sequence=[];this.root=new this.T.Group();this.scene.add(this.root);this.root.quaternion.copy(this.camera.quaternion);this.build();return true;
 }
 dispose(root){root?.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}})}
 clear(){if(this.root){this.scene.remove(this.root);this.dispose(this.root)}this.root=null;this.id=null;this.display=null;this.sequence=[];this.playing=false}
 mesh(geometry,color,x,y,z,parent=this.display,options={}){const m=new this.T.Mesh(geometry,new this.T.MeshStandardMaterial({color,roughness:.39,metalness:.15,...options}));m.position.set(x,y,z);parent.add(m);return m}
 sphere(r,color,x,y,z,p,opts){return this.mesh(new this.T.SphereGeometry(r,40,24),color,x,y,z,p,opts)}
 box(w,h,d,color,x,y,z,p,opts){return this.mesh(new this.T.BoxGeometry(w,h,d),color,x,y,z,p,opts)}
 cyl(a,b,h,color,x,y,z,p,opts){return this.mesh(new this.T.CylinderGeometry(a,b,h,40),color,x,y,z,p,opts)}
 ring(r,t,color,x,y,z,p){return this.mesh(new this.T.TorusGeometry(r,t,8,72),color,x,y,z,p,{emissive:color,emissiveIntensity:.22})}
 line(a,b,color,p=this.display){const o=new this.T.Line(new this.T.BufferGeometry().setFromPoints([new this.T.Vector3(...a),new this.T.Vector3(...b)]),new this.T.LineBasicMaterial({color}));p.add(o);return o}
 build(){
  if(this.display){this.root.remove(this.display);this.dispose(this.display)}
  this.display=new this.T.Group();this.display.position.set(0,0,-3300);this.root.add(this.display);this.t=0;
  const T=this.T,id=this.id;
  this.cyl(720,790,115,0x1e3443,0,-1050,0,this.display,{metalness:.8});let rim=this.ring(720,21,0x54dfda,0,-990,0);rim.rotation.x=Math.PI/2;
  const exhibitStart=this.display.children.length;
  const light=new T.PointLight(0xc2eaff,2.5,8000,1);light.position.set(-1100,1200,900);this.display.add(light);
  if(id==='universe'||id==='earth'){
   const d=id==='earth'?PLANETS[2]:PLANETS[this.index%PLANETS.length],radius=id==='earth'?690:Math.min(700,350+d[2]*165);
   this.planet=this.sphere(radius,d[1],0,0,0,this.display,{roughness:.86});
   if(d[0]==='Earth'&&typeof Image!=='undefined'){
    const material=this.planet.material;new T.TextureLoader().load('./scenes/earth.jpg',tex=>{if(material!==this.planet?.material||!this.root){tex.dispose();return}tex.colorSpace=T.SRGBColorSpace;material.map=tex;material.color.set(0xffffff);material.needsUpdate=true},undefined,()=>{});
   }
   if(d[0]==='Saturn'){for(let i=0;i<9;i++){const r=this.ring(radius*(1.38+i*.075),14,i%2?0xcab48b:0x887a61,0,0,0);r.rotation.x=1.12;r.rotation.y=.3}}
   else {for(let i=0;i<3;i++){const r=this.ring(radius*1.26,5,0x4b97b5,0,0,0);r.rotation.x=.8+i*.81;r.rotation.y=i*.78}}
   if(id==='earth')this.planet.rotation.y=-[15,100,20,-100,-60,145][this.index%6]*Math.PI/180;
  }else if(id==='anatomy'){
   const i=this.index%4;
   if(i===0){const a=this.sphere(390,0x9d243c,-175,190,0);a.scale.set(.9,1.1,.65);const b=this.sphere(390,0xb83c4d,150,150,0);b.scale.set(.85,1.1,.68);const lower=this.mesh(new T.ConeGeometry(435,820,48),0x9c2036,0,-240,10);lower.rotation.z=Math.PI;for(const [x,c]of [[-145,0xb84743],[120,0x426fa9]])this.cyl(84,96,400,c,x,530,-50)}
   else if(i===1){for(const s of [-1,1]){const p=this.sphere(405,0xcb7890,s*330,0,0);p.scale.set(.71,1.55,.56);const branch=this.cyl(45,66,410,0xf1c9a1,s*132,355,25);branch.rotation.z=s*.75}this.cyl(78,85,390,0xefcebb,0,650,0);for(let k=0;k<6;k++)this.ring(83,11,0xc69582,0,520+k*42,0).rotation.x=Math.PI/2}
   else if(i===2){for(let j=0;j<22;j++){const a=j*2.4,r=300+Math.sin(j*1.7)*75;const p=this.sphere(230, j%3===0?0xd29b8f:0xbb817e,Math.cos(a)*r,Math.sin(a)*r*.75,Math.sin(j)*200);p.scale.set(1,.8,.8)}this.cyl(100,135,260,0xc18d7b,0,-430,0)}
   else {for(const s of [-1,1]){const a=this.sphere(330,0x94455f,s*340,0,0);a.scale.set(.8,1.45,.78);this.cyl(42,55,520,0xc5957e,s*210,-460,30);this.cyl(62,64,330,s<0?0xa83d4c:0x437da8,s*140,260,0)}}
  }else if(id==='museum'){
   const i=this.index%4;
   if(i===0){this.mesh(new T.LatheGeometry([[0,-620],[165,-600],[300,-400],[375,-140],[310,180],[155,415],[165,480],[205,495]].map(([x,y])=>new T.Vector2(x,y)),64),0xb66843,0,0,0);for(let s of [-1,1]){const h=this.ring(170,38,0x98503b,s*250,260,0);h.scale.set(.7,1.4,1)}}
   if(i===1){this.cyl(580,610,100,0x8c9a9b,0,-360,0);for(let j=0;j<12;j++){const a=j*Math.PI/6;this.box(30,28,98,0xe6d5a7,Math.cos(a)*470,-295,Math.sin(a)*470)}const n=this.mesh(new T.ConeGeometry(100,640,3),0xc0a16d,0,0,0);n.rotation.y=.65}
   if(i===2){this.cyl(265,310,950,0xd9d0bc,0,-150,0);for(let j=0;j<16;j++){const a=j*Math.PI/8;this.cyl(25,25,870,0xbcb6a7,Math.cos(a)*260,-150,Math.sin(a)*260)}this.box(850,140,850,0xe8e0d0,0,400,0);this.cyl(330,420,170,0xcac3b3,0,260,0)}
   if(i===3){this.sphere(150,0xd8b25b,0,0,0);for(let j=0;j<4;j++){const a=this.ring(550,19,0xc89550,0,0,0);a.rotation.set(j*.74,j*1.1,.4)}}
  }else if(id==='room'||id==='creator'){
    if(id==='room'){
     this.box(1300,35,1300,0x9a7a58,0,-800,0);this.box(1300,900,35,0x607e87,0,-350,-635);this.box(35,900,1300,0x77949b,-635,-350,0);
     this.box(660,420,20,0x5bacc9,0,-290,-610,this.display);
    }
    this.items.forEach((item,j)=>{
     const pos=[(j%3-1)*340,-580+Math.floor(j/3)*115,((Math.floor(j/3)%3)-1)*260];
     const parent=new T.Group();parent.userData.studioAction='item:'+j;parent.position.set(...pos);parent.rotation.y=item.angle||0;this.display.add(parent);
     if(id==='room'){if(item.kind===0){this.box(300,80,170,palette[item.color],0,0,0,parent);this.box(300,170,35,palette[item.color],0,95,-75,parent);for(const x of [-130,130])this.box(34,100,170,0x695744,x,-74,0,parent)}else if(item.kind===1){this.box(295,42,185,0x977653,0,45,0,parent);for(const x of [-120,120])for(const z of [-65,65])this.box(27,130,27,0x414953,x,-40,z,parent)}else{this.cyl(65,70,115,0xa97d53,0,-30,0,parent);this.cyl(7,8,150,0x44714d,0,90,0,parent);for(let k=0;k<6;k++)this.sphere(55,0x57936e,Math.sin(k)*65,130+k*14,Math.cos(k)*60,parent)}}
     else{const geo=[new T.BoxGeometry(240,240,240),new T.SphereGeometry(145,30,18),new T.TorusKnotGeometry(95,34,64,12),new T.OctahedronGeometry(150)][item.kind];this.mesh(geo,palette[item.color],0,0,0,parent,{metalness:.57,roughness:.27})}
    })
  }else if(id==='cyber'){
   const pos=[[-680,250,0],[-430,-250,0],[0,100,0],[470,250,0],[680,-280,0],[0,-620,0]];
   this.nodes=pos.map(([x,y,z],i)=>this.mesh(new T.BoxGeometry(270,180,180),[0x5578cc,0x5578cc,this.blocked?0x35ce99:0xe3a158,0xa3d4ee,0xa3d4ee,0x526077][i],x,y,z));
   this.nodes.forEach((n,i)=>n.userData.studioAction=i===2?'block':'incident');
   this.links=[[0,2],[1,2],[2,3],[2,4],[2,5]];this.links.forEach(([a,b])=>this.line(pos[a],pos[b],0x83c8d3));
   this.packets=this.links.map(([a,b],i)=>this.sphere(38,i===0&&!this.blocked?0xff5473:0x5cf4d0,...pos[a]));
   this.positions=pos;
  }else if(id==='music'){
   this.keys=[];for(let i=0;i<8;i++){const key=this.box(132,110,490,0xf4eee0,(i-3.5)*143,-540,100);this.keys.push(key);key.userData.studioAction='note:'+i;if([0,1,3,4,5].includes(i))this.box(84,100,295,0x1b263b,(i-3)*143,-455,-15)}
   this.ring(535,12,0x58d5b5,0,180,0);
  }
  for(const n of this.display.children.slice(exhibitStart)){if(n.isMesh&&!n.userData.studioAction&&['earth','universe','anatomy','museum'].includes(id))n.userData.studioAction='rotate'}
  this.display.rotation.y=this.angle;this.display.scale.setScalar(this.zoom);this.report();
 }
 get pickTargets(){if(!this.display)return [];const found=[];this.display.traverse(o=>{if(o.userData.studioAction)found.push(o)});return found}
 hit(x,y,w,h){if(!this.root)return null;this.root.updateMatrixWorld(true);this.ray??=new this.T.Raycaster();this.ray.setFromCamera(new this.T.Vector2(2*x/w-1,1-2*y/h),this.camera);const h0=this.ray.intersectObjects(this.pickTargets,true).find(h=>h.object.visible);if(!h0)return null;let node=h0.object;while(node&&!node.userData.studioAction)node=node.parent;return node?.userData.studioAction||null}
 interact(action){if(!this.id)return false;if(action.startsWith('note:')){this.control('note',action.split(':')[1]);return true}if(action.startsWith('item:')){const i=Number(action.split(':')[1]);if(!this.items[i])return false;this.items[i].angle+=Math.PI/4;this.selectedIndex=i;this.build();return true}if(['rotate','incident','block'].includes(action)){this.control(action);return true}return false}
 report(){
  let label=this.app[1],detail=this.app[2];
  if(this.id==='universe'){const d=PLANETS[this.index%PLANETS.length];label=d[0];detail=d[3]}
  if(catalog[this.id]){const d=catalog[this.id][this.index%catalog[this.id].length];label=d[0];detail=d[1]}
  if(this.id==='room'||this.id==='creator')detail=this.items.length+' / 12 objects · Add, turn, remove or save';
  if(this.id==='cyber')detail=this.blocked?'Firewall rule active · suspicious traffic blocked':this.events+' simulated events · activate firewall to block suspicious packets';
  if(this.id==='music')detail=this.sequence.length+' notes recorded · play, clear or add notes';
  this.notify(label,detail,this.id);
 }
 control(action,value){
  if(!this.id)return;
  if(action==='rotate'){this.angle+=Math.PI/5;this.display.rotation.y=this.angle}
  if(action==='zoom'){this.zoom=this.zoom>=1.35?.75:this.zoom+.15;this.display.scale.setScalar(this.zoom)}
  if(action==='next'){this.index++;this.build()}
  if(action==='prev'){const n=this.id==='universe'?8:catalog[this.id]?.length||3;this.index=(this.index+n-1)%n;this.build()}
  if(action==='add'&&this.items.length<12){this.items.push({kind:this.index%(this.id==='room'?3:4),color:this.index%palette.length,angle:0});this.index++;this.build()}
  if(action==='remove'){this.items.pop();this.build()}
  if(action==='turn'&&this.items.length){this.items.at(-1).angle+=Math.PI/4;this.build()}
  if(action==='save'){try{localStorage.setItem('skv-studio-'+this.id,JSON.stringify(this.items))}catch{}}
  if(action==='load'){try{const items=JSON.parse(localStorage.getItem('skv-studio-'+this.id)||'[]');if(Array.isArray(items))this.items=items.slice(0,12).filter(x=>Number.isInteger(x.kind)&&Number.isInteger(x.color)&&x.kind>=0&&x.kind<(this.id==='room'?3:4)&&x.color>=0&&x.color<palette.length)}catch{}this.build()}
  if(action==='incident'){this.events++;this.blocked=false;this.build()}
  if(action==='block'){this.blocked=true;this.build()}
  if(action==='note'){this.playNote(+value);if(this.sequence.length<64)this.sequence.push(+value)}
  if(action==='play'){this.playing=true;this.playIndex=0;this.playAt=0}
  if(action==='clear'){this.sequence=[];this.playing=false}
  this.report();
 }
 playNote(i){if(!Number.isInteger(i)||i<0||i>7)return;try{this.audio??=new (window.AudioContext||window.webkitAudioContext)();this.audio.resume();const o=this.audio.createOscillator(),g=this.audio.createGain();o.type='triangle';o.frequency.value=[261.63,293.66,329.63,349.23,392,440,493.88,523.25][i];const now=this.audio.currentTime;g.gain.setValueAtTime(.16,now);g.gain.exponentialRampToValueAtTime(.001,now+.36);o.connect(g);g.connect(this.audio.destination);o.start(now);o.stop(now+.4);if(this.keys){this.keys.forEach((m,k)=>m.material.emissive.set(k===i?0x35d9cd:0x000000))}}catch{}}
 update(dt){
  if(!this.root)return;this.t+=dt;
  if(this.id==='universe'||this.id==='earth'){if(this.planet)this.planet.rotation.y+=dt*.18}
  if(this.id==='cyber'&&this.packets){this.links.forEach(([a,b],i)=>{const u=(this.t*.7+i*.24)%1,source=this.nodes[a].position,dest=this.nodes[b].position;this.packets[i].position.lerpVectors(source,dest,this.blocked&&i===0?Math.min(.5,u):u);this.packets[i].visible=!(this.blocked&&i===0&&u>.5)})}
  if(this.id==='music'&&this.playing){this.playAt-=dt;if(this.playAt<=0){if(this.playIndex>=this.sequence.length){this.playing=false;return}this.playNote(this.sequence[this.playIndex++]);this.playAt=.44}}
 }
}
