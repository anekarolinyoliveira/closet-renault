import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import App from './App.jsx'

// sem StrictMode: a vitrine liga ouvintes e animações uma vez só (igual ao site oficial)
createRoot(document.getElementById('root')).render(<App />)
