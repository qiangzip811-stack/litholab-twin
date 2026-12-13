"""Pack the frozen G3-v1 model for the browser.

This conversion needs an authorized, original physics_bundle. The resulting
binary is already in the public repository; using it requires no Python.
Conversion never advances an engineering case, calls an external solver, writes
the input bundle or requantizes the archived run. It rebuilds cold optical
sampling and surface interpolation only. See src/solver/README.md for details.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import os
from pathlib import Path
import struct
import sys

for variable in ("OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "OMP_NUM_THREADS"):
    os.environ[variable] = "1"
sys.dont_write_bytecode = True
import numpy as np

WEB = Path(__file__).resolve().parents[2]
SIGNATURE = b"LLG3-v1\0"


def read_json(p):
    return Path(p).read_text(encoding="utf-8-sig")


def sha(p):
    with p.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def write_json(p, data, pretty=False):
    p.write_text(json.dumps(data, ensure_ascii=False, allow_nan=False,
                            separators=(",", ":") if not pretty else None,
                            indent=2 if pretty else None) + "\n", encoding="utf8", newline="\n")


def trusted_files(bundle):
    manifest = json.loads(read_json(bundle / "manifest.json"))
    assert manifest["model"] == "G3-20261126-v1+M1-F01-v1"
    paths = {}
    for name, spec in manifest["files"].items():
        p = (bundle / name).resolve()
        if not p.is_relative_to(bundle) or sha(p) != spec["sha256"]:
            raise RuntimeError(f"Frozen bundle mismatch in {p.name}")
        if p.name in paths:
            raise RuntimeError(f"Ambiguous source in bundle: {p.name}")
        paths[p.name] = p
    lock = json.loads(read_json(paths["model_lock.json"]))
    assert sha(paths["weights.npz"]) == lock["weights_sha"]
    return paths, manifest["model"]


class Archive:
    """Small aligned, self-describing container with views over one byte buffer."""
    def __init__(self):
        self.manifest = {}
        self.content = bytearray()

    def add(self, k, a, dtype="<f8"):
        assert k not in self.manifest
        a = np.asarray(a, dtype=dtype, order="C")
        assert np.isfinite(a).all()
        self.content.extend(b"\0" * (-len(self.content) % 8))
        self.manifest[k] = [len(self.content), a.dtype.str, list(a.shape)]
        self.content.extend(a.tobytes(order="C"))

    def save(self, path, metadata):
        header = json.dumps(dict(metadata, blocks=self.manifest), separators=(",", ":"),
                            ensure_ascii=True, allow_nan=False).encode("ascii")
        start = (len(header) + 16 + 7) // 8 * 8
        with path.open("wb") as stream:
            stream.write(SIGNATURE)
            stream.write(struct.pack("<II", len(header), start))
            stream.write(header)
            stream.write(b"\0" * (start - 16 - len(header)))
            stream.write(self.content)


def bind_front_blank(module):
    class FrontBlank(module.Blank):
        # Read the nominal Q1 boundary and its load vector. Body matrices and
        # solvers are not needed here. K, B, V, U are read from frozen weights.
        def _assemble_volume(self):
            pass

        def _assemble_boundaries(self):
            mass = self._face_mass(self.top)
            self.node_area = np.asarray(mass.sum(axis=1)).ravel()
            self.ir_xy = np.array([[-.34, -.18], [.34, -.18], [-.34, .18], [.34, .18]])
            self.ir_xy[:, 1] = self.center_y + self.span_y * self.ir_xy[:, 1]
            self.ir_xy[:, 0] *= self.outline.halfwidth(self.ir_xy[:, 1])
            sigma = np.array([.28*self.outline.max_x, .17*self.span_y])
            g = np.exp(-.5*np.sum(((self.xyz[:, None, :2] - self.ir_xy) / sigma)**2, axis=2))
            self.ir = mass @ g
            self.ir /= self.ir.sum(axis=0)

        def _assemble_support(self):
            pass

        def _build_sensors(self):
            pass

    return FrontBlank


def probe_record(blank, model_basis, fem):
    """Project the existing sensor and energy observation functionals onto V."""
    b, c = blank, blank.config
    m = c["material"]
    support_xy = np.array([[-.54,-.27], [.54,-.27], [0,.28]])
    support_xy[:, 1] = b.center_y + b.span_y * support_xy[:, 1]
    support_xy[:, 0] *= b.outline.halfwidth(support_xy[:, 1])
    radius = c["support_radius_mm"] * .001
    sample_r = radius*np.sqrt((np.arange(8)+.5)/8)
    phi = 2*np.pi*(np.arange(32)+.5)/32
    delta = (sample_r[:, None, None] * np.column_stack((np.cos(phi), np.sin(phi)))[None, :, :]).reshape(-1, 2)
    pads = np.array([np.asarray(b.interpolate(p+delta, b.back).mean(axis=0)).ravel() for p in support_xy])
    pad_ledger = c["support_G_W_K"] * pads.sum(axis=0)
    rad_ledger = (4*c["emissivity"]*5.670374419e-8 * m["T_ref_K"]**3) * b.node_area
    cooling = c["h_W_m2K"][b.index] * np.asarray(b._face_mass(b.back).sum(axis=1)).ravel()
    front_y = b.center_y + np.array([-.25,.15])*b.span_y
    front = np.column_stack((np.array([-.46,.39])*b.outline.halfwidth(front_y),front_y))
    rear = np.concatenate((support_xy,[[0,b.center_y]]))
    sensors = np.concatenate([b.interpolate(front,b.top).toarray(), b.interpolate(rear,b.back).toarray()])
    cap = np.zeros((len(b.elem),8))
    for x in fem.G2:
        for y in fem.G2:
            for z_ in fem.G2:
                shape, _, det = b._volume_point([x,y,z_])
                cap += det[:,None]*shape*(m["rho"]*m["cp"])
    solid = np.bincount(b.elem.ravel(),cap.ravel(),minlength=b.n)
    liquid = c["flow_kg_s"][b.index]*c["water_cp_J_kgK"]*c["residence_s"]
    body = model_basis[:-1]
    assert np.max(np.abs((model_basis.T*np.r_[solid,liquid])@model_basis-np.eye(model_basis.shape[1]))) < 1e-9
    projected = np.vstack([sensors@body, solid@body, liquid*model_basis[-1], pad_ledger@body, rad_ledger@body,
                           cooling@body - cooling.sum()*model_basis[-1]])
    # Original probe IDs 1,2 on the front and 3…6 on the back.
    return dict(id=f"M{b.index+1}", xyz_mm=(sensors@b.xyz*1000).tolist(), projection=projected.tolist())


def heat_record(blank, total):
    k = blank.index
    ids = blank.top.ravel()
    unit = blank.euv[ids]
    area = blank.node_area[ids]
    assert unit.min() >= 0 and area.min() > 0 and abs(unit.sum()-total[1]) < 1e-14
    return dict(id=f"M{k+1}", grid=list(blank.top.shape),
                incident_fraction=float(total[0]), absorption_fraction=float(total[1]),
                reflected_fraction=float(total[2]), parasitic_fraction=float(total[3]),
                stop_loss_fraction=float(total[4]), node_W_per_W=unit.tolist(),
                area_m2=area.tolist(), y_mm=(blank.y*1000).tolist(), width_mm=(blank.width*1000).tolist(),
                ir_centers_mm=(blank.ir_xy*1000).tolist() if k < 2 else [],
                ir_node_W_per_W=blank.ir[ids].T.tolist() if k < 2 else [])


def encode_paths(out, key, blanks, optics_sample):
    """Pack exact bilinear Q1 weights and vector projection, in nm per nm."""
    s = optics_sample
    for b in blanks:
        xy = s.trace["xy"][b.index, s.m]
        cos_signed = s.trace["signed_cos"][b.index, s.m]
        interp = b.interpolate(xy * .001, b.top)
        assert np.all(np.diff(interp.indptr) == 4)
        nodes = interp.indices.reshape(-1, 4)
        offsets = np.array([0, 1, b.top.shape[1], b.top.shape[1]+1])
        assert np.all(nodes == nodes[:, :1] + offsets) and np.max(nodes) <= 65535
        weights = interp.data.reshape(-1, 4)
        _, sx, sy = b.surface.sag(*xy.T)
        n = np.stack([-sx, -sy, np.ones_like(sx)], axis=1)
        n /= np.linalg.norm(n, axis=1)[:, None]
        proj = 2 * cos_signed[:, None] * n
        k = key + f".M{b.index+1}"
        out.add(k + ".node", nodes[:, 0], "<u2")
        # fx, fy and projection. Derive the four weights by bilinear interpolation.
        fx = weights[:, 1] + weights[:, 3]
        fy = weights[:, 2] + weights[:, 3]
        assert np.max(abs(weights[:, 3] - fx * fy)) < 2e-15
        out.add(k + ".ray", np.column_stack([fx, fy, proj]))


def package(bundle, data, lift_precision):
    files, model = trusted_files(bundle)
    sys.path.insert(0, str(files["cold.py"].parent))
    import cold
    import imaging
    import optics
    import fem
    Blank = bind_front_blank(fem)
    cfg = cold.configuration()
    xy = [imaging.field(x, cfg) for x in cfg["field_x_mm"]]
    nominal = [imaging.Abbe(v, cfg) for v in xy]
    extended = [imaging.Abbe(v, cfg, True) for v in xy]
    heat, totals, reflectance = cold.load_bundle(nominal, cfg)
    alt, _, _ = cold.load_bundle(extended, cfg)
    with np.load(files["cold_survey.npz"], allow_pickle=False) as z:
        survey = z["footprint_mm"]
    blanks = []
    for j, (pos, weight) in enumerate(heat):
        rim = np.concatenate([survey[j], pos, alt[j][0]])
        blanks.append(Blank(optics.MIRRORS[j], rim, pos, weight, j, cfg["cells"][j], cfg))
    records = [heat_record(b, totals[i]) for i, b in enumerate(blanks)]
    assert abs(float(totals[:, [1, 3, 4]].sum() + totals[-1, 2]) - 1) < 1e-13
    data.mkdir(exist_ok=True, parents=True)
    write_json(data / "footprints.json",
               dict(protocol="litholab-footprints/1", model=model,
                    reference="M1 entrance, 13.5 nm, nominal ray bundle",
                    mirrors=records))
    best = json.loads(read_json(files["locks.json"]))["best"]
    protocol = json.loads(read_json(files["protocol.json"]))
    out = Archive()
    surfaces, probes = [], []
    with np.load(files["weights.npz"], allow_pickle=False) as coeff:
        for j, b in enumerate(blanks):
            prefix = f"M{j+1}"
            face = b.top.ravel()
            V, K, B, U = [coeff[prefix + "_" + name] for name in ("V", "K", "B", "U")]
            assert np.array_equal(face, np.arange(len(face))) and len(V) == b.n + 1
            assert np.max(abs(V[face].T @ b.euv[face] - B[:, 0])) < 1e-12
            assert np.max(abs(V[face].T @ b.ir[face] - B[:, 1:5])) < 1e-12
            _, sx, sy = b.surface.sag(*(1000*b.xyz[face, :2].T))
            normal = np.column_stack([-sx, -sy, np.ones(len(face))])
            normal /= np.linalg.norm(normal, axis=1)[:, None]
            surfaces.append(dict(id=prefix, grid=list(b.top.shape), n=b.n,
                                 r=len(K), absorption=records[j]["absorption_fraction"],
                                 flow=cfg["flow_kg_s"][j]))
            probes.append(probe_record(b,V,fem))
            out.add(prefix + ".K", K)
            out.add(prefix + ".B", B)
            out.add(prefix + ".V", V)
            out.add(prefix + ".U", U[:3*len(face)]*1e9, "<f4" if lift_precision == 32 else "<f8")
            out.add(prefix + ".normals", normal)
            out.add(prefix + ".xyz", b.xyz[face])
            out.add(prefix + ".unit", b.euv[face])
    write_json(data/"probes.json", dict(protocol="litholab-sensors/1", mirrors=probes))
    fields = []
    with np.load(files["S_fast.npz"], allow_pickle=False) as z:
        pose = z["S_fast"] * z["unit_steps"]
        iy = list(z["axes"]).index("M2.Ry")
        angle_scale = float(z["unit_steps"][iy])
    trim = np.asarray(best["fast"])
    # Project the scalar M2.Ry bounded least-squares normal equation onto
    # the six sets of front-surface degrees of freedom. Only piston is removed
    # when computing this prior. The final score still uses the full native image.
    prior = [np.zeros((b.top.size, 3)) for b in blanks]
    fixed_pose = trim.copy()
    fixed_pose[iy] = 0.
    trim_den = .012**2
    trim_fixed = 0.
    for i, (field, ab) in enumerate(zip(xy, nominal)):
        pupil = cold.Pupil(field, 45)
        for channel, p in [("p", pupil), ("a", ab)]:
            prefix = f"F{i}.{channel}"
            if p is pupil:
                zernike = pupil.Z
                baseline = pupil.cold
                ortho, _ = np.linalg.qr(np.column_stack((np.ones(len(p.uv)), p.uv)))
                out.add(prefix+".q", ortho.T)
                out.add(prefix+".uv", p.uv)
            else:
                zernike = imaging.fringe_basis(ab.uv[ab.m])
                baseline = ab.cold_opd_nm[ab.m]
                out.add(prefix+".modes", np.column_stack((ab.source_index[ab.m], ab.orders[ab.m])), "<i2")
                out.add(prefix+".mask", np.column_stack((ab.mask[ab.m].real, ab.mask[ab.m].imag)))
                ref = ab.measure(ab.image(np.zeros(ab.m.sum())), 8)
                assert np.isfinite(ref).all() and np.all(ref[8:] > 0)
                out.add(prefix+".measure", ref)
            F = zernike @ pose[i]
            if p is pupil:
                v = F[:, iy]
                w = (v - v.mean()) / len(v)
                trim_den += float(w @ v)
                trim_fixed += float(w @ (F @ fixed_pose))
                for b in blanks:
                    coords = p.trace["xy"][b.index, p.m]
                    signed = p.trace["signed_cos"][b.index, p.m]
                    _, sx, sy = b.surface.sag(*coords.T)
                    n = np.stack([-sx, -sy, np.ones_like(sx)], axis=1)
                    n /= np.linalg.norm(n, axis=1)[:, None]
                    cols = b.interpolate(coords * .001, b.top)[:, :b.top.size]
                    prior[b.index] += cols.T @ ((2 * signed * w)[:, None] * n)
            out.add(prefix+".base", baseline + F @ trim)
            out.add(prefix+".slope", F[:, iy] / angle_scale)
            encode_paths(out, prefix, blanks, p)
        fields.append(dict(mm=cfg["field_x_mm"][i], pupil=len(pupil.uv),
                           ns=int(ab.ns), n=int(ab.npix), modes=int(ab.m.sum()),
                           level=float(ab.level), period=float(ab.period)))
    for j, array in enumerate(prior):
        out.add(f"M{j+1}.trim", array)
    spec = dict(engine=model, sourceSha256=sha(files["weights.npz"]),
                trim=dict(den=trim_den, fixed=trim_fixed, scale=angle_scale, bias=float(trim[iy])*angle_scale),
                wavelength_nm=cfg["wavelengths_nm"], cp=cfg["water_cp_J_kgK"],
                step=protocol["half_step_s"], mirrorBias=protocol["A"]["A0"],
                zeroExpansion_K=best["zc"], base_K=cfg["material"]["T_ref_K"],
                surfaces=surfaces, fields=fields)
    assert sum(s["n"]+1 for s in surfaces) == 4666 and sum(s["r"] for s in surfaces) == 128
    out.save(data/"g3.bin", spec)
    summary = dict(protocol="litholab-solver/1", model=model,
                   binary="g3.bin", bytes=(data/"g3.bin").stat().st_size,
                   sha256=sha(data/"g3.bin"), liftPrecision=lift_precision,
                   weights_sha256=spec["sourceSha256"], footprints_sha256=sha(data/"footprints.json"))
    write_json(data/"manifest.json", summary, True)
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path, help="Path to your trusted original G3 physics_bundle")
    parser.add_argument("--out", type=Path, default=WEB / "data/solver")
    parser.add_argument("--lift-precision", choices=(32, 64), type=int, default=32)
    args = parser.parse_args()
    if args.out.resolve().is_relative_to(args.bundle.resolve()):
        parser.error("Choose a new output folder outside of the original project bundle.")
    package(args.bundle.resolve(), args.out.resolve(), args.lift_precision)
