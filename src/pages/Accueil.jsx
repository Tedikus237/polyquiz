import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import useFetch from '../hooks/useFetch';

const Accueil = () => {
  const [pseudo, setPseudo] = useState('');
  const [categorie, setCategorie] = useState('');
  const { login, setCategorie: saveCategorie } = useUser();
  const navigate = useNavigate();
  const { data, loading } = useFetch('/questions.json');

  const categories = data?.categories || ['F1', 'Moto GP', 'NBA', 'Manga'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pseudo.trim() && categorie) {
      login(pseudo);
      saveCategorie(categorie);
      navigate('/quiz');
    }
  };

  if (loading) {
    return <div style={styles.loading}>Chargement des quiz...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏆 PolyQuiz</h1>
        <p style={styles.subtitle}>Testez vos connaissances</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Votre pseudo"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            style={styles.input}
          />

          <div style={styles.categories}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategorie(cat)}
                style={{
                  ...styles.catButton,
                  ...(categorie === cat ? styles.catButtonActive : {})
                }}
              >
                {cat === 'F1' && '🏎️'} {cat === 'Moto GP' && '🏍️'} 
                {cat === 'NBA' && '🏀'} {cat === 'Manga' && '📖'} {cat}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!pseudo.trim() || !categorie}
            style={{
              ...styles.startButton,
              ...(!pseudo.trim() || !categorie ? styles.startButtonDisabled : {})
            }}
          >
            Commencer
          </button>
        </form>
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
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
  },
  title: {
    fontSize: '48px',
    marginBottom: '10px',
    color: '#333'
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  input: {
    padding: '14px 20px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  categories: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px'
  },
  catButton: {
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    background: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  catButtonActive: {
    background: '#667eea',
    borderColor: '#667eea',
    color: 'white'
  },
  startButton: {
    padding: '14px',
    fontSize: '18px',
    fontWeight: 'bold',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'transform 0.3s'
  },
  startButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: 'white'
  }
};

export default Accueil;