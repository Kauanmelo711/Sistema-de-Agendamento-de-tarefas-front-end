import { createContext, useContext, useState } from 'react';
import { authApi } from '../../api/auth';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  register: (nome: string, email: string, senha: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const navigate = useNavigate();

  const login = async (email: string, senha: string) => {
    try {
      const { token } = await authApi.login(email, senha);
      localStorage.setItem('token', token);
      setToken(token);
      const decode: any = jwt_decode(token);
      localStorage.setItem("user", JSON.stringify(decode));
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (nome: string, email: string, senha: string) => {
    try {
      const { token } = await authApi.register(nome, email, senha);
      localStorage.setItem('token', token);
      setToken(token);
      const decode: any = jwt_decode(token);
      localStorage.setItem("user", JSON.stringify(decode));
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

function jwt_decode(token: string): any {
    try {
        const payload = token.split('.')[1];
        const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(decodeURIComponent(escape(decoded)));
    } catch (e) {
        throw new Error('Invalid JWT token');
    }
}

export default AuthProvider;