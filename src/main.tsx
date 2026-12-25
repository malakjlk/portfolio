import { createRoot } from 'react-dom/client'
import '@fontsource-variable/cormorant/wght.css'
import '@fontsource-variable/cormorant/wght-italic.css'
import '@fontsource-variable/figtree/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
