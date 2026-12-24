# Coniverse · 宇宙之旅

**中文** | [English](README.md)

一个为孩子做的本地网站：从地球无缝地放大，一直看到可观测宇宙的边缘——行星和卫星、小行星带
和柯伊伯带、真实的星座、最近的恒星、银河系、其他星系，以及宇宙的大尺度结构。每个地方都有一个
简短的、适合孩子的故事和一份更详细的介绍，共七种语言；简短故事还可以用每种语言朗读出来。
在浏览器里打开 GitHub Pages 上的网站就能直接使用，也可以在自己的电脑和家庭网络里运行——下载之后，桌面应用和本地服务器都不需要联网。

## 截图

|                                  |                                  |
| -------------------------------- | -------------------------------- |
| ![地球](screenshots/earth.png)   | ![土星](screenshots/saturn.png)   |
| 地球，视野 2,000 公里宽           | 土星和它的七颗卫星                |
| ![太阳系](screenshots/system.png) | ![邻近恒星](screenshots/stars.png) |
| 太阳系与真实的星座                | 按真实比例排布的邻近恒星          |
| ![银河系](screenshots/milkyway.png) | ![宇宙](screenshots/universe.png) |
| 从外面看银河系                    | 可观测宇宙边缘的宇宙网            |
| ![故事卡片](screenshots/card.png) | ![手机上](screenshots/phone-earth.png) |
| 一张故事卡片，用中文朗读          | 同一个网站在手机上                |

## 特色

- 一条连续的缩放之旅：地球 → 行星 → 太阳系 → 邻近恒星 → 银河系 → 星系 → 可观测宇宙，
  每一个层级的尺度都是真实的。
- 真实数据：约 9,200 颗恒星的三维位置、亮度和颜色；约 10,600 个星系；88 个星座；
  开普勒公式计算的行星轨道。
- 每个世界都有自己的故事卡片，支持中文、English、日本語、Deutsch、Español、Français、العربية
  七种语言——"读给我听"用卡片语言的录音朗读，"带我去那里"会飞到那个世界。
- 名字永远不会互相遮盖，也不会挡住界面，从手机到台式机都适用。
- 时间菜单可以调快行星的速度：看水星绕着太阳飞奔，或海王星慢慢爬。
- ♪ 按钮播放一段轻柔的音乐循环。

## 开始使用

### 在浏览器里打开（无需下载）

打开 [https://uni8wolf.github.io/coniverse/](https://uni8wolf.github.io/coniverse/)，整段旅程直接
在浏览器里展开——电脑、平板、手机都可以。第一次访问只下载几兆字节；每种语言的"读给我听"录音
只在按下按钮时才加载。

### 桌面应用

从项目的 **GitHub Releases** 页面下载安装包：

- **macOS：** `Coniverse-0.0.1-arm64.dmg`（Apple 芯片）或 `Coniverse-0.0.1-x64.dmg`（Intel 芯片）
  ——打开后把 Coniverse 拖进"应用程序"。
- **Windows：** `Coniverse-Setup-0.0.1.exe`——运行后从开始菜单启动 Coniverse。
- **Linux：** `Coniverse-0.0.1-x86_64.AppImage`。

应用自带浏览器内核，不需要 Node.js，也不用联网。安装包还没有做代码签名，系统第一次会警告：

- **Windows SmartScreen：** 选**更多信息** → **仍要运行**。
- **Windows Smart App Control（新装的 Windows 11）：** 这个更严格的拦截没有"仍要运行"按钮。
  要运行应用，打开 **Windows 安全中心** → **应用和浏览器控制** → **Smart App Control 设置**，
  选择**关**，然后重新启动 Coniverse。注意这是单向开关：只有重装或重置 Windows，Smart App
  Control 才会重新开启，所以只有在你愿意自己管理这台电脑能运行什么时才把它关掉。
- **macOS Gatekeeper：** 右键点 Coniverse 选**打开**，或到 系统设置 → 隐私与安全性 →
  **仍要打开**。

### 从源代码运行

安装 [Node.js](https://nodejs.org/) 18 或更新版本，下载或克隆本仓库，然后：

- **Windows：** 双击 `start-windows.bat`
- **macOS：** 双击 `start-mac.command`
- **任何系统：** `npm start`

本地服务器启动后，浏览器打开 `http://localhost:4173`。同一 Wi-Fi 上的平板或手机可以打开服务器
打印的"On your network"地址。按 `Control+C` 停止。

## 数据来自哪里

| 部分                          | 来源                                     | 说明                                                    |
| ----------------------------- | ---------------------------------------- | ------------------------------------------------------- |
| 行星位置                      | 开普勒轨道公式（Standish，JPL）          | 对 1800–2050 年准确。适合观看，不适合观测。              |
| 卫星位置                      | 简化的圆轨道                             | 倾角、大小、距离和周期是真实的；此刻的精确位置是近似的。 |
| 恒星                          | HYG 星表（约 9,200 颗恒星）              | 真实的三维位置、亮度和颜色。                             |
| 星座                          | d3-celestial                             | 88 个星座，用简体中文命名。                              |
| 星系                          | OpenNGC（约 10,600 个星系）              | 真实的方向和大小；距离来自红移或亮度。                   |
| 银河系、宇宙网                | 程序生成                                 | 与真实大小和结构相符的粒子模型；宇宙网是示意图。         |
| 朗读配音                      | NVIDIA Magpie TTS Multilingual           | 预先在本地生成的 MP3；网站只播放本地文件。               |

每个层级的尺寸和距离都符合比例。只有点状的东西（恒星、远看时的行星）画得比实际看上去更大，
否则它们根本看不见。

## 开发

```sh
npm install           # 一次即可，桌面应用构建工具
npm start             # 运行网站
npm test              # 逻辑测试，不需要浏览器
npm run smoke         # 浏览器故障模式测试（需要 headless Chrome）
npm run dist:win      # 构建 Windows 安装包（还有 dist:mac、dist:linux）
```

要从原始星表和模型重新生成数据或朗读配音，见 [CREDITS.md](CREDITS.md)。如果 Electron 下载太慢，
先设置 `ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/` 和
`ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/`。

## 许可与致谢

Coniverse 的不同部分使用不同的许可；[LICENSE.md](LICENSE.md) 逐个文件夹做了对应，
[CREDITS.md](CREDITS.md) 列出来源、改动和声明。完整许可文本在 [LICENSES/](LICENSES/)。

- 代码：Coniverse 贡献者——在人类的指导和审查下借助 AI 编写——MIT。
- 原创故事与文字：Coniverse 贡献者，CC BY 4.0。
- 恒星：[HYG Database](https://github.com/astronexus/HYG-Database)，CC BY-SA 4.0。
- 星系：[OpenNGC](https://github.com/mattiaverga/OpenNGC)，CC BY-SA 4.0。
- 星座：[d3-celestial](https://github.com/ofrohn/d3-celestial)，BSD-3-Clause。
- 行星纹理：[Solar System Scope](https://www.solarsystemscope.com/textures/)，CC BY 4.0。
- 音乐：Kevin MacLeod 的
  ["Frozen Star"](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Frozen%20Star.mp3)
  （incompetech.com），CC BY 4.0。
- 朗读配音：在本机用
  [NVIDIA Magpie TTS Multilingual](https://huggingface.co/nvidia/magpie_tts_multilingual_357m)
  生成，NVIDIA Open Model License。
- 3D 引擎：[three.js](https://threejs.org)，MIT。
