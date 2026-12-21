# 霜蓝协议 · Frost Protocol

给 DeepSeek Harness 的蓝白赛博主题。浅色模式是冷白电光与蓝色发丝线，深色模式是墨蓝近黑底与冰蓝霓虹。用户消息气泡和输入卡片单独塑形。

![霜蓝协议预览](docs/preview.svg)

## 包含什么

- 逐 token 覆盖的浅 / 深两套色板（表面、文字、品牌色、状态色、滚动条、Markdown 代码表面）。
- 无壁纸时的蓝色光雾 + 64px 网格底层。
- 用户消息气泡 `[data-message-bubble]`：顶部电光细线、霜面渐变、18px → 8px 的右下收角。
- 输入卡片 `[data-composer-card]`：半透明冰面、发丝高光、1px 冷蓝描边和聚焦时的柔光。
- 原创图标、插件市场详情页与 640×300 预览图。

## 兼容

- **外观**：浅色和深色都由宿主现有的外观设置驱动，不接管设置面板。切到浅或深，对应的一半皮肤接着生效。
- **壁纸**：与本地 `dsh-wallpaper-bg` 共存。壁纸插件把 `data-dshw-palette` 写到 body 时，本主题关闭自己的 html 背景，让壁纸图透出；半透明表面、气泡和输入卡片的修饰继续生效。
- **配色归属**：壁纸拥有它写入的底色、浮层、侧栏 4 项，以及非 classic 调色盘的 47 项主色 / 文字 / 边框等 token。其余控件色、状态色、气泡与输入卡片归霜蓝协议。插件监听 `theme/change` 与 `data-dshw-palette` 属性变化，在 classic、彩色调色盘、关闭三种状态间按归属配平，避免互相覆盖。
- **清理**：卸载或停用插件时撤回本插件的 token 层、样式标签和两个 data 属性，不残留。

## 结构

| 文件 | 作用 |
| --- | --- |
| `client.js` | 浏览器半边：`__ModuleLoader__.load` 工厂，返回 Cordis 插件；注册 token 覆盖、基础样式和校准监听 |
| `index.js` | 空白宿主半边，交给 Cordis 处理 |
| `cordis.patch.yml` | 往配置树插入 `frost-protocol` 行 |
| `locale/*.json` | 中英文标题、简介和详情页指向 |
| `docs/` | 详情页与预览图 |
| `icon.svg` | 36×36 插件图标 |

`client.js` 没有构建步骤。所有样式只在 `html[data-frost-protocol]` / `body[data-frost-protocol]` 下生效；作用范围只覆盖本插件的生命周期。CSS 只做视觉覆盖；字体大小与系统减弱动效设置仍由宿主控制。

## 安装

- 要求：DeepSeek Harness Desktop 0.3.x 这一支（`package.json` 的 `engines.dsh` 为 `^0.3.0-rc.4`）。
- 克隆本仓库到本地：

```powershell
git clone https://github.com/tide-elegy/dsh-frost-protocol.git
```

- 在 DSH 的插件管理里选择从本地目录安装；会话里也可以让 `plugin_manager` 的 `install_bundle` 指向这个目录。
- 装好后刷新页面。外观跟着 DSH 自带设置走：**设置 → 通用 → 外观**。

## 开发

`client.js` 没有构建步骤。改完停用再启用插件，或刷新页面，就会重新加载。语法自检：

```powershell
$env:ELECTRON_RUN_AS_NODE = '1'
& '<DeepSeek Harness 安装目录>\DeepSeek Harness.exe' --check .\client.js
```

## 许可

[MIT](LICENSE) © 2026 既白
