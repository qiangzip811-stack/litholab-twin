import soft from '../../tour/soft.json'
import steady from '../../tour/steady.json'
import {binary} from '../record.js'
import {toast} from './kit.js'
const voices={soft,steady},audio=new Audio()
audio.preload='none';audio.volume=.82
let key='',src='',cue=null,token=0
export const tone=v=>v==='steady'?'沉稳':'柔和'
export function stopLesson(s,reset=true){
 token++;audio.pause();audio.onended=null
 if(src.startsWith('blob:'))URL.revokeObjectURL(src)
 src='';key='';cue=null
 if(reset){s.reading=false;s.readAll=false}
}
export function readLesson(s,offset=0){
 const id=s.chapter+'-'+s.chapterIndex
 stopLesson(s,false)
 cue=voices[s.tone].find(q=>q.id===id)
 if(!cue){stopLesson(s);return}
 key=id
 const path='tour/voices/'+s.tone+'/'+id+'.mp3'
 const data=binary(path)
 src=data?URL.createObjectURL(new Blob([data],{type:'audio/mpeg'})):'./'+path+'?v='+cue.hash.slice(0,9)
 audio.src=src;audio.load()
 if(offset>0)audio.currentTime=offset*cue.seconds
 const ticket=token
 s.reading=true
 audio.onended=()=>{
  if(token!==ticket)return
  if(s.readAll)s.act('lessonStep:1:auto')
  else{stopLesson(s);s.refresh()}
 }
 audio.play().catch(e=>{
  if(ticket!==token||e.name==='AbortError')return
  stopLesson(s);s.refresh();toast('未能播放本段解说，可点“文稿”查看完整字幕。')
 })
}
export function changeTone(s){
 const u=cue?audio.currentTime/cue.seconds:0
 s.tone=s.tone==='soft'?'steady':'soft'
 if(s.reading)readLesson(s,u)
}
export function lessonClock(s){
 if(!cue||!s.reading||key!==s.chapter+'-'+s.chapterIndex||audio.ended)return null
 const t=audio.currentTime,c=cue.cues,end=cue.seconds
 let keys
 if(key==='explore-1')keys=[[0,0],[c[1],.11],[c[2],.34],[c[3],.56],[end-.96,.86],[end,1]]
 else if(key==='flow-1')keys=[[0,0],[c[1],.34],[c[2],.56],[end-1.3,.86],[end,1]]
 else if(key==='micro-2')keys=[[0,0],[c[1],.15],[c[2],.50],[c[3],.68],[end-.55,1],[end,1]]
 else return Math.min(1,t/Math.max(end-.65,.1))
 for(let i=1;i<keys.length;i++){
  const [b,q]=keys[i],[a,p]=keys[i-1]
  if(t<=b)return p+(q-p)*(t-a)/(b-a)
 }
 return 1
}
export function pauseLesson(hold){
 if(!key||audio.ended)return
 if(hold)audio.pause()
 else audio.play().catch(()=>{})
}
