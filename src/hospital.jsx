import { createRoot } from 'react-dom/client'
import MedGuardianPortals from './MedGuardianPortals.jsx'

createRoot(document.getElementById('root')).render(<MedGuardianPortals only="hospital" />)
