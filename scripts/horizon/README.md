# KnowAI 首页弧线短片

同一条向右的运动穿过七个场景。全长 21 秒，每秒 60 帧。所有镜头独立渲染，首页只用成片和首帧封面。日常启动和打包网站无需运行制作脚本。

| 片中时间 | 镜头 | 帧数 | 交接位置（相对画宽） |
| --- | --- | ---: | --- |
| 0.000–4.200 s | 沙丘旅人 | 252 | 提灯到 18% |
| 4.200–7.000 s | 山间列车 | 168 | 车灯到 38.5% |
| 7.000–10.000 s | 海上帆船 | 180 | 船首到 53.3% |
| 10.000–12.600 s | 草坡飞鸟 | 156 | 羽毛上的反光到 65.6% |
| 12.600–14.800 s | 杯沿的水滴 | 132 | 液滴落水，杯沿反光到 73.96% |
| 14.800–17.400 s | 极光下的滑雪者 | 156 | 手套掠过雪坡，到 85.92% |
| 17.400–21.000 s | 地球日出 | 216 | 日出向右出画，晨光从左边露出沙丘 |

## 本地制作

用 Node.js 24、Zig 0.13 和带 libx264、libvpx-vp9、libwebp 的 FFmpeg 与 ffprobe。程序从 PATH 读取工具，也可通过 `ZIG`、`FFMPEG`、`FFPROBE` 指定各可执行文件的绝对路径。Windows 在已有的 `test/brand-preview/arc-tools/ziglang/` 中也会查找 Zig。默认四个渲染任务，可用 `FRAME_JOBS` 调整。请给中间文件和缓存预留至少 1 GB 空间。

在仓库根目录执行以下任一命令。全量制作会覆盖工作目录内同名的旧样片。

```sh
# 从七张环境底图和镜头代码开始出片，随后执行检查
node scripts/horizon/produce.cjs

# 复用已有影片、kino.wasm 和 .rgb 底图，只执行检查
node scripts/horizon/produce.cjs --check
```

所有输出都在 `test/brand-preview/horizon-master/`。横版母版为 `KnowAI-master.mp4`（1920×1080），竖版为 `KnowAI-portrait.mp4`（1080×1440）。`match-wide.jpg`、`match-mobile.jpg` 每行对比切镜前后的相邻帧。

网站用 `horizon.mp4`、`horizon.webm`、`horizon-cover.webp` 和对应的 `horizon-mobile` 三件套。核对完再同步到 `public/horizons/`，并更新 `src/components/landing/HorizonHero.tsx` 里的 `edition` 以刷新缓存。制作脚本不会改动网站、连接服务器或发布。

## 单独制作有声版

网页只使用无声视频。若需要有声审片，完成上面的制作后运行 `node scripts/horizon/sound.cjs`。脚步、车轮、帆布、水滴和雪板声由本地程序合成，音乐按镜头编排，无需外部音频。输出包括 `KnowAI-stereo.wav`（48 kHz 立体声）、`KnowAI-review.mp4`（1600×900）和 `KnowAI-premiere.mp4`（1920×1080）。封装时直接复制视频轨。修改落水时间或步幅时，请一并核对声音同步。

## 修改单镜

在根目录执行下面的 PowerShell 示例。如果修改了共用轨迹、快门、投影或时间码，重新执行全量制作。单镜预览的帧号从 0 起算。

```powershell
node scripts/horizon/project.cjs build
node scripts/horizon/project.cjs plates
$env:MOBILE = '0'
node scripts/horizon/render.cjs still tea 1600 66
node scripts/horizon/render.cjs tiles rail 800
node scripts/horizon/render.cjs test snow 960
```

已有完整的中间素材时，按下列顺序更新镜头。替换沙丘时同时重做 `orbit`，片尾用了旅人的提前入画。

```powershell
foreach ($gate in 'wide','mobile') {
  $env:MOBILE = if ($gate -eq 'mobile') { '1' } else { '0' }
  node scripts/horizon/render.cjs full tea,snow
  if ($LASTEXITCODE) { throw '渲染失败' }
  node scripts/horizon/cut.cjs master $gate
  if ($LASTEXITCODE) { throw '拼接失败' }
  node scripts/horizon/finish.cjs $gate
  if ($LASTEXITCODE) { throw '调色失败' }
  foreach ($type in 'cover','mp4','webm') {
    node scripts/horizon/cut.cjs $type $gate
    if ($LASTEXITCODE) { throw '编码失败' }
  }
}
node scripts/horizon/produce.cjs --check
```

## 检查重点

- `track.h` 对速度曲线积分。列车前 0.4 秒由跟拍过渡到巡航，离开高架时继续保持速度。帆船从这个速度接入。`motion.cjs` 同时检查数学轨迹、成片车灯每 0.2 秒的位移和六个交接点。
- `condensation.h` 从接触时刻和液滴半径计算下落轨迹。`tea.h` 的凹坑、波冠、回弹和二次涟漪都用相对触水时间。`contact.cjs` 从像素寻找下沿及两侧水面信号，倒影不算双侧涟漪。首次接触对应第 822 帧（从 0 起算）。
- `daybreak.h` 在片尾渲染负时间的旅人。`loop.cjs` 比较交界处的原始帧和步幅。`inspect.cjs` 逐帧解码，检查时间戳、独立帧数、黑帧、关键帧和压缩后的首尾亮度。
- `grade.cjs` 只匹配相邻镜头的低频色彩。竖屏以单独的相机取景，`portrait.cjs` 再调整弧顶上下的空间。修改任何交接点后同时检查两种画幅和网页按钮的安全距离。
