#!/usr/bin/env python3
"""将 oas-web 纯静态中文控制台安装到现有 OnmyojiAutoScript 目录。

用法：
  python install.py --oas-dir "E:\\path\\to\\OnmyojiAutoScript"
  python install.py --oas-dir "E:\\path\\to\\OnmyojiAutoScript" --with-playlist
"""
import argparse
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def patch_app_py(app_py: Path, with_playlist: bool) -> None:
    text = app_py.read_text(encoding="utf-8")
    backup = app_py.with_suffix(".py.oas_web.bak")
    if not backup.exists():
        shutil.copy2(app_py, backup)

    changed = False

    if "from fastapi.responses import FileResponse" not in text:
        anchor = "from fastapi.middleware.cors import CORSMiddleware"
        if anchor not in text:
            raise RuntimeError("未在 module/server/app.py 中找到预期 import 锚点")
        text = text.replace(anchor, f"{anchor}\nfrom fastapi.responses import FileResponse", 1)
        changed = True

    if "console_static_dir" not in text:
        mount_snippet = '''
console_static_dir = Path(__file__).resolve().parent / "web" / "console"
if console_static_dir.exists():
    app.mount("/console/static", NoCacheStaticFiles(directory=str(console_static_dir)), name="console_static")

    @app.get("/", include_in_schema=False)
    async def console_index():
        return FileResponse(console_static_dir / "index.html", headers={"Cache-Control": "no-cache"})
'''
        anchor = "async def on_startup():"
        if anchor not in text:
            raise RuntimeError("未在 module/server/app.py 中找到 on_startup 锚点")
        text = text.replace(anchor, f"{mount_snippet}\n\n{anchor}", 1)
        changed = True

    if with_playlist and "playlist_app" not in text:
        imp_anchor = "from module.server.script_router import script_app"
        inc_anchor = "app.include_router(script_app)"
        if imp_anchor in text and inc_anchor in text:
            text = text.replace(
                imp_anchor,
                f"{imp_anchor}\nfrom module.server.playlist_router import playlist_app",
                1,
            )
            text = text.replace(
                inc_anchor,
                f"{inc_anchor}\napp.include_router(playlist_app)",
                1,
            )
            changed = True
        else:
            print("[WARN] 未找到 script_router 注册锚点，请按 optional/playlist/README.md 手动接入。")

    if changed:
        app_py.write_text(text, encoding="utf-8")
        print(f"[OK] 已更新 {app_py}（原始备份：{backup.name}）")
    else:
        print(f"[SKIP] {app_py} 已包含挂载代码")


def patch_script_process(sp_py: Path) -> None:
    text = sp_py.read_text(encoding="utf-8")
    if "def start_custom(" in text:
        print(f"[SKIP] {sp_py} 已包含 start_custom")
        return

    backup = sp_py.with_suffix(".py.oas_web.bak")
    if not backup.exists():
        shutil.copy2(sp_py, backup)

    old_init = "        self.state: ScriptState = ScriptState.INACTIVE\n        self._process = None"
    new_init = (
        "        self.state: ScriptState = ScriptState.INACTIVE\n"
        "        self.playlist_status = None\n"
        "        self._process = None"
    )
    if old_init not in text:
        print("[WARN] script_process.py 结构与预期不同，请按 optional/playlist/README.md 手动接入。")
        return
    text = text.replace(old_init, new_init, 1)

    old_stop = (
        "    async def stop(self):\n"
        "        self.state = ScriptState.INACTIVE\n"
        "        await self.broadcast_state({\"state\": self.state})"
    )
    new_stop = '''    async def start_custom(self, target, args: tuple, playlist_status=None):
        """启动自定义子进程（如任务串顺序执行器），复用日志与状态广播管道。"""
        if self._process and self._process.is_alive():
            await self.stop()
        self.playlist_status = playlist_status
        self.state = ScriptState.RUNNING
        await self.broadcast_state({"state": self.state})
        if playlist_status is not None:
            await self.broadcast_state({"playlist": playlist_status})
        self._process = multiprocessing.Process(
            target=target,
            args=args,
            name=f"{self.config_name}-playlist",
            daemon=True,
        )
        self._process.start()

    async def stop(self):
        self.state = ScriptState.INACTIVE
        if self.playlist_status and self.playlist_status.get("running"):
            self.playlist_status = {**self.playlist_status, "running": False, "finished": False}
            await self.broadcast_state({"playlist": self.playlist_status})
        await self.broadcast_state({"state": self.state})'''
    if old_stop not in text:
        print("[WARN] 未找到 ScriptProcess.stop() 锚点，请按 optional/playlist/README.md 手动接入。")
        return
    text = text.replace(old_stop, new_stop, 1)

    old_state = (
        "                    if 'state' in data and data['state'] == ScriptState.WARNING:\n"
        "                        self.state = ScriptState.WARNING"
    )
    new_state = (
        "                    if 'playlist' in data:\n"
        "                        self.playlist_status = data['playlist']\n"
        "                    if 'state' in data and data['state'] == ScriptState.WARNING:\n"
        "                        self.state = ScriptState.WARNING\n"
        "                    elif 'state' in data and data['state'] == ScriptState.INACTIVE:\n"
        "                        self.state = ScriptState.INACTIVE"
    )
    if old_state in text:
        text = text.replace(old_state, new_state, 1)

    sp_py.write_text(text, encoding="utf-8")
    print(f"[OK] 已更新 {sp_py}（原始备份：{backup.name}）")


def pick_oas_dir() -> str:
    try:
        import tkinter as tk
        from tkinter import filedialog

        root = tk.Tk()
        root.withdraw()
        root.attributes("-topmost", True)
        selected = filedialog.askdirectory(title="请选择 OnmyojiAutoScript 根目录（含 server.py）")
        root.destroy()
        if selected:
            return selected
    except Exception:
        pass
    try:
        return input("请输入 OnmyojiAutoScript 根目录路径: ").strip().strip('"')
    except (EOFError, KeyboardInterrupt):
        return ""


def main() -> int:
    parser = argparse.ArgumentParser(description="Install oas-web into an OnmyojiAutoScript directory.")
    parser.add_argument("--oas-dir", default="", help="OnmyojiAutoScript 根目录路径（不填则弹窗/手动输入）")
    parser.add_argument("--with-playlist", action="store_true", help="同时安装可选的「任务串」后端插件")
    parser.add_argument("--playlist-only", action="store_true", help="仅安装「任务串」后端插件（配合独立目录模式使用）")
    args = parser.parse_args()

    raw_dir = args.oas_dir or pick_oas_dir()
    if not raw_dir:
        print("[CANCEL] 未选择 OAS 目录，已退出。")
        return 1

    oas_dir = Path(raw_dir).resolve()
    app_py = oas_dir / "module" / "server" / "app.py"
    if not app_py.exists():
        print(f"[ERROR] 未找到 {app_py}，请确认选择的是 OnmyojiAutoScript 根目录。")
        return 1

    playlist_only = args.playlist_only
    install_playlist = args.with_playlist or args.playlist_only

    # 未传模式参数时交互式选择
    if not args.oas_dir and not args.with_playlist and not args.playlist_only:
        print("\n请选择安装内容：")
        print("  1. 集成前端到 OAS 中（不含任务串补丁）")
        print("  2. 集成前端到 OAS 中 + 安装「任务串」后端补丁")
        print("  3. 仅安装「任务串」后端补丁（配合方式一独立目录使用）")
        try:
            choice = input("输入数字 [默认 1]: ").strip() or "1"
        except (EOFError, KeyboardInterrupt):
            choice = "1"
        if choice == "2":
            install_playlist = True
        elif choice == "3":
            playlist_only = True
            install_playlist = True

    # 1. 复制纯静态前端（除非 --playlist-only）
    if not playlist_only:
        dst_web = oas_dir / "module" / "server" / "web" / "console"
        dst_web.mkdir(parents=True, exist_ok=True)
        for f in (ROOT / "web" / "console").iterdir():
            if f.is_file():
                shutil.copy2(f, dst_web / f.name)
        print(f"[OK] 已复制静态前端至 {dst_web}")

    # 2. 可选复制「任务串」后端路由
    if install_playlist:
        dst_pl = oas_dir / "module" / "server" / "playlist_router.py"
        shutil.copy2(ROOT / "optional" / "playlist" / "playlist_router.py", dst_pl)
        print(f"[OK] 已复制 {dst_pl}")
        patch_script_process(oas_dir / "module" / "server" / "script_process.py")

    # 3. 挂载路由到 app.py
    patch_app_py(app_py, with_playlist=install_playlist)

    # 4. 复制启动脚本（Windows，除非 --playlist-only）
    if not playlist_only:
        bat = ROOT / "start_web.bat"
        if bat.exists():
            shutil.copy2(bat, oas_dir / "start_web.bat")
            print(f"[OK] 已复制 start_web.bat 至 {oas_dir}")

    print("\n完成！请启动或重启 OAS 后端服务，然后访问 http://127.0.0.1:22288/")
    print("提示：若使用官方整合包 oas.exe，建议在 config/deploy.yaml 中将 AutoUpdate 设为 false，避免启动时覆盖本地改动。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
