import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './app.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import * as bootstrap from 'bootstrap';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
