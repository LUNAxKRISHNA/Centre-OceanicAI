import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/outfit'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'

createRoot(document.getElementById('coai-root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
