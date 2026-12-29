# CS Labs · 计算机科学实验室

[打开课程书架](https://zfw3842415.github.io/cs-labs/) · [实验室](https://zfw3842415.github.io/cs-labs/#/labs) · [我的学习](https://zfw3842415.github.io/cs-labs/#/study)

同一行 `return n + 1;`，编译器、处理器、加法器、Linux 和容器集群分别做了什么？打开书架下方的「一个程序，五个视角」，修改输入，顺着编译、执行、电路、传输和部署五步观察结果。每一步都能进入对应课程继续实验。

## 五门课怎么选

| 课程 | 从这里开始 | 小节 | 实验 | 源码 |
| --- | --- | ---: | ---: | --- |
| [编译原理](https://zfw3842415.github.io/dragon-book-lab/) | [把一段表达式编译成三地址代码](https://zfw3842415.github.io/dragon-book-lab/#/labs/A.9/workbench) | 106 | 107 | [dragon-book-lab](https://github.com/zfw3842415/dragon-book-lab) |
| [计算机系统](https://zfw3842415.github.io/csapp-lab/) | [单步执行 Y86-64 程序](https://zfw3842415.github.io/csapp-lab/#/labs/4.1/workbench) | 107 | 108 | [csapp-lab](https://github.com/zfw3842415/csapp-lab) |
| [Linux 内核](https://zfw3842415.github.io/kernel-lab/) | [调整 CPU 调度权重](https://zfw3842415.github.io/kernel-lab/#/lab/scheduler) | 147 | 10 | [kernel-lab](https://github.com/zfw3842415/kernel-lab) |
| [Docker、Compose 与 Kubernetes](https://zfw3842415.github.io/container-lab/) | [安排多容器服务的启动顺序](https://zfw3842415.github.io/container-lab/#/workbench/compose/startup) | 105 | 17 | [container-lab](https://github.com/zfw3842415/container-lab) |
| [编码](https://zfw3842415.github.io/code-lab/) | [追踪八位进位](https://zfw3842415.github.io/code-lab/#/lab/12) | 75 | 25 | [code-lab](https://github.com/zfw3842415/code-lab) |

点击封面进入课程，点击封面下的小节数展开目录。用各站顶栏的九点菜单切换课程，或选「CS Labs 导航首页」回到书架。跨站链接保留原有的课程地址。

- 按 `Ctrl K`、`⌘ K` 或 `/` 打开搜索。试试「摩尔斯码」「加法器」「缓存」「页表」「K8s」「Compose」。可按课程、小节和实验筛选，再用上下方向键和回车进入结果。
- 在书架按 `1` 至 `5` 直达对应课程。按 `Esc` 关闭打开的搜索框、目录或菜单。
- 「我的学习」根据同一浏览器、同一网站来源中的有效阅读记录显示进度。无需登录，书架不会上传笔记、书签或阅读记录。切换浏览器、设备或清除站点数据后，记录不会自动同步。

## 运行与维护

建议使用 Node.js 22.12 或更高版本。书架已提交检索目录，单独克隆本仓库即可运行。

```sh
npm ci
npm run dev
npm test
npm run build
npm run check:release
npm run preview
```

构建命令生成有静态课程入口的 `dist/index.html` 和单文件版 `dist/offline.html`。后者可以离线浏览书架、搜索索引和运行五步演示，打开外部课程需要网络。公开构建不含书籍 PDF、账户数据和私有配置。

### 更新检索目录

同一父目录下放置本项目及五个课程仓库。按上表顺序将课程目录命名为 `dragon-book`、`csapp-lab`、`kernel-lab`、`container-lab`、`code-lab`，分别安装依赖。也可以将 `COURSE_ROOT` 指向这五个目录的父级。

- `npm run index` 从课程目录、专题与实验注册表生成 `src/catalog.json`。
- `npm run index -- --check` 比对已提交索引与五门课当前内容。
- 各仓库构建完成后，在书架项目执行 `npm run preview:all`，打开 [本机书架](http://127.0.0.1:5217/cs-labs/) 可在同一来源验证跳转、搜索与继续学习。单站预览默认链接线上课程。

### 发布与设计验收

GitHub Pages 以 `gh-pages` 分支根目录为发布目录。仅将通过校验的 `dist` 内容同步到发布分支，保留 `.nojekyll`。源代码及设计规则位于 `main`。

改动界面前请阅读 [设计与交付规则](AGENTS.md)。提交前按 [五站验收记录](QA.md) 的方式，在浏览器检查电脑、平板和手机视口，包括课程切换、搜索、目录和实际内容，修正后按相同尺寸重新截图。

## 设计与实现

页面采用 React、TypeScript 和 Vite。shadcn/ui 与 Radix UI 提供对话框和菜单，Embla Carousel 处理演示切换，Sonner 提供操作反馈。封面插画使用 SVG 绘制，书页空间效果由 CSS 实现，支持键盘操作和系统减少动态效果设置。

导航与色彩参考 [Material Design 3](https://m3.material.io/)。交互构思参考 Scrolltide 的 [Bookshelf](https://www.scrolltide.co/templates/bookshelf)、[Quarto](https://www.scrolltide.co/components/quarto) 和 [Scroll Key](https://www.scrolltide.co/components/scroll-key)。字体、图标和依赖的许可信息见 [第三方声明](THIRD_PARTY_NOTICES.txt)。

由 [George · @zfw3842415](https://github.com/zfw3842415) 制作。

## 阅读配乐

顶栏的音符按钮打开配乐面板。点一首曲目开始循环，再点一次暂停。收起面板或切换章节不会中断播放。支持静音、音量调节和 15、30、60 分钟定时暂停。全新页面默认安静，音量和静音偏好仅保存在本机。当前标签页会记住暂停的位置。

《纸上微光》《窗边》《夜航》用 OpenAI Sound 为 CS Labs 创作，经过响度匹配和循环接缝处理。在线版只在点播时加载所选音轨。离线 HTML 包含三首曲目，断网也能播放。构建时根据 src/reading-tracks.json 校验音轨内容。
