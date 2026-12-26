# B站视频抓取工具

一组用来批量抓 B 站视频的 Python 脚本。当时是为了给一个 AI 项目准备视频素材（需要字幕数据）写的。

---

## 脚本说明

| 文件 | 作用 |
|---|---|
| `GetBV.py` | 按 UP 主 UID 拉取 TA 的全部视频，输出 BV 号列表到 `bv_list.txt` |
| `GetSerchBV.py` | 按关键词搜索视频，同样收集 BV 号（带 WBI 签名） |
| `CompareWrite.py` | 对比两个 BV 列表文件，算出「B 里有、A 里没有」的部分 —— 用来做增量抓取，跳过已下载的 |
| `GenerateBVUrlBatch.py` | 把一个 BV 号展开成它所有分 P 的地址 |
| `GetVideosAndAudiosUrl.py` | 拿到视频 / 音频的真实流地址（B 站是音视频分离的，要分别取） |
| `VideosDownload.py` | 下载音视频流，调用 ffmpeg 合并成一个文件 |

## 用法

**依赖**

```bash
pip install requests
# 合并音视频需要 ffmpeg 在 PATH 里
```

**先填 cookie**

脚本里的 cookie 全部是占位符 `<填你自己的>`。用之前需要在浏览器登录 B 站，从开发者工具里复制 cookie，替换掉每个脚本里那一段。

关键的两个字段：

- `SESSDATA` —— 登录态。**没有它拿不到高清晰度，也搜不了**
- `bili_jct` —— 一些写操作要用的 CSRF token（这套脚本里基本只读，但请求头里带着）

> ⚠️ **别把填好的 cookie 提交上去**。`SESSDATA` 等同于你的登录凭据，泄露了别人就能以你的身份操作账号。这个仓库的 `.gitignore` 已经排除了 `cookie.txt`，如果你另外存了凭据文件，注意别加进来。

**典型流程**

```bash
# 1. 拉某个 UP 主的全部视频
python GetBV.py                              # 改脚本顶部的 UID
# 2. （可选）增量：和上次的列表对比，只留新的
python CompareWrite.py
# 3. 拿地址并下载
python GetVideosAndAudiosUrl.py
```

## 说明

- B 站的接口有 WBI 签名校验，`GetSerchBV.py` 里实现了签名算法
- 音视频是分离的两条流（`.m4s`），需要 ffmpeg 合并
- 请自行遵守 B 站的服务条款和版权规定

## License

MIT
