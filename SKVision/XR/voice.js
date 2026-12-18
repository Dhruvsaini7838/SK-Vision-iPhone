const normal=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N} .'/:?&=+-]/gu,' ').replace(/\s+/g,' ').trim();
const wakeRE=/^(?:(?:hey|hi|hello|okay|ok)\s+)?(?:jarvis|jarviss|jervis|jar vis)\b[,. ]*/;
const envNames={'alpine meadow':'mountain','shudu lake':'lake','table mountain':'summit','shanghai skyline':'city','salt rock beach':'beach','garden pond':'zen','cinema':'cinema','grand cinema':'cinema','space station':'station','space observatory':'station','mountain retreat':'mountain','mountain lodge':'mountain','underwater':'underwater','underwater retreat':'underwater','cyber city':'city','tropical paradise':'beach','beach':'beach','northern lights':'aurora','zen garden':'zen','moon base':'moon','starfield':'space','passthrough':'room'};
const gameNames={'golf':'golf','snooker':'snooker','flight simulator':'flight','flight academy':'flight','cricket':'cricket5','cricket championship':'cricket5','five over cricket match':'cricket5','two over cricket match':'cricket2','t10 cricket':'cricket10','t20 cricket':'cricket20','neon drift':'neon','racing':'neon','orbital explorer':'orbital','space game':'orbital','ocean quest':'ocean','rhythm arena':'rhythm','bowling':'bowling3d','bowling pro':'bowling3d','basketball':'hoop3d','hoop arena':'hoop3d','air hockey':'hockey3d','mystery escape':'mystery'};
export function jarvisCommand(transcript,awakeUntil=0,now=Date.now(),direct=false){
 const raw=String(transcript||'').trim(),words=normal(raw).replace(/[.!?]+$/,'');const wake=wakeRE.test(words);
 if(!direct&&!wake&&(!awakeUntil||now>awakeUntil))return {command:null,awakeUntil:0};
 const phrase=words.replace(wakeRE,'').replace(/^please\s+|\s+please$/g,'').trim();
 const request=phrase.replace(/ and (?:place|put|bring) (?:it |the (?:screen|window) )?(?:right )?in front of me$/,'');
 if(!request)return {command:null,awakeUntil:now+6500};
 const worlds={'enter sanctuary':'loft','open sanctuary':'loft','go to sky lounge':'loft','return to sky lounge':'loft','enter observatory':'observatory','go to observatory':'observatory','enter ocean gallery':'reef','go to ocean gallery':'reef','enter discovery wing':'gallery','go to discovery wing':'gallery','open apartment':'apartment','enter apartment':'apartment','go to apartment':'apartment','enter infinity city':'district','open infinity city':'district','enter flight cabin':'cabin','open private suite':'cabin','open spatial desk':'workstation','enter infinity theatre':'theatre'};
 if(worlds[request])return {command:'sanctuary',query:worlds[request],awakeUntil:0};
 const actions={'change atmosphere':'lamp','change planet':'planet','feed fish':'fish','open journal':'notes','open private cinema':'cinema','create my office':'office'};
 if(actions[request])return {command:'worldAction',query:actions[request],awakeUntil:0};
 if(/^ask (?:jarvis|ai) (.+)$/.test(request))return {command:'aiAsk',query:request.replace(/^ask (?:jarvis|ai) /,''),awakeUntil:0};
 if(request==='open history'||request==='browsing history'||request==='show browser history')return {command:'nativeBrowser',query:'History',awakeUntil:0};
 if(request==='open tabs'||request==='browser tabs')return {command:'nativeBrowser',query:'Tabs',awakeUntil:0};
 if(request==='open downloads')return {command:'nativeBrowser',query:'Downloads',awakeUntil:0};
 if(request==='continue watching')return {command:'nativeBrowser',query:'Watching',awakeUntil:0};
 if(request==='system health'||request==='run diagnostics')return {command:'diagnostics',awakeUntil:0};
 if(request==='open tasks')return {command:'tasks',awakeUntil:0};
 if(request==='search everything')return {command:'worldSearch',awakeUntil:0};
 const selected=request.match(/^(?:open|play|select) (?:result |number )?(one|two|three|[123])$/);
 if(selected)return {command:'result',query:({one:1,two:2,three:3}[selected[1]]||Number(selected[1])),awakeUntil:0};
 const title=request.match(/^(?:play (.+) on youtube|open youtube and search for (.+))$/);
 if(title)return {command:'youtubeSearch',query:title[1]||title[2],playFirst:!!title[1],awakeUntil:0};
 const website=request.match(/^(?:open|visit|go to) (?:website |site )?([a-z0-9-]+(?:(?: dot |\.)[a-z0-9-]+)+)$/);
 if(website)return {command:'webSearch',query:website[1].replace(/ dot /g,'.'),awakeUntil:0};
 let m=request.match(/^search (youtube|the web|the internet|wikipedia) for (.+)$/);
 if(m)return {command:m[1]==='youtube'?'youtubeSearch':m[1]==='wikipedia'?'wikiSearch':'webSearch',query:raw.replace(/^(?:(?:hey|hi|hello|okay|ok)\s+)?(?:jarvis|jarviss|jervis|jar vis)\b[,. ]*/i,'').match(/^search (?:youtube|the web|the internet|wikipedia) for (.+)$/i)?.[1]||m[2],awakeUntil:0};
 m=request.match(/^(?:play|launch|start) (.+)$/);if(m&&gameNames[m[1]])return {command:'gameStart',query:gameNames[m[1]],awakeUntil:0};
 m=request.match(/^(?:open|go to|switch to|take me to|show) (?:the )?(.+)$/);if(m&&envNames[m[1]])return {command:'environment',query:envNames[m[1]],awakeUntil:0};
 const studioNames={'universe':'universe','earth explorer':'earth','anatomy studio':'anatomy','room designer':'room','cyber lab':'cyber','music workshop':'music','creator workshop':'creator','museum':'museum'};
 if(m&&studioNames[m[1]])return {command:'studioStart',query:studioNames[m[1]],awakeUntil:0};
 const a={
 'open cinema pro':'cinemaPro','open workspaces':'profiles',
  'open saved':'saved','save video':'saveItem','save website':'saveItem','next video':'advance','edit search':'editSearch','back to results':'results','show results':'results','new search':'newSearch','next results':'nextPage','previous results':'prevPage',
  'open phone cinema':'phoneCinema','phone cinema':'phoneCinema','both eyes':'bothEyes','split screen':'bothEyes','single view':'singleView','skip forward':'ahead','skip back':'back',
  'open youtube':'youtube','youtube':'youtube','open browser':'browser','open the browser':'browser','browse':'browser','open wikipedia':'reader','open video player':'local','open local cinema':'local','open media':'local','open media player':'local','cast a tab':'cast','open screen cast':'cast','connect computer':'cast',
  'open menu':'menu','show menu':'menu','menu':'menu','home':'menu','go home':'menu','open apps':'fullMenu','show all apps':'fullMenu','open full menu':'fullMenu','open the full menu':'fullMenu','open settings':'settings','settings':'settings','open environments':'environments','open games':'games','show games':'games','help':'help','what can you do':'help',
  'calibrate':'calibrate','calibrate it':'calibrate','auto calibrate':'calibrate','calibrate now':'calibrate','calibrate the headset':'calibrate','calibrate headset':'calibrate','calibration':'calibrate','fix the view':'calibrate',
  'close':'close','close it':'close','close window':'close','close the window':'close','clear scene':'clear','clear all':'clear','remove 3d objects':'clearObjects','clear objects':'clearObjects','remove all objects':'clearObjects','remove object':'removeObject','remove the object':'removeObject',
  'bring my screen here':'bring','bring my window here':'bring','bring it here':'bring','zoom in':'larger','make it bigger':'larger','zoom out':'smaller','make it smaller':'smaller','maximize':'maximize','maximise':'maximize','minimize':'minimize','minimise':'minimize','next window':'nextWindow','recenter':'recenter','recenter view':'recenter','centre view':'recenter','level the screen':'level','level the view':'level','next page':'nextPage','previous page':'prevPage','show grid':'grid','show alignment grid':'grid','exit vr':'exit','stop listening':'stop',
  'pause':'pause','pause video':'pause','play video':'play','resume video':'play','volume up':'volumeUp','volume down':'volumeDown','mute':'mute','unmute':'unmute','restart game':'restartGame','pause game':'pauseGame','resume game':'resumeGame','exit game':'endGame','quit game':'endGame','action':'gameAction','performance mode':'qualityLow','balanced mode':'qualityBalanced','ultra mode':'qualityHigh','automatic graphics':'qualityAuto'
 };
 return {command:a[request]||null,awakeUntil:0}
}
export function setupJarvis(onCommand,onState){
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 let session=null,enabled=false,listening=false,retry=0,failures=0,wakeUntil=0,started=0,oneShot=false,lastHeard='',hadResult=false,lastError='',lang='en-GB',speak=false;
 const state=message=>onState(enabled,message);
 function say(text){if(!speak||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(text);u.lang=lang;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}catch{}}
 function stop(message='Jarvis off'){enabled=listening=false;wakeUntil=0;clearTimeout(retry);const old=session;session=null;try{old?.abort()}catch{}state(message)}
 function dispatch(raw,direct=false){const result=jarvisCommand(raw,wakeUntil,Date.now(),direct);wakeUntil=result.awakeUntil;if(result.command==='stop'){stop();return true}if(result.command){
   try{const ok=onCommand(result.command,result.query,result.playFirst);if(ok===false){state('Command not available here: '+raw);return false}lastHeard='Executed: '+raw;state(lastHeard);if(!enabled)say('Done. '+raw.replace(wakeRE,''));return true}catch(e){state('Command failed: '+(e.message||'Try again'));return false}
 }state(wakeUntil?'Jarvis ready. Say a command.':'Heard: '+String(raw).slice(0,90)+' · Say Hey Jarvis or use Commands');return false}
 function listen(){
  if(!enabled||document.hidden)return;let current;try{current=new Recognition()}catch{stop('Voice service could not start');return}
  session=current;started=Date.now();hadResult=false;lastError='';current.lang=lang;current.continuous=!oneShot;current.interimResults=false;current.maxAlternatives=3;
  current.onstart=()=>{if(session!==current)return;listening=true;state(oneShot?'Listening for one command…':'Listening · Hey Jarvis + command')};
  current.onresult=e=>{if(session!==current||document.hidden)return;hadResult=true;failures=0;for(let i=e.resultIndex;i<e.results.length;i++){const item=e.results[i];if(!item.isFinal)continue;let best=item[0].transcript;for(let j=0;j<(item.length||1);j++)if(jarvisCommand(item[j].transcript,wakeUntil,Date.now(),oneShot).command){best=item[j].transcript;break}if(dispatch(best,oneShot)&&oneShot){stop(lastHeard);say('Done. '+best.replace(wakeRE,''));return}}};
  current.onerror=e=>{if(session!==current)return;lastError=e.error;
   if(['aborted','no-speech','network'].includes(e.error)){state(e.error==='no-speech'?'No speech detected · waiting':'Voice service disconnected · retrying');return}
   stop(e.error==='not-allowed'||e.error==='service-not-allowed'?'Microphone/speech permission blocked. Physically tap Mic and allow Safari permissions.':e.error==='audio-capture'?'No microphone available. Check permissions.':'Speech service error: '+e.error+'. Use typed commands.')
  };
  current.onend=()=>{if(session!==current||!enabled)return;session=null;listening=false;if(oneShot){stop(lastHeard||'No command heard. Tap Mic to retry, or use typed Commands.');return}
   failures=hadResult||Date.now()-started>6000?0:failures+1;if(failures>=5){stop('Speech repeatedly ended. Physically tap Mic to restart; Commands work without a microphone.');return}
   state('Reconnecting mic… ('+(failures+1)+')');retry=setTimeout(listen,Math.min(6000,400*2**failures))
  };
  try{current.start()}catch{stop('Speech needs a physical tap. Tap Mic or use Commands.')}
 }
 function start(single=false){if(!Recognition){state('Speech recognition not supported. Use typed Commands.');return}if(enabled)stop();oneShot=single;lastHeard='';enabled=true;failures=0;state('Starting microphone…');listen()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled)stop('Microphone paused while hidden. Tap Mic to resume.')});
 return {supported:!!Recognition,start,stop,command:raw=>dispatch(raw,true),setLanguage:v=>{lang=v;if(enabled)stop('Language changed. Tap Mic to restart.')},setSpeak:v=>{speak=!!v},get enabled(){return enabled},get listening(){return listening},get language(){return lang},get speaking(){return speak}}
}
