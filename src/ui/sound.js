// Short synthesized cues. Preferences are local to this browser, not part of run saves.
export const SETTINGS_KEY='spirebound.settings.v1';
export const DEFAULT_SETTINGS=Object.freeze({muted:false,volume:.5,reducedEffects:false});
const CUES={
 remnantClear:{gap:.9,bus:'world',priority:5,notes:[[0,130,.22,'triangle',.022,80],[.07,293,.31,'sine',.017],[.14,440,.32,'sine',.012],[.25,659,.27,'triangle',.006,587]]},
 remnantSeal:{gap:.7,bus:'combat',priority:3,notes:[[0,147,.19,'triangle',.019,102],[.06,440,.24,'sine',.011,330],[.13,660,.15,'sine',.006]]},
 remnantWake:{gap:.6,bus:'combat',priority:4,notes:[[0,68,.24,'triangle',.029,42],[.032,378,.11,'triangle',.012,260],[.082,760,.12,'sine',.008,520]]},
 remnantSplit:{gap:.85,bus:'alert',priority:5,duck:.24,notes:[[0,79,.29,'triangle',.035,36],[.018,620,.085,'sawtooth',.006,205],[.06,413,.26,'sine',.014,304],[.17,813,.19,'triangle',.008,540]]},
 remnantFistReady:{gap:.16,bus:'combat',group:'remnant-aim',priority:2,notes:[[0,230,.085,'triangle',.015,110],[.07,455,.044,'square',.004,255]]},
 remnantFistHit:{gap:.15,bus:'combat',group:'remnant-hit',priority:4,notes:[[0,89,.16,'triangle',.031,42],[.01,490,.08,'sawtooth',.007,120]]},
 remnantFootReady:{gap:.16,bus:'combat',group:'remnant-aim',priority:2,notes:[[0,76,.24,'sine',.023,125],[.055,230,.13,'triangle',.006,120]]},
 remnantFootHit:{gap:.15,bus:'combat',group:'remnant-hit',priority:5,notes:[[0,63,.25,'triangle',.043,35],[.004,350,.115,'sawtooth',.007,95],[.045,120,.12,'sine',.015,58]]},
 remnantEyeReady:{gap:.19,bus:'combat',group:'remnant-aim',priority:3,notes:[[0,480,.23,'sine',.014,1200],[.043,720,.19,'triangle',.007,1480]]},
 remnantEyeHit:{gap:.18,bus:'combat',group:'remnant-hit',priority:4,notes:[[0,1040,.12,'triangle',.013,310],[.01,440,.17,'sawtooth',.008,150],[.03,1680,.065,'sine',.006,640]]},
 remnantNoseReady:{gap:.17,bus:'combat',group:'remnant-aim',priority:2,notes:[[0,190,.16,'triangle',.014,360],[.045,280,.08,'sine',.009,480]]},
 remnantNoseHit:{gap:.15,bus:'combat',group:'remnant-hit',priority:3,notes:[[0,820,.095,'triangle',.014,420],[.032,590,.115,'triangle',.01,250]]},
 remnantRicochet:{gap:.08,bus:'combat',priority:2,notes:[[0,1260,.08,'triangle',.009,540],[.006,620,.05,'sine',.005,330]]},
 remnantJawReady:{gap:.17,bus:'combat',group:'remnant-aim',priority:3,notes:[[0,153,.14,'triangle',.017,81],[.063,320,.096,'sawtooth',.006,135]]},
 remnantJawHit:{gap:.16,bus:'combat',group:'remnant-hit',priority:4,notes:[[0,123,.17,'triangle',.025,51],[.006,600,.054,'square',.004,130],[.07,90,.11,'sine',.01,45]]},
 remnantChew:{gap:.3,bus:'combat',priority:5,notes:[[0,700,.038,'square',.005,180],[.087,590,.045,'square',.005,140],[.18,156,.18,'triangle',.023,59]]},
 remnantExpose:{gap:.6,bus:'combat',priority:4,notes:[[0,297,.2,'sine',.014],[.04,445,.25,'triangle',.008],[.09,593,.23,'sine',.007]]},
 bossImpact:{gap:.5,bus:'world',priority:5,duck:.22,notes:[[0,78,.18,'triangle',.025,38],[.004,960,.04,'square',.004,260]]},
 bossBreak:{gap:.5,bus:'world',priority:4,notes:[[0,140,.16,'triangle',.018,50],[.025,900,.045,'square',.004,280]]},
 bossRelease:{gap:.6,bus:'world',priority:4,notes:[[0,196,.18,'sine',.012],[.06,392,.22,'sine',.011],[.11,587,.25,'triangle',.006]]},
 rollRush:{gap:.25,group:'motion',priority:1,notes:[[0,500,.09,'triangle',.009,120],[.015,1100,.045,'sine',.003,400]]},
 utilityDrawFlip:{gap:.35,group:'utility-draw',priority:2,notes:[[0,180,.14,'triangle',.013,290],[.09,455,.14,'sine',.012,670]]},
 utilityDrawWin:{gap:.45,group:'utility-draw',priority:4,notes:[[0,180,.17,'triangle',.02,95],[.04,523,.22,'sine',.018],[.11,659,.24,'sine',.014],[.19,1047,.26,'triangle',.009,880]]},
 utilityFocus:{gap:.35,group:'utility',priority:3,notes:[[0,95,.16,'triangle',.024,45],[.025,660,.1,'sine',.009,330]]},
 utilityBlood:{gap:.35,group:'utility',priority:3,notes:[[0,165,.16,'triangle',.016,110],[.05,330,.18,'sine',.009]]},
 utilityGuardian:{gap:.35,group:'utility',priority:3,notes:[[0,196,.15,'triangle',.018],[.025,784,.22,'sine',.011]]},
 utilityFrost:{gap:.35,group:'utility',priority:3,notes:[[0,220,.13,'triangle',.015,440],[.01,1150,.045,'square',.003,600]]},
 utilitySigil:{gap:.35,group:'utility',priority:2,notes:[[0,440,.15,'triangle',.012,880],[.05,1100,.06,'sine',.005]]},
 utilityGale:{gap:.35,group:'utility',priority:3,notes:[[0,550,.15,'triangle',.016,180],[.035,220,.09,'sine',.009]]},
 utilityThunderHit:{gap:.25,group:'utility-impact',priority:3,notes:[[0,85,.18,'triangle',.026,42],[.006,650,.055,'sawtooth',.005,220]]},
 utilityFrostHit:{gap:.15,group:'utility-impact',priority:2,notes:[[0,1800,.055,'triangle',.009,650],[.006,240,.065,'sine',.008,130]]},
 utilityGaleBreak:{gap:.12,group:'utility-impact',priority:2,notes:[[0,1150,.065,'triangle',.009,330],[.008,440,.045,'sine',.005,220]]},
 utilityBlock:{gap:.2,group:'utility-impact',priority:3,notes:[[0,196,.09,'triangle',.019],[.008,1046,.12,'sine',.009,523]]},
 trialOpen:{gap:1,priority:2,notes:[[0,164,.18,'triangle',.014],[.16,246,.22,'sine',.01],[.3,329.6,.24,'sine',.008]]},
 trialClear:{gap:1,priority:3,notes:[[0,329.6,.25,'sine',.014],[.06,493.9,.3,'sine',.01],[.15,659.3,.36,'sine',.008]]},
 resurrectionRise:{gap:1.5,duck:.55,priority:4,notes:[[0,82,.28,'sine',.018],[.04,164,.3,'triangle',.009]]},
 resurrectionBell:{gap:1.5,duck:.85,priority:4,notes:[[0,110,.65,'sine',.025],[.008,220,.55,'sine',.013],[.02,329.6,.43,'sine',.007],[.035,554.4,.32,'sine',.004]]},
 gateOpen:{gap:1,notes:[[0,82,.3,'triangle',.018],[.14,67,.38,'triangle',.015]]},
 gateStep:{gap:.3,notes:[[0,110,.07,'triangle',.017],[.025,55,.09,'sine',.012]]},
 escapeBreath:{gap:1,notes:[[0,160,.18,'triangle',.005,95],[.12,95,.22,'sine',.004,65]]},
 gateClose:{gap:1,notes:[[0,54,.28,'triangle',.055],[.025,89,.13,'sawtooth',.02],[.12,40,.34,'sine',.025]]},
 shot:{gap:.17,notes:[[0,360,.055,'triangle',.011],[.025,240,.055,'triangle',.008]]},
 repeatShot:{gap:.09,group:'repeatShot',priority:1,notes:[[0,360,.055,'triangle',.011],[.025,240,.055,'triangle',.008]]},
 hit:{gap:.09,group:'contact',priority:1,notes:[[0,210,.055,'triangle',.018,90],[.006,950,.024,'square',.004,520]]},
 criticalHit:{gap:.18,group:'contact',priority:4,notes:[[0,125,.085,'triangle',.024,55],[.004,1450,.035,'square',.005,700],[.025,1046,.1,'sine',.01,784]]},
 precisionHit:{gap:.18,group:'contact',priority:3,notes:[[0,145,.075,'triangle',.023,65],[.004,1250,.035,'square',.005,680],[.025,880,.09,'sine',.009,660]]},
 precisionSniper:{gap:.18,group:'contact',priority:4,notes:[[0,105,.13,'triangle',.027,48],[.008,1420,.055,'square',.006,480],[.032,620,.1,'sine',.01,350]]},
 precisionExecution:{gap:.095,group:'contact',priority:4,notes:[[0,440,.045,'triangle',.012,780],[.034,920,.065,'triangle',.011,1350]]},
 slashHit:{gap:.17,group:'contact',priority:2,notes:[[0,230,.09,'sawtooth',.009,80],[.006,820,.035,'triangle',.015,300]]},
 rainCast:{gap:.5,group:'rain',priority:2,notes:[[0,165,.12,'triangle',.023,65],[.008,1100,.055,'triangle',.008,420]]},
 rainFall:{gap:.15,group:'rain',priority:1,notes:[[0,1000,.085,'sine',.008,350],[.012,640,.07,'triangle',.006,210]]},
 rainImpact:{gap:.17,group:'rain',priority:2,notes:[[0,155,.105,'triangle',.023,60],[.005,720,.034,'square',.005,260]]},
 rainFinal:{gap:.4,group:'rain',priority:4,notes:[[0,95,.15,'triangle',.026,42],[.005,750,.06,'square',.006,300],[.035,180,.12,'sine',.012,65]]},
 crossbowDeploy:{gap:.3,group:'mechanism',priority:1,notes:[[0,115,.12,'triangle',.018,80],[.045,480,.035,'square',.004,300]]},
 crossbowShot:{gap:.18,group:'crossbow',priority:2,notes:[[0,340,.09,'triangle',.019,100],[.004,1050,.03,'square',.005,450]]},
 crossbowRepeat:{gap:.09,group:'crossbowRepeat',priority:2,notes:[[0,340,.09,'triangle',.019,100],[.004,1050,.03,'square',.005,450]]},
 crossbowReload:{gap:.25,group:'mechanism',priority:1,notes:[[0,430,.026,'triangle',.009],[.035,610,.03,'square',.003]]},
 crossbowRetract:{gap:.25,group:'mechanism',priority:1,notes:[[0,175,.12,'triangle',.014,70],[.045,360,.035,'square',.003,160]]},
 hurt:{gap:.35,notes:[[0,190,.16,'sawtooth',.025]]},
 boss:{gap:1.5,notes:[[0,130,.22,'triangle',.028],[.13,100,.27,'triangle',.025]]},
 reward:{gap:.35,notes:[[0,440,.11,'sine',.021],[.1,660,.16,'sine',.02]]},
 pickup:{gap:.09,notes:[[0,780,.045,'sine',.009],[.018,1040,.045,'sine',.006]]},
 xpElite:{gap:.4,notes:[[0,660,.08,'triangle',.012],[.045,990,.09,'sine',.009]]},
 xpBoss:{gap:.8,notes:[[0,196,.085,'triangle',.014],[.07,784,.12,'sine',.013],[.13,1174,.12,'sine',.008]]},
 growth:{gap:.45,notes:[[0,523,.09,'sine',.012],[.065,659,.1,'sine',.012],[.13,1046,.13,'sine',.011]]},
 warning:{gap:.3,notes:[[0,330,.12,'sine',.035],[.12,440,.12,'sine',.035]]}
};
export function readSoundSettings(storage){
 try{const value=JSON.parse(storage?.getItem(SETTINGS_KEY));if(!value||typeof value!=='object')return {...DEFAULT_SETTINGS};
  return {muted:typeof value.muted==='boolean'?value.muted:false,volume:Number.isFinite(value.volume)?Math.max(0,Math.min(1,value.volume)):.5,reducedEffects:typeof value.reducedEffects==='boolean'?value.reducedEffects:false};
 }catch{return {...DEFAULT_SETTINGS};}
}
export function createSoundSystem(storage,AudioCtor=globalThis.AudioContext||globalThis.webkitAudioContext){
 let settings=readSoundSettings(storage),context=null,master=null,buses=null,duckUntil=0;const last=new Map(),voices=new Set();
 const save=()=>{try{storage?.setItem(SETTINGS_KEY,JSON.stringify(settings));}catch{}};
 const busOf=name=>CUES[name]?.bus||(['warning','hurt','boss','resurrectionRise','resurrectionBell'].includes(name)?'alert':name==='shot'||name==='hit'||CUES[name]?.group?'combat':'world');
 const kill=voice=>{try{voice.amp.gain.cancelScheduledValues?.(context.currentTime);voice.amp.gain.setValueAtTime(.0001,context.currentTime);voice.osc.stop(context.currentTime+.008);}catch{}voices.delete(voice);};
 const clear=filter=>{for(const voice of voices)if(filter(voice))kill(voice);};
 const setVolume=()=>{if(!master)return;const now=context.currentTime;master.gain.cancelScheduledValues?.(now);master.gain.setValueAtTime(settings.muted?0:settings.volume,now);};
 const duck=(now,hold=.32)=>{duckUntil=Math.max(duckUntil,now+hold);const gain=buses.combat.gain;gain.cancelScheduledValues?.(now);gain.setValueAtTime(Math.min(gain.value??1,1),now);gain.linearRampToValueAtTime(.28,now+.008);gain.setValueAtTime(.28,duckUntil);gain.linearRampToValueAtTime(1,duckUntil+.08);};
 return {
  get settings(){return {...settings};},
  update(patch){settings={...settings,...Object.fromEntries(Object.entries(patch).filter(([key])=>key in DEFAULT_SETTINGS))};settings={...DEFAULT_SETTINGS,...readSoundSettings({getItem:()=>JSON.stringify(settings)})};if(settings.muted||settings.volume===0)clear(()=>true);setVolume();save();return {...settings};},
  unlock(){if(settings.muted||settings.volume===0||!AudioCtor)return;try{
   context??=new AudioCtor();if(!master){master=context.createGain();master.connect(context.destination);buses={};for(const key of ['combat','world','alert']){const gain=context.createGain();gain.gain.setValueAtTime(1,context.currentTime);gain.connect(master);buses[key]=gain;}setVolume();}
   if(context.state==='suspended')context.resume().catch(()=>{});
  }catch{}},
  stopCombat(){clear(v=>v.bus==='combat'||v.bus==='alert');if(buses){buses.combat.gain.cancelScheduledValues?.(context.currentTime);buses.combat.gain.setValueAtTime(1,context.currentTime);}duckUntil=0;},
  stop(){clear(()=>true);last.clear();if(buses){buses.combat.gain.cancelScheduledValues?.(context.currentTime);buses.combat.gain.setValueAtTime(1,context.currentTime);}duckUntil=0;},
  play(name){
   const cue=CUES[name];if(!cue||settings.muted||settings.volume===0||!context||context.state!=='running')return false;
   const now=context.currentTime,reward=['reward','xpElite','xpBoss','growth'].includes(name),bus=busOf(name),group=cue.group,priority=cue.priority||1;
   if(now-(last.get(name)??-Infinity)<cue.gap||reward&&now-(last.get('rewardFeedback')??-Infinity)<.2||group&&now-(last.get('group:'+group)??-Infinity)<(group==='contact'?.075:.045)&&priority<=(last.get('priority:'+group)??0))return false;
   for(const voice of voices)if(voice.until<=now)voices.delete(voice);
   const limit=bus==='combat'?12:8,active=[...voices].filter(v=>v.bus===bus);
   let excess=active.length+cue.notes.length-limit;
   if(excess>0){const replace=active.filter(v=>v.priority<priority).sort((a,b)=>a.priority-b.priority||a.until-b.until);if(replace.length<excess)return false;for(const voice of replace.slice(0,excess))kill(voice);}
   const made=[];
   try{if(bus==='alert'||cue.duck)duck(now,cue.duck??.32);
    for(const [delay,hz,duration,wave,gain,toHz] of cue.notes){const start=now+delay,osc=context.createOscillator(),amp=context.createGain(),voice={osc,amp,bus,priority,until:start+duration+.01};made.push(voice);voices.add(voice);osc.type=wave;osc.frequency.value=hz;osc.frequency.setValueAtTime?.(hz,start);if(toHz)osc.frequency.exponentialRampToValueAtTime?.(toHz,start+duration);amp.gain.setValueAtTime(.0001,start);amp.gain.linearRampToValueAtTime(gain,start+Math.min(.008,duration/3));amp.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(amp);amp.connect(buses[bus]);osc.onended=()=>{voices.delete(voice);try{osc.disconnect();amp.disconnect();}catch{}};osc.start(start);osc.stop(voice.until);}
    last.set(name,now);if(group){last.set('group:'+group,now);last.set('priority:'+group,priority);}if(reward)last.set('rewardFeedback',now);return true;
   }catch{for(const voice of made)kill(voice);return false;}
  }
 };
}
