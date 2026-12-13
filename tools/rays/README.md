# 光线数据的导出与回归

站点已包含运行所需的紧凑处方、位移包、测试夹具与公开降阶算子。只读回归不需要原工程。下列路径均相对 GitHub 仓库根目录。

## 重新生成位移包

```sh
node tools/rays/pack-vectors.mjs
node --test tests/rays/*.test.mjs
node tools/rays/verify.mjs --save
```

第一条命令读 `data/e04/e04.json.gz` 与 `data/solver/g3.bin`，通过 `stepApplied` 逐步重建 121 帧的三分量位移，覆盖 `data/rays/e04-vectors.bin` 和 `data/rays/vector-hash.js`。公开的 E04 仿真帧保留原有标量和法向位移。重建三分量由浏览器降阶算子另算，不能用文件大小或数组完整性替代原位置移的物理验证。

第二条命令执行数值与 Worker 消息边界测试。第三条覆盖 `tests/rays/verification.json`，去掉 `--save` 可只读检查。不同 JavaScript 引擎的浮点末位可能略有变化，应对照绝对误差和实际判据。测试中冷、热轨迹只用于模型数值对照。

每帧按 M1 至 M6 排列前表面位移，共 932 个节点，每个节点依次保存 dx、dy、dz，单位 nm。将 121×2796 矩阵逐轮按最大残差元素做全主元低秩分解，直到每一项剩余绝对值不超过 10⁻⁹ nm。每一项基向量经有符号整数化，再作 ZigZag 和 7 位变长编码。121 个系数按 Float64 存储。21 个模态后共 137,213 字节，与公开 ROM 逐项对照最大差约 8.87×10⁻¹⁰ nm。

位移包采用小端存储。前 8 字节标识为 `E04XYZ01`，后续 4 个 Uint16 分别为帧数、总分量数、秩及每步十分之一秒数，随后 1 个 Uint32 为余下字节的 FNV-1a 检错值。数据区先写每帧 M2.Ry 相对增量，再写各秩的 Uint32 量化尺度、121 个 Float64 系数和 2796 个变长整数。SHA-256 在 [校验信息](../../data/rays/vector-hash.js) 中。解码后还需逐节点核对法向投影与原帧，不可用于其他运行。

## 根据源档案重新整理处方

下列操作仅在已有研究档案的独立副本中需要。网页运行和上述回归均可直接使用仓库已发布的 [紧凑处方](../../data/rays/g3.js)。

```sh
python tools/rays/export.py --fig fig2.json --config config.json --mesh native_fields.npz --e04 E04.json.gz
```

脚本需要 Python 和 NumPy。四个输入按使用者自己的文件位置提供，分别为 [公开专利的图 2](https://patents.google.com/patent/US20260016756A1/en) 对应数值、G3 教学研究配置、六镜前表面场档案、带已有全阶主光线核验的原始序列。脚本将网格与 `data/solver/footprints.json` 的全精度纵坐标和半宽核对，只保留必要的数值。导出的 `tests/rays/e04-chief.json` 允许脱离大运行包比较三时刻、三视场的主光线。脚本不会启动工程软件，不编辑原始输入。

[接口与物理口径](../../src/rays/README.md)
