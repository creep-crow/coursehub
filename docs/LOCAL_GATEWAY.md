# 本地代理服务、持久化仓库与复算沙盒说明

双击项目根目录的 `start_harness.bat`（或在终端运行 `py -3 tools/harness_server.py`），将使用 Python 3.10 及以上标准库在 `http://127.0.0.1:8765/` 启动 CourseHub 第三期本地代理服务（`lh-local-proxy=v3`），无需安装任何第三方 Python 包。端口冲突时可通过 `py -3 tools/harness_server.py --port 8766` 指定新端口，或用 `--data-dir <目录>` 自定义数据存放路径。继续双击 `index.html` 仍可按原有 `file://` 直连模式运行全部课程与功能。

## 代理侧密钥隔离与本机文件存储

通过本地代理页面打开站点时，前端自动切换为 `proxy` 存储后端。推演会话、提取练习、旁路问答、学习证据、个人命题、收件箱候选与墓碑记录统一以原子替换方式持久化到系统用户目录（Windows 默认为 `%APPDATA%\SelfStudyHarness\store\`，Linux/macOS 默认为 `~/.local/share/SelfStudyHarness/store/`），不会写入项目代码仓库，也不受浏览器单源容量限制。

API Key 单独保存在 `%APPDATA%\SelfStudyHarness\auth.json` 中，不进入 `sessionStorage`、`localStorage`、`IndexedDB` 或导出备份。前端只读取“是否已存密钥”和绑定的规范化地址前缀，任何本地 API 都不向浏览器返回明文密钥。修改接口地址后，必须重新输入密钥或在设置中明确确认重绑，代理才会向新地址注入凭证。

从原有的 `file://` 页面首次切换到本地代理页面时，两者存储后端独立。如需迁移历史记录，可在原页面的“AI 设置 → 数据”导出 JSON 备份，再在本地代理页面导入，最后重新填写一次 API Key。

## 统一上游转发与安全边界

本地代理仅监听 `127.0.0.1`，所有 `/api/*` 请求均校验 `Host`、`Origin`（含 `Sec-Fetch-Site` 检查）及每次进程启动随机生成的 32 字节令牌 `X-LH-Token`，不返回任何跨域允许响应头。

模型请求转发同时支持两类上游目标：一是本机回环网关（如 Magpie、Ollama、LM Studio 的 `127.0.0.1`、`localhost`、`[::1]` 端口），二是已在配置中保存的公网 `https://` OpenAI 兼容接口（设置弹窗中未保存草稿执行“拉取模型列表”或“测试连接”时以 `testOnly` 模式放行 `https://` 公网探测）。转发路径仅限 `GET .../models` 与 `POST .../chat/completions`（不自动转换 Anthropic Messages 或 OpenAI Responses 协议），拒绝含 `.`/`..`/`\` 的路径穿越，拒绝 `3xx` 重定向。对公网域名启用解析后 IP 校验与锁定连接（保留原域名 TLS SNI 与证书主机名验证），拦截 IPv4-mapped IPv6、NAT64、链路本地及云元数据地址（`169.254.0.0/16`、`fd00:ec2::254`）与公网域名重绑定到内网地址的请求。

## 可选代码与数学复算沙盒（`lh_verify`）

复算沙盒（`POST /api/run`）**默认关闭**。在本地代理页面的“AI 设置 → 接口配置”顶部，可查看本机工具链检测结果（`C11 gcc`、`C++11 g++`、`Python 3`、`SymPy`），并手动勾选开启 `lh_verify` 复算沙盒（也可在启动命令行传入 `--enable-run`）。

开启后，AI 导师（Teacher）与提取练习（Practitioner）角色在断言 C/C++ 程序运行输出或非平凡代数/数论计算结果前，可调用 `lh_verify` 在独立临时目录与最小环境变量下实际编译运行（`gcc -std=c11`、`g++ -std=c++11`、`python3 -I -B`），每回合最多 2 次，单阶段超时 10 秒，标准输出与标准错误各限 64 KB，超时自动强杀进程树。页面对话流会将每次复算的目的、耗时、源码与真实输出渲染为可折叠的复算卡片。请注意：Python 标准库在 Windows 下无法提供内核级网络命名空间隔离，请仅在个人可信设备上开启沙盒。

## 验证命令

自动化回归可通过 `python3 -I tools/test_harness_server.py`、`node tools/check_harness.cjs`、`python3 -I tools/validate.py` 与 `node tools/check_phase3_browser.cjs` 执行。真实 Magpie 或公网模型在 Windows 桌面环境下的联调体验，需以用户本机配置的实际接口验收为准。
