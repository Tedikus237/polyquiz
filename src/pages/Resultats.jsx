import { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Resultats = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  
  const score = location.state?.score || 0;
  const total = location.state?.total || 10;
  const ratio = useMemo(() => ((score / total) * 100).toFixed(1), [score, total]);

  const getMessage = () => {
    if (ratio >= 80) return '🏆 Excellent !';
    if (ratio >= 60) return '👍 Très bien !';
    if (ratio >= 40) return '📚 Peut mieux faire';
    return '💪 Réessaye !';
  };

  const handleRetour = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏆 Résultats</h1>
        
        <div style={styles.playerInfo}>
          <div style={styles.avatar}>👤</div>
          <div>
            <div style={styles.playerName}>{user.pseudo}</div>
            <div style={styles.category}>{user.categorie}</div>
          </div>
        </div>

        <div style={styles.scoreCircle}>
          <span style={styles.scoreValue}>{score}</span>
          <span style={styles.scoreTotal}>/{total}</span>
        </div>

        <div style={styles.ratio}>{ratio}%</div>
        <div style={styles.message}>{getMessage()}</div>

        <div style={styles.bestScore}>
          <span>🏅 Meilleur score</span>
          <strong>{user.meilleurScore}/{total}</strong>
        </div>

        <button style={styles.button} onClick={handleRetour}>
          🔄 Nouvelle partie
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    padding: '40px',
    maxWidth: '450px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
  },
  title: {
    fontSize: '36px',
    color: '#333',
    marginBottom: '30px'
  },
  playerInfo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
    background: '#f5f5f5',
    borderRadius: '60px',
    padding: '10px 20px',
    marginBottom: '30px'
  },
  avatar: {
    fontSize: '32px'
  },
  playerName: {
    fontWeight: 'bold',
    fontSize: '18px'
  },
  category: {
    fontSize: '14px',
    color: '#888'
  },
  scoreCircle: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
  },
  scoreValue: {
    fontSize: '52px',
    fontWeight: 'bold',
    color: 'white'
  },
  scoreTotal: {
    fontSize: '24px',
    color: 'rgba(255,255,255,0.8)'
  },
  ratio: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '10px'
  },
  message: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px'
  },
  bestScore: {
    display: 'flex',
    justifyContent: 'space-between',
    background: '#f5f5f5',
    padding: '15px 20px',
    borderRadius: '12px',
    marginBottom: '25px'
  },
  button: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 'bold',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer'
  }
};

export default Resultats;