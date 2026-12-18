import {INFINITY_ZONES,INFINITY_ACTIONS,buildInfinity} from './infinity-worlds.js';
// SK Vision Sanctuary: original, seated-scale interactive 3D architecture.
// All coordinates are millimetres, matching the spatial compositor.
export const WORLD_ZONES=['loft','observatory','reef','gallery',...INFINITY_ZONES];
export const WORLD_ACTIONS=Object.freeze({...INFINITY_ACTIONS,
 observatory:'Enter observatory',reef:'Enter ocean gallery',gallery:'Enter discovery wing',loft:'Return to sky lounge',
 cinema:'Private cinema',cricket:'Cricket stadium',flight:'Flight simulator',music:'Music studio',
 earth:'Earth explorer',universe:'Universe explorer',anatomy:'Anatomy lab',cyber:'Cyber defence lab',
 creator:'Creator studio',room:'Room designer',museum:'Museum collection',office:'Office workspace',
 lamp:'Change lighting',planet:'Change planet',fish:'Feed fish',notes:'Spatial journal',search:'Universal search',
 beach:'Beach retreat',mountain:'Alpine retreat',aurora:'Northern lights',passthrough:'Camera view',home:'Open menu'
});
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const seedRand=(seed=12345)=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
export class WorldSpace{
 constructor(T,scene,{document:doc=globalThis.document,storage=globalThis.localStorage,loadTextures=true}={}){
  Object.assign(this,{T,scene,doc,storage,loadTextures});this.root=new T.Group();this.root.name='SK Sanctuary';this.root.visible=false;scene.add(this.root);
  this.zones=new Map();this.actions=[];this.ray=new T.Raycaster();this.ndc=new T.Vector2();this.anim=[];this.time=0;this.zone='loft';this.lightIndex=0;this.planetIndex=0;this.feedUntil=0;this.fireOn=true;this.decorIndex=0;this.dayIndex=0;this.quality='auto';this.textures=new Map();this.random=seedRand();
  try{const saved=JSON.parse(storage?.getItem('skv-sanctuary')||'{}');this.zone=WORLD_ZONES.includes(saved.zone)?saved.zone:'loft';this.lightIndex=clamp(saved.lightIndex|0,0,2);this.planetIndex=clamp(saved.planetIndex|0,0,2);this.fireOn=saved.fireOn!==false;this.decorIndex=clamp(saved.decorIndex|0,0,2);this.dayIndex=clamp(saved.dayIndex|0,0,2)}catch{}
  this.palette=[0xffd5a0,0xaedaff,0xf3a2be];this.built=false;
 }
 persist(){try{this.storage?.setItem('skv-sanctuary',JSON.stringify({zone:this.zone,lightIndex:this.lightIndex,planetIndex:this.planetIndex,fireOn:this.fireOn,decorIndex:this.decorIndex,dayIndex:this.dayIndex}))}catch{}}
 material(color,opts={}){return new this.T.MeshStandardMaterial({color,roughness:.56,metalness:.05,...opts})}
 basic(color,opts={}){return new this.T.MeshBasicMaterial({color,...opts})}
 mesh(p,geo,mat,x=0,y=0,z=0){const m=new this.T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m}
 box(p,w,h,d,x,y,z,m){return this.mesh(p,new this.T.BoxGeometry(w,h,d),m,x,y,z)}
 sphere(p,r,x,y,z,m,n=32){return this.mesh(p,new this.T.SphereGeometry(r,n,16),m,x,y,z)}
 cyl(p,r1,r2,h,x,y,z,m,n=32){return this.mesh(p,new this.T.CylinderGeometry(r1,r2,h,n),m,x,y,z)}
 ring(p,r,t,x,y,z,m){return this.mesh(p,new this.T.TorusGeometry(r,t,8,64),m,x,y,z)}
 group(p,x=0,y=0,z=0){const g=new this.T.Group();g.position.set(x,y,z);p.add(g);return g}
 texture(url){if(!this.loadTextures||!this.doc)return null;if(!this.textures.has(url)){const t=new this.T.TextureLoader().load(url);t.colorSpace=this.T.SRGBColorSpace;t.minFilter=this.T.LinearMipmapLinearFilter;this.textures.set(url,t)}return this.textures.get(url)}
 grain(kind,base){if(!this.doc)return null;const c=this.doc.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');if(!ctx)return null;ctx.fillStyle=base;ctx.fillRect(0,0,256,256);const r=seedRand(37);
  for(let i=0;i<9000;i++){ctx.fillStyle=r()>.45?'rgba(255,255,255,.035)':'rgba(0,0,0,.045)';ctx.fillRect(r()*256,r()*256,kind==='wood'?12+r()*52:1+r()*4,kind==='wood'?1:1+r()*4)}
  if(kind==='wood'){for(let y=0;y<256;y+=32){ctx.fillStyle='#35271d80';ctx.fillRect(0,y,256,2)}}
  if(kind==='stone'){for(let j=0;j<8;j++){ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1+j%2;ctx.beginPath();for(let x=0;x<256;x+=3){const y=j*35+Math.sin(x*.027+j)*18+Math.sin(x*.1+j)*3;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}}
  const t=new this.T.CanvasTexture(c);t.colorSpace=this.T.SRGBColorSpace;t.wrapS=t.wrapT=this.T.RepeatWrapping;t.repeat.set(3,3);return t;
 }
 plaque(p,title,x,y,z,w=1000,h=230,color='#fff4df'){
  const T=this.T;if(!this.doc)return this.box(p,w,h,10,x,y,z,this.basic(0x273747));
  const c=this.doc.createElement('canvas');c.width=1024;c.height=256;const a=c.getContext('2d');a.clearRect(0,0,1024,256);a.fillStyle=color;a.textAlign='center';a.textBaseline='middle';a.font='600 68px system-ui,sans-serif';a.fillText(title,512,128,994);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return this.mesh(p,new T.PlaneGeometry(w,h),this.basic(0xffffff,{map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}),x,y,z);
 }
 action(p,id,geometry,x,y,z){const m=this.mesh(p,geometry,this.basic(0xffffff,{transparent:true,opacity:0,depthWrite:false,colorWrite:false,side:this.T.DoubleSide}),x,y,z);m.userData.worldAction=id;this.actions.push(m);return m}
 portal(p,id,title,x,z,yaw,color=0x8bd5ee){
  const T=this.T,g=this.group(p,x,-95,z);g.rotation.y=yaw;
  const metal=this.material(0x34383c,{metalness:.67,roughness:.31}),trim=this.basic(color),dark=this.material(0x17232e,{metalness:.38});
  // Rounded architectural doorway with a translucent animated aperture.
  this.box(g,1550,150,540,0,-1170,0,metal);this.box(g,1400,30,510,0,-1085,0,trim);
  for(const s of [-1,1]){this.box(g,115,1950,230,s*710,-105,0,metal);this.box(g,22,1860,244,s*643,-105,0,trim)}
  const arch=this.mesh(g,new T.TorusGeometry(710,58,10,48,Math.PI),metal,0,870,0);
  this.mesh(g,new T.TorusGeometry(643,13,8,48,Math.PI),trim,0,870,120);
  const aperture=this.mesh(g,new T.PlaneGeometry(1250,1840),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{time:{value:0},tint:{value:new T.Color(color)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float time;uniform vec3 tint;void main(){vec2 p=u-.5;float a=atan(p.y,p.x),r=length(p*vec2(1.3,1.));float s=sin(22.*r-2.*time+sin(a*5.+time)*1.1);float edge=smoothstep(.25,.7,r);gl_FragColor=vec4(tint*(.21+.25*s+.45*edge),.68);\n#include <colorspace_fragment>\n}'}),0,-105,0);
  this.anim.push([p,()=>aperture.material.uniforms.time.value=this.time]);
  this.box(g,1300,225,55,0,1240,72,dark);this.plaque(g,title,0,1240,105,1250,210);
  this.action(g,id,new T.BoxGeometry(1470,2470,290),0,30,0);
 }
 archRoom(id,photo,theme='loft'){
  const T=this.T,g=this.group(this.root);g.name=id;this.zones.set(id,g);g.visible=false;
  const isReef=theme==='reef',warm=theme==='loft'||theme==='gallery';
  const sky=this.texture(photo);const skyM=this.basic(isReef?0x126074:0x63758d,{side:T.BackSide,map:sky});if(sky)skyM.color.set(0xffffff);
  this.sphere(g,19000,0,0,0,skyM,48);g.userData.sky={mat:skyM,url:photo,fallback:isReef?0x126074:0x63758d};
  const walnut=this.material(0xffffff,{map:this.grain('wood',warm?'#79553d':'#435363'),roughness:.71});
  const stone=this.material(0xffffff,{map:this.grain('stone',warm?'#b1a393':'#5c7680'),roughness:.45,metalness:.16});
  const brass=this.material(0xb59b6a,{metalness:.7,roughness:.28}),charcoal=this.material(0x26303b,{metalness:.32,roughness:.47});
  const glow=this.basic(isReef?0x76d7ed:0xffe4b0);
  // Spacious real 3D volume with architectural beams, full-height panorama windows and layered floor.
  const floor=this.box(g,10900,120,11000,0,-1440,0,warm?walnut:stone);
  this.box(g,9300,24,9250,0,-1365,0,stone);
  this.box(g,11000,170,11000,0,2700,0,charcoal);
  for(const z of [-5200,0,5200]){
    for(const x of [-5200,5200]){this.box(g,175,4200,185,x,690,z,charcoal);this.box(g,31,3900,205,x,710,z,brass)}
    this.box(g,10550,160,200,0,2540,z,charcoal);this.box(g,10100,18,46,0,2449,z,glow);
  }
  for(const x of [-5200,5200]){this.box(g,150,340,10500,x,-1210,0,charcoal);this.box(g,200,58,10500,x,-1010,0,brass);this.box(g,90,35,10600,x,-470,0,brass)}
  for(const z of [-5200,5200]){this.box(g,10500,285,130,0,-1210,z,charcoal);this.box(g,10500,40,175,0,-1046,z,brass)}
  const light=new T.PointLight(isReef?0x74ddff:0xffd5a0,1.4,9000,1.2);light.position.set(0,1800,600);g.add(light);g.userData.light=light;
  const lum=this.ring(g,1100,27,0,2440,-100,glow);lum.rotation.x=Math.PI/2;g.userData.lum=lum;
  // Foot-level inlaid path rather than a UI panel.
  for(let i=0;i<5;i++){const a=this.box(g,85,15,440,0,-1340,-600-i*520,glow);a.material=glow}
  return {g,walnut,stone,brass,charcoal,glow};
 }
 seat(p,x,z,yaw,fabric,frame){const g=this.group(p,x,-1375,z);g.rotation.y=yaw;this.box(g,1260,155,1000,0,170,0,frame);this.box(g,1190,230,930,0,360,0,fabric);this.box(g,1240,690,220,0,660,405,fabric);for(const s of [-1,1])this.box(g,145,350,900,s*615,465,0,fabric);for(const x of [-470,470])for(const z of [-350,350])this.box(g,75,180,75,x,90,z,frame)}
 pedestal(p,x,z,mat,trim){this.cyl(p,520,600,760,x,-995,z,mat);this.cyl(p,540,540,54,x,-594,z,trim);return this.group(p,x,-460,z)}
 buildLoft(){
  const {g,walnut,stone,brass,charcoal,glow}=this.archRoom('loft','./scenes/shanghai_bund.jpg');
  // Panoramic lounge, lit coffee table, curved furniture, life-sized entryways.
  const fabric=this.material(0x9b998d,{roughness:.96,map:this.grain('stone','#b3aaa0')});this.seat(g,-2420,1730,.45,fabric,charcoal);this.seat(g,2420,1730,-.45,fabric,charcoal);
  const rug=this.mesh(g,new this.T.CircleGeometry(1550,64),this.material(0x485a64,{roughness:1}),0,-1335,1650);rug.rotation.x=-Math.PI/2;this.cyl(g,760,760,100,0,-790,1650,stone);this.cyl(g,530,630,495,0,-1090,1650,charcoal);
  const orb=this.sphere(g,178,0,-510,1650,this.material(0xd4b784,{metalness:.82,roughness:.2,emissive:0x5d3c15,emissiveIntensity:.5}));this.action(g,'lamp',new this.T.SphereGeometry(245,16,12),0,-510,1650);this.plaque(g,'Atmosphere',0,-235,1650,840,160);
  this.portal(g,'observatory','Observatory',0,-4680,0,0x83c7ff);
  this.portal(g,'cinema','Private cinema',-3050,-3500,.68,0xffcc8b);
  this.portal(g,'gallery','Discovery wing',3050,-3500,-.68,0xa4dec4);
  this.portal(g,'reef','Ocean gallery',-4700,450,Math.PI/2,0x70dbed);
  this.portal(g,'cricket','Cricket arena',4700,450,-Math.PI/2,0x9ce799);
  this.portal(g,'office','Workspace',-2600,4600,2.6,0xc0c7ff);
  this.portal(g,'notes','Journal',2600,4600,-2.6,0xf0c7ac);
  this.portal(g,'district','Infinity plaza',0,4850,Math.PI,0x94e0d8);this.portal(g,'apartment','Private apartment',-4500,2700,2.05,0xf0d0a6);
  this.plaque(g,'S K   /   S A N C T U A R Y',0,2080,-4690,3400,290);
 }
 buildObservatory(){
  const T=this.T,{g,stone,brass,charcoal}=this.archRoom('observatory','./scenes/qwantani_night.jpg','station');
  const base=this.pedestal(g,0,-3600,charcoal,brass);
  const earth=this.sphere(base,790,0,1070,0,this.material(0x427bb1,{map:this.texture('./scenes/earth.jpg'),roughness:.83}));if(earth.material.map)earth.material.color.set(0xffffff);
  const saturn=this.sphere(base,710,0,1070,0,this.material(0xd5b184,{roughness:.8}));const satR=this.ring(base,1100,122,0,1070,0,this.material(0xcead79,{side:T.DoubleSide}));satR.scale.z=.12;satR.rotation.x=1.1;
  const mars=this.sphere(base,670,0,1070,0,this.material(0xb9653d,{map:this.grain('stone','#ac6646'),roughness:.92}));
  const halo=this.ring(base,1040,10,0,1070,0,this.basic(0x82b9eb));halo.rotation.x=.9;
  this.action(base,'planet',new T.SphereGeometry(1160,20,16),0,1070,0);this.plaque(base,'Select planet',0,2120,0,1400,250);
  this.anim.push([g,()=>{earth.rotation.y=this.time*.14;mars.rotation.y=this.time*.12;earth.visible=this.planetIndex===0;saturn.visible=satR.visible=this.planetIndex===1;mars.visible=this.planetIndex===2;halo.rotation.z=this.time*.14}]);
  this.portal(g,'earth','Earth explorer',-3650,-2600,.9,0x5bcbff);this.portal(g,'universe','Solar system',3650,-2600,-.9,0xb9aaff);this.portal(g,'flight','Flight deck',4700,220,-Math.PI/2,0xc7d7f9);this.portal(g,'loft','Sky lounge',-4700,220,Math.PI/2,0xffcb8c);this.portal(g,'aurora','Northern lights',0,4800,Math.PI,0x6ef2d5);
 }
 buildReef(){
  const T=this.T,{g,stone,brass,charcoal}=this.archRoom('reef','./scenes/salt_rock_beach_dusk.jpg','reef');
  // A cylindrical aquarium with glass wall, sand, coral, schools of animated fish.
  const tank=this.group(g,0,-100,-3500),glass=this.material(0x47c0cb,{transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,roughness:.14,metalness:.24});
  this.cyl(tank,1530,1630,220,0,-1160,0,charcoal,64);this.cyl(tank,1530,1530,95,0,-1010,0,this.material(0xd6c5a0),64);this.cyl(tank,1550,1550,2250,0,90,0,glass,64);this.cyl(tank,1590,1590,96,0,1260,0,brass,64);
  for(let i=0;i<14;i++){const a=i*2.4,r=340+(i%4)*260,x=Math.cos(a)*r,z=Math.sin(a)*r;const m=this.material([0xe18479,0x8cacb9,0xa891c4,0xbdb585][i%4],{roughness:.92});for(let j=0;j<3;j++){const c=this.cyl(tank,18,55,310+j*105,x+j*55,-810+j*65,z,m,7);c.rotation.z=(j-1)*.4}}
  for(let i=0;i<22;i++){const fish=this.group(tank),m=this.material([0xf5b653,0x68d6ec,0xf5dfc6,0xea8d91][i%4],{roughness:.32,metalness:.18});const body=this.sphere(fish,90,0,0,0,m,16);body.scale.set(1.7,.7,.48);const tail=this.mesh(fish,new T.ConeGeometry(78,150,4),m,-174,0,0);tail.rotation.z=-Math.PI/2;this.sphere(fish,12,104,18,35,this.basic(0x111820),8);this.sphere(fish,12,104,18,-35,this.basic(0x111820),8);
   this.anim.push([g,()=>{const a=this.time*(.3+(i%4)*.035)+i*2.4,r=this.feedUntil>this.time?530:980+(i%3)*95;fish.position.set(Math.cos(a)*r,-400+(i%6)*260+Math.sin(a*2)*65,Math.sin(a)*r);fish.rotation.y=-a-Math.PI/2;tail.rotation.y=Math.sin(this.time*8+i)*.35}]);}
  this.action(tank,'fish',new T.CylinderGeometry(1550,1550,2400,32),0,60,0);this.plaque(tank,'Feed the shoal',0,1600,100,1550,240,'#b8f7ff');
  this.portal(g,'loft','Sky lounge',-3800,-2500,.95,0xffc487);this.portal(g,'beach','Beach retreat',3800,-2500,-.95,0x8adbe6);this.portal(g,'mountain','Alpine retreat',0,4800,Math.PI,0xadf0ce);
 }
 buildGallery(){
  const T=this.T,{g,stone,brass,charcoal}=this.archRoom('gallery','./scenes/alps_field.jpg','gallery');
  const displays=[['anatomy','Anatomy',-2800,-2950,.55,0xf2a9ae],['cyber','Cyber lab',0,-3750,0,0x74ddc0],['museum','Museum',2800,-2950,-.55,0xf1c87d],['music','Music',-4700,350,Math.PI/2,0xb4a2f9],['creator','Creator',4700,350,-Math.PI/2,0x89c4f7],['room','Room design',-2700,4600,2.5,0xe6c29a],['search','Search',2700,4600,-2.5,0xa7f4d2],['loft','Sky lounge',0,4800,Math.PI,0xffc98d]];
  for(const [id,title,x,z,yaw,c] of displays){this.portal(g,id,title,x,z,yaw,c)}
  this.plaque(g,'D I S C O V E R Y   W I N G',0,2090,-4100,3100,280);
 }
 build(){if(this.built)return;this.built=true;this.go(this.zone)}
 releaseSky(g){const sky=g?.userData.sky;if(!sky||!sky.mat.map)return;sky.mat.map.dispose();this.textures.delete(sky.url);sky.mat.map=null;sky.mat.color.setHex(sky.fallback);sky.mat.needsUpdate=true}
 resumeSky(g){const sky=g?.userData.sky;if(!sky||sky.mat.map)return;const t=this.texture(sky.url);if(t){sky.mat.map=t;sky.mat.color.setHex(0xffffff);sky.mat.needsUpdate=true}}
 go(id){if(!WORLD_ZONES.includes(id))return false;if(id!==this.zone)this.releaseSky(this.zones.get(this.zone));this.zone=id;if(!this.zones.has(id)){const builder={loft:()=>this.buildLoft(),observatory:()=>this.buildObservatory(),reef:()=>this.buildReef(),gallery:()=>this.buildGallery()}[id];if(builder)builder();else buildInfinity(this,id)}for(const [key,g] of this.zones)g.visible=key===id;this.resumeSky(this.zones.get(id));const active=this.zones.get(id);if(active?.userData.infinity&&active.userData.sky?.mat.map)active.userData.sky.mat.color.setHex([0xffffff,0xffd4a5,0x8c99c8][this.dayIndex]);this.persist();return true}
 show(on){if(on){this.build();this.resumeSky(this.zones.get(this.zone));const active=this.zones.get(this.zone);if(active?.userData.infinity&&active.userData.sky?.mat.map)active.userData.sky.mat.color.setHex([0xffffff,0xffd4a5,0x8c99c8][this.dayIndex])}else this.releaseSky(this.zones.get(this.zone));this.root.visible=!!on}
 setYaw(yaw){this.root.rotation.y=yaw}
 setQuality(mode){this.quality=mode}
 get targets(){if(!this.root.visible)return [];const g=this.zones.get(this.zone);return this.actions.filter(a=>{for(let p=a;p;p=p.parent)if(p===g)return true;return false})}
 hit(x,y,w,h,camera){if(!this.root.visible)return null;this.root.updateMatrixWorld(true);this.ray.setFromCamera(this.ndc.set(2*x/w-1,1-2*y/h),camera);return this.ray.intersectObjects(this.targets,false)[0]||null}
 interact(id){if(WORLD_ZONES.includes(id)){this.go(id);return 'zone'}if(id==='lamp'){this.lightIndex=(this.lightIndex+1)%3;this.persist();return 'light'}if(id==='planet'){this.planetIndex=(this.planetIndex+1)%3;this.persist();return 'planet'}if(id==='fish'){this.feedUntil=this.time+8;return 'fish'}if(id==='fireplace'){this.fireOn=!this.fireOn;this.persist();return 'fire'}if(id==='decor'){this.decorIndex=(this.decorIndex+1)%3;this.persist();return 'decor'}if(id==='sunlight'||id==='cabinView'){this.dayIndex=(this.dayIndex+1)%3;const sky=this.zones.get(this.zone)?.userData.sky;if(sky){sky.mat.color.setHex([0xffffff,0xffd4a5,0x8c99c8][this.dayIndex])}this.persist();return 'daylight'}return null}
 async toggleAudio(){this.audioEnabled=!this.audioEnabled;if(!this.audioEnabled)return;try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)throw Error('Audio unavailable');this.audio??=new AC();await this.audio.resume()}catch{this.audioEnabled=false}}
 updateAudio(camera){if(!this.audioEnabled||!this.audio)return;const p=camera.position.clone().multiplyScalar(.001),f=new this.T.Vector3(0,0,-1).applyQuaternion(camera.quaternion),u=new this.T.Vector3(0,1,0).applyQuaternion(camera.quaternion),l=this.audio.listener;try{if(l.positionX){l.positionX.value=p.x;l.positionY.value=p.y;l.positionZ.value=p.z;l.forwardX.value=f.x;l.forwardY.value=f.y;l.forwardZ.value=f.z;l.upX.value=u.x;l.upY.value=u.y;l.upZ.value=u.z}else{l.setPosition(p.x,p.y,p.z);l.setOrientation(f.x,f.y,f.z,u.x,u.y,u.z)}}catch{}}
 cue(id,camera){if(!this.audioEnabled||!this.audio||this.audio.state!=='running')return;try{this.updateAudio(camera);const source=this.targets.find(o=>o.userData.worldAction===id),p=(source?source.getWorldPosition(new this.T.Vector3()):new this.T.Vector3(0,0,-1200).applyQuaternion(camera.quaternion).add(camera.position)).multiplyScalar(.001);const a=this.audio,t=a.currentTime,osc=a.createOscillator(),gain=a.createGain(),pan=a.createPanner();osc.type='sine';osc.frequency.setValueAtTime(id==='fish'?440:330,t);osc.frequency.exponentialRampToValueAtTime(id==='fish'?660:520,t+.24);pan.panningModel='HRTF';pan.distanceModel='inverse';pan.refDistance=1.5;pan.maxDistance=25;if(pan.positionX){pan.positionX.value=p.x;pan.positionY.value=p.y;pan.positionZ.value=p.z}else pan.setPosition(p.x,p.y,p.z);gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.16,t+.04);gain.gain.exponentialRampToValueAtTime(.0001,t+.38);osc.connect(gain);gain.connect(pan);pan.connect(a.destination);osc.start(t);osc.stop(t+.4);osc.onended=()=>{osc.disconnect();gain.disconnect();pan.disconnect()}}catch{}}
 update(dt){if(!this.root.visible)return;this.time+=Math.min(.1,dt);const g=this.zones.get(this.zone);if(!g)return;g.userData.light.color.setHex(this.palette[this.lightIndex]);g.userData.light.intensity=this.quality==='performance'?12000:22500;for(const [root,fn] of this.anim)if(root===g)fn()}
}
