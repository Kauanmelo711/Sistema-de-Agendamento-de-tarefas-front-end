import axios from '../services/axios/axios'; 
import api from './client';

export const createTaskApi = async (taskData: {
  titulo: string;
  descricao: string;
  status: string;
    userid?: string; 
}) => {
  const response = await axios.post('/tarefas', taskData);
  return response.data;
};

export const getTasksApi = async (userId: number) => {
  const response = await axios.get(`/tarefas/usuario/${userId}`);
  console.log(response.data);
  return response.data;

};

export const updateTaskApi = async (taskId: number, userId:number, taskData: {
  titulo?: string;
  descricao?: string;
  status?: string;
}) => {
  const response = await axios.put(`/tarefas/`, taskData, {params: { userid: userId, id:taskId } });
  return response.data;
};

export const deleteTaskApi = (id: number, userid: number) => {
  return api.delete("/Tarefas", {
    params: {
      id,
      userid,
    },
  });
};