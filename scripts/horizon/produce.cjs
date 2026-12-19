// Local, deterministic edit. Nothing is copied into the site or uploaded.
const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const {work,root,starts,ffprobe} = require('./project.cjs')
const checkOnly = process.argv[2]==='--check'
if (process.argv.length>2 && (!checkOnly || process.argv.length!==3)) {
  throw Error('Usage: node scripts/horizon/produce.cjs [--check]')
}
function job(file,...args) {
  const result=spawnSync(process.execPath,[require.resolve('./'+file+'.cjs'),...args],
    {cwd:work,stdio:'inherit',windowsHide:true})
  if(result.status!==0)throw result.error || Error([file,...args].join(' ')+' failed')
}
const hero=fs.readFileSync(path.join(root,'src/components/landing/HorizonHero.tsx'),'utf8')
const chapters=[...hero.matchAll(/\bstart:\s*([\d.]+)/g)].map(match=>Number(match[1]))
if(chapters.join()!==starts.join())throw Error('The homepage chapter times and the cut disagree')
const formats=['wide','mobile']
const films=['horizon.mp4','horizon-mobile.mp4','horizon.webm','horizon-mobile.webm']
if(!checkOnly){
  delete process.env.OUTPUT
  job('project','build')
  job('project','plates')
  for(const gate of formats){
    process.env.MOBILE=gate==='mobile'?'1':'0'
    job('render','full','all')
    job('cut','master',gate)
    job('finish',gate)
    for(const type of ['cover','mp4','webm'])job('cut',type,gate)
  }
}
for(const name of [...films,'horizon-cover.webp','horizon-mobile-cover.webp']){
  const expected=name.includes('mobile')?'720x960':'1600x900'
  const meta=spawnSync(ffprobe,['-v','error','-select_streams','v:0','-show_entries','stream=width,height',
    '-of','csv=p=0:s=x',name],{encoding:'utf8',windowsHide:true})
  if(meta.status || meta.stdout?.trim()!==expected)throw meta.error || Error('Invalid asset '+name)
}
process.env.CHECKMOTION='1'
job('loop')
job('inspect',...films)
job('motion',...films)
job('contact',...films)
job('joints',films[0])
job('joints',films[1])
console.log('Verified renders in',work)
