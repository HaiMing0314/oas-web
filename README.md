# oas-web

**oas-web** 是面向 [OnmyojiAutoScript (OAS)](https://github.com/nearaura/OnmyojiAutoScript) 的纯静态中文 Web 控制台，提供运行总览、实时日志、实例管理、任务参数编辑、双主题切换以及可选的「任务串」顺序编排。

本仓库聚焦前端交互体验，不包含 OAS 服务端本体。

`阴阳师` · `Onmyoji` · `OnmyojiAutoScript` · `OAS` · `OASX` · `OAS 前端` · `Web 控制台` · `任务串` · `零依赖`

---

## 解决的问题

- **不用装客户端、不用编译**：无需 Flutter / Electron / Node.js 环境，改完刷新浏览器就生效
- **打开就能用**：默认自动连接本机 `22288` 端口，不用填服务地址或登录注册
- **界面更好读、调度更贴合日常**：中文重新归类，原始参数转成可读表述；配合可选「任务串」补丁，开电脑按顺序跑完一串任务就停，不强依赖定时挂机

## 主要能力

- **运行总览与直控**：实时查看正在运行 / 待执行队列 / 等待调度，支持 **`■ 停止`**、**`立即执行`** 与 **`移除`**（仅关闭定时调度，不删除参数配置）
- **实时日志**：WebSocket 实时推流，支持关键字筛选、自动滚动、清空与 `ERROR` 高亮标红
- **实例与任务配置**：多实例新建/重命名/删除；重新归类核心/御魂/日常/寮/专项/每周/活动任务；枚举下拉、分段按钮、整数步进器，并将 `2023-01-01` 显示为 **立即执行**、`-1,-1` 显示为 **不切换**
- **双主题切换**：平安夜庭（深色青瓷玉） / 晴空宣纸（浅色）
- **跨平台访问**：Windows / macOS / Linux / 局域网手机浏览器打开即用，无需编译 Release
- **可选「任务串」编排**：将「任务启用（串内顺序执行）」与「调度器启用（定时触发）」解耦，支持复制、重排、失败跳过标红、跑完自动停止；未安装补丁时自动优雅降级
- **八岐大蛇「每日方案」**：内嵌于「八岐大蛇」任务页，支持多套方案单选互斥、改即自动保存及按星期自动切换（无需为此拆建多个 OAS 实例）

---

## 技术栈

- **前端**：原生 HTML / CSS / JavaScript（4 个静态文件，约 160 KB），零构建、零 npm 依赖
- **通信**：直接对接 OAS FastAPI REST / WebSocket API（默认 `22288` 端口）
- **独立启动器**：Python 标准库 `http.server`（`serve.py`），零第三方依赖

---

## 运行环境

只需要一个**浏览器**——电脑（Windows / macOS / Linux）或局域网内的手机都可以直接打开使用。

- 配合已运行的 [OnmyojiAutoScript](https://github.com/nearaura/OnmyojiAutoScript)（默认 `22288` 端口）即可。
- 仅在运行 `serve.py` / `install.py` 时需要 Python `>= 3.10`（直接使用 OAS 整合包自带的 `toolkit\python.exe` 就行）。

> **路径建议**：OAS 目录和 `oas-web` 目录尽量不要包含中文或空格。

---

## 两种用法（二选一）

| 方式 | 怎么放 | 怎么启动 | 特点 |
|---|---|---|---|
| **方式一：独立目录（推荐）** | 单独放任意文件夹，不改 OAS 前端文件 | **右键以管理员身份运行** **`start_oas_web.bat`**（桌面版必选；模拟器可直接双击） | 默认自动找本机 `22288` 端口上的 OAS；OAS 更新**不会覆盖**前端；访问 `http://127.0.0.1:22289/` |
| **方式二：集成到 OAS 中** | 运行 `install.py` 选择你的 OAS 目录并拷贝过去（也可手动拷贝） | **右键以管理员身份运行** OAS 目录里的 **`start_web.bat`**（桌面版必选；模拟器可直接双击） | 只占一个端口（`http://127.0.0.1:22288/`），手机连局域网更方便 |

> **管理员权限提示（重要）**：使用阴阳师桌面版时，**OAS 后端必须以管理员身份运行**，否则可能出现无法还原最小化窗口或 `SetWindowPos` 拒绝访问。
> - 由 **`start_oas_web.bat`** / **`start_web.bat`** 代启后端时，请**右键 → 以管理员身份运行**。
> - 若此前已用普通权限启动了 `22288` 端口的 OAS 后端，直接重开脚本只会连上旧进程——请**先关闭旧后端，再以管理员身份重开**。

### 方式一：独立目录（推荐）
1. 先启动你的 OAS（`oas.exe` 或 `server.py`，默认监听 `22288`；桌面版需以管理员身份启动）。
2. **右键以管理员身份运行**本目录里的 **`start_oas_web.bat`**（或运行 `python serve.py`）。
   - 检测到 `22288` 已在运行 → 自动打开 `http://127.0.0.1:22289/` 直接连接。
   - 未检测到 `22288` → 首次提示选择一次 OAS 根目录（记住到本地 `oas_web_local.json`），自动帮忙拉起 `server.py`。
3. 如需连接自定义端口或局域网内的 OAS：
   ```bash
   python serve.py --oas-url http://192.168.1.10:22288 --port 22289
   ```

### 方式二：集成到 OAS 中（单端口）
1. 运行 **`python install.py`**，按提示选择你的 OAS 根目录并输入 `1`（仅前端）或 `2`（前端 + 任务串补丁），脚本会自动备份原 `app.py`。
   - *手动拷贝*：将 `web/console/` 拷至 `<你的 OAS 根目录>/module/server/web/console/`、将 `start_web.bat` 拷至 OAS 根目录，并在 `module/server/app.py` 挂载静态路由即可。
2. 之后直接**右键以管理员身份运行** OAS 目录里的 **`start_web.bat`**（桌面版必选；模拟器可直接双击），访问 `http://127.0.0.1:22288/`。

> **防覆盖提示**：使用方式二且仍通过官方 `oas.exe` 启动时，建议在 `config/deploy.yaml` 中设置 `AutoUpdate: false`、`KeepLocalChanges: true`。方式一不受自动更新影响。

---

## 可选：「任务串」后端补丁

### 解决什么问题？
OAS 原生调度把「任务启用」和「定时调度器启用」绑定为同一个开关。但在很多实际场景里，用户打开电脑时只希望把一组任务（如 **八岐大蛇 → 个人突破 → 逢魔之时**）按固定顺序跑一遍、跑完就停，而不一定每天准点挂机。

「任务串」将两者解耦：
- **串内开关 = 任务启用**：只控制是否参与本串顺序执行，不改动原 `scheduler.enable` / `next_run`；
- **任务页右上角 = 定时启用**：需要定时挂机时再开启；
- 支持新建、重命名、同实例/跨实例复制、调整顺序；单个任务失败时输出 `ERROR` 日志并**跳过继续下一个**，整串跑完**自动停止实例**。

### 安装方式（方式一、二均支持）
该功能已提交后端 PR：[nearaura/OnmyojiAutoScript#133](https://github.com/nearaura/OnmyojiAutoScript/pull/133)。**合入上游后无需再手动安装补丁**；合入前运行 **`python install.py`** 选择你的 OAS 目录：
- 方式一用户选 **`3`**（或 `python install.py --oas-dir "<你的 OAS 根目录>" --playlist-only`）
- 方式二用户选 **`2`**（或 `python install.py --oas-dir "<你的 OAS 根目录>" --with-playlist`）

装完重启 OAS 后端即可使用；不装时前端自动降级提示，其余功能完全正常。手动接入说明见 [optional/playlist/README.md](optional/playlist/README.md)。

---

## 八岐大蛇「每日方案」

针对「八岐大蛇」每周不同日期刷不同御魂的需求，直接在「八岐大蛇」任务页顶部内嵌了方案切换栏，共用同一个实例里的签到、庭院等公共任务，不用拆建 `oas1` / `oas2`：

- **单选互斥、改即保存**：切换方案会立即应用对应参数（不覆盖 `scheduler.next_run`）；处于某个方案下时，直接修改下方参数会自动同步保存到当前方案。
- **按星期自动切换**：可为每个方案绑定周几（多选）；开启「按星期自动切换」后，每天首次打开页面或跨午夜时会自动切到匹配当天星期的方案。
- **持久化存储**：独立目录模式（`serve.py`）下自动写入本地 `oas_web_profiles.json`（已 `.gitignore`），并双写浏览器 `localStorage` 兜底；首次从旧版浏览器缓存升级时会自动迁移恢复到本地文件。

---

## 目录结构

```text
oas-web/
├── web/console/
│   ├── index.html          # 页面结构
│   ├── styles.css          # 双主题样式（平安夜庭 / 晴空宣纸）
│   ├── app.js              # 交互、WS 实时日志、后端自动发现与任务串降级
│   └── i18n_zh.json        # 中文化词条（部分衍生自 OASX，GPL-3.0）
├── optional/playlist/      # 可选「任务串」后端路由补丁（GPL-3.0）
│   ├── playlist_router.py
│   └── README.md
├── serve.py                # 方式一：零依赖独立启动器
├── start_oas_web.bat       # 方式一：Windows 一键启动脚本
├── install.py              # 交互式安装脚本（自动备份 app.py / script_process.py）
├── start_web.bat           # 方式二：集成到 OAS 后的 Windows 启动脚本
├── LICENSE                 # 原创部分 MITNC-1.0；衍生文件保留 GPL-3.0
└── NOTICE                  # 上游开源项目致谢与协议说明
```

---

## 致谢与许可证

- [OnmyojiAutoScript](https://github.com/nearaura/OnmyojiAutoScript)（GPL-3.0）：自动化后端本体
- [OASX](https://github.com/nearaura/OASX)（GPL-3.0）：基础中文词条参考
- **许可证**：本仓库原创部分（`index.html`、`styles.css`、`app.js`、`serve.py`、`start_oas_web.bat`、`install.py`、`start_web.bat`、`README.md`）采用 **MITNC-1.0**（`LicenseRef-MITNC-1.0`，Source-Available）；衍生文件（`web/console/i18n_zh.json`、`optional/playlist/playlist_router.py`）保留上游 **GPL-3.0** 协议，详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。

## 声明

本项目免费开源，仅供学习交流使用；使用本项目产生的一切问题与作者无关。
