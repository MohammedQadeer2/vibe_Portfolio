import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Entry point that wires React, React Router and global styles together
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App /> {/* Composed of routed pages and shared layout components */}
    </BrowserRouter>
  </StrictMode>,
)
