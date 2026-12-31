# 可选「任务串」后端插件

> 本目录代码衍生自 **OnmyojiAutoScript**（GPL-3.0），遵循 GPL-3.0 协议分发，详见根目录 [LICENSE](../../LICENSE) 与 [NOTICE](../../NOTICE)。

## 作用
实现「**任务启用（串内开关）**」与「**调度器启用（定时开关）**」解耦：
- 数据独立存储在 `<OAS>/data/playlists.json`（不放在 `config/` 下，避免被 OAS 当作实例）。
- 严格按任务串中已启用任务的顺序串行执行，完全忽略原 `next_run` / `scheduler.enable`。
- 单个任务失败或异常时输出 `ERROR` 日志并**跳过继续下一个**。
- 整串执行完成后自动停止脚本实例。
- 支持同实例与跨实例一键复制任务串。

## 安装
推荐使用根目录自动脚本：
```bash
python install.py --oas-dir "/path/to/OnmyojiAutoScript" --with-playlist
```

若需手动接入：
1. 复制 `playlist_router.py` 到 `<OAS>/module/server/playlist_router.py`。
2. 在 `module/server/script_process.py` 中：
   - `__init__` 增加 `self.playlist_status = None`
   - 增加 `start_custom()` 方法复用日志/状态广播管道
   - `stop()` 中重置 running 中的 `playlist_status`
   - `coroutine_broadcast_state()` 中同步 `playlist` 字段并支持 `ScriptState.INACTIVE`
3. 在 `module/server/app.py` 中导入并调用 `app.include_router(playlist_app)`。
