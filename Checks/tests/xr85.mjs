import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {WorldSpace,WORLD_ZONES,WORLD_ACTIONS} from '../world-space.js';
import {SpatialStudio} from '../spatial-studio.js';
import {CricketMatch} from '../cricket.js';
import {ImmersiveGames} from '../immersive-games.js';
import {jarvisCommand} from '../voice.js';
const values=new Map(),storage={getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)};
globalThis.localStorage=storage;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(66,1,16,110000);
const space=new WorldSpace(T,scene,{document:null,storage,loadTextures:false});
assert.equal(space.zones.size,0);space.show(true);assert.equal(space.zones.size,1);
const seen=new Set();
for(const zone of WORLD_ZONES){
 assert.equal(space.go(zone),true);
 assert.equal([...space.zones.values()].filter(x=>x.visible).length,1);
 assert.ok(space.targets.length>=3);
 for(const o of space.targets){assert.ok(WORLD_ACTIONS[o.userData.worldAction]);seen.add(o.userData.worldAction)}
 space.update(.05);}
assert.ok(seen.size>=24);assert.equal(space.go('not-a-zone'),false);space.go('loft');camera.updateMatrixWorld(true);
assert.equal(space.hit(400,400,800,800,camera).object.userData.worldAction,'observatory');
space.setYaw(.4);camera.rotation.y=.4;camera.updateMatrixWorld(true);
assert.equal(space.hit(400,400,800,800,camera).object.userData.worldAction,'observatory');
space.show(false);assert.equal(space.hit(400,400,800,800,camera),null);
console.log('PASS XR8.5: four lazy-built exclusive 3D rooms, actual doorway ray intersections, rotation and hidden targets');
space.show(true);space.go('reef');space.interact('fish');assert.ok(space.feedUntil>space.time);space.interact('lamp');space.interact('planet');space.setQuality('performance');space.update(.016);
const saved=new WorldSpace(T,new T.Scene(),{document:null,storage,loadTextures:false});saved.show(true);assert.equal(saved.zone,'reef');assert.equal(saved.lightIndex,1);assert.equal(saved.planetIndex,1);
console.log('PASS XR8.5: aquarium, lighting, celestial interaction and persisted zone/profile');
const game=new ImmersiveGames(T,new T.Scene(),camera,()=>{});game.start('cricket2');const c=game.cricket;
assert.ok(c.togglePractice());c.delivery();c.ball.position.set(0,-650,-1800);assert.ok(c.action(0,true));for(let i=0;i<75;i++)c.update(.03,0,true,null);assert.equal(c.match.balls,0);assert.ok(c.lastBall.length);assert.ok(c.replay());for(let i=0;i<125;i++)c.update(.03,0,true,null);assert.equal(c.match.balls,0);assert.ok(c.togglePractice());
for(let i=0;i<12;i++)c.match.record(4);c.update(.03,0,true,null);assert.equal(c.phase,'bowlReady');c.cycleStyle();c.cycleDifficulty();assert.equal(c.styleName,'Swing');assert.equal(c.difficultyName,'Pro');assert.ok(c.action(0,true));
for(let i=0;i<160;i++)c.update(.03,0,true,null);assert.equal(c.match.chaseBalls,1);assert.ok(c.lastBall.length);assert.equal(c.phase,'bowlReady');
for(let i=0;i<11&&!c.match.done;i++){assert.ok(c.action(0,true));for(let j=0;j<160;j++)c.update(.03,0,true,null)}
assert.ok(c.match.done);assert.equal(c.match.chaseBalls,12);game.clear();
const m=new CricketMatch(2,()=>.99);for(let i=0;i<12;i++)m.record(1);m.chase({runs:0,wicket:true});assert.equal(m.chaseWickets,1);assert.equal(m.opponent,0);
console.log('PASS XR8.5: practice, replay without scoring twice, style/difficulty, playable bowling innings and match completion');
const studio=new SpatialStudio(T,new T.Scene(),camera,()=>{});studio.start('music');assert.equal(studio.pickTargets.length,8);assert.ok(studio.interact('note:3'));assert.equal(studio.sequence[0],3);studio.clear();studio.start('creator');studio.control('add');assert.ok(studio.interact('item:0'));assert.equal(studio.items[0].angle,Math.PI/4);studio.clear();studio.start('cyber');assert.ok(studio.interact('block'));assert.equal(studio.blocked,true);studio.clear();
console.log('PASS XR8.5: direct 3D piano keys, creator object rotation and defensive network interaction');
assert.deepEqual(jarvisCommand('Hey Jarvis enter ocean gallery'),{command:'sanctuary',query:'reef',awakeUntil:0});
assert.equal(jarvisCommand('Hey Jarvis feed fish').query,'fish');
assert.equal(jarvisCommand('Hey Jarvis search everything').command,'worldSearch');
console.log('PASS XR8.5: sanctuary navigation, contextual world voice actions and search routing');
