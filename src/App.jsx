import { Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import QuizEngine from './pages/QuizEngine';
import Resultats from './pages/Resultats';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      
      <Route path="/quiz" element={
        <ProtectedRoute>
          <QuizEngine />
        </ProtectedRoute>
      } />
      
      <Route path="/resultats" element={
        <ProtectedRoute>
          <Resultats />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;