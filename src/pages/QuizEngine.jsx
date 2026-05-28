import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import useFetch from '../hooks/useFetch';

const QuizEngine = () => {
  const navigate = useNavigate();
  const { user, updateMeilleurScore } = useUser();
  const { data, loading, error } = useFetch('/questions.json');
  
  const [status, setStatus] = useState('pas_commence');
  const [score, setScore] = useState(0);
  const [indexQuestion, setIndexQuestion] = useState(0);
  const [tempsRestant, setTempsRestant] = useState(60);
  
  const intervalRef = useRef(null);

  // Filtrer les questions par catégorie
  const questionsFiltrees = data?.questions?.filter(
    q => q.categorie === user.categorie
  ) || [];

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (data && status === 'pas_commence' && questionsFiltrees.length > 0) {
      setStatus('en_cours');
      setTempsRestant(60);
      setScore(0);
      setIndexQuestion(0);
    }
  }, [data, questionsFiltrees.length]);

  useEffect(() => {
    if (status === 'en_cours' && tempsRestant > 0) {
      intervalRef.current = setInterval(() => {
        setTempsRestant(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setStatus('termine');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status]);

  useEffect(() => {
    if (status === 'en_cours' && indexQuestion >= questionsFiltrees.length) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setStatus('termine');
    }
  }, [indexQuestion, status, questionsFiltrees.length]);

  useEffect(() => {
    if (status === 'termine') {
      updateMeilleurScore(score);
      navigate('/resultats', { state: { scoreFinal: score, total: questionsFiltrees.length } });
    }
  }, [status]);

  if (loading) return <div className="quiz-loading">Chargement...</div>;
  if (error) return <div className="quiz-error">Erreur : {error}</div>;
  if (!data || questionsFiltrees.length === 0) return <div className="quiz-error">Aucune question pour cette catégorie</div>;
  if (status === 'termine') return null;
  if (indexQuestion >= questionsFiltrees.length) return null;

  const currentQuestion = questionsFiltrees[indexQuestion];

  const handleAnswer = (reponseChoisie) => {
    if (status !== 'en_cours') return;
    
    const estCorrecte = reponseChoisie === currentQuestion.bonne_reponse;
    if (estCorrecte) setScore(prev => prev + 1);
    setIndexQuestion(prev => prev + 1);
  };

  const getTempsColor = () => {
    if (tempsRestant <= 5) return '#ff4444';
    if (tempsRestant <= 10) return '#ff8800';
    return '#ffffff';
  };

  const getCategoryStyle = () => {
    const styles = {
      'F1': { bg: '#e10600', icon: '🏎️' },
      'Moto GP': { bg: '#ff6600', icon: '🏍️' },
      'NBA': { bg: '#1d428a', icon: '🏀' },
      'Manga': { bg: '#ff3366', icon: '📖' }
    };
    return styles[user.categorie] || { bg: '#667eea', icon: '🎮' };
  };

  const categoryStyle = getCategoryStyle();

  return (
    <div className="quiz-engine">
      <div className="quiz-header" style={{ backgroundColor: categoryStyle.bg }}>
        <div className="quiz-header-content">
          <div className="quiz-category">
            <span className="category-icon">{categoryStyle.icon}</span>
            <span className="category-name">{user.categorie}</span>
          </div>
          <div className="quiz-player">
            <span className="player-icon">👤</span>
            <span>{user.pseudo}</span>
          </div>
        </div>
      </div>

      <div className="quiz-stats">
        <div className="stat-card">
          <div className="stat-label">Question</div>
          <div className="stat-value">{indexQuestion + 1} / {questionsFiltrees.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Score</div>
          <div className="stat-value">{score}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Temps</div>
          <div className="stat-value" style={{ color: getTempsColor() }}>{tempsRestant}s</div>
        </div>
      </div>

      <div className="quiz-question">
        <div className="question-card">
          <h2 className="question-text">{currentQuestion.libelle}</h2>
        </div>
      </div>

      <div className="quiz-options">
        {currentQuestion.options.map((option, idx) => (
          <button
            key={idx}
            className="option-button"
            onClick={() => handleAnswer(option)}
          >
            <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      <div className="quiz-progress">
        <div 
          className="progress-bar"
          style={{ width: `${((indexQuestion + 1) / questionsFiltrees.length) * 100}%` }}
        ></div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          min-height: 100vh;
          font-family: 'Inter', system-ui, sans-serif;
        }

        .quiz-engine {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .quiz-header {
          padding: 20px;
          color: white;
        }

        .quiz-header-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .quiz-category {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.2);
          padding: 8px 16px;
          border-radius: 50px;
        }

        .category-icon {
          font-size: 24px;
        }

        .category-name {
          font-size: 18px;
          font-weight: 600;
        }

        .quiz-player {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.2);
          padding: 8px 16px;
          border-radius: 50px;
        }

        .player-icon {
          font-size: 20px;
        }

        .quiz-stats {
          display: flex;
          justify-content: center;
          gap: 30px;
          padding: 30px 20px;
          flex-wrap: wrap;
        }

        .stat-card {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 20px 40px;
          text-align: center;
          min-width: 120px;
        }

        .stat-label {
          font-size: 14px;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .stat-value {
          font-size: 36px;
          font-weight: 800;
          color: white;
        }

        .quiz-question {
          padding: 40px 20px;
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }

        .question-card {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 40px;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.2);
        }

        .question-text {
          color: white;
          font-size: 28px;
          font-weight: 600;
          line-height: 1.4;
        }

        .quiz-options {
          max-width: 700px;
          margin: 0 auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          width: 100%;
        }

        .option-button {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 18px 24px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .option-button:hover {
          background: rgba(255,255,255,0.2);
          transform: translateX(10px);
        }

        .option-letter {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 700;
          color: white;
        }

        .option-text {
          color: white;
          font-size: 18px;
          flex: 1;
        }

        .quiz-progress {
          margin-top: auto;
          height: 4px;
          background: rgba(255,255,255,0.1);
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #ffd700, #ff8c00);
          transition: width 0.3s ease;
        }

        .quiz-loading, .quiz-error {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          color: white;
          font-size: 24px;
        }

        @media (max-width: 768px) {
          .stat-value { font-size: 24px; }
          .question-text { font-size: 20px; }
          .stat-card { padding: 15px 25px; }
          .option-button { padding: 14px 20px; }
          .option-text { font-size: 14px; }
        }
      `}</style>
    </div>
  );
};

export default QuizEngine;