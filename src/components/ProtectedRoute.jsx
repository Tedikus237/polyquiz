import { Navigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useUser();
  
  // Si l'utilisateur n'a pas de pseudo, rediriger vers l'accueil
  if (!user.pseudo) {
    return <Navigate to="/" replace />;
  }
  
  // Sinon, afficher le composant enfant (la page protégée)
  return children;
};

export default ProtectedRoute;