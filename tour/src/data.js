export const parts=[
 {id:'laser',title:'驱动激光器',en:'Drive laser',focus:[-4.03,1.64,.59],pin:[-3.39,1.04,1.22],dir:[.61,.48,1],size:4.65,shift:[-2,-.55,1.58],key:'CO₂ 激光',body:'红外激光经折转镜和传输管送到锡滴。预脉冲先将液滴铺展，主脉冲再把锡加热成高温等离子体。',note:'激光为光源供能，真正照射掩模的极紫外光由锡等离子体产生。'},
 {id:'source',title:'EUV 光源',en:'EUV source',focus:[-3.66,2.9,0],pin:[-3.78,3.37,.89],size:4.25,dir:[.8,.4,1],shift:[-3.3,.58,-.4],key:'13.5 nm',body:'激光使一颗锡滴电离。锡等离子体向外辐射，部分光线经集光镜反射，会聚到右侧的中间焦点。',note:'紫色代表不可见的 EUV。各阶段按教学需要慢放。'},
 {id:'illum',title:'照明系统',en:'Illumination optics',focus:[-1.24,4.05,-.1],pin:[-1.42,4.84,.03],size:3.61,shift:[-1.85,1.93,.82],key:'视场与光瞳',body:'分面镜把入射光分成许多小束，再让它们在掩模面叠加。这样可以控制掩模上每个位置接收到的光量和入射方向。',note:'照明系统决定图形从哪些角度被照亮，会影响后续衍射级次的接收。'},
 {id:'mask',title:'掩模台',en:'Reticle stage',focus:[-.24,5.79,0],pin:[.12,5.95,.68],size:3.28,dir:[.48,-.5,1],shift:[0,3.12,0],key:'反射式掩模',body:'掩模上的吸收图形与多层反射膜共同调制反射光。光离开掩模时已带有图形信息，随后由投影物镜收集成像。',note:'以常规 4 倍缩小扫描机为例，掩模的图形尺寸和扫描速度均为晶圆侧的 4 倍。'},
 {id:'projection',title:'投影物镜',en:'Projection optics',focus:[.67,3.4,-.25],pin:[1.39,3.81,-.66],size:5.28,dir:[.33,.26,1],shift:[1.55,.36,2.15],key:'六镜反射光路',body:'六面镜依次折转来自掩模的光。物镜能接收的角度有限，过大的衍射角会使细节无法传到晶圆上。',note:'点选镜号可以逐镜查看。六面镜使用 G3 研究处方，镜座按各镜的有效边界和光束净空设计。'},
 {id:'stage',title:'晶圆工件台',en:'Wafer stage',focus:[0,1,.13],pin:[-.97,1.29,1.12],size:4.23,dir:[.46,.81,1],shift:[-.33,-.89,3.88],key:'双工件台',body:'一片晶圆接受曝光时，另一片可以进行测量。曝光时，掩模与晶圆沿相反方向同步运动，狭缝光场依次扫过整个曝光场。',note:'对准标记用于定位已有图层，调焦和调平使胶面落在合适的成像位置。'},
 {id:'handler',title:'晶圆传输系统',en:'Wafer handling',focus:[4.13,3,.16],pin:[5.10,2.28,2.72],size:7.08,dir:[-.46,.42,1],shift:[3.71,.04,.89],key:'晶圆盒与机械臂',body:'晶圆盒对接装载端口，机械臂从盒内逐片取出晶圆。通过气闸实现大气环境与真空环境之间的交接，再送入工件台。',note:'琥珀色外壳内可见叠放的晶圆。这里展示传输关系，气闸和机械臂行程经过简化。'},
 {id:'services',title:'真空与温控系统',en:'Vacuum & cooling',focus:[-1.05,3.2,-.63],pin:[-4.47,5.43,-1.41],size:7.7,shift:[-.3,1.74,-4.73],key:'热稳定性',body:'空气会强烈吸收极紫外光，必须控制光路周围的气体环境。镜面吸收的一部分辐射转化为热量，可能改变镜面形状和反射波前。',note:'管路按功能布置。六镜温升和位移来自所选工况，整机管网未做流体计算。'},
 {id:'frame',title:'机架与隔振底座',en:'Support frame',focus:[0,2.47,0],pin:[.49,.45,2.14],size:9.67,shift:[0,-2.66,-.85],key:'稳定机械基准',body:'底座承载多个模块，支架提供安装基准。隔振和独立的计量结构帮助减少地面振动与工件台加减速对关键部件的扰动。',note:'支承位置和尺寸经过简化，用于说明各个模块的空间关系。'},
 {id:'shell',title:'外部机罩',en:'Enclosure',focus:[0,3.1,0],pin:[3.8,5.89,2.33],size:10.35,shift:[0,5.5,-6],key:'检修与防护',body:'模块化面板围绕内部设备，装载口和操作区留在机外。拆开机罩后，可以看到光源、光学柱和工件台的相对位置。',note:'机罩与真空腔是不同结构，打开外壳功能只改变展示状态。'}
]
export const flow=[
 {title:'激光击中锡滴',en:'Laser-produced plasma',key:'红外驱动光',ids:['laser','source'],lo:0,hi:4,focus:[-4.14,2.49,.23],dir:[.51,.39,1],size:5.04,labels:[0,3,5],body:'沿橙色光线看向锡滴。预脉冲先把锡滴展开，主脉冲随后使其电离。高温锡等离子体发出包括极紫外光在内的辐射。',note:'发光点是锡等离子体。动画将重复的双脉冲过程放慢并简化。'},
 {title:'集光镜汇聚辐射',en:'Collector',key:'13.5 nm 波段',ids:['source'],lo:5,hi:6,focus:[-3.6,2.89,0],dir:[.65,.21,1],size:4.34,labels:[5,6,7],body:'锡等离子体发出的光向集光镜发散。经镜面反射，光束逐渐收拢，在中间焦点会聚。',note:'紫色为 EUV 示意。光束经中间焦点进入照明系统。'},
 {title:'塑造照明光场',en:'Field & pupil',key:'分面镜组',ids:['illum','mask'],lo:7,hi:10,focus:[-1,4.52,0],dir:[.46,.22,1],size:4.88,labels:[7,8,9,10],body:parts[2].body,note:'这里只跟踪一条代表性光路。每个小镜面都可以对光束产生不同的偏转。'},
 {title:'掩模写入图形',en:'Reflective mask',key:'反射与衍射',ids:['mask','illum','projection'],lo:10,hi:11,focus:[-.38,5.05,.06],dir:[.72,-.3,1],size:3.98,labels:[10,11,12],body:parts[3].body,note:'光束在掩模处反射并衍射。切换到成像实验，可以查看有限孔径对细线的影响。'},
 {title:'六面镜缩小成像',en:'Six-mirror projection',key:'4× 缩小',ids:['mask','projection','stage'],lo:11,hi:17,focus:[.44,3.45,-.08],dir:[.5,.2,1],size:6.66,labels:[12,13,14,15,16,17],body:'从 M1 到 M6，光路在有限空间中反复折叠。不同方向的衍射光在晶圆上叠加，形成连续的明暗分布。',note:'光路由 G3 六个自由曲面逐面求交、反射。镜面温升与法向位移可在当前时刻查看。'},
 {title:'光刻胶记录曝光',en:'Wafer exposure',key:'光强与剂量',ids:['projection','stage'],lo:16,hi:17,focus:[.41,1.88,.06],dir:[.67,.66,1],size:4.42,labels:[16,17,18],body:'光刻胶吸收光子后发生化学变化。对某一点，曝光剂量等于光强随时间的积分。此时晶圆表面还没有出现沟槽。',note:'下一站进入晶圆工艺，观察涂胶、曝光、显影和图形转移的区别。'}
]
export const references=[
 ['孟文盛等','庄启亮团队 · 2024 年缓冲气体与碎屑迁移','https://doi.org/10.1063/5.0190136'],
 ['Chong 等','2026 年综述 · 极紫外光源中的流动物理与建模','https://doi.org/10.1093/nsr/nwag298'],
 ['ARCNL','锡射流、成滴和激光作用下的靶形演变','https://ir.arcnl.nl/pub/52/2019-Kurilovich.pdf#page=19'],
 ['ASML','工业光源的锡滴与双脉冲','https://www.asml.com/en/technology/lithography-principles/light-and-lasers'],
 ['Fomenkov 等','工业极紫外光源与锡靶','https://doi.org/10.1515/aot-2017-0029'],
 ['ASML','EUV 整机、锡滴光源与真空系统','https://www.asml.com/en/products/euv-lithography-systems'],
 ['ZEISS','照明系统、反射式投影和数值孔径','https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html'],
 ['ASML','双工件台与同步扫描','https://www.asml.com/en/technology/lithography-principles/mechanics-and-mechatronics'],
 ['ASML','计算光刻与图形修正','https://www.asml.com/products/computational-lithography'],
 ['Muratec','晶圆盒高架运输与暂存','https://logistics.muratec.net/media/catalog/pdf/1_LA01E_AboutLA_1910.pdf#page=14'],
 ['Tokyo Electron','涂胶、显影和刻蚀设备','https://www.tel.com/product/'],
 ['JM³','光刻胶中的次级电子与化学过程','https://doi.org/10.1117/1.JMM.17.4.043506'],
 ['Applied Materials','镶嵌互连与化学机械抛光','https://www.appliedmaterials.com/eu/en/glossary.html'],
 ['ASML','波长、数值孔径与光学热效应','https://www.asml.com/en/technology/lithography-principles/lenses-and-mirrors'],
 ['ARCNL','锡等离子体发光过程','https://www.arcnl.nl/research-groups/source/euv-plasma-processes/'],
 ['PTB','极紫外多层膜反射特性','https://www.ptb.de/cms/fileadmin/internet/fachabteilungen/abteilung_7/7.1_radiometrie/7.12_euv-radiometrie/Haase_SPIE9628_2015.pdf'],
 ['imec','微桥、断线和随机缺陷','https://www.imec-int.com/en/imec-magazine/imec-magazine-july-2019/euv-lithography-sailing-along-the-stochastic-cliffs']
]
