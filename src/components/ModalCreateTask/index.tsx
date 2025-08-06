import React, { useState } from 'react';
import {
  ModalOverlay,
  ModalContent,
  CloseButton,
  Input,
  Label,
  Button,
  Form,
  Select,
} from './style';
import { createTaskApi } from '../../api/tarefa';

interface ModalCreateTaskProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModalCreateTask: React.FC<ModalCreateTaskProps> = ({ isOpen, onClose }) => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [status, setStatus] = useState('pendente');
  const [userId, setUserId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const user : any = localStorage.getItem('user');  
     const { nameid } = JSON.parse(user);  
      await createTaskApi({ titulo, descricao, status, userid: nameid });
      onClose();
      setUserId(nameid);
      setTitulo('');
      setDescricao('');
      setStatus('pendente');
      window.location.reload();
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContent>
        <CloseButton onClick={onClose}>×</CloseButton>
        <h2>Criar Nova Tarefa</h2>
        <Form onSubmit={handleSubmit}>
          <Label>Título</Label>
          <Input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <Label>Descrição</Label>
          <Input
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />

          <Button type="submit">Criar Tarefa</Button>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
};

export default ModalCreateTask;
