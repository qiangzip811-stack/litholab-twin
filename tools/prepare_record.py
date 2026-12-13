"""De-identify and pack a euv-live/1 six-mirror run. The site also ships the
sanitized, full precision input, so this process can run without the source project.
Only Python's standard library is needed.
"""
from pathlib import Path
import argparse, gzip, json, hashlib, math, csv, sys, array

root=Path(__file__).resolve().parents[1]
out=root/'data'/'e04'
out.mkdir(parents=True,exist_ok=True)
ap=argparse.ArgumentParser()
ap.add_argument('--record',type=Path,default=out/'e04.json.gz')
ap.add_argument('--trajectory',type=Path,default=out/'comparison.csv')
args=ap.parse_args()
def dump(x):
    return json.dumps(x,ensure_ascii=False,allow_nan=False,separators=(',',':')).encode()
def gziped(buf,level=7):
    return gzip.compress(buf,compresslevel=level,mtime=0)
def sha(buf):
    return hashlib.sha256(buf).hexdigest()
def pick(r,keys):
    return {k:r[k] for k in keys.split() if k in r}
def controls(o):
    return pick(o,'power flow angle tin ir')
def field(o):
    return pick(o,'field_mm rms_nm centroid_nm cd_nm roots contrast_loss score passed')
def clean_verify(v):
    r=v['result']
    full=pick(r['full'],'score passed')
    rt=pick(r['retrace'],'score passed')
    rt['fields']=[]
    for z in r['retrace']['fields']:
        item=field(z)
        item['chiefRay']=pick(z['chiefRay'],'uv admitted order xyz_mm shift_nm signedCos path_mm')
        if 'edges_nm' in z:item['edges_nm']=z['edges_nm']
        rt['fields'].append(item)
    return {**pick(v,'seq time romScore'), 'result':{**pick(r,'passed max_residual_W max_energy_defect_W max_temperature_K max_normal_nm max_rms_nm max_centroid_nm max_cd_nm max_relative_wafer_l2 root_mismatches score_class_match'),'retrace':rt,'full':full}}
def clean_decision(d):
    options=[{**pick(c,'id score passed variant'),'inputs':controls(c['inputs']),'actual':controls(c['actual']),'fields':[field(r) for r in c['fields']]} for c in d['candidates']]
    return {**pick(d,'seq time horizon best risk applied deferred stale'),'candidates':options}
def clean_run(run):
    states={s['seq']:s for s in run.get('frameStates',[])}
    geo=[pick(g,'id grid xyz_m normals') for g in run['meta']['geometry']]
    meta=pick(run['meta'],'protocol engineVersion baseTemperature_K nativeImageShape field_mm Tzc_K thermalDOF reducedDOF scoreLimits integrationStep_s')
    meta.update(geometry=geo,externalDispatch=False)
    frames=[]
    for f in run['frames']:
        state=states.get(f['seq'],{})
        ms=[pick(m,'id grid peak_dT_K surface_peak_dT_K fluid_dT_K flow_kg_s inlet_dT_K liquid_removal_W absorbed_W normal_pv_nm normal_peak_nm activeControls dT_K normal_nm') for m in f['mirrors']]
        fs=[{**field(g),'opd_nm':pick(g['opd_nm'],'shape data pupil_xy'),'wafer':pick(g['wafer'],'shape data axis_nm native_shape sample_stride')} for g in f['fields']]
        frames.append({**pick(f,'seq time_s score passed'),'runId':'E04','actual':controls(f['actual']),'target':controls(state.get('inputs',f.get('target',{}))),'mirrors':ms,'fields':fs})
    return dict(runId='E04',meta=meta,frames=frames,decisions=[clean_decision(d) for d in run['decisions']],verifications=[clean_verify(x) for x in run['verifications']])
def comparison():
    keys='mode seq time_s power_W flow_kg_s angle_urad inlet_K ir1_W ir2_W ir3_W ir4_W J passed rms_nm offset_nm peak_dT_K'.split()
    with args.trajectory.open(encoding='utf-8-sig') as f:
        series=[{k:row[k] for k in keys} for row in csv.DictReader(f)]
    assert all(r['mode'] in ('manual','auto') and r['passed'].lower() in ('true','false') and all(math.isfinite(float(r[k])) for k in keys if k not in ('mode','passed')) for r in series)
    with (out/'comparison.csv').open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=keys,lineterminator='\n')
        w.writeheader()
        w.writerows(series)
    return [{'t':float(r['time_s']),'score':float(r['J']),'pass':r['passed'].lower()=='true','offset':float(r['offset_nm']),'peak':float(r['peak_dT_K'])} for r in series if r['mode']=='manual']
with gzip.open(args.record,'rt',encoding='utf-8') as f:
    d=clean_run(json.load(f))
frames=d['frames']
assert len(frames)==121 and all(f['time_s']==i*1.5 and f['seq']==i for i,f in enumerate(frames))
assert [v['seq'] for v in d['verifications']]==[70,78,120]
for f in frames:
    assert list(m['id'] for m in f['mirrors'])==['M'+str(i+1) for i in range(6)]
    assert [g['field_mm'] for g in f['fields']]==[-13,0,13]
    assert all(len(m['dT_K'])==len(m['normal_nm'])==math.prod(m['grid']) for m in f['mirrors'])
    assert all(len(g['wafer']['data'])==4096 and len(g['opd_nm']['data'])*2==len(g['opd_nm']['pupil_xy']) for g in f['fields'])
mask={'max':0.,'opd':0.,'dt':0.,'nm':0.,'deltaI':0.,'deltaT':0.,'deltaU':0.}
def maxima(xs):return max(map(abs,xs))
def diff(a,b):return max(abs(x-y) for x,y in zip(a,b))
for f in frames:
    for j,g in enumerate(f['fields']):
        orig=frames[0]['fields'][j]
        mask['max']=max(mask['max'],max(g['wafer']['data']))
        mask['opd']=max(mask['opd'],maxima(g['opd_nm']['data']))
        mask['deltaI']=max(mask['deltaI'],diff(g['wafer']['data'],orig['wafer']['data']))
    for j,m in enumerate(f['mirrors']):
        orig=frames[0]['mirrors'][j]
        mask['dt']=max(mask['dt'],maxima(m['dT_K']))
        mask['nm']=max(mask['nm'],maxima(m['normal_nm']))
        mask['deltaT']=max(mask['deltaT'],diff(m['dT_K'],orig['dT_K']))
        mask['deltaU']=max(mask['deltaU'],diff(m['normal_nm'],orig['normal_nm']))
def save(name,data):
    (out/name).write_bytes(data)
src=dump(d)
assert not any(k in src for k in [b'\\',b'pid"',b'threadId',b'localhost',b'file://',b'github_pat_',b'workbench-',b'C:/',b'D:/'])
save('e04.json.gz',gziped(src))
sample=dict(meta=d['meta'],runId='E04',frames=[frames[i] for i in [0,7,56,70,78,120]],verifications=d['verifications'],decisions=[a for a in d['decisions'] if a['seq']==56])
(root/'examples/e04-keyframes.json.gz').write_bytes(gziped(dump(sample)))
print('Full precision run',sha(src),len(src))
d['comparison']=comparison()
d['limits']=mask
d['sourceDigest']=sha(src)
d['layout']=[{'pupil_xy':g['opd_nm']['pupil_xy'],'axis_nm':g['wafer']['axis_nm'],'shape':g['wafer']['shape']} for g in frames[0]['fields']]
# Constant grids and control metadata stay in the startup index. Fetch only
# the needed groups of field arrays on phones. All units remain unchanged.
chunks=[]
stride=11
for i in range(0,len(frames),stride):
    floats=array.array('f')
    for f in frames[i:i+stride]:
        for m in f['mirrors']:
            floats.extend(m.pop('dT_K'))
            floats.extend(m.pop('normal_nm'))
        for j,g in enumerate(f['fields']):
            w=g.pop('wafer');o=g.pop('opd_nm')
            assert o['pupil_xy']==d['layout'][j]['pupil_xy'] and w['axis_nm']==d['layout'][j]['axis_nm']
            floats.extend(o['data']); floats.extend(w['data'])
    if sys.byteorder!='little': floats.byteswap()
    payload=gziped(floats.tobytes(),5)
    filename=f'surface-{i:03d}.bin'
    save(filename,payload)
    chunks.append(dict(file=filename,fromSeq=i,count=len(frames[i:i+stride]),bytes=len(payload),sha256=sha(payload)))
d['chunks']=chunks
save('run.bin',gziped(dump(d),8))
print('Startup index:',(out/'run.bin').stat().st_size,'chunked fields:',sum(x['bytes'] for x in chunks),mask)
