import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { DemoModeProvider } from './context/DemoModeContext'
import { WorkloadProvider } from './context/WorkloadContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <DemoModeProvider>
        <WorkloadProvider>
          <App />
        </WorkloadProvider>
      </DemoModeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
