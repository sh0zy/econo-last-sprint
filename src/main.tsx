import React from 'react'
import ReactDOM from 'react-dom/client'
// 英字ディスプレイ用フォント（軽量・オフライン同梱）。
// 日本語は端末標準の高品質フォント（Noto/ヒラギノ/游ゴシック）にフォールバックさせる。
import '@fontsource-variable/fraunces'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
