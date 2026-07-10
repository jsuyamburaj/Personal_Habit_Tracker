import API from './api';

export const authService = {
  async login(email, password) {
    const response = await API.post('/auth/login', { email, password });
    return response.data;
  },

  async signup(name, email, password) {
    const response = await API.post('/auth/signup', { name, email, password });
    return response.data;
  },

  async forgotPassword(email) {
    const response = await API.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token, password) {
    const response = await API.post('/auth/reset-password', { token, password });
    return response.data;
  }
};