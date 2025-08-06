import styled from 'styled-components';

interface CardProps {
  $status: "pendente" | "emandamento" | "concluido";
}

export const Card = styled.div<CardProps>`
  background: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.2s ease;
  height: 80px;
  border-left: 4px solid ${
    props => props.$status === 'concluido' ? '#10b981' : 
             props.$status === 'pendente' ? '#303030': '#f59e0b'  
  };
  text-decoration: ${props => props.$status === 'concluido' ? 'line-through' : 'none'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  }

  &:focus {
    outline: 2px solid #3b82f6;
  }
`;