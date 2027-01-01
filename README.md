# VFORM 5.0.0 · 30 天增肌训练

手机优先的三分化训练日志。练三休一，依次训练肩和核心、背和二头、胸和三头，隔轮加腿。共 23 次力量训练、7 天恢复。

## 第一次用

1. 从「训练」打开今天的热身。训练时「专注」只显示下一组，「全表」用于查看和修改已完成的各组。输入重量、次数和余力，再点「完成这组」。只填重量不会自动打卡。
2. 在「动作」点正面或背面的肌群，也能用中文、英文和器械名称搜索。1,330 个可检索动作中，有 24 项示范和 54 份中文要领。其余条目用于查名称、器械和部位，不能据此推断技术动作或加重。收藏和个人动作提示随本机记录保存。
3. 在「动作 → 本馆器械」取消没有的器械。训练时点「换动作 / 计重」选择同类动作。选好后确认动作名、器械和计重方式，「下次继续用」保留同一计划动作在未开始训练日的替换选择。
4. 配重片按单侧库存计算。每侧有多片同重量的片时重复填写。杠重未知时只算挂片，无法刚好凑出目标时给出不超出目标的方案。器械「刻度」可记录文字，不猜测它代表多少公斤。已确认的档位按动作名、机位备注和单位分开。
5. 「趋势 → 肌群分布」可切换近 7 天和本期。点肌群可查日期与动作。只计入确认过的正式组，每组按主部位计一次，不估算恢复程度、肌电或训练效果。训练小结可预览下一个同部位训练日。

## 资料范围

- 参考 [openGym 的肌群导航与器械筛选](https://github.com/DuarteSantos8/openGym)，独立实现本项目的检索、训练与记录流程。未引入 openGym 程序代码或 [Gym visual 限定素材](https://github.com/DuarteSantos8/openGym/blob/main/catalogue/media/NOTICE.md)。
- 检索表来源于 [MIT 许可范围内的 1,324 条历史文字记录](https://github.com/hasaneyldrm/exercises-dataset/tree/main/legacy)。中文检索名与训练提示另外编写，合并同名内置动作。变式、握法和不同角度可能分列。人体图使用 [MuscleMap](https://github.com/melihcolpan/MuscleMap) 许可的分区轮廓。详见 [第三方许可](THIRD-PARTY-5.md)。
- 四日封面为生成式创作，用于区分训练日。教学请看带有动作提示和来源的示范页。
- 要领参考包括 [坐姿推举](https://www.acefitness.org/resources/everyone/exercise-library/45/seated-overhead-press/)、[对握推举](https://www.muscleandstrength.com/node/4005)、[卷腹](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/abdominal-crunch/vid-20084664) 和 [站姿腿弯举](https://www.orthoinfo.org/bodypart/kneelower-leg/knee-conditioning-program/)。注意动作教学的适用范围，出现疼痛时停下并请专业人员评估。

## 日常记录与备份

- **离线检查**。首次更新需要联网。在「计划与数据」→「离线检查」点「一键准备」，缓存当天示范、握法特写、体测识别和家庭同步组件。恢复日默认准备下一次训练。全部动作和肩部精讲也能各自保存。网络中断后可以重试，已存好的部分会保留。
- **换动作 / 计重**。从动作的逐组记录页选择实际练的动作，或填写新名字。可从中间一组开始更换，也能把新动作沿用到未开始的同一训练位置。单只、每边、不含杠的片重总和、含杠总重、磅、器械刻度、自重和辅助重量分开保存。不确定单位的器械可直接记原读数。上次数据完整、计重方式与器械一致时才提出配重进阶。
- **组间提醒**。勾选正式组后自动倒计时，可以暂停、延长和提前结束。在「组间提醒」里试听并选时长。振动需要浏览器支持，强度由系统决定。[iPhone 网页不支持振动接口](https://caniuse.com/vibration)，请用声音和屏幕提示。可选[保持亮屏](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)受系统限制。锁屏或切到其他应用时网页可能暂停。
- **体测识别**。可拍照或同时选同一次测量的多张截图。识别在本机进行，拍摄画面不写入备份。请核对日期、重量单位及标出的疑义项后保存，确认数字才进入趋势。晨重与晚测分开，肌肉量、骨骼肌量和体内蛋白质量分别记录。
- **饮食**。按餐次选择食物及可食重量，或填写包装营养表。按天统计能量、蛋白质、碳水、脂肪和饮水。目标差额和全天维持热量的差额分别展示。热量平衡受记录完整性、品牌和烹饪方法影响。基础代谢不能直接代替全天消耗。
- **家庭同步**。可选的单机配对功能，需要另一台已经启动并完成本地网络绑定的 VFORM Windows 接收端。使用 App 内的扫码按钮配对，保管好一次性二维码。这份公开网页不提供家用接收端、个人数据或设备配置。默认没有向外发送日志的连接。配对后仅向这台电脑通过 [libp2p WebRTC Direct](https://libp2p.io/docs/webrtc) 发送完整快照。电脑留历史副本，手机存储可用时先在本机保存，未收到回执的记录会重试。回到同一局域网后打开主屏幕应用即可尝试补传，应用关闭时不会自动唤醒。使用配套 5.0 接收端时，同一家庭网络中的电脑地址若改变，可在「家庭同步 → 更新电脑地址」扫描电脑面板的地址码。仍使用原手机配对，收到电脑确认后才启用新地址。

## 动作教学

- 每日动作清单点「看示范」，或在「动作」里点「有教学」筛选。含蝴蝶机夹胸共 24 项动作、21 段不同的真人实拍、24 项三维演示和 23 项离线轨迹。无靠背推肩、坐姿面拉、反向蝴蝶机、绳索侧平举和哑铃罗马尼亚硬拉各有两个三维视角。
- 遇到「实拍参考」，先读画面下的姿势差别。比如坐姿面拉用站姿实拍对照肘腕，完整坐姿见三维。两种推肩共用一条坐姿杠铃实拍作参考。死虫式使用三维和轨迹。动作范围以无痛、可控为前提。
- 进度条可以拖动，两侧按钮逐帧查看，速度有正常、半速和四分之三速三档。点「放大」可以拖动特写。下方按动作阶段定格，字幕提示方向与呼吸。侧平举和面拉实拍中的黄绿色点是肘，蓝绿色点是腕。
- 示范页提供常见问题。展开后点「定格对照」，对照画面读纠正提示，再点「半速回看」重放关键一段。动作纠错由自己对照，应用不使用摄像头判断姿势。
- 肩日封面或「训练指南」可看 100 秒竖屏精讲《练肩先看肘》。点章节跳到侧平举、面拉、无靠背推肩、俯身反飞或反向蝴蝶机。视频为静音字幕版。高清视频可边加载边播放，缓冲时可选择「先看这一段」观看低帧率分段版，再点「切回高清视频」。
- 每个动作分为四个细节镜头，可以连看、单点、半速回放。杠铃、哑铃、绳尾和竖握把的近景为 AI 生成握法示意图。动态放大使用原示范素材，标注的呼吸和落点用于提示。
- 预览图随页面载入，示范视频按需载入。出门前连 Wi-Fi 点「缓存本次示范」，或在「计划与数据」里打开「示范与缓存」，分别缓存全部动作或肩部精讲。显示已缓存后可离线观看，浏览器仍可能回收存储。不能解码 MP4 的部分浏览器会使用同一片段的低帧率画面。清除视频缓存会保留训练记录。

## 训练流程

- 点「开始热身」逐项查看当天的热身。肩日提供可选的肩后外侧和上背轻滚、弹力带外旋、宽握举杆和推肩试重。胸腿日切到腿举前再提示下肢热身。热身可跳过、回看，记录与正式组分开。
- 递增热身不计入正式组。第 9 到 28 天的靠背 4 组推肩与卧推可使用等重、递增或顶组回退。组间根据实际次数和余力给出提示，参考数字不会自动打卡。
- 常规日每个动作至少 2 个正式组。等重训练可按状态加组，只影响当天。绳索侧平举常规每侧 2 组，可试第 3 组或在末组记录短歇追加。首段和左右追加次数分开，追加不用于判断加重。
- 「编排依据」解释动作顺序、训练量与余力。原计划动作内有「为什么练这个动作」，可以打开研究或训练原则的参考资料。
- 训练趋势按记录的动作、组数和余力比较。辅助重量以负数保存，自重为 0。未填写的体测与计划重量均保持空白。
- 本工具适合无相关训练禁忌的健康成年人。按动作质量、恢复和器械实际档位调整。身体不适时停止训练，需要时请专业人员评估。

## 肩部与手臂

- 新肩日默认靠背推肩 3 组、哑铃侧平举 3 组、单臂绳索侧平举每侧 2 组、坐姿面拉 2 组，反向飞鸟与核心各 2 组。反向蝴蝶机与俯身哑铃反飞隔轮交替。背日两种弯举各 2 组，胸腿日下压 2 组，单练胸和三头时 3 组。
- 「选坐姿」可将未开始的肩日设为坐姿无靠背推肩，重量与靠背推肩分开处理。已记在不同动作下的肩日可用「单独记录」排除配重参考。更改用途可以撤销。
- 需要记录哑铃侧平举或俯身反飞的递减组时，可在合适的末组逐档填写实际重量与次数。建议先只降一档。一次递减计一组，不把降档的次数用于加重。减量、复测、加组、疼痛或身体状态不佳时先保留常规训练。
- 「复制当天训练」先在本机预览，可更改摘要后复制。只含当日训练内容和选择的感受，不带个人资料、体测、私人笔记或其他天的记录。没有自动发送。完整 JSON 备份请自行保管。

## 逐组建议

打开有历史记录的动作，即可看到同一动作的各组参考重量、目标次数与调整原因。做完一组，填写实际重量和次数并打勾，可顺手点选余力。点「填入」只填写本组重量，始终由自己勾选实绩。训练小结预告本周期下一次同动作的安排。

- 相同条件下，连续两次以同样的配重、组数和方案完成所有组的次数上限，仍保留目标余力，才考虑试加最小一档。默认进阶幅度不超过 5%。可在「配重方案」设置本动作最小一档，等重组重量留空可自动参考历史记录。
- 计划增加组数时先保持配重。绳索侧平举等辅助动作稳定后可提示试加一组，仍需手动确认。热身、短歇追加和未完成组不做晋级依据。缺少余力时维持或减轻，上次出现疼痛、换器械或换动作时不自动套用旧重量。
- 完成靠背推肩或卧推的递增或顶组回退方案后，下次符合条件时可确认后沿用。上一组未达标时停止递增，建议充分休息、减轻或结束。辅助量与外加重量分开标注。
- 建议在手机本地计算，不自动判断动作质量、是否无痛或器械实际档位。请在每次热身后按当天状态决定。训练规则是可调整的实践选择。

## 校对肩日训练

如果实际动作与原打卡栏位不同，可在已记录的肩日点「校对实际动作」。只勾做过的动作，组数不清楚时留空，连续降重的一轮按 1 组记录。校对前预览，保存后仍可修改或撤销。原始勾选、笔记和打卡状态不变。

训练趋势与导出的 CSV 只统计已核组数，标明待核动作。校对的日期不用于推算配重和加组，仍保留不适提醒。完整 JSON 备份保留原始数据、校对内容和本机备注，请在本版或更新版中恢复。复制当天摘要时不包含私人备注。

## 本机数据和更新

无需训练账号。没有云端训练数据库和统计脚本。训练、档案和设置默认保存到当前入口。家庭同步需主动配对，电脑上另存记录。托管服务仍会处理静态资源请求，打开外部演示或参考资料会访问对应网站。

第一次从主屏幕联网打开，等页面下方出现「离线页面已就绪」。从原主屏幕入口联网打开，在右上角「计划与数据」里点「检查更新」。新版本下载完成后点「重新打开新版本」，或结束记录后完全关闭并重开。已经记录过的旧版训练日保留原组数。新版在「计划与数据」中可检查更新。

主屏幕、浏览器、微信可能各有一份存储。请固定入口，并定期在「备份」中复制完整记录到私人备忘录或导出 JSON。换设备、清除数据或系统回收空间可能移除本机记录。CSV 供查看，恢复请用完整备份。请勿将备份、配对信息或个人图片提交到公开仓库。


## 影像与授权

- [Exercise video by Your Move](https://ymove.app/exercise-api)。取自 [免费实拍系列](https://ymove.app/free-exercise-videos)，用于动作学习。视频按训练节奏剪辑、转码或裁切，部分镜头增加了关节标记。片源不作为独立视频素材库分发。
- [Exercise animations by OpenReps](https://github.com/murillowelsi/openreps)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。调整节奏、画幅与播放格式，配以中文提示。
- [human-muscle-rig](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0) © 2026 Robin Neubauer, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adapted from BodyParts3D, © The Database Center for Life Science licensed under [CC Attribution 4.0 International](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/). 在模型基础上重设动作与视角，搭建器械、加入着色与中文说明。
- [wger](https://wger.de/api/v2/video/) 上由 Goulart 提供的实拍经节选、缩放、变速和转码。以下片段及相关改编预览与兼容播放帧沿用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，原片为[单臂绳索侧平举](https://wger.de/media/exercise-video/349/c4f0a4e3-fac5-427e-952e-32f68f759730.mp4)、[反向蝴蝶机飞鸟](https://wger.de/media/exercise-video/1775/4e40061f-6f69-4ba0-9938-af7081180401.mp4)、[坐姿俯身反飞](https://wger.de/media/exercise-video/82/8a184f93-3097-4bb7-8abf-6902a9e609ae.mp4)、[坐姿杠铃推举](https://wger.de/media/exercise-video/566/7e0d9484-1226-486c-9c57-990fac0e258a.mp4)、[引体向上](https://wger.de/media/exercise-video/475/11ab2a25-ca6b-481f-9161-1043c17e2534.mp4)、[单臂哑铃划船](https://wger.de/media/exercise-video/81/e77555c7-8165-44c9-904d-2007471d8232.mp4)、[直臂下压](https://wger.de/media/exercise-video/1726/5225e2d2-7491-46d6-8fe4-935dadee9342.mp4)、[哑铃弯举](https://wger.de/media/exercise-video/1192/83e33344-7543-4e0f-81b4-43990d38e7f3.mp4)、[上斜推胸](https://wger.de/media/exercise-video/537/e8987644-a057-43e4-a404-b9794dfe23ad.mp4)、[双杠臂屈伸](https://wger.de/media/exercise-video/194/5a211a6c-18e4-4a71-ba99-a957f5eb53b0.mp4)、[坐姿腿弯举](https://wger.de/media/exercise-video/366/b230ec0b-1c08-4578-9d27-7e7fd5ff6392.mp4)、[哑铃罗马尼亚硬拉](https://wger.de/media/exercise-video/507/7dbdf3ed-cd14-4a1a-8906-3f8bde7b87f1.mp4)、[提踵](https://wger.de/media/exercise-video/622/1eb8afcb-4c81-49d1-87be-bccec261473e.mp4)。
- 四日封面为生成式运动摄影风格插画。示范与封面分开制作。教学中的标色仅帮助看清身体部位，关节标记是图像中的近似位置。

## 教学参考

可结合 [ACE 侧平举](https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/)、[NASM 面拉](https://www.nasm.org/resource-center/exercise-library/face-pull)、[StrengthLog 坐姿推肩](https://www.strengthlog.com/seated-smith-machine-shoulder-press/)和[反向蝴蝶机](https://www.strengthlog.com/reverse-machine-fly/)核对手位和方向。[Damas 等的综述](https://pubmed.ncbi.nlm.nih.gov/29282529/)讨论了肌肉损伤与肌肥大。建议同时观察动作质量和长期负荷记录。

## 数据与软件来源

- 食物表选自 [USDA FoodData Central · SR Legacy](https://fdc.nal.usda.gov/download-datasets/)，按可食部分每 100 g 计。活动水平参考 [FAO](https://www.fao.org/4/Y5686e/y5686e07.htm)，蛋白质参考 [ISSN](https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/)。估算值可自行调整。
- [RapidOCR](https://github.com/RapidAI/RapidOCR) 转换的中文 PP-OCRv4 文字检测和识别 ONNX 模型与 [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) 字典。[来源说明](reader/ocr-license.md)及 [Apache 2.0](reader/PaddleOCR-LICENSE.txt)。[ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.17.3 使用本地 WASM，[MIT 许可](reader/ort-license.txt)。
- 二维码读取使用 [jsQR](https://github.com/cozmo/jsQR) 的 [Apache 2.0 版本](reader/qr-license.txt)。网页直连使用 [js-libp2p](https://github.com/libp2p/js-libp2p) 及其浏览器依赖，打包压缩后随此应用发布。详见[组件声明](reader/component-licenses.txt)与[随附注记](reader/local-v4.js.LEGAL.txt)。
- 负荷建议参考 [ACSM 2026 年阻力训练综述](https://acsm.org/resistance-training-guidelines-update-2026/)和[卧推技术说明](https://www.barbellmedicine.com/blog/how-to-bench-press/)。加重、保留次数和增加组数的具体门槛是本工具的可调整规则。
