import api from './client';

export const testApiConnection = async () => {
  try {
    const response = await api.get('/tarefas/1');
    console.log('API conectada:', response.status);
    return true;
  } catch (error) {
    console.error('Falha na conexão:', error);
    return false;
  }
};