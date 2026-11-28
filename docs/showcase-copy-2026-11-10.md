# 展示站对外文案（待 CEO 审）

2026-11-10 Asia/Shanghai · 产品起草，审过后再落地。不改 GitHub legal，先不提交。

## 落地时请一并处理（单改字符串不够）

1. `hero.aside` 建议留空，并隐藏首页右侧栏，不要再出现 config / 隐喻 / 主色这类内部说明。
2. 卡片和详情页正在展示 `metaphor` 代号（如 BlotterCabinet、LabelSheet）。请拿掉 metaphor chip，以及详情标题旁的「分类 · 隐喻」后缀。
3. ScentLedger 现有 `storeUrl`（`https://apps.apple.com/app/id6831947139`）会亮出「在 App Store 查看」。五款尚未过审，建议先清空，走「尚未上架 App Store」。
4. 截图图说来自文件名（如 cabinet），换新图时注意。
5. 首页只展示 `online: true` 的应用（目前是改名四款）。Cash Bezel 仍为 `online: false`，文案已按真实产品改写，但不会出现在首页，除非另改开关。
6. 其余 offline 应用的 i18n 本次未改。
7. `index.html` 的 meta description 现为 “Independent iOS apps by Lisha Gan — AppBot studio portfolio.”，可随 hero 一并改成与下面 lede 一致；作者名 Lisha Gan、联系邮箱不动。
8. `app.js` 里还有几处写死的句子，建议收进 `UI.en` / `UI.zh`：截图稍后补上、Unknown app、法务文案暂缺。

文案只写用户能做什么，不写旧壳（香柜格、标本卡、宣纸板），也不提前绑定尚未上线的新 comps 代号。

---

## `assets/js/app.js` → `UI.en` / `UI.zh`

| key | EN | ZH |
|---|---|---|
| nav.apps | Apps | 应用 |
| nav.home | Home | 首页 |
| hero.title | Independent iOS apps | 独立 iOS 应用 |
| hero.lede | iOS apps by Lisha Gan. They work without an account, and without a network connection. | Lisha Gan 做的 iOS 应用。不用注册，断网也能用。 |
| hero.aside | （空字符串，隐藏该栏） | （空字符串，隐藏该栏） |
| section.online | The apps | 这些应用 |
| section.count | {n} apps | {n} 款 |
| card.open | Open | 打开 |
| card.category | Category | 分类 |
| empty.title | Nothing to show right now | 暂时还没有可展示的应用 |
| empty.body | Please check back later. | 过几天再来看看。 |
| detail.back | All apps | 全部应用 |
| detail.features | What it does | 能做什么 |
| detail.shots | Screenshots | 截图 |
| detail.store | View on the App Store | 在 App Store 查看 |
| detail.storeSoon | Not on the App Store yet | 尚未上架 App Store |
| detail.privacy | Privacy Policy | 隐私政策 |
| detail.terms | Terms of Use | 用户协议 |
| detail.metaphor | （不再使用；请隐藏） | （不再使用；请隐藏） |
| legal.back | Back to app | 返回应用 |
| footer.made | Independent iOS · AppBot | 独立 iOS · AppBot |
| footer.contact | Contact | 联系 |
| error.config | This page couldn’t load. Please try again later. | 页面暂时加载不出来，请稍后再试。 |
| loading | Loading… | 加载中… |
| detail.shotsSoon | Screenshots coming soon. | 截图稍后补上。 |
| error.unknownApp | This app isn’t on the site. | 没有找到这个应用。 |
| legal.missing | Legal copy isn’t available yet. | 法务文案暂缺。 |

## `config/apps.json` → `site`

- title.en: AppBot — Independent iOS apps
- title.zh: AppBot — 独立 iOS 应用
- tagline.en: Independent iOS apps
- tagline.zh: 独立 iOS 应用
- author / contact / defaultLang：不动

---

## ScentLedger → Sillage / 余香

- storeUrl: 清空

**EN**
- name: Sillage
- nameFull: Sillage: What You Wore Today
- tagline: See what’s left, and what you wore today
- summary: A private record of the bottles you actually own. Check how much is left, and log what you sprayed today. No social feed, and no online encyclopedia.
- promo: Keep your bottles on your phone. Check what’s left, and log today’s scent in two taps—even offline.
- features:
  - See how much is left in each bottle at a glance
  - Log what you wore today in two taps, including layered scents
  - Filter by occasion and season, and bring back bottles you haven’t worn in a while
  - Your wear history stays on this device
  - Export or import your data; no account needed
  - Works fully offline—no ads, and no server

**ZH**
- name: 余香
- nameFull: 余香：记下今天喷了哪瓶
- tagline: 看看还剩多少，记下今天喷了哪瓶
- summary: 给你自己的香水做一份私人记录：每瓶还剩多少、今天喷了哪支。不用发到网上，也不用联网查百科。
- promo: 香水记录留在手机里。看看还剩多少，两步记下今天喷了哪瓶，断网也能用。
- features:
  - 一眼看到每瓶还剩多少
  - 两步记下今天喷了哪瓶，也可以记叠香
  - 按场合和季节筛选，很久没喷的也会再出现
  - 佩戴记录留在这台手机里
  - 可以导出或导入自己的数据，不用注册
  - 完全离线，没有广告，也不用联网

## NutriFolio → Food Ruler / 食尺

**EN**
- name: Food Ruler
- nameFull: Food Ruler: Look Up Nutrients
- tagline: Look up nutrients offline, and compare side by side
- summary: Check potassium, protein, amino acids, and other nutrients for the foods you eat—on your phone, even without a connection. This is a reference, not a calorie-tracking social app.
- promo: Look up foods offline. See the nutrients, and compare up to three side by side.
- features:
  - Search foods and see their nutrient details
  - Browse and sort by potassium, protein, fiber, and more
  - Compare up to three foods at the same serving size
  - Optionally jot down what you ate today—just for yourself
  - Food data is built in, based on the public USDA database; no account needed
  - For reference only, not medical advice

**ZH**
- name: 食尺
- nameFull: 食尺：离线查营养
- tagline: 离线查营养，还能并排对比
- summary: 在手机里查食材的营养成分，比如钾、蛋白质、氨基酸，也可以把几种食物放在一起比一比。不是卡路里打卡应用，也不用联网。
- promo: 离线查营养。搜食材、看成分，最多三种并排对比。
- features:
  - 搜索食材，查看营养成分
  - 按钾、蛋白质、纤维等营养素浏览和排序
  - 最多三种食物按相同份量对比
  - 也可以随手记下今天吃了什么，只留给自己看
  - 食物数据做在应用里，来自公开的 USDA 数据库，不用注册也能查
  - 仅供参考，不能代替医疗建议

## MatFolio → Practice Loop / 开练环

**EN**
- name: Practice Loop
- nameFull: Practice Loop: Start on the Mat
- tagline: Start a practice in two taps, even offline
- summary: Begin a yoga session on your phone: ready-made classes, pose guidance, and voice cues, with your practice history kept on the device. No video-class subscription, and no account.
- promo: Start practicing in two taps. Offline sessions, pose guidance, and voice cues all live on your phone.
- features:
  - Open the app and start practicing in two taps
  - More than a dozen built-in sessions, with difficulty and focus labels
  - Each pose includes alignment guidance
  - Full-screen practice: skip when you need to; voice cues also work in airplane mode
  - Duration and how the session felt stay on this device
  - Fully offline—no account, and no live classes

**ZH**
- name: 开练环
- nameFull: 开练环：打开就能练
- tagline: 打开就能练，断网也行
- summary: 在手机上就能开始练瑜伽：有现成课次、体式说明和语音提示，练习记录留在手机里。不用订阅视频课，也不用注册。
- promo: 两步开始练习。离线课次、体式说明和语音提示，都在你的手机上。
- features:
  - 打开应用，两步就能开始练
  - 内置十多节课次，带难度和练习重点
  - 每个体式都有对齐要点说明
  - 全屏跟练：可以跳过，语音提示在飞行模式里也能用
  - 练习时长和当时的感受记在这台手机里
  - 完全离线，没有账号，也没有直播课

## SkyFolio → Star Wheel / 星轮

**EN**
- name: Star Wheel
- nameFull: Star Wheel: Name What’s Overhead
- tagline: Point up, and name what’s in the sky
- summary: Point your phone at the night sky to identify a bright star or planet, or check what’s visible tonight. The core features work without a network, and without an account.
- promo: Identify stars offline. Point at the sky to name what you see, and check what’s out tonight.
- features:
  - Point the camera at the sky to identify objects; if the camera isn’t available, you can still use the chart
  - Constellation charts: 12 familiar northern ones to start, and all 88 can be unlocked
  - See the sun, moon, and planets for tonight
  - Keep observation notes on this device; you can attach a photo from your library if you want
  - If you turn location off, pick a city or enter coordinates yourself
  - Core features work fully offline, with no account

**ZH**
- name: 星轮
- nameFull: 星轮：认出天上那颗星
- tagline: 抬手认出天上的星星
- summary: 把手机对着夜空，认出那颗亮星或行星；也可以看今晚能看到什么。核心功能不用联网，也不用注册。
- promo: 离线认星。对着夜空就能识别，还能查看今晚能看到什么。
- features:
  - 用摄像头对着天空识别；如果没有相机权限，也可以看星图
  - 星座图：先看北天常见的 12 个，全部 88 个星座可以解锁
  - 查看今晚的太阳、月亮和行星
  - 观测记录留在这台手机里，需要时可以从相册配一张图
  - 不想开定位时，可以选城市，或自己输入经纬度
  - 核心功能完全离线，不用注册

## CashBezel → 显示名不动：Cash Bezel / 金算台

（概念是 TVM / 贷款计算器，不是汇率账本，也不再写金圈隐喻。）

**EN**
- name: Cash Bezel
- nameFull: Cash Bezel: Loans & Cash Flows
- tagline: Loans, annuities, and cash flows, in your pocket
- summary: An offline financial calculator for time value of money, loans, annuities, and cash flows. The registers stay in view, and you can also work from guided scenes. Not a ledger, and not a brokerage app.
- promo: Work out loans, annuities, and cash flows offline. Use the keypad, or start from a scene.
- features:
  - The keypad always shows periods, interest, present value, and payment
  - Common scenes—loans, annuities, net present value—are filled in on cards
  - Edit cash flows and calculate NPV and IRR
  - Calculation history stays on this device
  - Bookmark the formulas you use often
  - Fully offline; no account, and no bank or brokerage connection

**ZH**
- name: 金算台
- nameFull: 金算台：贷款与现金流
- tagline: 贷款、年金和现金流，随身算
- summary: 一台离线的金融计算器，用来算贷款、年金和现金流。数字就在眼前，也可以按场景一步步算。不是记账软件，也不是炒股软件。
- promo: 离线计算贷款、年金和现金流。可以直接按键，也可以按场景来算。
- features:
  - 键台上始终能看到期数、利率、现值和还款额
  - 贷款、年金、净现值等常用场景，按卡片填写即可计算
  - 可以编辑现金流，计算净现值和内部收益率
  - 计算记录留在这台手机里，方便回头查看
  - 常用公式可以加书签
  - 完全离线，不用注册，也不连接银行或券商
