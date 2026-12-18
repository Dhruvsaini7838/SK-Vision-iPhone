import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {CricketMatch} from '../cricket.js';
import {ImmersiveGames,IMMERSIVE_GAMES} from '../immersive-games.js';
import {SpatialStudio,STUDIOS} from '../spatial-studio.js';
import {jarvisCommand} from '../voice.js';
globalThis.localStorage={values:new Map(),getItem(k){return this.values.get(k)||null},setItem(k,v){this.values.set(k,v)}};
const match=new CricketMatch(2,()=>.32);
for(let i=0;i<12;i++)match.record(4);
assert.equal(match.runs,48);assert.equal(match.innings,1);assert.equal(match.target,49);
for(let i=0;i<12;i++)match.chase();
assert.equal(match.done,true);assert.equal(match.result,'SK XI wins by 36 runs');
const m2=new CricketMatch(20,()=>.99);for(let i=0;i<10;i++)m2.record(0,true);assert.equal(m2.innings,1);m2.chase();assert.equal(m2.done,true);
console.log('PASS XR8: match overs, wickets, scoring, opposition chase, victory');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,10,110000);let status;
const game=new ImmersiveGames(T,scene,camera,(...a)=>status=a);
for(const id of ['cricket2','cricket5','cricket10','cricket20']){
 assert.ok(game.start(id));assert.ok(game.root.children.length>20);game.cricket.delivery();
 // Place ball explicitly in legal strike zone; test strike and score resolution.
 game.cricket.ball.position.set(0,-650,-1800);game.aim=0;game.action();
 assert.equal(game.cricket.phase,'flight');for(let i=0;i<70;i++)game.update(.03,{x:.5,y:.5});assert.ok(game.cricket.match.runs>0);assert.ok(status[1].includes('SK XI'));game.clear();assert.equal(scene.children.length,0)
}
for (const id of ['golf','snooker','flight']){
 assert.ok(game.start(id));assert.ok(game.precision);game.action();for(let i=0;i<180;i++)game.update(.04,{x:.5,y:.5});
 assert.ok(Number.isFinite(game.score));game.clear();assert.equal(scene.children.length,0)
}
console.log('PASS XR8: all four cricket formats, hitting and premium game lifecycle');
const app=new SpatialStudio(T,scene,camera,(...v)=>status=v);
for(const [id] of STUDIOS){assert.ok(app.start(id));assert.ok(app.root.children.length);app.update(.04);app.control('rotate');app.control('zoom');if(['anatomy','universe','museum','earth'].includes(id))for(let i=0;i<10;i++)app.control('next');if(id==='creator'||id==='room'){app.control('add');app.control('turn');app.control('save');app.control('remove');app.control('load');assert.equal(app.items.length,1)}if(id==='cyber'){app.control('incident');app.control('block');assert.ok(app.blocked)}app.clear();assert.equal(scene.children.length,0)}
console.log('PASS XR8: eight studios, model cycling, rotate, zoom, saved designs and defensive network simulation');
assert.equal(jarvisCommand('Hey Jarvis start five over cricket match').query,'cricket5');
assert.equal(jarvisCommand('Hey Jarvis open universe').command,'studioStart');
assert.equal(jarvisCommand('Hey Jarvis open cinema pro').command,'cinemaPro');
assert.equal(jarvisCommand('Hey Jarvis play flight simulator').query,'flight');
console.log('PASS XR8: voice routing for games and studios');

const {validSync}=await import('../watch-party.js');assert.ok(validSync({type:'sync',time:30,duration:120,paused:true}));assert.ok(!validSync({type:'sync',time:Infinity,duration:120,paused:true}));assert.ok(!validSync({type:'sync',time:-1,duration:120,paused:false}));console.log('PASS XR8: watch-party message validation');
