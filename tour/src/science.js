// Scientific annotations use only published references and explicit teaching assumptions.
const arc='https://ir.arcnl.nl/pub/52/2019-Kurilovich.pdf#page=19',paper='https://doi.org/10.1063/5.0190136'
const asml='https://www.asml.com/en/technology/lithography-principles/'
export const docs=[
 ['喷嘴与射流','流量怎样约束喷嘴出口速度？','流量 Q → 平均速度 u → 扰动间距 λ','Q = π R₀² u　　λ ≈ u / fₚ',
  'R₀ 是射流半径，u 是截面平均轴向速度。均匀、不可压、圆形液柱的体积流量等于面积乘速度。若扰动随流前进，压电驱动每周期写入一个波长，fₚ 为驱动频率。',
  '外加扰动帮助控制液柱断裂的节奏。本例跟踪一颗由射流断裂形成的主滴。射流的驱动频率与实际到靶频率需要分别测量。',arc,'Kurilovich · 液滴发生与整形'],
 ['射流断裂','哪些起伏会被表面张力放大？','初始半径 R₀ → 轴向波长 λ → 颈缩与断裂','k = 2π / λ　　kR₀ < 1',
  '理想无黏圆柱液柱的小轴对称扰动，在波长超过初始圆周长时可增长。表面张力倾向于减小总界面面积。足够长的起伏会使液柱向收缩成滴的方向演变。',
  '该判据只确定线性阶段是否不稳定。实际断裂距离、时间与卫星滴数还受黏性、速度分布和驱动波形影响。','https://thales.mit.edu/bush/wp-content/uploads/2012/09/pipes.pdf','MIT · 毛细不稳定性'],
 ['单滴飞行与同步','知道两次过幕时刻，怎样推算到靶时间？','过幕时刻 t₁、t₂ → 飞行速度 → 到靶时刻','v = L / (t₂ − t₁)　　t靶 = t₂ + d / v',
  'L 是两道光幕的轴向间距，d 从第二道光幕量到靶点。假设同一滴沿直线匀速飞行，两次检测必须匹配同一颗锡滴。',
  '举例，若两幕间距为 1 mm，过幕时间差为 20 μs，则滴速为 50 m/s。第二幕距靶点 2 mm 时，锡滴还要飞行 40 μs 才能到靶。','https://patents.google.com/patent/US9241395B2/en','光幕检测与时序 · 公开专利示例'],
 ['双脉冲打靶','锡滴与激光各自承担什么作用？','预脉冲展靶 → 主脉冲电离 → 带内辐射','Eγ = hc / λ　　13.5 nm → 约 91.8 eV',
  '预脉冲使液滴展开，主脉冲与展开的锡靶耦合。高温等离子体中不同电荷态的锡离子发出许多谱线。式中 h 是普朗克常数，c 是真空光速，Eγ 是单个光子的能量。',
  '以 ASML 公开示例的约 70 m/s、每秒五万次估计，相邻靶滴约隔 20 μs，间距约 1.4 mm。这里的间距估算假定每颗靶滴对应一次发光。',asml+'light-and-lasers','ASML · 激光与锡滴'],
 ['低速输运','发光后，锡碎屑从哪里离开？','入口氢气 → 颗粒减速 → 输运与排出','L ∶ W ∶ H = 2 ∶ 1 ∶ 1　　uᵢₙ = 1 m/s',
  '孟文盛、赵超本、吴建钊、王伯福、周全、庄启亮在 2024 年的研究中，采用高为 1 m 的矩形腔。左壁中心进气，底部 x = 1.5 H 处排气，进出口直径均为 0.25 H。颗粒从 x = 0.5 H 的中轴位置释放。',
  '论文图 8 展示低速条件下由出口排出的颗粒。本文动画用人工曲线解释这条输运路径，不复现 DNS 轨迹或统计比例。',paper,'Meng 等 · Physics of Fluids 36, 023322 (2024)，图 3、8'],
 ['高速撞壁','为什么加快吹扫未必有利？','强射流 → 端壁冲击与回流 → 部分黏附','uᵢₙ = 50 m/s　　dₚ ≤ 0.4 μm',
  '同一论文图 9 中，强射流贯穿腔体并冲击端壁。作者报告，在该高速算例里，小颗粒会随气流冲向壁面并黏附。这里的 dₚ 是锡碎屑直径，与发光前的完整锡靶滴属于不同尺度。',
  '边界为论文的简化算例。图中粒子数、颜色、时间和路径为定性示意。该研究讨论打靶后的腔内迁移，前端喷嘴和成滴的依据另列。',paper,'Meng 等 · Physics of Fluids 36, 023322 (2024)，图 9'],
 ['多层膜反射','单个界面的反射很弱，怎样把光收集起来？','周期 d 与入射角 θ → 光程差 → 相干叠加','2 n d cos θ ≈ m λ',
  '相邻同类界面反射波在相位一致时相互增强。θ 从层内法线量起，m 为正整数级次。这里用等效折射率 n 接近 1 的周期结构解释相长条件。',
  '实用反射率还取决于复折射率、界面扩散、吸收与粗糙度。图中六对层只为看清相位关系。','https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html','ZEISS · 极紫外多层膜光学'],
 ['同步扫描','图形为什么不会被运动拖花？','掩模位移 → 投影倍率 → 晶圆台位移','v晶圆 = − v掩模 / 4',
  '在本页的 4 倍缩小系统中，掩模图形沿扫描方向的像速度反向且减为四分之一。晶圆与像保持同速，同一特征在狭缝经过的过程中便能落在相同的材料位置。',
  '这里展示等速扫描阶段。高数值孔径系统可能在两个方向采用不同倍率。',asml+'mechanics-and-mechatronics','ASML · 掩模与晶圆同步运动'],
 ['反射波前','面形误差怎样传到光学系统？','吸收功率 → 温升 → 位移 → 波前 → 空中像','|ΔOPD| ≈ 2 |uₙ| cos θ',
  '反射镜沿法向移动 uₙ 时，入射与反射两段的光程都受到影响。θ 是入射光与法线的夹角。近法线入射时，1 nm 的法向移动约对应 2 nm 的局部光程变化。',
  '需满足小扰动及几何光学近似。单个局部光程变化不能直接代替全系统波前 RMS 或图形位移。在六镜监测中切换波前和空中像，可对照同一时刻的结果。',asml+'lenses-and-mirrors','ASML · 投影光学与热效应']
]
export const principle=i=>({flow:docs[i][2],equation:docs[i][3]})
export function parseTin(text){
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(s=>s.trim())
 if(lines.length<2||lines.length>10001)throw Error('请提供表头与 1 至 10,000 条液滴记录。')
 const cells=line=>line.split(',').map(s=>s.trim().replace(/^"|"$/g,''))
 const head=cells(lines.shift()),a=head.indexOf('t1_us'),b=head.indexOf('t2_us'),c=head.indexOf('diameter_um')
 if(a<0||b<0||new Set(head).size!==head.length)throw Error('需要唯一的 t1_us 和 t2_us 两列，请参阅模板。')
 let lastA=-Infinity,lastB=-Infinity
 return lines.map((line,i)=>{
   const row=cells(line),t1=Number(row[a]),t2=Number(row[b]),diam=c>=0&&row[c]?Number(row[c]):null
   if(!row[a]||!row[b]||![t1,t2].every(Number.isFinite)||t2<=t1||t1<=lastA||t2<=lastB||!Number.isFinite(t2-t1)||row.length!==head.length)throw Error('第 '+(i+2)+' 行的两个时戳应为递增数字，同一滴需先经过 A 再经过 B。')
   if(diam!==null&&(!Number.isFinite(diam)||diam<=0))throw Error('第 '+(i+2)+' 行的非空直径应为正数。')
   lastA=t1;lastB=t2
   return {t1,t2,diam}
 })
}
export function calcTin(rows,L,d){
 if(!(L>0&&d>=0&&Number.isFinite(L+d)))throw Error('两幕距离需为正数，到靶距离需为非负数。')
 return rows.map(({t1,t2,diam})=>{
   const v=L*1000/(t2-t1),hit=t2+d*1000/v
   if(!Number.isFinite(v)||!Number.isFinite(hit)||v<=0)throw Error('超出可计算范围，请核对时戳和距离。')
   return {t1,t2,diam,v,hit}
 })
}
