#!/usr/bin/env python3
"""oas-web 独立启动器（零依赖、零侵入 OAS 文件）。

自动探测正在监听的 OnmyojiAutoScript 后端（默认 http://127.0.0.1:22288）；
若后端未启动，可选择一次本地 OAS 目录由本启动器代为拉起 server.py；
随后在本地端口（默认 22289）托管纯静态控制台并打开浏览器，即使官方 oas.exe
开启了 AutoUpdate，也不会覆盖前端。
"""
import argparse
import functools
import http.server
import json
import os
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path
from typing import Optional

ROOT = Path(__file__).resolve().parent
WEB_DIR = ROOT / "web" / "console"
LOCAL_CFG = ROOT / "oas_web_local.json"
PROFILES_PATH = ROOT / "oas_web_profiles.json"
MAX_PROFILES_BYTES = 2 * 1024 * 1024


def load_profiles() -> dict:
    if not PROFILES_PATH.exists():
        return {}
    try:
        data = json.loads(PROFILES_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_profiles(data: dict) -> None:
    tmp = PROFILES_PATH.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, PROFILES_PATH)


def load_local_cfg() -> dict:
    if not LOCAL_CFG.exists():
        return {}
    try:
        data = json.loads(LOCAL_CFG.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_local_cfg(data: dict) -> None:
    try:
        LOCAL_CFG.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception as e:
        print(f"[WARN] 保存本地配置失败: {e}")


def probe_oas(api_base: str, timeout: float = 1.5) -> bool:
    url = f"{api_base.rstrip('/')}/test"
    try:
        with urllib.request.urlopen(url, timeout=timeout) as resp:
            return 200 <= resp.status < 300
    except Exception:
        return False


def pick_oas_dir_interactive(saved_dir: str = "") -> str:
    if saved_dir and (Path(saved_dir) / "server.py").exists():
        return saved_dir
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
        raw = input("请输入 OnmyojiAutoScript 根目录（直接回车则仅等待手动启动 OAS）: ").strip().strip('"')
        return raw
    except (EOFError, KeyboardInterrupt):
        return ""


def start_oas_backend(oas_dir: str) -> Optional[subprocess.Popen]:
    p = Path(oas_dir)
    server_py = p / "server.py"
    if not server_py.exists():
        print(f"[WARN] 目录中未找到 server.py: {p}")
        return None
    py_exe = p / "toolkit" / "python.exe"
    if not py_exe.exists():
        py_exe = Path(sys.executable)
    print(f"[oas-web] 正在启动 OAS 后端: {py_exe} {server_py}")
    return subprocess.Popen([str(py_exe), "server.py"], cwd=str(p))


class ConsoleHandler(http.server.SimpleHTTPRequestHandler):
    api_base = "http://127.0.0.1:22288"
    oas_dir = ""

    def log_message(self, format, *args):
        # 仅保留关键输出，避免刷屏
        if args and str(args[1] if len(args) > 1 else "").startswith(("4", "5")):
            super().log_message(format, *args)

    def translate_path(self, path: str) -> str:
        clean = path.split("?", 1)[0].split("#", 1)[0]
        if clean in ("/", "/index.html"):
            return str(WEB_DIR / "index.html")
        if clean.startswith("/console/static/"):
            rel = clean[len("/console/static/"):]
            return str((WEB_DIR / rel).resolve())
        return super().translate_path(path)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        clean = self.path.split("?", 1)[0]
        if clean == "/__oas_web_config":
            payload = {
                "standalone": True,
                "api_base": self.api_base.rstrip("/"),
                "connected": probe_oas(self.api_base, timeout=1.0),
                "oas_dir": self.oas_dir,
                "profiles_supported": True,
            }
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if clean == "/__oas_web_profiles":
            body = json.dumps(load_profiles(), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if clean == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        return super().do_GET()

    def do_POST(self):
        clean = self.path.split("?", 1)[0]
        if clean != "/__oas_web_profiles":
            self.send_error(404, "Not Found")
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = -1
        if length < 0 or length > MAX_PROFILES_BYTES:
            self.send_error(413, "Payload Too Large")
            return
        try:
            raw = self.rfile.read(length) if length else b"{}"
            data = json.loads(raw.decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError("profiles payload must be a JSON object")
            save_profiles(data)
        except Exception as e:
            err = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False).encode("utf-8")
            self.send_response(400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(err)))
            self.end_headers()
            self.wfile.write(err)
            return
        body = json.dumps({"ok": True}, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main() -> int:
    local = load_local_cfg()
    parser = argparse.ArgumentParser(description="Standalone launcher for oas-web (zero changes to OAS).")
    parser.add_argument("--oas-url", default=local.get("api_base", "http://127.0.0.1:22288"),
                        help="OAS 后端地址，默认 http://127.0.0.1:22288")
    parser.add_argument("--oas-dir", default=local.get("oas_dir", ""),
                        help="可选：未检测到后端时自动启动该目录下的 server.py")
    parser.add_argument("--port", type=int, default=int(local.get("web_port", 22289)),
                        help="oas-web 本地监听端口，默认 22289")
    parser.add_argument("--no-browser", action="store_true", help="不自动打开浏览器")
    parser.add_argument("--no-prompt", action="store_true", help="后端未启动时不弹窗询问目录")
    args = parser.parse_args()

    api_base = args.oas_url.rstrip("/")
    oas_dir = args.oas_dir
    child_proc = None

    if probe_oas(api_base):
        print(f"[oas-web] 已检测到运行中的 OAS 后端: {api_base}")
    else:
        print(f"[oas-web] 未检测到 {api_base} 上的 OAS 后端。")
        if not oas_dir and not args.no_prompt:
            oas_dir = pick_oas_dir_interactive(local.get("oas_dir", ""))
        if oas_dir:
            save_local_cfg({"api_base": api_base, "oas_dir": oas_dir, "web_port": args.port})
            child_proc = start_oas_backend(oas_dir)
            if child_proc is not None:
                for _ in range(30):
                    if probe_oas(api_base):
                        print(f"[oas-web] OAS 后端已就绪: {api_base}")
                        break
                    time.sleep(0.5)
        else:
            print("[oas-web] 将继续启动前端，启动 OAS 后端后刷新页面即可自动连接。")

    ConsoleHandler.api_base = api_base
    ConsoleHandler.oas_dir = oas_dir
    handler = functools.partial(ConsoleHandler, directory=str(WEB_DIR))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    url = f"http://127.0.0.1:{args.port}/"
    print(f"[oas-web] 控制台已启动: {url}  ->  后端: {api_base}")
    print("[oas-web] 按 Ctrl+C 退出。")

    if not args.no_browser:
        threading.Timer(0.4, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[oas-web] 正在退出...")
    finally:
        server.server_close()
        if child_proc is not None and child_proc.poll() is None:
            try:
                child_proc.terminate()
            except Exception:
                pass
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
