# 交接文档（给下一个对话 / 下一首歌）

你（新对话的 AI）接手的是一个**已经跑通的代码手绘 MV 流水线**。读完这份就够了，不用重新摸索。

---

## 1. 这是什么

《老男孩》(筷子兄弟) 的 5 分钟手绘 MV，300 s / 24 fps / 7200 帧。

- 画法：p5.js + p5.brush 逐帧"水彩 + 墨线"绘制，无 3D、无文字
- 主角：Clawd（方块小人），中年版 + 高中版 + 女主版
- 渲染：无头 Chromium 逐帧截图 → ffmpeg 编码（本机或 GitHub Actions）

## 2. 东西在哪

| 内容 | 路径 |
|---|---|
| 工程（唯一真源） | `/sdcard/创造视频/oldboy-mv` |
| 分镜 | `STORYBOARD.md` |
| 引擎 API 手册 | `ANIMATION_GUIDE.md`（必读，规则硬性） |
| 渲染排障 | `docs/RENDER.md` |
| GitHub 用法 | `docs/GITHUB_ACTIONS.md` |
| 仓库 | `github.com/dhb1221/oldboy-mv`（public） |
| GitHub token | `/tmp/ghtoken`（scope: repo, workflow；会过期，过期重走设备码） |
| 小工具 | `/tmp/ghpush.mjs`（API 推送）、`/tmp/disp.mjs`（触发 smoke/full）、`/tmp/splitdisp.mjs`（按帧区间补渲）、`/tmp/prev.mjs`（按秒预览）、`/tmp/ghlst.mjs` `/tmp/jb2.mjs` `/tmp/art.mjs`（查状态） |

## 3. 代码结构

```
src/config.js        PROJECT{duration,bpm,offset,audio}
src/core.js          引擎：画布/paint/inkLine/camera/plate 缓存/渲染入口
src/clawd.js         角色：表情、帽子、视角、动作
src/school.js        教室/走廊/花树等高中布景
src/oldboy.js        老屋布景 + 三个主角 + 道具（信/照片/铁盒/吉他）
src/scenes/c01..c12.js  14 个镜头，每个文件 `shots([[t, fn]])` 注册
studio.html         按顺序加载以上脚本（加新场景文件必须在这里注册）
scripts/shoot.mjs   单机渲帧（断点续渲、按帧区间、内存闸门）
scripts/render_all.sh  按镜头分段渲染 + 合成 mp4
.github/workflows/  render.yml(全片) / preview.yml(按秒预览) / split.yml(补渲区间) / finish.yml(重渲若干镜)
```

## 4. 下一首歌怎么做（复用清单）

**直接复用，不用改**：`core.js`、`clawd.js`、渲染脚本、全部 GitHub 工作流、纸纹/笔刷定义。

**要新写/改的**：
1. `src/config.js`：新歌的时长、bpm、offset（用 `.lrc` 第一句时间 + 节拍网格）
2. `STORYBOARD.md`：新分镜（一个总想法 + 角色表 + 按歌词段落分章 + 每镜事件）
3. `src/scenes/*.js`：新镜头；同类布景可照抄 `oldboy.js`/`school.js` 改名
4. `studio.html`：注册新场景脚本

**用户只需提供**：歌曲音频 + 同名 `.lrc` + 一句话创作方向。

## 5. 硬限制（今天踩出来的）

| 限制 | 数值 | 应对 |
|---|---|---|
| GitHub job 超时 | 6 h（我们设 350 min） | 每 job 别超过 ~300 帧；超了就拆半（`split.yml`） |
| 并发 | 公开仓库 20 个 job | 14 镜足够，补渲要算进去 |
| artifact 存储 | 免费约 500 MB | 每次跑完下载 mp4 后**删掉帧包** |
| 公开仓库 | Actions 分钟免费 | 别改成 private，否则 2000 min/月不够 |

## 6. 已知坑（照抄结论，别再踩）

1. **p5.brush 不支持 res<1**：半分辨率会横向撕裂 → 必须 `RES=1`。
2. **本机（手机）渲不动**：一帧 54 s，7200 帧≈108 h，且会被 Android LMK 杀掉。只在 GitHub 上渲。
3. **静态层缓存（plate）在软件 GL 下会失败**：`createGraphics(WEBGL)` 建第二个上下文可能失败 → 代码里已自动退化，但会慢；CI 上 `NOPLATE=0`（用缓存）实测可用。
4. **`arcPt(p0,p1,h,k)` 是"两点+高度+进度"**，不是圆心半径；画弧用 `arcLine(cx,cy,rx,ry,a0,a1)`。传错会产生 `[null,null]`，一挂就是一整帧。
5. **`centred()` 兜底**：坏点会抛带类型/键名的错误，方便定位。
6. **每帧必须是纯函数**：不能跨帧存状态、不能用 `Math.random()`（用 `hash(i)`/`jit()`）；`boilSeed` 固定每个元素的抖动。
7. **相机 zoom > 1.05 要小心画幅**：静态层按世界坐标烘焙，墙/地要画得比屏幕大，否则露纸边。
8. **figures 别太小**：中景 u≈20–28，特写 40–70。

## 7. 标准流程（照着做）

```bash
cd /sdcard/创造视频/oldboy-mv

# 1) 本地语法检查（不要开 Chrome！）
for f in src/*.js src/scenes/*.js scripts/*.mjs; do node --check "$f"; done

# 2) 推代码（github.com 的 git 通道常被墙，用 API 推）
echo "说明" > /tmp/commitmsg.txt && node /tmp/ghpush.mjs

# 3) 先渲几帧看画面（约 4 分钟，5 帧）
node /tmp/prev.mjs "6,40,90,210" 1 4        # 秒数 优先级1 每页帧数

# 4) 看全片质量/速度的小样
node /tmp/disp.mjs 0                         # smoke：3 帧

# 5) 全片
node /tmp/full.mjs 0                         # 14 镜并行 + 合成

# 6) 有镜头要改：只重渲那几段
node /tmp/splitdisp.mjs '[{"from":4715,"to":5170}]' <source_run_id>

# 7) 取片
node /tmp/art.mjs                            # 列产物
node /tmp/ghdl2.mjs <runId>                  # 下载到 /tmp/*.zip
```

## 8. 判断渲染是否健康

- 单帧 15–25 s 属正常；> 40 s 说明 plate 退化或有大量重试
- 日志里出现 `GL_CONTEXT_LOST` 说明上下文丢了（会重试换页），偶发可接受，频繁要降复杂度
- 帧大小 300–450 kB（1920×1080 q=.93）正常；< 10 kB 基本是黑帧

## 9. 交付标准

- 成片：`out/oldboy-mv.mp4`（300 s，24 fps，H.264 + AAC 256k）
- 放到用户可访问的位置：`/sdcard/Download/DSH-Go/`
- 交付前看一遍关键帧（每 15 s 一张拼图）确认没有黑帧/撕裂
