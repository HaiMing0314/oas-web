# oas-web · 阴阳师 OnmyojiAutoScript 中文 Web 控制台（OASX 替代）

**零依赖、零构建的纯静态中文 Web 控制台**，配合 [**OnmyojiAutoScript (OAS)**](https://github.com/nearaura/OnmyojiAutoScript) 的 FastAPI 后端（`server.py`，默认端口 `22288`）使用。

> **为什么做这个项目？**
> 官方原本的 **OASX 桌面客户端**目前已无法正常获取/维护，很多玩家下载了 OnmyojiAutoScript 整合包后只有后端服务、没有顺手的前端界面。同时旧版 OASX 基于 Flutter / Electron 构建，只提供 Windows 预编译包，改完源码很难重新编译。
> **oas-web** 就是为了解决这个问题：不用再找客户端、不用装 Node/Flutter/Electron、不用编译 Release，打开浏览器就能直接用！

`阴阳师` · `Onmyoji` · `OnmyojiAutoScript` · `OAS` · `OASX` · `OASX 替代` · `OAS 前端` · `Web 控制台` · `任务串` · `零依赖`

---

## 解决什么痛点？

相比已下线/难获取的旧版 **OASX** 桌面客户端：
1. **官方 OASX 缺失替代**：开箱配合 OnmyojiAutoScript 后端直接可用，不再到处找失效的安装包；
2. **发布与定制成本极低**：4 个纯静态文件（约 **160 KB**），改完刷新浏览器即生效，无需 Flutter / Electron 编译环境；
3. **启动链路极简**：不再需要先起后端、再开独立桌面壳、再填地址甚至登录注册；
4. **中文与可读性重做**：重新归类核心/御魂/日常/寮/专项/每周/活动任务；枚举中文下拉、分段按钮与整数步进器；告别 `2023-01-01`、`-1,-1`、`leader`、`one` 等不直观的原始值；
5. **更新不被覆盖**：推荐使用「独立目录」模式，怎么更新官方 `oas.exe` 都不会覆盖前端。

**核心特性：**
- **零构建、零依赖**：无需 Node.js、npm、Flutter、Electron，也无需编译 Release；
- **跨平台直连**：Windows / macOS / Linux / 局域网手机浏览器打开即用；
- **双主题**：平安夜庭（深色青瓷玉） / 晴空宣纸（浅色）；
- **总览队列直控**：正在运行支持 **`■ 停止`**，待执行/等待调度支持 **`立即执行`** 与 **`移除`**（仅关闭定时调度，不删除参数配置）；
- **可选「任务串」补丁**：把「任务启用（串内顺序执行）」与「调度器启用（定时触发）」解耦，支持复制、重排、失败跳过标红日志、整串跑完自动停止；未安装补丁时前端自动优雅降级。

---

## 两种用法（二选一）

| 方式 | 怎么放 | 怎么启动 | 特点 |
|---|---|---|---|
| **方式一：独立目录（推荐）** | 单独放任意文件夹，不改 OAS 前端文件 | 双击 **`start_oas_web.bat`** | 默认自动找本机 `22288` 端口上的 OAS；OAS 怎么自动更新都**不会覆盖**前端；访问 `http://127.0.0.1:22289/` |
| **方式二：集成到 OAS 中** | 运行 `install.py` 选择你的 OAS 目录并拷贝过去（也可手动拷贝） | 双击 OAS 目录里的 **`start_web.bat`** | 只占一个端口（`http://127.0.0.1:22288/`），手机连局域网更方便 |

### 方式一：独立目录（推荐，最省心）
1. 先正常启动你的 OAS（官方 `oas.exe` 或 `server.py`，默认监听 `22288`）。
2. 直接双击本文件夹里的 **`start_oas_web.bat`**。
   - 检测到 `22288` 在运行 → 自动打开 `http://127.0.0.1:22289/` 直接用。
   - 没检测到 `22288` → 首次会让你选一次 OAS 根目录（记住路径），自动帮你把 OAS 后端一起拉起来。
3. *可选*：如果 OAS 不在本机 `22288`（比如改了端口或在另一台电脑），用命令行指定即可：
   ```bash
   python serve.py --oas-url http://192.168.1.10:22288 --port 22289
   ```

### 方式二：集成到 OAS 中（单端口）
1. 运行 **`python install.py`**，按提示弹窗选择（或手动输入）你的 OAS 根目录，选 `1`（仅前端）或 `2`（前端 + 任务串补丁）即可，脚本会自动备份原 `app.py`。
   - *如果你更习惯手动拷贝*：把 `web/console/` 拷到 `<你的 OAS 根目录>/module/server/web/console/`、把 `start_web.bat` 拷到 OAS 根目录，再在 `module/server/app.py` 挂载静态路由即可。
2. 之后直接双击 OAS 目录里的 **`start_web.bat`**，自动打开 `http://127.0.0.1:22288/`。

> **防覆盖提示**：选方式二且平时还用官方 `oas.exe` 启动的话，建议在 `config/deploy.yaml` 里把 `AutoUpdate` 改成 `false`、`KeepLocalChanges` 改成 `true`，否则 `oas.exe` 自动更新时会把前端覆盖掉。方式一完全没这个问题。

---

## 什么是「任务串」？（可选后端补丁，方式一、二都支持）

### 它解决什么问题？
OAS 原生的任务调度把 **「任务启用」和「定时调度器启用」绑成了同一个开关**，默认你每天都能按时开电脑挂机。但很多玩家其实是：
> “我打开电脑/服务时，想把一串日常任务（如 **八岐大蛇 → 个人突破 → 逢魔之时**）按我排好的顺序跑一遍，跑完就停，明天不一定准点开电脑。”

「任务串」把这两件事彻底解耦：
- **串内开关 = 任务启用**（只管本次顺不顺序执行，不影响原 `next_run` / `scheduler.enable`）；
- **任务页右上角 = 定时启用**（只有你想挂机走定时调度时才开）；
- 支持**新建、重命名、同实例/跨实例复制、调整顺序**；
- 某个任务失败时**标红日志并跳过继续下一个**，整串跑完**自动停止实例**。

### 目前怎么启用？
我们已经将该功能提交为后端 PR [nearaura/OnmyojiAutoScript#133](https://github.com/nearaura/OnmyojiAutoScript/pull/133)（待上游合并）；**等上游合并后就不需要再单独安装补丁**。在此之前，先按下面方式临时安装即可：
- 运行 **`python install.py`**，选择你的 OAS 目录后输入 **`3`**（方式一用户：仅装补丁不拷前端）或 **`2`**（方式二用户：前端 + 补丁一起装）。
- 也可以用命令行：
  ```bash
  python install.py --oas-dir "<你的 OAS 根目录>" --playlist-only   # 方式一
  python install.py --oas-dir "<你的 OAS 根目录>" --with-playlist   # 方式二
  ```
- 装完重启 OAS 后端即可使用；不装的话前端会自动降级提示，不影响其余全部功能。手动接入细节见 [optional/playlist/README.md](optional/playlist/README.md)。

---

## 目录结构

```text
oas-web/
├── web/console/
│   ├── index.html          # 页面结构
│   ├── styles.css          # 双主题样式（平安夜庭 / 晴空宣纸）
│   ├── app.js              # 交互、WS 实时日志、自动后端发现与任务串降级
│   └── i18n_zh.json        # 中文化词条（部分衍生自 OASX，GPL-3.0）
├── optional/playlist/      # 可选「任务串」后端路由补丁（GPL-3.0）
│   ├── playlist_router.py
│   └── README.md
├── serve.py                # 模式一：零依赖独立启动器（自动探测 22288 / 可选代启）
├── start_oas_web.bat       # 模式一：Windows 一键启动脚本
├── install.py              # 模式二：一键挂载安装并自动备份 app.py / script_process.py
├── start_web.bat           # 模式二：挂载到 OAS 后的 Windows 启动脚本
├── LICENSE                 # 原创部分 MITNC-1.0；衍生文件保持 GPL-3.0
└── NOTICE                  # 上游开源项目致谢与协议说明
```

---

## 与官方 OAS 的兼容性
- 不安装 `--with-playlist` 时，所有原生 API 功能（运行总览、实时日志、实例管理、任务参数配置、立即执行、定时移除、更新/诊断/推送测试）全部开箱可用。
- 「任务串」数据保存在 `<OAS>/data/playlists.json`，不放在 `config/` 目录，不会污染实例列表或任务原生 `scheduler.enable` / `next_run`。
- **推荐配套修复**：老版本 OAS 若点击「立即执行」无反应，可同步合入官方已合并的 [nearaura/OnmyojiAutoScript#121](https://github.com/nearaura/OnmyojiAutoScript/pull/121)（修复 `script_start`/`script_stop` 漏写 `await` 与 `sync_next_run` 覆盖显式时间）。

---

## 致谢与协议
- 感谢 [OnmyojiAutoScript](https://github.com/nearaura/OnmyojiAutoScript)（GPL-3.0）提供的自动化后端。
- 感谢 [OASX](https://github.com/nearaura/OASX)（GPL-3.0）提供的基础中文翻译词条参考。
- 本仓库原创部分（`index.html`、`styles.css`、`app.js`、`serve.py`、`start_oas_web.bat`、`install.py`、`start_web.bat`、`README.md`）采用 **MITNC-1.0**（`LicenseRef-MITNC-1.0`，Source-Available）；衍生文件（`web/console/i18n_zh.json`、`optional/playlist/playlist_router.py`）保留上游 **GPL-3.0** 协议，详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
