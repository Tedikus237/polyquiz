import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    pseudo: null,
    meilleurScore: 0,
    categorie: null
  });

  const login = (pseudo) => {
    setUser(prev => ({ ...prev, pseudo }));
  };

  const setCategorie = (categorie) => {
    setUser(prev => ({ ...prev, categorie }));
  };

  const updateMeilleurScore = (nouveauScore) => {
    setUser(prev => ({
      ...prev,
      meilleurScore: Math.max(prev.meilleurScore, nouveauScore)
    }));
  };

  const logout = () => {
    setUser({ pseudo: null, meilleurScore: 0, categorie: null });
  };

  return (
    <UserContext.Provider value={{ user, login, setCategorie, updateMeilleurScore, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser doit être utilisé dans UserProvider');
  return context;
};