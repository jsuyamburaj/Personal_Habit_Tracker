import API from './api';

export const habitService = {
  async getAll() {
    const response = await API.get('/habits');
    return response.data;
  },

  async create(habitData) {
    const response = await API.post('/habits', habitData);
    return response.data;
  },

  async update(id, habitData) {
    const response = await API.put(`/habits/${id}`, habitData);
    return response.data;
  },

  async delete(id) {
    const response = await API.delete(`/habits/${id}`);
    return response.data;
  }
};