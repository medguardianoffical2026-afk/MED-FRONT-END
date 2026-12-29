import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/main.css'

flushSync(() => createRoot(document.getElementById('root')).render(<App />))
