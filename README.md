# oas-web

**OnmyojiAutoScript 零依赖、零构建的纯静态中文 Web 控制台**（用于替代 OASX 桌面客户端）。

> **配合后端**：本项目不是独立脚本，而是直接配合 [**nearaura/OnmyojiAutoScript**](https://github.com/nearaura/OnmyojiAutoScript) 的 FastAPI 服务（`server.py`，默认端口 `22288`）使用。

---

## 解决什么问题？

原版前端 **OASX** 采用 Flutter / Electron 跨平台方案，但实际发布中存在不少痛点：
- 仅提供 Windows 预编译包，其他平台与二次定制困难，改完代码难以重新编译；
- 独立客户端启动前仍需手动拉起后端、填写服务地址与登录信息；
- 页面分类杂乱、中英文混杂，存在 `2023-01-01`、`-1,-1` 等不直观的原始值。

**oas-web** 的思路很简单：**既然已经有 Web 后端，就直接提供 4 个纯静态文件（~160 KB）托管在后端同源下**：
- **零构建、零依赖**：无需 Node.js、npm、Flutter、Electron，也无需编译 Release；
- **开箱跨平台**：Windows / macOS / Linux / 局域网手机浏览器打开 `http://127.0.0.1:22288/` 即用；
- **全中文重排与可读化**：重新归类核心/御魂/日常/寮/专项/每周/活动任务；枚举中文下拉、分段按钮与整数步进器；`2023-01-01` 显示为 **立即执行**，`-1,-1` 显示为 **不切换**；
- **双主题**：平安夜庭（深色青瓷玉） / 晴空宣纸（浅色）；
- **总览队列直控**：正在运行支持 **`■ 停止`**，待执行/等待调度支持 **`立即执行`** 与 **`移除`**（仅关闭定时调度，不删除参数配置）；
- **可选「任务串」插件**：将「任务启用（串内顺序执行）」与「调度器启用（定时触发）」解耦，支持复制、重排、失败跳过并标红日志、整串跑完自动停止；未安装插件时前端自动优雅降级，其余功能 100% 正常。

---

## 快速安装

### 方式一：纯前端（推荐，配合官方 OAS 零侵入）
```bash
python install.py --oas-dir "E:\path\to\OnmyojiAutoScript"
```

### 方式二：同时启用可选「任务串」后端插件
```bash
python install.py --oas-dir "E:\path\to\OnmyojiAutoScript" --with-playlist
```

安装完成后重启 OAS 后端（或直接双击拷贝到 OAS 目录的 `start_web.bat`），浏览器访问：
```
http://127.0.0.1:22288/
```

> **提示**：如果你使用的是官方整合包 `oas.exe`，其默认 `AutoUpdate: true` 可能在启动时还原本地修改。建议在 `config/deploy.yaml` 中设置 `AutoUpdate: false`、`KeepLocalChanges: true`，或直接使用 `start_web.bat` 启动服务。

---

## 目录结构

```text
oas-web/
├── web/console/
│   ├── index.html          # 页面结构
│   ├── styles.css          # 双主题样式（平安夜庭 / 晴空宣纸）
│   ├── app.js              # 交互、WS 实时日志、任务串优雅降级
│   └── i18n_zh.json        # 中文化词条（部分衍生自 OASX，GPL-3.0）
├── optional/playlist/      # 可选「任务串」后端路由补丁（GPL-3.0）
│   ├── playlist_router.py
│   └── README.md
├── install.py              # 一键安装并自动备份 app.py / script_process.py
├── start_web.bat           # Windows 一键启动脚本
├── LICENSE                 # 原创部分 MITNC-1.0；衍生文件保持 GPL-3.0
└── NOTICE                  # 上游开源项目致谢与协议说明
```

---

## 与官方 OAS 的兼容性
- 不安装 `--with-playlist` 时，所有原生 API 功能（运行总览、实时日志、实例管理、任务参数配置、立即执行、定时移除、更新/诊断/推送测试）全部开箱可用。
- 「任务串」数据保存在 `<OAS>/data/playlists.json`，不放在 `config/` 目录，不会污染实例列表或任务原生 `scheduler.enable` / `next_run`。
- **注意**：如需将 `oas-web` 的「立即执行」功能配合老版本 OAS 使用，建议同步合入官方已合并的 [nearaura/OnmyojiAutoScript#121](https://github.com/nearaura/OnmyojiAutoScript/pull/121)（修复 `script_start`/`script_stop` 漏写 `await` 与 `sync_next_run` 覆盖显式时间）。

---

## 致谢与协议
- 感谢 [OnmyojiAutoScript](https://github.com/nearaura/OnmyojiAutoScript)（GPL-3.0）提供的强大自动化后端。
- 感谢 [OASX](https://github.com/nearaura/OASX)（GPL-3.0）提供的基础中文翻译词条参考。
- 本仓库原创部分（`index.html`、`styles.css`、`app.js`、`install.py`、`start_web.bat`、`README.md`）采用 **MITNC-1.0**（`LicenseRef-MITNC-1.0`，Source-Available）；衍生文件（`web/console/i18n_zh.json`、`optional/playlist/playlist_router.py`）保留上游 **GPL-3.0** 协议，详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
