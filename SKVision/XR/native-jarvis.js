import {jarvisCommand} from './voice.js';
// Portable UI state machine. Native code owns microphone, authorization and retry lifecycle.
export class NativeJarvisClient {
 constructor({post,dispatch,update,now=()=>Date.now(),schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id)}){Object.assign(this,{post,dispatch,update,now,schedule,cancel});this.enabled=false;this.listening=false;this.state='Microphone off';this.transcript='';this.awakeUntil=0;this.continuous=false;this.timer=null;this.failed=false;this.requestId=0}
 report(message){this.state=message;this.update(this.snapshot())}
 snapshot(){return {enabled:this.enabled,listening:this.listening,state:this.state,transcript:this.transcript,continuous:this.continuous}}
 start(language='en-GB',continuous=true){this.stop(false);this.requestId++;this.enabled=true;this.failed=false;this.continuous=continuous;this.transcript='';this.report('Requesting native microphone');if(!this.post('speechStart',{language,continuous,requestId:this.requestId})){this.enabled=false;this.report('Native bridge unavailable. Use typed commands.');return false}this.timer=this.schedule(()=>{if(this.enabled&&!this.listening){this.enabled=false;this.post('speechStop');this.report('No microphone response. Check speech and microphone permissions, then restart.')}},40000);return true}
 stop(notify=true){if(this.timer!==null)this.cancel(this.timer);this.timer=null;const was=this.enabled;this.enabled=this.listening=false;this.awakeUntil=0;if(was)this.post('speechStop');if(notify)this.report('Microphone off')}
 event(d){if(!d||typeof d!=='object'||(d.requestId!==undefined&&d.requestId!==this.requestId))return;
  if(d.error){this.failed=true;this.enabled=this.listening=false;if(this.timer!==null)this.cancel(this.timer);this.timer=null;this.report(String(d.error));return}
  if(d.stopped){this.enabled=this.listening=false;if(this.timer!==null)this.cancel(this.timer);this.timer=null;this.report(d.state||'Microphone off');return}
  if(!this.enabled)return;
  if(d.listening===true){this.listening=true;if(this.timer!==null)this.cancel(this.timer);this.timer=null}
  if(d.listening===false)this.listening=false;
  if(d.text)this.transcript=String(d.text).slice(0,300);
  if(d.final&&this.transcript){const raw=this.transcript;
   const parsed=jarvisCommand(raw,this.awakeUntil,this.now(),!this.continuous);this.awakeUntil=parsed.awakeUntil;
   if(parsed.command==='stop'){this.stop();return}
   if(this.continuous&&!parsed.command){this.report(this.awakeUntil?'Jarvis ready • say your command':'Wake phrase required • Hey Jarvis');return}
   try{const result=this.dispatch(raw,parsed);this.report(result===false?'Command not recognised • try Commands':'Command processed: '+raw)}catch(e){this.report('Command failed: '+e.message)}
   return;
  }
  this.report(d.state||this.state);
 }
}
