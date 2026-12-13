import { Navigate, Route, Routes } from 'react-router-dom'
import Accueil from './pages/Accueil.jsx'
import Apprentissage from './pages/Apprentissage.jsx'
import ChoixNiveau from './pages/ChoixNiveau.jsx'
import Connexion from './pages/Connexion.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/niveau" element={<ChoixNiveau />} />
      <Route path="/apprendre" element={<Apprentissage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
