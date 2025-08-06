import { useState } from 'react';
import { useAuth } from '../../context/AuthContext/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LoginContainer,
  LoginTitle,
  ErrorMessage,
  LoginForm,
  FormGroup,
  FormLabel,
  FormInput,
  SubmitButton,
  LoginFooter,
  RegisterLink
} from './style';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
        localStorage.removeItem("user");


      await login(email, senha);
    } catch (err) {
      setError('Email ou senha incorretos');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginTitle>Login</LoginTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <LoginForm onSubmit={handleSubmit}>
        <FormGroup>
          <FormLabel>Email:</FormLabel>
          <FormInput
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
        </FormGroup>
        
        <FormGroup>
          <FormLabel>Senha:</FormLabel>
          <FormInput
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            disabled={isLoading}
          />
        </FormGroup>
        
        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? 'Carregando...' : 'Entrar'}
        </SubmitButton>

        <LoginFooter>
          <span>Não possui uma conta?</span>
          <RegisterLink to="/register">Registrar</RegisterLink>
        </LoginFooter>
      </LoginForm>
    </LoginContainer>
  );
}
