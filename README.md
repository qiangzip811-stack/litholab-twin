# LithoLab Twin

[打开整机](https://qiangzip811-stack.github.io/litholab-twin/) · [查看 117 秒的 M1](https://qiangzip811-stack.github.io/litholab-twin/?view=inspect&at=117&mirror=M1&layer=temp) · [从单颗锡滴开始](https://qiangzip811-stack.github.io/litholab-twin/?view=learn&chapter=micro-3) · [导入数据](https://qiangzip811-stack.github.io/litholab-twin/?view=data)

LithoLab Twin 是一个可在浏览器内运行的 EUV 光刻机数字孪生研究原型。整机、光路和物理场使用同一套三维装配。模型支持 E04 瞬态回放、六镜自由曲面追迹、导入工况、局部测温和调控推演。公开站与原有 LithoLab 站点分开部署。

[![整机和光路](assets/machine.webp)](https://qiangzip811-stack.github.io/litholab-twin/)

## 第一次使用

1. 打开整机，跟随橙色驱动光和紫色 EUV 示意光束。光路演示一遍后保留。底部的播放键单独控制物理时间。使用“自动演示”跟随带中文讲解的 E04 实验。
2. 点“投影物镜”或镜号。拖动改变视角，滚轮或双指缩放。在同一面镜上切换吸收热流、温升、法向位移、冷态参考及背部支承。
3. 在“运行事件”里选 84 s，对照预警时的候选预测与 99 s 的存档成像。再选 117 s，检查 +13 mm 视场的像心偏移。再切到“光路”，分别用晶圆反追和物面正追观察七段长度与落点变化。
4. 在“主动调控”打开“载入对照实验”，选 M2 正向转角，运行推演。在调姿、光路、像面差值之间切换，按“回看调节过程”查看同一次计算。返回母工况仍可从原时刻继续。
5. 在“数据接入”试用[工况排程](examples/schedule.csv)或[测温核验](examples/sensor-check.csv)。也可以选择自己的本地文件。单独的测量记录保留其坐标、参考面和时钟。

[![M1 原生测点与镜座](docs/mirror.png)](https://qiangzip811-stack.github.io/litholab-twin/?view=inspect&at=117&mirror=M1&layer=temp)

## 有哪些计算

| 层次 | 网站如何使用它 | 可复核的记录 |
| --- | --- | --- |
| 设备与工艺 | 同一台整机的局部剖视、光源、掩模、晶圆与洁净室搬运。35 个讲解章节、两种普通话音色、6 个工业场景镜头 | [机构和晶圆](docs/carriers.md) |
| 投影光学 | G3 六镜有效面、局部法向、孔径与姿态。以实际位移正追或反追，也可重算三场成像 | [光学方法](src/rays/README.md) · [装配审查](docs/optical-audit.md) |
| 热与结构 | 4,666 个热自由度的 128 维降阶系统，液冷、四区加热、热弹性位移和 M2 局部转角 | [求解器](src/solver/README.md) · [数值对照](tests/solver/verification.json) |
| 成像与调控 | 三个视场、24 个光源离散点、64 × 64 空中像。可比较保持、机械、热控和联合四个候选方案 | [工况与判定](docs/experiment.md) |
| 光斑反馈 | 可选的研究计算。1,392 条带权光线正向追迹，迭代更新下一热状态实际使用的节点热源 | [面积与热流测试](tests/solver/flux.test.mjs) |
| 数据协作 | 六镜物理帧、控制排程、标量、锡滴测量、碎屑轨迹、集光镜面元、中间焦点和测温残差 | [文件与接口](docs/README.md) · [局部坐标](docs/local-fields.md) |

**使用范围**　E04 是研究模型的仿真记录。光源腔、上游照明、真空、机械支架、工艺动画和放大镜头含教学设计。模型没有实机几何标定、实验验收或硬件控制通道。紫色用于表示肉眼不可见的 EUV。角度、位移和光路差异的显示放大均不参与物理计算。

## 在本地运行

网页的已构建文件随仓库提供。浏览器访问 GitHub Pages 无需安装依赖。自行开发建议 Node.js 22.12 或更高版本。

```sh
npm ci
npm run build
npm test
npm run serve
```

访问 [本地预览](http://127.0.0.1:4388/litholab-twin/)。端口被占用时可用 `node tools/serve.mjs 4390`。需要一份无需网络的单文件时运行 `npm run build:offline`，再直接打开 `local/LithoLab-Twin.html`。

- `npm run audit:geometry` 复测冷态、热态和调姿后的实际三角面、连杆、光阑与样本传输。
- `node tests/solver/report.mjs --feedback` 复核降阶模型、E04 和反馈源项。
- `npm run serve:live` 仅在同一台电脑显式启用只读采样。见[协作说明](docs/README.md#本机只读采样)。
- 浏览器首次进入按需加载字段组。完整的 [E04 可视化帧](data/e04/e04.json.gz)和[求解系数](data/solver/g3.bin)分别约 21.8 MB 与 7.3 MB。首屏不下载整份档案。物理场下载失败时可点“重新载入此帧”，会保留镜号和时刻。没有 WebGL 时可尝试[轻量入口](https://qiangzip811-stack.github.io/litholab-twin/?lite=1)。

## 分发

[下载离线单文件包](https://github.com/qiangzip811-stack/litholab-twin/releases/latest/download/LithoLab-Twin-Offline.zip) · [下载整机入口二维码](docs/litholab-twin-qr.png)

离线包解压后打开 `LithoLab-Twin.html`。在页面点“公开链接”可复制指向 E04 时刻和视图的链接。链接不包括用户选择的文件或本地试算。

## 来源和复用

本仓库原创程序、三维绘制逻辑、原创文稿及对应的公开研究数值包按 [MIT 许可](LICENSE)提供。保留[第三方软件声明](THIRD_PARTY_NOTICES.txt)。研究数据、示例、教材和首方代码的说明见[来源与范围](docs/sources.md)。第三方文献、专利和模型权重保持各自的权利与许可，仓库不分发论文全文、厂商 CAD 或语音模型权重。
