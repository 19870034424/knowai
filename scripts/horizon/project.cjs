// Offline production only. No compiler, scene geometry or large plates ship in the page.
const path = require('node:path')
const fs = require('node:fs')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname, '../..')
const work = path.join(root, 'test/brand-preview/horizon-master')
const ffmpeg = process.env.FFMPEG || (process.platform==='win32' ? 'ffmpeg.exe' : 'ffmpeg')
const ffprobe = process.env.FFPROBE || (process.platform==='win32' ? 'ffprobe.exe' : 'ffprobe')
const scenes = ['sand','rail','sea','meadow','tea','snow','orbit']
const fps = 60
const lengths = [252,168,180,156,132,156,216]
const starts = scenes.map((_,i) => lengths.slice(0,i).reduce((a,b)=>a+b,0)/fps)
const count = lengths.reduce((a,b)=>a+b)
fs.mkdirSync(work,{ recursive:true })
process.chdir(work)
function run(exe,argv) {
  let result=spawnSync(exe,argv,{stdio:'inherit',windowsHide:true})
  if(result.status!==0)throw result.error || Error(exe+' returned '+result.status)
}
if(require.main===module){
  if(process.argv[2]==='build'){
    const local=path.join(work,'../arc-tools/ziglang/zig.exe')
    const zig=process.env.ZIG || (fs.existsSync(local)?local:'zig')
    process.env.ZIG_GLOBAL_CACHE_DIR=path.join(work,'cache')
    process.env.ZIG_LOCAL_CACHE_DIR=path.join(work,'cache-local')
    run(zig,['cc','-target','wasm32-freestanding','-std=c++17','-O3','-ffast-math','-fno-exceptions','-fno-rtti','-nostdlib','-Wl,--no-entry','-Wl,--export-dynamic','-Wl,--export-memory','-o','kino.wasm',path.join(__dirname,'cine.cpp')])
  } else if(process.argv[2]==='plates'){
    for(let name of scenes)run(ffmpeg,['-loglevel','error','-y','-i',path.join(__dirname,'plates',name+'.png'),'-vf','scale=1672:941:flags=lanczos','-pix_fmt','rgb24','-f','rawvideo',name+'.rgb'])
  }
}
module.exports={root,work,ffmpeg,ffprobe,scenes,fps,lengths,starts,count}
