# 展示站对标备忘录（2026-11-10）

读者：CEO  
来源：产品（对标调研，先不改站、不交设计落地、不对外发布）  
观察日期：2026-11-10（Asia/Shanghai）。下列宽度、字号均来自当日抓取的线上 HTML/CSS，未目测估算。无法从样式读出的宽度标为「不明」，不编造。

对照站点：`/workspace/apps-site/` 现状（未改）。内容栏 `--wrap: 1120px`，`--gutter: clamp(1.25rem, 4vw, 2.5rem)`；正文 16px / 1.55，系统无衬线 + Iowan/Palatino/Georgia 标题；首页 h1 `clamp(2.2rem, 5.5vw, 3.6rem)` 且 `max-width: 14ch`，导语 `max-width: 38ch`；隐藏 `hero.aside` 后 `.hero-solo` 单列。详情页英雄区 `1.1fr / 0.9fr`，右侧把超宽商店横幅（既有文件 3840×1646）`object-fit: cover` 裁进偏高竖栏。截图横条 `aspect-ratio: 9 / 19.5`，列宽 `minmax(160px, 200px)`，无点击放大。对外文案已审定，店铺链接已清空。

---

## 1. 总判断

相近的独立 iOS/Mac 多产品目录站，共同点很窄：首页是「工作室货架」而不是单一旗舰营销页；产品页把界面图给够大；文案偏克制、讲清这款做什么。宽屏处理并不统一——有的把栏宽锁在约 900–1200px（侧边留白是预期），有的用近满幅或 `vw` 把画面铺开。

AppBot 已经对上的部分：纸色编辑气质、适中的 1120px 栏宽、中英切换、克制密度、尚未上架的诚实 CTA。这些不必推倒。

主要偏差不在「栏宽太窄」，而在三处结构：

1. **英雄区留下空洞。** 14ch 标题是为右侧还有 `hero.aside` 时写的。现在单列，标题和 38ch 导语在 1120px 栏里只用了一小截，宽屏上右侧大块空白来自栏内未用满，不只是栏外页边。对标站没有这种「短标题锁死在变空的双栏里」的写法。
2. **详情顶图比例错位。** 把 3840×1646 横幅 `cover` 进竖栏，容易裁得别扭。对标站要么给横图足够的横向空间，要么直接用窗口/手机比例的界面图。
3. **截图可见尺寸偏小，且没有放大路径。** 160–200px 的竖条在同类站里偏抠。有点击放大的站，针对的也是缩略图，不是已经铺到约 1000px 的主图。

真正的 EN+ZH 独立开发者作品集很少。见到的中英例子是单品落地页（Bear），工作室目录更常见的是路径式 EN/DE、EN/JP，而不是页内开关。AppBot 的页内中英切换可以保留，不必改成子路径。

已审定对外文案无需重写。

---

## 2. 对标表

选取 8 个已核活、且是多款产品的独立/小工作室目录（或其一款产品详情）。抓取时间 2026-11-10，HTTP 均为 200。未入表但核过的：`bear.app`（单品，作中英参考）、`culturedcode.com` 根路径 500（`/things/` 为 200，单品）、`realmacsoftware.com` / `goldenhillsoftware.com` / `flexibits.com`（偏单一旗舰营销）、`iconfactory.com`（现以设计服务为主，应用目录在 `apps.iconfactory.com`）、`shinyfrog.net`（工作室索引，产品在独立域名）。

| 站点 | 所用页面 | 栏宽（CSS 实测） | 截图与放大 | 语言 | 密度 / 语气 | 版式启示 |
|---|---|---|---|---|---|---|
| Panic | [首页](https://panic.com/)、[Transmit 5](https://panic.com/transmit/)、[日文首页](https://panic.com/jp/) | ≥1000px 时 `html` 字号锁 10px；导航 `max-width: 105rem`（即 **1050px**）。产品页 `html { font-size: 10px }`，正文 1.8rem（18px）。购买区等另有 60rem 限制，不是整页栏宽。 | 产品页有多张界面截图；点击提示为切换深色模式，**不是放大**。 | 英语默认；完整平行站 `/jp/`，页脚「日本語 / English」。 | 首页偏游戏宣发、满幅戏剧化；产品页仍是工具介绍。 | 宽屏靠满幅区块，不靠加长标题栏。视觉个性极强，**不要学成 twin**。 |
| Tapbots | [首页](https://tapbots.com/)、[Ivory](https://tapbots.com/ivory/) | 首页 `.wrap { max-width: 80vw }`（1920px 视口约 1536px）。字号多用 `vw`（如首页副标题 6vw）。Ivory 页 `html` 18px / 1.5；导语 `header p` **max-width: 1000px**，24px。 | Ivory 头图 `.screenshots img { width: 100vw }`，多机合成横图，**无放大**。 | 仅英语。 | 营销语气更重，产品页分段讲卖点。 | 截图可以铺满视口；标题不必锁短度量。不要把全站改成 `vw` 缩放。 |
| Sindre Sorhus | [个人首页](https://sindresorhus.com/)、[应用目录](https://sindresorhus.com/apps)、[Dato](https://sindresorhus.com/dato) | 未设 `html` 字号（按 16px 计）。页眉/页脚 `max-width: 72rem`（**1152px**）。长文 `.prose` 46.5rem。Dato 截图区 `.app-media` **max-width: 64rem（1024px）**；个别媒体类另有 1024px。标题 `clamp(2.5rem, 6vw, 3.75rem)`，`max-width: 100%`，**无 ch 上限**。副标题 26em（≥80rem 时 32em），导语 35.5em。 | 2880×1800 横图，横向轮播，最大约 1024px，有左右按钮。**无 lightbox**。 | 仅英语。 | 一个人的大目录，信息密度高于 AppBot，语气仍是产品事实。 | 结构上最接近「个人多款目录」。标题用满栏宽；截图先给大，再考虑是否还要放大。 |
| Rogue Amoeba | [首页](https://rogueamoeba.com/)、[Audio Hijack](https://rogueamoeba.com/audiohijack/) | `.content, .inner` **960px**；`.content.wide` / `#header .inner` **1200px**；窄栏 820px。 | 产品页以界面「导览」为主，不是手机竖条。站点加载了 GLightbox，但首页与 Audio Hijack **未见截图放大目标**（页内「lightbox」是下载完成弹层）。 | 仅英语。 | 功能导览 + 用例，营销完整。 | 栏宽在 960–1200，与 1120 同档。不要把「库已加载」当成已有放大体验。 |
| The low-tech guys | [首页](https://lowtechguys.com/)、[rcmd](https://lowtechguys.com/rcmd/) | 首页区块 `min-w-[100vw]` / `max-w-[100vw]`，**无类似 1120px 的固定栏**。应用卡网格三列，卡片 `min-w-[270px]`，网格本身未见固定 max-width。产品页同时出现 `max-w-[1000px]` 与近满幅 `95–96vw`。首页主标题用 Tailwind：`text-7xl` / `md:text-8xl`（3.75rem / 6rem）。 | 产品页大量说明图与小幅章节图，**未见点击放大**。 | 仅英语。 | 现代、画面强、目录热闹。 | 宽屏用满幅分区；与 AppBot 纸色编辑路线不同，勿整站模仿。 |
| Red Sweater | [首页](https://redsweater.com/)、[MarsEdit](https://redsweater.com/marsedit/) | 首页 Bootstrap `.container`：≥1200px 时 **1140px**，主标题在 `col-lg-10`（约十栏）。`h1.display-4` 为 **3.5rem**、字重 300。MarsEdit `#content` **max-width: 900px**。 | 先放主窗口大图，下有缩略图。文案写明 “More screenshots. Click to enlarge:”，用 FancyZoom（`scaleImg: true`，点击可关）。大图 `width="1000px"`。 | 仅英语。 | 安静、好用工具目录，语气最接近 AppBot。 | **缩略图 + 点击放大** 的直接样板。栏宽也在 900–1140。 |
| Flying Meat | [首页](https://flyingmeat.com/)、[Acorn](https://flyingmeat.com/acorn/) | 首页 `#main` **850px**，页眉/页脚/引言 **750px**。Acorn 正文 `#topIntro` / 功能列表 **906px**，幻灯 `#slides` **1200px**（比正文更宽）。首页 `#fmHeader` 64px，产品名 36pt。 | 产品页有幻灯；**未见 lightbox**。 | 仅英语。 | 老派、窄栏、字号很大。宽屏侧边留白是刻意的。 | 界面图可以比正文栏更宽。不要把 AppBot 收到 850px。 |
| Objective Development | [首页](https://www.obdev.at/)、[LaunchBar](https://www.obdev.at/products/launchbar/)、[德文首页](https://www.obdev.at/de/index.html) | `html { font: 62.5% … }`（按 16px 浏览器默认即 10px 根字号），`html body` 1.6rem（16px）。副导航内边距按 **1024px** 栏计算：`padding: 0.3rem calc((100% - 1024px) / 2)`。使命文案 68rem（680px），teaser 说明 42rem。LaunchBar teaser 主标题 5.4rem（54px）。 | 产品页大图/视频宣传，**未见截图 lightbox**。 | **EN / DE**，路径 `/de/…`，不是页内开关。 | 工整的工作室目录 + 旗舰产品页。 | 双语用平行路径。栏宽约 1024，正文更窄。 |

补充（不作主对标，但与「放大 / 中文」有关）：

- [DEVONthink 产品页](https://www.devontechnologies.com/apps/devonthink)（2026-11-10，200）：截图有 `data-lightbox-src`，大图标注 2000×2000，是明确的点击放大。站点另有 [德文首页](https://www.devontechnologies.com/de)。
- [Moom](https://manytricks.com/moom/)：部分 350px 宽的图链到全尺寸 JPG，并带 `data-zoomimagepixelratio="2"`。
- [EagleFiler](https://c-command.com/eaglefiler/)：缩略图链到 `@2x` PNG，属「打开原图」，体验不如浮层。
- [Bear 中文页](https://bear.app/zh/)：`lang="zh-Hans"`，`hreflang` 指向 `bear.app` 与 `bear.app/zh/`，页脚「English version」。这是少见的 EN+ZH，但是单品落地页，不是多应用目录。

---

## 3. 建议改 / 不建议改

### 建议改

- **首页英雄区：去掉或大幅放宽 h1 的 14ch 上限。** 对标里没有「单列之后仍锁 14 个字」的做法。Sindre 标题是 `max-width: 100%`；Red Sweater、Ivory 的标题/导语在自己的栏里跑满。14ch 是旧双栏留下的约束，现在会造成宽屏栏内空洞。导语 38ch 可略放（Sindre 导语 35.5em，更宽），但不是主因。
- **详情顶图不要再把 3840×1646 横幅 `cover` 进竖栏。** 右侧改用竖屏界面图或按 4:3 / 9:19.5 裁好的构图，`object-fit: contain` 或与栏比例一致的 `cover`。超宽商店图若要用，放到英雄区下方的通栏，给足横向（Ivory 100vw 合成图、Sindre 最大 64rem 横图、Flying Meat 幻灯 1200px 宽于 906px 正文）。
- **截图要先变大，再加点击放大。** 现有 160–200px 竖条偏小。主图或条带应接近栏宽的可用高度/宽度（参考 Sindre 最大 1024px、MarsEdit 大图 1000px）。缩略图必须能点开展开全图：浮层、键盘 Esc、点击背景关闭；多图可左右切换。文案上可学习 MarsEdit 把「点击放大」写清楚。不要只链到裸 PNG（C-Command 那种）。
- **栏宽可微调，但不是头等大事。** 1120px 已落在 960–1200 这一档（Panic 导航 1050、Sindre 1152、Rogue Amoeba 960/1200、Red Sweater 1140、Obdev 副导航 1024）。若要减页边，升到 **1200–1280px** 即可，不要改成 80vw 或 100vw。

### 不建议改

- **已审定对外文案**（Sillage / 余香、Food Ruler / 食尺、Practice Loop / 开练环、Star Wheel / 星轮，Cash Bezel / 金算台不动）。对标没有给出必须改口的理由。
- **纸色 + Iowan/Palatino 标题 + 16px/1.55 正文。** 这是与 Panic / Tapbots / Low-Tech Guys 拉开差距的部分，也更接近 Red Sweater / Flying Meat 的克制目录。不要改成 Inter 或满幅营销壳。
- **页内 EN/ZH 开关。** 真正的中英独立目录很少；对标里的双语是 `/jp/`、`/de/`、`/zh/` 平行页。页内开关对当前体量更合适，不必为对标改成子路径。
- **不对称三列卡片、低动效、已去掉的 metaphor chip / hero.aside。** 不要加回来。
- **不要把首页做成 Panic 式游戏宣发，或 Sindre 式超高密度目录。** 产品数量级不同。
- **GitHub legal 页不动。先不提交商店审核。**

---

## 4. 可直接执行的设计要点

1. **栏宽：** 默认保持 `--wrap: 1120px`；若要减轻宽屏页边，改为 1200–1280px，gutter 逻辑可不变。不要上 80vw/100vw 满幅框架。
2. **首页英雄：** 去掉 `.hero h1` 的 `max-width: 14ch`（或放到 ≥40ch）。标题继续用现有 `clamp(2.2rem, 5.5vw, 3.6rem)` 即可，无需再放大到 Tapbots 的 `vw` 级。`.hero-solo` 保持单列，让标题和导语在栏内从左用起来；不要为了填空再造一个空右栏。导语若觉得过窄，可从 38ch 放到约 48–56ch，不是必项。
3. **详情英雄右栏：** 停用超宽横幅进竖栏的 `object-fit: cover`。右栏放竖构图界面图（优先实机截图，比例接近 9/19.5 或 4/3）。3840×1646 横幅如保留，改为英雄下方通栏，`object-fit: contain` 或按横图比例展示，宽度可用满 wrap（或略宽于正文，参考 Acorn 1200 vs 906）。
4. **截图条：** 提高默认可见尺寸（不要停在 160–200px 宽）。可用「一张较大主图 + 缩略条」或加宽的横滑条。每张可点。
5. **放大：** 做轻量 lightbox / 全图查看：打开对应原图、Esc 与点击遮罩关闭、多图左右键或按钮。不要新开标签只出裸图。不要做花哨独特的查看器。
6. **字体与语气：** 保留现有衬线标题和纸色；不要换视觉系统去贴近某一家名工作室。
7. **双语：** 保留页内开关与已审文案；不要为对标改信息架构。
8. **范围：** 只改展示站版式与截图呈现。4.3 五套 comps（图标、启动、chrome、付费墙、近满幅商店图）仍优先于本站打磨。

---

## 5. 残留风险

- **不要做成某家工作室的模板 twin。** 尤其避免 Panic 的戏剧化首页和 Low-Tech Guys 的满幅装饰风；栏宽或放大交互可以向 Red Sweater / Sindre 靠，视觉系统保持自己的纸色编辑语言。
- **站点打磨不能压过 4.3。** 五款被拒应用的整套视觉重做、过审差异，仍高于展示站宽屏和 lightbox。
- **截图素材要匹配新容器。** 若继续把商店横幅硬塞进竖栏，加放大也解决不了裁切问题；需要按新比例准备图。
- **中英独立目录样本很少。** 本次不以某家 EN+ZH 作品集为版式模板，避免生搬单品落地页。

本稿只供审阅。未经拍板，不改站、不部署。
