# oas-web

**OnmyojiAutoScript 零依赖、零构建的纯静态中文 Web 控制台**（用于替代 OASX 桌面客户端）。

> **配合后端**：本项目不是独立脚本，而是直接配合 [**nearaura/OnmyojiAutoScript**](https://github.com/nearaura/OnmyojiAutoScript) 的 FastAPI 服务（`server.py`，默认端口 `22288`）使用。

---

## 解决什么痛点？

原版前端 **OASX** 采用 Flutter / Electron 跨平台框架，但在实际使用中有不少痛点：
1. **发布与定制成本高**：仅提供一个 Windows 预编译包，其他平台体验不便，改完源码很难自己重新编译；
2. **启动链路繁琐**：需要先手动拉起后端、再打开独立桌面壳、再填写地址甚至登录注册；
3. **信息组织与可读性差**：分类杂乱、中英文混杂，界面里直接露出 `2023-01-01`、`-1,-1`、`leader`、`one` 等原始值；
4. **更新易覆盖**：若直接改官方整合包目录，`oas.exe` 默认的自动更新会把本地改动还原。

**oas-web** 只用 **4 个纯静态文件（约 160 KB）** 就解决了上述问题：
- **零构建、零依赖**：无需 Node.js、npm、Flutter、Electron，也无需编译 Release；
- **跨平台直连**：Windows / macOS / Linux / 局域网手机浏览器打开即用；
- **全中文重排与可读化**：重新归类核心/御魂/日常/寮/专项/每周/活动任务；枚举中文下拉、分段按钮与整数步进器；`2023-01-01` → **立即执行**，`-1,-1` → **不切换**；
- **双主题**：平安夜庭（深色青瓷玉） / 晴空宣纸（浅色）；
- **总览队列直控**：正在运行支持 **`■ 停止`**，待执行/等待调度支持 **`立即执行`** 与 **`移除`**（仅关闭定时调度，不删除参数配置）；
- **可选「任务串」插件**：把「任务启用（串内顺序执行）」与「调度器启用（定时触发）」解耦，支持复制、重排、失败跳过标红日志、整串跑完自动停止；未安装插件时前端自动优雅降级。

---

## 两种用法（二选一）

| 方式 | 怎么放 | 怎么启动 | 特点 |
|---|---|---|---|
| **方式一：独立目录（推荐）** | 单独放任意文件夹，不改 OAS 前端文件 | 双击 **`start_oas_web.bat`** | 默认自动找本机 `22288` 端口上的 OAS；OAS 怎么自动更新都**不会覆盖**前端；访问 `http://127.0.0.1:22289/` |
| **方式二：集成到 OAS 中** | 运行 `install.py` 拷贝到 OAS 目录并挂进 `22288` | 双击 OAS 目录里的 **`start_web.bat`** | 只占一个端口（`http://127.0.0.1:22288/`），手机连局域网更方便 |

> **关于「任务串」**：无论选方式一还是方式二，**「任务串」都是一个独立的可选后端补丁**——只要把 `optional/playlist/` 装进 OAS 目录即可启用（没装也能正常用其余全部功能）。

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
1. 将 **`web/console/`** 文件夹手动拷贝到你的 OAS 目录下：`module/server/web/console/`。
2. 将 **`start_web.bat`** 拷贝到你的 OAS 根目录。
3. 在 OAS 根目录的 `module/server/app.py` 中挂载静态路由（可直接运行下面命令自动完成并备份原 `app.py`，把路径换成你自己的 OAS 目录）：
   ```bash
   python install.py --oas-dir "<你的 OAS 根目录>"
   ```
4. 之后直接双击 OAS 目录里的 **`start_web.bat`**，自动打开 `http://127.0.0.1:22288/`。

> **防覆盖提示**：选方式二且平时还用官方 `oas.exe` 启动的话，建议在 `config/deploy.yaml` 里把 `AutoUpdate` 改成 `false`、`KeepLocalChanges` 改成 `true`，否则 `oas.exe` 自动更新时会把前端覆盖掉。方式一完全没这个问题。

### 可选：开启「任务串」后端补丁（方式一、方式二都支持）
无论你用的是方式一还是方式二，只要想解锁「任务串（顺序执行队列）」，把 `optional/playlist/playlist_router.py` 装进你的 OAS 目录即可（把路径换成你自己的 OAS 目录）：
```bash
# 方式一用户：仅安装「任务串」后端补丁（不拷贝前端）
python install.py --oas-dir "<你的 OAS 根目录>" --playlist-only

# 方式二用户：集成前端 + 同时安装「任务串」后端补丁
python install.py --oas-dir "<你的 OAS 根目录>" --with-playlist
```
装完重启 OAS 后端即可使用；不装的话前端会自动降级提示，不影响其他任何功能。手动接入说明见 [optional/playlist/README.md](optional/playlist/README.md)。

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
