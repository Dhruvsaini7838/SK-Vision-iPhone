// High-detail original mobile 3D interiors. Coordinates follow WorldSpace's millimetre scale.
export const INFINITY_ZONES=['apartment','district','workstation','cabin','theatre'];
export const INFINITY_ACTIONS={
 apartment:'Personal apartment',district:'Infinity plaza',workstation:'Spatial desktop',cabin:'First-class cabin',theatre:'Infinity theatre',
 browserPro:'Open Browser Pro',planner:'Open planner',tv:'Open media centre',sunlight:'Cycle daylight',fireplace:'Toggle fireplace',
 decor:'Change room fabric',deskLeft:'Browser desk',deskRight:'Notes desk',deskCenter:'Workspace layout',cabinView:'Change cabin view',
 theatrePlay:'Open cinema player',seatFront:'Front row seating',seatBack:'Back row seating'
};
function mat(w,name,color,roughness,metalness=0){
 const map=w.texture('./materials/'+name+'.jpg'),bump=w.texture('./materials/'+name+'-height.jpg');if(bump)bump.colorSpace=w.T.NoColorSpace;
 return w.material(map?0xffffff:color,{map,bumpMap:bump,bumpScale:name==='boucle'?2.5:name==='walnut'?1.2:.4,roughness,metalness})
}
function bevel(w,p,width,height,depth,r,m,x,y,z){
 const T=w.T,a=Math.max(2,Math.min(r,width/4,height/4)),s=new T.Shape(),X=width/2,Y=height/2;
 s.moveTo(-X+a,-Y);s.lineTo(X-a,-Y);s.quadraticCurveTo(X,-Y,X,-Y+a);s.lineTo(X,Y-a);s.quadraticCurveTo(X,Y,X-a,Y);s.lineTo(-X+a,Y);s.quadraticCurveTo(-X,Y,-X,Y-a);s.lineTo(-X,-Y+a);s.quadraticCurveTo(-X,-Y,-X+a,-Y);
 const geo=new T.ExtrudeGeometry(s,{depth:Math.max(1,depth-2*a),bevelEnabled:true,bevelThickness:a*.5,bevelSize:a*.42,bevelSegments:2,curveSegments:6,steps:1});geo.translate(0,0,-(depth-2*a)/2);
 return w.mesh(p,geo,m,x,y,z)
}
function clickable(w,p,id,x,y,z,width=1000,height=750,depth=250){return w.action(p,id,new w.T.BoxGeometry(width,height,depth),x,y,z)}
function lamp(w,p,x,z,m,b){
 const a=w.group(p,x,-1360,z);w.cyl(a,210,240,45,0,28,0,b);w.cyl(a,16,24,1390,0,740,0,b);
 const shade=w.mesh(a,new w.T.CylinderGeometry(210,380,380,32,1,true),m,0,1400,0);shade.material.side=w.T.DoubleSide;
 w.sphere(a,125,0,1390,0,w.basic(0xffe3b2));return a
}
function sofa(w,p,x,z,yaw,fabric,wood,accent){
 const a=w.group(p,x,-1370,z);a.rotation.y=yaw;
 bevel(w,a,3250,220,1130,60,wood,0,190,0);
 for(let i=-1;i<=1;i++){bevel(w,a,1010,250,950,75,fabric,i*1040,420,-10);const back=bevel(w,a,1015,680,230,63,fabric,i*1040,760,430);back.rotation.x=-.10}
 for(const x of [-1645,1645]){bevel(w,a,185,420,1200,65,fabric,x,460,0);w.box(a,110,150,100,x,80,-390,wood);w.box(a,110,150,100,x,80,390,wood)}
 for(const [x,c,angle] of [[-1040,accent,.22],[1220,fabric,-.24]]){let o=bevel(w,a,410,410,135,65,c,x,770,255);o.rotation.z=angle;o.rotation.x=-.09}
 return a
}
function plant(w,p,x,z,stone){
 const T=w.T,g=w.group(p,x,-1360,z),green=w.material(0x317553,{roughness:.94,side:T.DoubleSide});
 w.cyl(g,270,180,510,0,255,0,stone);w.cyl(g,250,250,16,0,516,0,w.material(0x503a28));
 for(let i=0;i<12;i++){const az=i*2.4,h=580+80*(i%5),r=190+(i%4)*88;
  const stem=w.cyl(g,9,13,h,Math.cos(az)*70,520+h/2,Math.sin(az)*70,w.material(0x3e5840),8);stem.rotation.z=.17*Math.sin(az);
  const leaf=w.mesh(g,new T.SphereGeometry(1,14,8),green,Math.cos(az)*r,520+h,Math.sin(az)*r);leaf.scale.set(95,300,14);leaf.rotation.set(.28,az,.6*Math.cos(az));
 }
}
function screen(w,p,x,y,z,id,title,width=2400,height=1370,yaw=0){
 const a=w.group(p,x,y,z);a.rotation.y=yaw;
 bevel(w,a,width+90,height+82,73,25,w.material(0x141e23,{metalness:.6,roughness:.29}),0,0,0);
 const T=w.T;const picture=w.texture('./scenes/shanghai_bund.jpg');w.mesh(a,new T.PlaneGeometry(width,height),w.basic(picture?0xffffff:0x142e3f,{map:picture}),0,0,43);
 w.plaque(a,title,0,-height/2-130,55,width*.8,220,'#bfe8ea');clickable(w,a,id,0,0,80,width,height,120);return a
}
export function buildInfinity(w,id){
 const T=w.T;const photo=id==='cabin'?'./scenes/alps_field.jpg':id==='apartment'?'./scenes/shanghai_bund.jpg':id==='workstation'?'./scenes/shudu_lake.jpg':id==='theatre'?'./scenes/qwantani_night.jpg':'./scenes/shanghai_bund.jpg';
 const {g,charcoal,glow}=w.archRoom(id,photo,id==='workstation'?'gallery':'loft');
 const marble=mat(w,'marble',0xc7c0a8,.27),walnut=mat(w,'walnut',0x795538,.65),fabric=mat(w,'boucle',0xc4bca9,.92),leather=mat(w,'leather',0x815339,.6),brass=mat(w,'brass',0xc2a16b,.33,.58),carpet=mat(w,'carpet',0x344855,.96);
 const dark=w.material(0x18232b,{roughness:.5,metalness:.4}),warm=w.basic(0xf9d5a0),aqua=w.basic(0x80d5d9);
 // High contrast architectural rhythm: inset material floor, wall panels, elegant indirect light coves.
 w.box(g,9800,18,9800,0,-1347,0,marble);
 for(const x of [-4900,4900]){w.box(g,100,4100,4900,x,650,-2750,walnut);for(let k=0;k<20;k++)w.box(g,180,3940,36,x*.985,680,-5060+k*235,brass);w.box(g,56,30,5000,x*.963,2420,-2780,warm)}
 for(const z of [-4700,4700]){w.box(g,9000,20,34,0,2360,z,warm)}
 const rug=w.box(g,4700,18,3200,0,-1325,1320,carpet);
 if(id==='apartment'){
  sofa(w,g,0,2450,0,fabric,walnut,leather);sofa(w,g,3000,250,-Math.PI/2,leather,walnut,fabric);plant(w,g,-4100,-1200,marble);plant(w,g,4100,1100,marble);
  lamp(w,g,-2500,2020,fabric,brass);lamp(w,g,3980,2190,fabric,brass);
  const table=w.group(g,0,-1360,450);bevel(w,table,1900,90,930,44,marble,0,510,0);for(const x of [-640,640])w.cyl(table,165,210,475,x,250,0,brass);
  const vase=w.cyl(table,130,220,340,-420,735,-110,w.material(0x96c5be,{roughness:.25,metalness:.2}));for(let i=0;i<4;i++){const stem=w.cyl(table,7,9,380,-430+i*28,1030,-110,w.material(0x476b46),6);stem.rotation.z=(i-1.5)*.16;w.sphere(table,43,-440+i*35,1215,-110,w.material(0xd6b8a0),12)}
  const book=w.box(table,430,45,290,445,580,20,walnut);book.rotation.y=.13;w.plaque(table,'Planner',445,665,138,470,120);clickable(w,table,'planner',445,690,0,560,320,380);
  w.box(g,4100,3000,120,0,460,-4980,walnut);for(let i=-7;i<=7;i++)w.box(g,27,2900,48,i*260,460,-4890,brass);
  screen(w,g,0,570,-4790,'tv','Media centre',3280,1640);
  // Fireplace with a real animated flame volume behind a dark frame.
  const hearth=w.group(g,0,-845,-4730);bevel(w,hearth,1970,435,180,28,dark,0,0,0);w.box(hearth,1710,270,30,0,0,105,w.basic(0x2d160d));
  const flames=[];for(let i=0;i<17;i++){const flame=w.mesh(hearth,new T.ConeGeometry(38+i%3*22,160+i%5*28,7),w.material(0xff9f36,{emissive:0xff6c14,emissiveIntensity:2.7,transparent:true,opacity:.9}),-780+i*96,-15,148);flames.push(flame)}
  const fireLight=new T.PointLight(0xff7133,16000,4000,1.1);fireLight.position.set(0,0,250);hearth.add(fireLight);
  w.anim.push([g,()=>{const on=w.fireOn!==false;fireLight.visible=on;fireLight.intensity=14000+Math.sin(w.time*7)*2400;flames.forEach((f,i)=>{f.visible=on;f.scale.y=.75+.48*Math.abs(Math.sin(w.time*(3+i*.1)+i));f.rotation.z=.18*Math.sin(w.time*4+i)})}]);
  clickable(w,hearth,'fireplace',0,0,185,1900,480,140);w.plaque(hearth,'Fireplace',0,-270,190,1000,155);
  w.portal(g,'district','Infinity plaza',-3350,-1700,.95,0x71d3d7);w.portal(g,'workstation','Workspace',3600,-1700,-.95,0xc0d3ff);w.portal(g,'theatre','Private theatre',-3700,400,1.6,0xffbb80);w.portal(g,'loft','Sanctuary',3700,300,-1.6,0xa1d9ce);
  const orb=w.sphere(g,180,-2030,-400,1600,w.material(0xc3aa7c,{metalness:.8,roughness:.17,emissive:0x633d11,emissiveIntensity:.3}));clickable(w,g,'sunlight',-2030,-400,1600,440,440,440);w.plaque(g,'Atmosphere',-2030,-90,1600,760,150);
  w.sphere(g,165,2030,-400,1600,leather);clickable(w,g,'decor',2030,-400,1600,440,440,440);w.plaque(g,'Decor',2030,-90,1600,760,150);
  const originalColor=leather.color.clone();w.anim.push([g,()=>{leather.color.copy(originalColor).multiplyScalar([1,.72,1.18][w.decorIndex||0])}]);
 } else if(id==='district'){
  // Skyline transit hub: glazed atrium, water court, planters and destination pavilions.
  w.box(g,6900,26,5300,0,-1315,350,walnut);
  const water=w.mesh(g,new T.PlaneGeometry(3100,3400,30,30),new T.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{time:{value:0}},vertexShader:'varying vec2 vUv;uniform float time;void main(){vUv=uv;vec3 p=position;p.z+=sin(p.x*.009+time*1.8)*8.+cos(p.y*.01-time)*6.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec2 vUv;uniform float time;void main(){float c=.5+.5*sin(vUv.x*60.+sin(vUv.y*21.+time)*2.+time);float d=.5+.5*sin(vUv.y*74.+time*1.1);gl_FragColor=vec4(mix(vec3(.02,.19,.25),vec3(.27,.72,.76),c*d*.61),.98);\n#include <colorspace_fragment>\n}'}),0,-1265,400);water.rotation.x=-Math.PI/2;w.anim.push([g,()=>water.material.uniforms.time.value=w.time]);
  for(const x of [-1650,1650]){w.box(g,150,120,3550,x,-1250,400,marble);w.box(g,55,16,3500,x,-1180,400,aqua)}
  for(const x of [-3600,3600])for(const z of [-3500,3500])plant(w,g,x,z,marble);
  w.portal(g,'apartment','Private residence',0,-4650,0,0xf7cd9a);w.portal(g,'workstation','Infinity desktop',-3350,-3300,.7,0xa2d7f5);w.portal(g,'theatre','Cinema',3350,-3300,-.7,0xd7abff);w.portal(g,'cabin','Travel terminal',-4700,500,Math.PI/2,0x8ae2d5);w.portal(g,'loft','Sanctuary',4700,500,-Math.PI/2,0xffce87);w.portal(g,'cricket','Sports arena',-2600,4500,2.5,0xa3edb0);w.portal(g,'reef','Ocean gallery',2600,4500,-2.5,0x97d7f8);
  w.plaque(g,'I N F I N I T Y   /   P L A Z A',0,2060,-4560,3400,260);
 } else if(id==='workstation'){
  w.box(g,6500,120,1840,0,-650,-2050,walnut);for(const x of [-2970,2970])w.box(g,160,670,1350,x,-1030,-2050,dark);
  screen(w,g,-1930,630,-2500,'deskLeft','Browser Pro',1600,950,.28);
  screen(w,g,0,830,-2610,'deskCenter','Workspace',2200,1200);
  screen(w,g,1930,630,-2500,'deskRight','Planner & notes',1600,950,-.28);
  // Desk keyboard built from individual keys and trackpad, not a flat texture.
  const kb=w.group(g,0,-540,-1460);bevel(w,kb,1040,40,440,15,dark,0,0,0);
  for(let r=0;r<4;r++)for(let c=0;c<12;c++)w.box(kb,71,16,62,(c-5.5)*80,28,(r-1.5)*82,w.material((c+r)%9===0?0x5e9d9c:0x657276,{roughness:.7}));
  bevel(w,g,320,35,240,9,brass,900,-525,-1450);clickable(w,g,'browserPro',0,-425,-1460,1120,170,500);
  sofa(w,g,0,2200,0,fabric,walnut,leather);plant(w,g,3800,-3000,marble);lamp(w,g,-3590,-1600,fabric,brass);
  w.portal(g,'apartment','Apartment',-4700,400,Math.PI/2,0xffbc85);w.portal(g,'district','Infinity plaza',4700,400,-Math.PI/2,0x9ce0d9);w.portal(g,'loft','Sanctuary',0,4750,Math.PI,0x9ad3eb);
 } else if(id==='cabin'){
  // Cabin shell, individual portholes and luggage bins, stitched seating and side console.
  for(const x of [-3290,3290]){w.box(g,350,3700,10400,x,430,0,leather);for(let k=-3;k<=3;k++){const z=k*1390,a=w.group(g,x*.944,680,z);a.rotation.y=x<0?Math.PI/2:-Math.PI/2;bevel(w,a,820,1110,110,185,marble,0,0,0);const sky=w.texture('./scenes/alps_field.jpg');w.mesh(a,new T.PlaneGeometry(660,900),w.basic(sky?0xffffff:0x79b7dc,{map:sky}),0,0,70);bevel(w,a,850,195,150,50,dark,0,-620,0)}w.box(g,670,700,10000,x*.87,2080,0,marble);w.box(g,420,32,9900,x*.82,1710,0,warm)}
  const seat=sofa(w,g,-1660,1500,.08,leather,walnut,fabric);seat.scale.set(.52,1,1.2);
  bevel(w,g,820,60,640,40,marble,1470,-670,200);w.cyl(g,90,140,660,1470,-1020,200,brass);
  screen(w,g,0,760,-3700,'tv','In-flight media',2410,1350);
  w.portal(g,'district','Return to terminal',0,4580,Math.PI,0xafddce);w.portal(g,'mountain','Alpine view',-2900,-3000,.7,0xc6ddff);w.portal(g,'beach','Coastal retreat',2900,-3000,-.7,0xffd29c);
  w.sphere(g,180,1750,-360,650,w.material(0xa6d4d7,{roughness:.12,metalness:.62}));clickable(w,g,'cabinView',1750,-360,650,450,450,450);w.plaque(g,'Window view',1750,-50,650,1000,155);
 } else if(id==='theatre'){
  // Dark textured acoustic room, fluted walls, velvet seats, rope lights and monumental screen.
  w.box(g,9600,38,9500,0,-1300,0,carpet);
  const black=w.material(0x08101a,{roughness:.9}),velvet=mat(w,'leather',0x4a1e28,.94);velvet.color.set(0x8a5463);
  w.box(g,10400,3900,160,0,520,-5200,black);
  for(const x of [-4900,4900]){w.box(g,180,3900,9800,x,530,0,black);for(let k=0;k<20;k++)w.box(g,150,3470,66,x*.975,550,-4700+k*490,velvet);w.box(g,33,30,9500,x*.95,1430,0,warm)}
  bevel(w,g,8400,3250,160,60,brass,0,640,-4920);w.box(g,8170,3030,45,0,640,-4780,w.basic(0x06090c));
  w.plaque(g,'Select to play',0,560,-4720,2800,350,'#f5dcc0');clickable(w,g,'theatrePlay',0,650,-4650,8100,3000,140);
  for(const z of [1750,3450])for(let i=-2;i<=2;i++){const a=w.group(g,i*1510,-1360+(z>3000?180:0),z);bevel(w,a,1290,145,1150,45,black,0,220,0);bevel(w,a,1060,250,920,65,velvet,0,435,-80);bevel(w,a,1060,870,310,85,velvet,0,980,390);for(const x of [-620,620]){bevel(w,a,160,270,910,45,velvet,x,610,-20);w.cyl(a,53,53,18,x,752,-305,brass)}}
  for(const x of [-4350,4350])for(let z=-3600;z<=4000;z+=450)w.box(g,180,23,65,x,-1260,z,warm);
  w.portal(g,'apartment','Apartment',-4100,4400,2.5,0xf3c49b);w.portal(g,'district','Infinity plaza',4100,4400,-2.5,0xc2dffb);w.portal(g,'seatFront','Front row',-4650,100,Math.PI/2,0xb4d9f5);w.portal(g,'seatBack','Back row',4650,100,-Math.PI/2,0xb4d9f5);
 }
 // A tiny light and environment palette interact with every scene; existing photo is still one resident panorama.
 g.userData.infinity=true;
}
