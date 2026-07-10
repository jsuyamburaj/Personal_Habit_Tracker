import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const HabitContext = createContext();

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchHabits = useCallback(async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/habits`);
      setHabits(response.data);
    } catch (error) {
      toast.error('Failed to fetch habits');
    }
  }, []);

  const fetchCompletions = useCallback(async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/completions/all`);
      setCompletions(response.data);
    } catch (error) {
      console.error('Failed to fetch completions');
    }
  }, []);

  useEffect(() => {
    if (user) {
      Promise.all([fetchHabits(), fetchCompletions()]).finally(() => {
        setLoading(false);
      });
    }
  }, [user, fetchHabits, fetchCompletions]);

  const addHabit = async (habitData) => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/habits`, habitData);
      setHabits([response.data, ...habits]);
      toast.success('Habit added successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add habit');
      return false;
    }
  };

  const updateHabit = async (id, habitData) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/habits/${id}`, habitData);
      setHabits(habits.map(h => h._id === id ? response.data : h));
      toast.success('Habit updated successfully');
      return true;
    } catch (error) {
      toast.error('Failed to update habit');
      return false;
    }
  };

  const deleteHabit = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/habits/${id}`);
      setHabits(habits.filter(h => h._id !== id));
      setCompletions(completions.filter(c => c.habitId !== id));
      toast.success('Habit deleted successfully');
      return true;
    } catch (error) {
      toast.error('Failed to delete habit');
      return false;
    }
  };

  const toggleCompletion = async (habitId, date) => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/completions/habits/${habitId}/complete`, {
        date
      });
      
      setCompletions(prev => {
        const filtered = prev.filter(c => !(c.habitId === habitId && c.date === date));
        return [...filtered, response.data.completion];
      });
      
      if (response.data.milestoneReached) {
        toast.success(`🎉 Congratulations! You've reached a ${response.data.milestoneReached}-day streak!`);
      }
      
      return response.data.completion;
    } catch (error) {
      toast.error('Failed to update completion');
      return null;
    }
  };

  const getHabitCompletions = (habitId) => {
    return completions.filter(c => c.habitId === habitId);
  };

  const value = {
    habits,
    completions,
    loading,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleCompletion,
    getHabitCompletions,
    refreshHabits: fetchHabits
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
};