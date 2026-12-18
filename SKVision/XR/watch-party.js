// Synchronizes independently obtained, authorised videos. Never streams, uploads,
// extracts or shares the video, file name, URL, account or credentials.
function randomCode(){const a=new Uint8Array(8);crypto.getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}
export function validSync(d){return d?.type==='sync'&&Number.isFinite(d.time)&&d.time>=0&&d.time<=86400&&typeof d.paused==='boolean'&&Number.isFinite(d.duration)&&d.duration>0&&d.duration<=86400}
export class WatchParty{
 constructor(video,notify){Object.assign(this,{video,notify,peer:null,conn:null,role:null,code:'',timer:null,last:null,generation:0})}
 close(message='Watch party closed'){this.generation++;clearInterval(this.timer);this.conn?.close();this.peer?.destroy();this.peer=this.conn=this.timer=null;this.role=null;this.code='';this.notify(message)}
 host(){
  this.close();if(!window.Peer)return this.notify('PeerJS unavailable');
  const code=randomCode(),gen=this.generation;this.code=code;this.role='host';
  const peer=this.peer=new Peer('skv-watch-'+code,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}});
  peer.on('open',()=>{if(this.generation===gen)this.notify('Room code '+code+' · share privately')});
  peer.on('connection',conn=>{
   if(this.generation!==gen||this.conn){conn.close();return}this.conn=conn;
   conn.on('open',()=>{if(this.generation!==gen)return;this.notify('Guest connected · start your authorised video');this.timer=setInterval(()=>this.send(),850);this.send()});
   conn.on('close',()=>{if(this.generation===gen){clearInterval(this.timer);this.conn=null;this.notify('Guest left · room '+code)}});
   conn.on('error',()=>{if(this.generation===gen){clearInterval(this.timer);this.conn=null;this.notify('Connection failed')}});
  });
  peer.on('error',e=>{if(this.generation===gen)this.notify('Room error · '+String(e.type).slice(0,60))});
 }
 join(code){
  code=String(code).trim().toLowerCase();if(!/^[0-9a-f]{16}$/.test(code))return this.notify('Enter the 16-character room code');
  this.close();if(!window.Peer)return this.notify('PeerJS unavailable');
  const gen=this.generation;this.code=code;this.role='guest';this.notify('Connecting · choose the same video locally');
  const peer=this.peer=new Peer({config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}});
  peer.on('open',()=>{if(this.generation!==gen)return;const c=this.conn=peer.connect('skv-watch-'+code,{reliable:true});
    c.on('open',()=>this.notify('Connected · choose the same video locally'));
    c.on('data',d=>{if(this.generation!==gen||!validSync(d))return;this.last=d;this.apply()});
    c.on('close',()=>{if(this.generation===gen)this.notify('Host left')});
  });
  peer.on('error',e=>{if(this.generation===gen)this.notify('Connection error · '+String(e.type).slice(0,60))});
 }
 send(){const v=this.video;if(this.role!=='host'||!this.conn?.open||!(v.duration>0&&Number.isFinite(v.duration)))return;const d={type:'sync',time:v.currentTime,duration:v.duration,paused:v.paused};if(validSync(d))this.conn.send(d)}
 apply(){const v=this.video,d=this.last;if(this.role!=='guest'||!d||!Number.isFinite(v.duration)||Math.abs(v.duration-d.duration)>2){this.notify('Choose the same version of the video locally');return}
  if(Math.abs(v.currentTime-d.time)>.75)v.currentTime=Math.min(v.duration,d.time);
  if(d.paused&&!v.paused)v.pause();else if(!d.paused&&v.paused)v.play().catch(()=>this.notify('Tap Play locally once to allow playback'));
 }
}
