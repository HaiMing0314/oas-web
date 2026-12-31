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

## 两种运行模式

| 模式 | 适用场景 | 优点 | 说明 |
|---|---|---|---|
| **模式一：独立启动（推荐）** | 使用官方 `oas.exe`、不想改 OAS 文件、或想连自定义端口/局域网后端 | **零侵入**，OAS 怎么自动更新都**永远不会覆盖**前端；自动探测 `22288` 端口 | 双击 `start_oas_web.bat` 或运行 `python serve.py`（默认打开 `http://127.0.0.1:22289/`） |
| **模式二：同源挂载** | 希望单端口极简访问（`22288`），或需要使用可选「任务串」后端插件 | 单端口直连，手机局域网访问只需 `http://IP:22288/` | 运行 `python install.py --oas-dir <OAS目录>`（可加 `--with-playlist`） |

### 模式一：独立启动（推荐，零侵入）
```bash
python serve.py
# 或直接双击 start_oas_web.bat（Windows）
```
- **后端已在运行**：自动探测 `http://127.0.0.1:22288` 并直接连上。
- **后端未运行**：首次弹窗（或终端）让你选择一次 OAS 根目录（含 `server.py`），自动记住路径（保存在本地 `oas_web_local.json`，已 gitignore）并代为拉起 `server.py`。
- **连接其他端口或局域网机器**：
  ```bash
  python serve.py --oas-url http://192.168.1.10:22288 --port 22289
  ```

### 模式二：同源挂载（单端口 / 可选任务串插件）
```bash
# 仅挂载纯前端
python install.py --oas-dir "E:\path\to\OnmyojiAutoScript"

# 同时安装可选「任务串」后端插件
python install.py --oas-dir "E:\path\to\OnmyojiAutoScript" --with-playlist
```
安装完成后重启 OAS 服务（或双击拷入 OAS 目录的 `start_web.bat`），访问 `http://127.0.0.1:22288/`。

> **防覆盖提示**：使用模式二且通过官方整合包 `oas.exe` 启动时，建议在 `config/deploy.yaml` 中设置 `AutoUpdate: false`、`KeepLocalChanges: true`，或改用 `start_web.bat` 启动（模式一不受自动更新影响）。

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
