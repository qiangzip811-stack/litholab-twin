"""Export a compact optical prescription and a small full-order comparison fixture.

Inputs are read-only. Run from the new project. No solver is imported.
Use an unmodified Fig. 2 JSON, G3 config, native-fields NPZ, and E04 JSON.GZ.
"""
import argparse
import gzip
import json
from pathlib import Path
import numpy as np

BASE = Path(__file__).resolve().parents[2]


def read(path):
    with (gzip.open if path.suffix == '.gz' else open)(path, 'rt', encoding='utf-8-sig') as f:
        return json.load(f)


def encode(data):
    return json.dumps(data, separators=(',', ':'), allow_nan=False, ensure_ascii=False)


def export(fig, cfg, mesh, e04):
    """Surface coefficients, physical actuators and anonymous numeric samples only."""
    meta = e04['meta']
    assert meta['modelVersion'] == 'G3-20261126-v1'
    assert meta['field_mm'] == cfg['field_x_mm'] == [-13, 0, 13]
    axes = [m + '.' + k for m in ('M1', 'M2') for k in ('x', 'y', 'z', 'Rx', 'Ry', 'Rz')]
    axes += ['Wafer.z', 'Wafer.Rx', 'Wafer.Ry']
    assert axes == meta['fastAxes']

    def pose(name):
        return {'center_mm': fig['positions'][name], 'tilt_deg': fig['tilts'][name]}

    native = read(BASE/'data/solver/footprints.json')['mirrors']
    mirrors = []
    for m, g in enumerate(meta['geometry']):
        name = 'M' + str(m+1)
        assert g['id'] == name
        grid = mesh[f'{name}_front_xyz_m']
        ny, nx = g['grid']
        assert grid.shape == (ny, nx, 3)
        assert np.max(np.abs(grid.ravel()-g['xyz_m'])) <= 5.01e-11
        assert np.all(np.diff(grid[:, 0, 1]) > 0) and np.all(grid[:, -1, 0] > 0)
        assert np.allclose(grid[:, :, 0], grid[:, -1, 0:1]*np.linspace(-1, 1, nx), rtol=0, atol=1.01e-10)
        assert np.allclose(grid[:, :, 1], grid[:, 0:1, 1], rtol=0, atol=1e-13)
        rim = native[m]
        assert rim['id'] == name and rim['grid'] == [ny,nx]
        assert np.max(np.abs(grid[:,0,1]*1000-rim['y_mm'])) <= 5.01e-8
        assert np.max(np.abs(grid[:,-1,0]*1000-rim['width_mm'])) <= 5.01e-8
        surface = fig['surfaces'][name]
        mirrors.append(dict(
            id=name, **pose(name), grid=[ny, nx], thickness_mm=cfg['thickness_mm'][m],
            y_mm=rim['y_mm'], width_mm=rim['width_mm'],
            **{k: surface[k] for k in ('RDX', 'RDY', 'CCX', 'CCY', 'poly')}))
    aperture = pose('Stop (AS)')
    aperture["polygon"] = fig["polygon"]
    params = {
        k: cfg[k] for k in ('numerical_aperture', 'field_x_mm', 'slit_center_offset_mm',
                             'slit_radius_mm', 'wavelengths_nm', 'tube_pupil_radius', 'source_sigma',
                             'source_rings', 'source_sectors', 'wafer_period_nm', 'R_gi',
                             'parasitic_fraction_ni', 'parasitic_fraction_gi')
    }
    params['throughput_before_stop'] = 0.1172
    params['level'] = cfg['gate']['level']
    doc = dict(mirrors=mirrors, objectPlane=pose('Object field'), aperture=aperture,
               axes=axes, trim=[meta['defaults'][k] for k in axes], params=params)
    lines = ['// Derived from US20260016756A1, Fig. 2 and the G3 native mesh.',
             '// Reproducible export and units in tools/rays/.',
             'export default {']
    for key, value in doc.items():
        if key == 'mirrors':
            lines += ['  mirrors: ['] + ['    '+encode(m)+',' for m in value] + ['  ],']
        else:
            lines.append('  '+key+': '+encode(value)+',')
    lines.append('}')
    path = BASE/'data/rays/g3.js'
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_bytes(('\n'.join(lines)+'\n').encode())

    samples = []
    for v in e04['verifications']:
        if v['time'] not in (105, 117, 180):
            continue
        fr = next(f for f in e04['frames'] if f['seq'] == v['seq'])
        assert fr['time_s'] == v['time']
        results = v['result']['retrace']['fields']
        assert [f['field_mm'] for f in results] == meta['field_mm']
        assert all(f['chiefRay']['uv'] == [0., 0.] for f in results)
        samples.append(dict(
            time_s=fr['time_s'], actual=dict(angle=fr['actual']['angle']),
            mirrors=[dict(id=m['id'], grid=m['grid'], normal_nm=m['normal_nm']) for m in fr['mirrors']],
            reference=[{k: f['chiefRay'][k] for k in ('xyz_mm', 'signedCos', 'path_mm', 'admitted')}
                       for f in results]))
    assert len(samples) == 3
    path = BASE/'tests/rays/e04-chief.json'
    path.parent.mkdir(exist_ok=True, parents=True)
    path.write_bytes((encode(samples)+'\n').encode())


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ('fig', 'config', 'mesh', 'e04'):
        parser.add_argument('--'+arg, required=True, type=Path)
    inputs = parser.parse_args()
    with np.load(inputs.mesh, allow_pickle=False) as arrays:
        export(read(inputs.fig), read(inputs.config), arrays, read(inputs.e04))
