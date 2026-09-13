import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 思源黑体可变字重：按 unicode-range 分片自托管，浏览器只下载页面用到的分片
import '@fontsource-variable/noto-sans-sc'
import './index.css'
import App from './App'
import { clearChunkReloadFlag } from './utils/chunk'

// 应用挂载成功：清除「部署后自动刷新」标记，下次部署仍可触发一次自愈刷新
clearChunkReloadFlag()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
