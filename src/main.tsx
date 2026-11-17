import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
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

// 先用系统字体显示内容，再加载自托管的思源黑体分片。
requestAnimationFrame(() => {
  setTimeout(() => {
    void import('@fontsource-variable/noto-sans-sc').catch(() => {})
  }, 0)
})
