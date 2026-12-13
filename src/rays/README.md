# 六镜光路、落点和逐面重追

这组纯 JavaScript 模块将同一帧的表面位移和 M2 姿态用于三种计算。

| 要回答的问题 | 接口 | 固定的条件 |
| --- | --- | --- |
| 和既存三视场主光线相比，哪一段变长了？ | `trace` → `compareRays` | 晶圆上的视场和发射瞳坐标。从 M6 反向追到 M1 |
| M2 调姿后，光往何处去？ | `traceForward` → `compareRays` | 物面上冷态入射的位置与方向。从 M1 正向追到 M6 |
| 若重新求交、反射、判光阑，成像还合格吗？ | `recheck` | 输入位移和执行器读数。重追各瞳点及衍射级次，重新计算三个视场的晶圆空中像 |

入口光学参数取自 [US20260016756A1，图 2](https://patents.google.com/patent/US20260016756A1/en) 和 G3 教学研究模型。模型包含 13.5 nm、NA 0.33、三个狭缝视场和六个自由曲面。镜坯、热边界、支撑和配平采用研究模型设定。没有设备测量或厂商标定结论。

## 一次读出两种射线

以下示例以仓库根目录为当前目录，适用于 Node.js 22.12 以上。浏览器侧可以将二进制位移包与源代码一同打包，也可以通过 HTTP 按需读取。

```js
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {trace,traceForward,compareRays} from './src/rays/index.js'
import {decodeVectors} from './src/rays/vectors.js'
import {recheck} from './src/rays/recheck.js'

const run=JSON.parse(gunzipSync(readFileSync('data/e04/e04.json.gz')))
const enrich=decodeVectors(readFileSync('data/rays/e04-vectors.bin'))
const earlier=enrich(run.frames[70])
const current=enrich(run.frames[78])
const drift=compareRays(trace(current,1),trace(earlier,1))
console.table(drift.segments)

const shifted={...current,actual:{...current.actual,angle:0.005}}
const nearAxis={uv:[0.05,0]}
const actuator=compareRays(
  traceForward(shifted,1,nearAxis),
  traceForward(current,1,nearAxis))
console.table(actuator.shifts_nm)
const result=recheck(current,{detail:false})
console.log(result.status,result.score,result.fields.map(f=>f.centroid_nm))
```

`trace(frame,fieldIndex,{uv})` 与 `traceForward` 采用相同参数。视场编号 0、1、2 分别对应 −13、0、+13 mm。缺省光线是中心场、归一化瞳坐标 [0,0]。用 `traceFan(frame,fieldIndex,launches)` 或 `traceForwardFan` 一次传入多个 [u,v] 坐标。发射范围按 G3 采样圆限制到半径 1.07，是否通过另看 `admitted`。

- `points`、`cold` 分别给出当前和理想冷态的八个世界坐标，单位 mm，顺序均为物面、M1 至 M6、晶圆。反向重追的 `hits[j].direction` 朝向物面，正向则朝向晶圆。若光线被截，保留的延拓几何只用于诊断，不能画成透过的光束。
- `hits[j].local_mm` 为局部材料坐标 [x,y]。观察 `surface_mm` 读取含位移后的局部三维点，观察 `point` 读取世界坐标。法向 `normal` 指向局部 +z 一侧，入射角 `incidence_deg` 从法线算起。
- `compareRays(a,b)` 给出当前 a 相对参考 b 的几何长度差 `pathDelta_nm`、七段 `segments`、各交点三分量 `shifts_nm`。各段 `angle_urad` 是两条线段方向的夹角大小。可以直接比较归档 `chiefRay` 的 `xyz_mm`，须保持同一视场、发射条件和坐标约定。
- `opdShift_nm` 是反追时按目标物点和物方方向修正端点后的单射线光程增量。正向追迹和仅有坐标的归档比较返回 null。不能用一条射线的几何长度差替代全瞳去倾斜 RMS，也不能将 `waferShift_nm` 的单射线落点变化当作 Abbe 空中像质心偏移。
- `changedCells` 列出两次求交所用 Q1 单元不同的镜片。局部切向量可跨单元跳变。117 s 仅将 M2 绕局部 y 转动 +0.005 µrad，中心射线跨过 M3 至 M6 的单元边界，晶圆落点 x 变化约 −3.382 nm。[0.05,0] 邻近射线保持在同一组单元，约 −3.818 nm。该差别应结合网格加密和全瞳结果分析。

## 几何、位移和测点

`geometry[i]` 给出 M1 至 M6 的 G3 原生前表面。每个 `grid` 为 [行, 列]，`xyz_mm` 和 `normals` 均为按行排列的三元组。沿每行，x 从负半宽到正半宽，行间 y 递增。半宽表 `width_mm` 随 `y_mm` 变化。毫米制镜坯厚度 `thickness_mm` 沿局部 +z 施加。旋转矩阵 `rotation` 三列依次为局部坐标轴在世界系的表示，`center_mm` 是处方顶点。

`poses(frame)` 返回当前六镜刚体位姿，`pointWorld(pose,p)` 和 `pointLocal(pose,q)` 分别正、反变换。M1/M2 绕各自的处方顶点按局部内禀 XYZ 旋转。晶圆姿态绕像面原点处理。这里仅开放 `actual.angle`，表示相对既有配平的 M2 局部 Ry 增量，单位 µrad。其余姿态采用 G3 配平，外部数据需要遵守这项约定。若需要放大转角，只在生成展示网格时调用 `poses(frame,视觉倍率)`，物理重追仍用真实姿态。

传入 `null` 表示理想冷态，既无热位移也无配平。E04 的 0 s 为 6 W 热平衡，已经有位移与配平，做时间差分时应显式选取这帧。非空帧必须有六面镜的位移和 M2 实际角度。优先读取每面镜 `xyz_displacement_nm`，按 [dx₀,dy₀,dz₀,dx₁,…] 排列。仅有 `normal_nm` 的帧用各节点法向乘标量重构位移，输出 `mode='normal'`。这一路径忽略了面内位移。接入方还需核实原生节点位置、方向与排序，仅凭相同数组长度不足以确认配准。

每条光线求解两个材料坐标及沿射线的距离。带位移的表面为
`S(x,y) = [x,y,sag(x,y)] + U(x,y)`。位移采用 Q1 双线性插值，材料横坐标 `s = x / w(y)`。求固定 x 处的纵向导数时包含半宽 w 的变化。两条切向量的叉积给出局部法向。求交残差阈值为 5×10⁻¹¹ mm，用于控制数值迭代。它不代表镜面加工精度。长度差通过长度平方差除以长度和计算，避免直接对米级总长作皮米级差分。

## 全瞳重追与合格判据

`recheck(frame,{detail:true})` 是同步函数，宜在 Worker 中执行。每个视场从 1,517 个瞳坐标与 464 个衍射级次发射，使用变形表面、镜坯边界和 M5/M6 之间的多边形光阑。若通过级次变化，会重建相干叠加计划。求波前 RMS 时去除常量与倾斜。成像保留倾斜，按 24 个光源点分别合成复振幅、按强度平均，使用 96 nm 周期、64×64 晶圆空中像及 x = 12 nm 测线。`detail:false` 省去输出的场数组。

| status | valid | passed | score |
| --- | --- | --- | --- |
| pass | true | true | 三场最坏归一化误差 ≤ 1 |
| overlimit | true | false | 至少一项超过限值 |
| missing-roots | false | false | null，至少一个视场的四个有向交点不齐 |
| invalid | false | false | null，见 error |

J 使用波前 RMS 0.65 nm、逐轴像心偏移 1.20 nm、两处线宽漂移各 1.50 nm、相对边缘裕量下降 18% 的研究限值。判定直接比较原始数值。6 W 平衡下 M2.Ry 相对配平 +0.00104023 µrad 的特选样本，线性读数 J 约 1.000031，逐面重追约 0.999963。临界处应检查两套结果及模型假设。

该接口只重算输入位移对应的光学过程。几何重追可以使用降阶模型重建的位移、已配准的外部数据或仅法向的近似。热力全阶计算仍是单独的证据层。

## 光斑回馈

`thermalFootprints(frame)` 来自 [footprints.js](footprints.js)。其输入为实幅位移和真实执行量。理想冷态光路建立固定的物方入射点和方向，按掩模各衍射级次复系数的模平方加权。正向逐面求交、反射和分配热源。后续被光阑挡掉的光仍参与 M1 至 M5 吸热，M6 只接收通过光阑的入射束。每次推进都检查吸收、杂散分配、截断和末端反射的能量账。

`weights[j]` 是第 j 面镜各前表面节点的吸收功率，归一到 M1 镜前每 1 W 入射。它不是 W/m²，转换为面积密度前要除以对应节点面积。用 `solver.stepWithFootprints` 提交一次权重，或由 `solver.coupledStep` 进行步内迭代。读取 `relative_L1` 比较当前与理想冷态各节点吸收功率差的绝对值之和除以该镜冷态总吸收。读取 `max_hit_shift_nm` 查看镜面局部材料坐标的最大平面落点偏移。

### 按需读取光斑落点

```js
import {thermalFootprints} from './footprints.js'

const result = thermalFootprints(frame, {landings: true})
const m5 = result.landings[4]
const m5Incident_W = m5.incident_W_per_W.reduce((s, w) => s + w, 0) * m1Incident_W
```

普通调用保持原有返回结构。传入 `{landings:true}` 后，程序在同一次正向求交中额外保存六组落点，按 M1 至 M6 排列。每组的 `id` 为镜号，`count` 为实际击中镜坯的样本数。数组按落点逐行连续存储，行号 i 从零起算。

| 字段 | 类型 | 第 i 行的含义 |
| --- | --- | --- |
| `world_mm` | Float64Array | 从 3i 起取三项，得到 G3 世界坐标中的实际交点，单位 mm，含该帧的位移与姿态 |
| `local_mm` | Float64Array | 从 2i 起取两项，得到名义镜面上的材料坐标 x、y，单位 mm。热态的面内位移尚未加到这两个数上 |
| `incident_W_per_W` | Float64Array | 第 i 项是抵达本镜时、尚未扣除本镜吸收与反射损失的功率权重，以 M1 镜前总入射 1 W 为基准 |
| `fieldIndex` | Uint8Array | 第 i 项取 0、1、2，对应像侧 X 为 −13、0、+13 mm 的三个视场 |

所有落点按视场及 [衍射级次生成顺序](diffraction.js) 排列。未击中镜坯或被光阑截断后，下游镜面不保留该条记录，跨镜行号可能发生变化。冷态和本次复核帧中，M1 至 M5 各有 1,392 个落点。M5 反射后的 200 个级次被光阑截去，M6 保留 1,192 个，三个视场分别为 397、398、397 个。各镜的入射权重之和等于同一次返回的 `mirrors[j].incident_fraction`。要计算某一视场贡献，请按 `fieldIndex` 筛选后直接求和，保留三视场共同归一化的基准。

在整机上标记交点可对 `world_mm` 使用[整机变换](../model/register.js)。在局部曲面上叠加光斑可按 `local_mm` 定位材料点，再按当前姿态和显示倍率绘制。切勿对实际世界交点重复施加形变。每条光线的权重以 W/W 表示，不能直接标成 W/m²。显示连续热流密度时，应使用上文的节点吸收功率与对应面积。

每次显式请求都会分配独立且按实际条数裁短的数组。将这些数组的 `buffer` 转交给其他线程不会分离入射束缓存、用户输入或其它调用的结果。[自动检查](../../tests/rays/landings.test.mjs)覆盖冷态、三组 E04 复核帧、固定热场下的 M2 调姿与仅法向输入。可用 `node --test tests/rays/landings.test.mjs` 复核坐标、能量及缓冲区所有权。

这条试验分支沿用固定照明、掩模谱、反射率及寄生损失。单步能量闭合只检验数值分配。移动足迹下的热降阶模型误差、材料参数和污染演化仍需独立标定或高保真对照。

## 复现与误差

[完整数值记录](../../tests/rays/verification.json) 中，三个历史热力全阶复核时刻为 105、117、180 s，共九个视场样本。与全阶重追相比，三分量重建的主光线最大坐标分量差约 0.000410 nm、最大总长差约 0.0000164 nm，三时刻最大绝对 J 差约 0.00000528。仅法向近似对应的三个值为 0.296 nm、0.0105 nm、0.000755。它们是这些样本的差值，不构成其他工况下的误差上界。全部 121 个 E04 采样时刻的新光学重追和原线性判定相同，首次不通过均在 117 s。

在仓库根目录使用以下命令。

```sh
node --test tests/rays/*.test.mjs
node tools/rays/verify.mjs
```

生成数据和回归证据的步骤见 [导出说明](../../tools/rays/README.md)。
