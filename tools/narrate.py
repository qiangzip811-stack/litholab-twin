"""Generate stock Mandarin narration locally with cached Kokoro-82M-v1.1-zh weights."""
from pathlib import Path
import os,re,json,subprocess,math,time,hashlib,sys
os.environ.update(HF_HUB_OFFLINE='1',TRANSFORMERS_OFFLINE='1',PYTHONUTF8='1')
import torch,numpy as np,imageio_ffmpeg
from kokoro import KPipeline
from scipy import signal
base=Path(__file__).resolve().parents[1]/'assets/guide'
lines=json.loads((base/'script.json').read_text(encoding='utf8'))
torch.set_num_threads(3)
torch.set_num_interop_threads(1)
print('initializing',torch.__version__,flush=True)
pipe=KPipeline(lang_code='z',repo_id='hexgrad/Kokoro-82M-v1.1-zh',device='cpu',en_callable=lambda word:'')
items=list(lines.items())
def record(text,v,speed):
    sentences=[s for s in re.findall('[^。？！]+[。？！]?',text) if s.strip()]
    result=[]
    for s in sentences:
        with torch.inference_mode():
            z=[t.audio.numpy() for t in pipe(s,voice=v,speed=speed) if t.audio is not None]
        a=np.concatenate(z).flatten().astype('f')
        region=np.where(abs(a)>.0035)[0]
        if len(region)<50:raise ValueError(s)
        a=a[max(region[0]-940,0):region[-1]+2400]
        a[:120]*=np.linspace(0,1,120)
        a[-180:]*=np.linspace(1,0,180)
        result.extend((a,np.zeros(4700 if s.endswith('。') else 6900,dtype='f')))
    cues=[round((3000+sum(map(len,result[:j])))/24000,3) for j in range(0,len(result),2)]
    a=np.concatenate(result)
    assert np.isfinite(a).all()
    a=signal.sosfilt(signal.butter(2,68.,fs=24000,btype='highpass',output='sos'),a)
    active=np.abs(a)>.005
    a*=np.clip(.107/np.sqrt(np.mean(a[active]**2)),.2,6)
    return np.r_[np.zeros(3000),np.tanh(a*1.16)*.92,np.zeros(4000)].astype('<f4'),cues
def create(v,speed,name):
    folder=base/name;folder.mkdir(exist_ok=True)
    stats=[]
    for key,line in items:
        mp=folder/(key+'.mp3')
        stamp=hashlib.sha256((line+v+str(speed)).encode()).hexdigest()
        row=folder/(key+'.json')
        if not (row.exists() and mp.exists() and json.loads(row.read_text())['hash']==stamp):
            audio,cues=record(line,v,speed)
            secs=round(len(audio)/24000,3)
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-ar','24000','-b:a','56k','-map_metadata','-1',str(mp)],input=audio.tobytes(),check=True)
            row.write_text(json.dumps(dict(id=key,seconds=secs,cues=cues,hash=stamp,cps=round(len(line)/secs,2))))
        stats.append(json.loads(row.read_text()))
        print(v,key,stats[-1]['seconds'],stats[-1]['cps'],flush=True)
    (folder/'timing.json').write_text(json.dumps(stats,indent=2))
def lesson(v,speed,name,selected):
    root=base.parents[1]/'tour'
    texts=json.loads((root/'narration.json').read_text(encoding='utf8'))
    stats=json.loads((root/(name+'.json')).read_text(encoding='utf8'))
    for row in stats:
        key=row['id']
        if selected and key not in selected:continue
        series,i=key.split('-')
        line=texts[series][int(i)]
        stamp=hashlib.sha256((line+v+str(speed)).encode()).hexdigest()
        dest=root/'voices'/name/(key+'.mp3')
        audio,cues=record(line,v,speed)
        secs=round(len(audio)/24000,3)
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-y','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-ar','24000','-b:a','56k','-map_metadata','-1',str(dest)],input=audio.tobytes(),check=True)
        row.update(seconds=secs,cues=cues,hash=stamp,cps=round(len(line)/secs,2))
        print(v,key,secs,flush=True)
    (root/(name+'.json')).write_text(json.dumps(stats,indent=2),encoding='utf8')
for job in [('zf_001',.945,'soft'),('zm_009',.96,'steady')]:
    if '--lesson' in sys.argv:lesson(*job,sys.argv[sys.argv.index('--lesson')+1:])
    else:create(*job)
