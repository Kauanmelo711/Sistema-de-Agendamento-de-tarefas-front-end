import api from './client'; 

interface LoginResponse {
  token: string;
}

export const authApi = {
  async login(email: string, senha: string): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/login', { 
      email, 
      senha 
    });
    return response.data;
  },

  async register(nome: string, email: string, senha: string): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/register', {
      nome,
      email,
      senha
    });
    return response.data;
  }
};