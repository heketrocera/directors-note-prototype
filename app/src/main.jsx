import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { setWasmUrl } from '@lottiefiles/dotlottie-wc'
import playerWasm from '@lottiefiles/dotlottie-web/dotlottie-player.wasm?url'
import '@fontsource/share-tech-mono/400.css'
import './index.css'
import App from './App.jsx'

setWasmUrl(playerWasm)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
