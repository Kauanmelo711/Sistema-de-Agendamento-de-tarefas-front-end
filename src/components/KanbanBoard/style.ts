import styled from 'styled-components';

export const BoardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; /* Centraliza verticalmente */
  min-height: 100vh; /* Ocupa a altura total da tela */
  padding: 2rem;
`;

export const BoardContainer = styled.div`
  display: grid;
  gap: 1rem;
  width: 100%;
  max-width: 1200px;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
  }
`;
