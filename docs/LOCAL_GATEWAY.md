# 本地代理、学习记录与复算

双击 `start_harness.bat`，在 macOS/Linux 上运行 `./start_harness.sh`，或使用 Python 3.10+ 运行 `python3 tools/harness_server.py`。默认 LAN 模式监听 `0.0.0.0:8765`，启动时列出本机及可用的局域网地址。`--local-only` 将访问限制在 `127.0.0.1`。`--port` 可更改端口，`--data-dir` 可指定记录目录，`--no-browser` 可关闭浏览器自动启动。直接打开 `index.html` 也可离线学习课程。

## 学习记录与密钥

通过代理打开页面时，推演会话、练习、学习证据等记录保存在数据目录内的 `store/` 中。Windows 默认目录为 `%APPDATA%\SelfStudyHarness\`，其他系统使用 `$XDG_DATA_HOME/SelfStudyHarness/` 或 `~/.local/share/SelfStudyHarness/`。服务以原子替换方式保存记录。

代理在独立的 `auth.json` 中保存 API Key。浏览器能读取绑定的规范化地址及密钥是否已保存。更改接口地址后，应重新输入密钥或明确确认重新绑定。学习记录备份不含密钥，从 `file://` 迁移时，请在原页面的“AI 设置 → 数据”导出 JSON，在代理页面导入后重新填写密钥。

## 局域网访问

LAN 模式允许受信局域网内的设备打开页面并共享同一份学习记录与代理配置。个人独用可选 `--local-only`。服务检查客户端地址及请求的 `Host`，要求 `/api/*` 带本次启动生成的 `X-LH-Token`。写请求需要同源 `Origin`，读请求若携带 `Origin` 也须匹配。跨站浏览器请求会被拒绝。

## 支持的模型接口

浏览器按所选协议构建请求。代理向已绑定的目标注入密钥并转发响应，名单查询使用 `GET …/models`。

| 配置协议 | 生成接口（POST，相对于 API 基址） | 凭证 |
| --- | --- | --- |
| OpenAI Chat Completions | `chat/completions` | `Authorization: Bearer …` |
| OpenAI Responses | `responses` | `Authorization: Bearer …` |
| Anthropic Messages | `messages` | `x-api-key`，另带 `anthropic-version` |
| Gemini native | `models/{model}:generateContent` 或 `models/{model}:streamGenerateContent?alt=sse` | `x-goog-api-key` |

代理可转发到本机回环网关或已配置的公网 HTTPS 服务。配置草稿可通过 HTTPS 的 `testOnly` 请求测试连接。公网连接会校验并固定解析出的公共地址，保留原域名的 TLS 证书验证。转发限制接口路径并拒绝重定向。

## 可选代码与数学复算

新数据目录中的复算功能默认关闭。启动时可加 `--enable-run`，或在“AI 设置 → 接口配置”查看工具链并启用；界面中的选择会保存供下次启动使用。运行 C/C++ 需要 GCC/G++，符号计算需要当前 Python 解释器能导入 SymPy。

启用后，教师与练习角色可调用 `lh_verify` 检验程序输出或数学结论。服务使用临时目录、有限环境变量、执行时限和输出上限。复算卡片展示源码、耗时与输出。程序以服务进程所在用户的权限运行，Windows 标准库提供的这些限制不包含内核级网络隔离。

从项目根目录执行 `python tools/verify_all.py` 可运行协议、代理、编译及数学复算回归测试。已配置提供商的实际连通性可在设置中测试。
