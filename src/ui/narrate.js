// Voice playback belongs ONLY to the matching built-in run and time.
// External records keep their own calculated annotations without E04 speech.
import {binary,builtIn} from '../record.js'
import soft from '../../assets/guide/soft/timing.json'
import steady from '../../assets/guide/steady/timing.json'
import text from '../../assets/guide/script.json'
import {icon,toast} from './kit.js'
const voices={soft,steady},audio=new Audio()
let token=0,active=-1,started=0,src='',playing=false,voice='soft'
const name=()=>({soft:'柔和',steady:'沉稳',off:'静音'})[voice]
audio.volume=.80
audio.preload='none'
export const guideText=i=>text[i]||''
export const guidingAt=(s)=>s.run===builtIn&&s.guiding&&active===s.i&&text[s.i]
export function stopGuideAudio(){
 token++;active=-1;playing=false;audio.pause()
 if(src.startsWith('blob:'))URL.revokeObjectURL(src)
 src=''
}
export function startGuideAudio(s,offset=0){
 stopGuideAudio()
 if(!s.guiding||s.run!==builtIn||!text[s.i])return
 active=s.i
 if(voice==='off')return
 const seq=active,path='assets/guide/'+voice+'/'+seq+'.mp3'
 const data=binary(path)
 src=data?URL.createObjectURL(new Blob([data],{type:'audio/mpeg'})):'./'+path
 const current=token
 playing=true;started=performance.now()
 audio.src=src;audio.load()
 if(offset>0)audio.currentTime=offset
 const clip=voices[voice].find(c=>c.id===String(seq))
 s.holdUntil=started+Math.max(900,(clip.seconds-offset+.25)*1000)
 audio.play().catch(e=>{
  if(token!==current||e.name==='AbortError')return
  playing=false;voice='off';s.holdUntil=Math.min(performance.now()+5400,s.holdUntil)
  toast('本次切换为文字导览，点击字幕旁的声音按钮可再试。')
  s.refresh()
 })
}
export function switchVoice(s){
 const f=audio.duration&&Number.isFinite(audio.duration)&&playing?audio.currentTime/audio.duration:0
 voice=voice==='soft'?'steady':voice==='steady'?'off':'soft'
 if(voice==='off')s.holdUntil=performance.now()+2500
 startGuideAudio(s,voice==='off'?0:(voices[voice].find(c=>c.id===String(s.i))?.seconds||0)*f)
 s.refresh()
}
export function audioPending(s,t){
 if(!playing||active!==s.i||audio.ended||!s.guiding)return false
 if(t-started>24000||audio.error){stopGuideAudio();return false}
 return true
}
export function voiceButton(s){
 return s.run===builtIn?`<button id="narrateVoice" title="切换柔和、沉稳和静音" aria-label="音色 ${name()}，点击切换" data-action="voice">${icon(voice==='off'?'VolumeX':'Volume2',16)}${name()}</button>`:''
}
