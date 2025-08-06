import { useState } from 'react';
import { useAuth } from '../../context/AuthContext/AuthContext';
import {
  RegisterContainer,
  Form,
  Input,
  Button,
  Title,
  ErrorText,
} from './style';

const RegisterPage = () => {
  const { register } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(nome, email, senha);
    } catch (err) {
      setError('Erro ao registrar. Verifique os dados e tente novamente.');
    }
  };

  return (
    <RegisterContainer>
      <Form onSubmit={handleSubmit}>
        <Title>Registrar</Title>
        <Input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        {error && <ErrorText>{error}</ErrorText>}
        <Button type="submit">Registrar</Button>
      </Form>
    </RegisterContainer>
  );
};

export default RegisterPage;
