import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { setupPwa } from './lib/pwa'
import { loadClips } from './lib/clips'
import { loadState } from './lib/store'
import { preloadPictures } from './ui/Picture'
import './styles.css'

// 关掉会打断孩子操作的手势：双指缩放、长按菜单
for (const type of ['gesturestart', 'contextmenu']) document.addEventListener(type, (e) => e.preventDefault())

setupPwa()
void loadClips()
preloadPictures()
void loadState().then(() => createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>))
