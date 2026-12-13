# 来源与范围

## 研究计算

本仓库随附 G3-20261126-v1 + M1-F01-v1 六镜研究算例的可视化记录、浏览器求解系数、逐面追迹程序和数值复查。E04 是 M1 镜前带内功率从 6 W 到 12 W 的研究仿真。自有资料按 [MIT 许可](../LICENSE)开放。复用数据时建议同时给出模型标识、所用文件和版本、采样时刻、功率参考面及相应限制。

| 内容 | 位置 | 用途 |
| --- | --- | --- |
| 物理帧、决策、复核 | [E04 全精度记录](../data/e04/e04.json.gz) | 121 帧，25 次决策，3 次同源全阶复核。导出时采用字段白名单 |
| 轻量索引与场块 | [数据目录](../data/e04) · [打包脚本](../tools/prepare_record.py) | 标量保留原精度，温度、法向位移、波前和晶圆像按 11 帧一组以 Float32 传输 |
| 三分量位移 | [向量包](../data/rays/e04-vectors.bin) · [构建说明](../tools/rays/README.md) | 仅对内置 E04 样本按时刻还原。外部帧不能借用此包 |
| 降阶系数 | [系数清单](../data/solver/manifest.json) · [复算说明](../src/solver/README.md) | 热、力、光、虚拟测点和调控预测。浏览器按需加载 |
| 数值测试 | [热力光对照](../tests/solver/verification.json) · [光路与装配](optical-audit.md) | 原始计算一致性、几何抽样及边界。不代表独立的实机计量 |
| 交换样例 | [examples](../examples) | 除六镜关键帧外，这些 CSV 用于教学与接口测试。测温样例在虚拟测点上加入了合成偏差 |

原始机器路径、执行日志、个人标识和其他项目资料不属于公开包。网页和复查使用随仓库提供的数值文件即可。少数面向模型维护者的转换脚本需要原工程的输入包，见各自的使用说明。

## 光学和原理资料

- 六镜几何采用公开专利 [US20260016756A1 的图 2 方案](https://patents.google.com/patent/US20260016756A1/en)及 G3 研究模型的热网格、配平和边界。整机外围结构、自定义支承和上游照明为本项目构造的教学装配。参见[六镜支承与晶圆承载](carriers.md)。
- 光源经过单滴展靶、电离、EUV 发射、集光与中间焦点。参照 [ASML 的光源说明](https://www.asml.com/en/technology/lithography-principles/light-and-lasers)、[ARCNL 的锡滴发生与整形资料](https://ir.arcnl.nl/pub/52/2019-Kurilovich.pdf#page=19)和 [MIT 毛细不稳定性讲义](https://thales.mit.edu/bush/wp-content/uploads/2012/09/pipes.pdf)。镜头跟踪单颗主滴。两道光幕记录同一滴经过两个位置的时间。
- 打靶之后的碎屑输运依据 Wen-Sheng Meng、Chao-Ben Zhao、Jian-Zhao Wu、Bo-Fu Wang、Quan Zhou、Kai Leong Chong 的 [Simulation of flow and debris migration in extreme ultraviolet source vessel](https://doi.org/10.1063/5.0190136)，Physics of Fluids 36, 023322 (2024)。1 m/s 与 50 m/s 引导镜头解释论文中的不同输运路径。曲线为定性重绘，不能从示意粒子数估计论文统计比例。文件模式直接显示导入的时空点。
- 投影、扫描与光刻胶分别参照 [ASML 投影光学](https://www.asml.com/en/technology/lithography-principles/lenses-and-mirrors)、[同步扫描与控制](https://www.asml.com/en/technology/lithography-principles/mechanics-and-mechatronics)和 [JM³ 的 EUV 光刻胶研究](https://doi.org/10.1117/1.JMM.17.4.043506)。工艺特写描绘正性化学放大胶和单镶嵌工艺。网站的一维二元光栅实验独立于 G3 三场成像。
- 更多原理依据见[分节参考](../tour/src/science.js)与[资料目录](../tour/src/data.js)。文献、专利和第三方网站不随本项目一并授权。项目不代表相关作者或设备厂商。

## 软件与声音

三维绘制采用 Three.js，图标使用 Lucide，压缩与解压使用 fflate。开发与几何复测还使用 esbuild、three-mesh-bvh 和 @napi-rs/canvas。各项目许可见[第三方声明](../THIRD_PARTY_NOTICES.txt)。

解说使用本项目中文文稿与 [Kokoro-82M-v1.1-zh 的预置音色](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh/tree/main/voices)在本地合成。两种声线为 `zf_001` 和 `zm_009`。站内分发合成后的 MP3、文稿与同步时间，不包含模型权重或真人录音。相关文件为[研究演示文稿](../assets/guide/script.json)、[部件解说稿](../tour/narration.json)和[合成脚本](../tools/narrate.py)。合成脚本只在准备好本地语音模型环境后使用，访问网页无需语音服务。
