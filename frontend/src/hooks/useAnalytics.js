import { useState, useEffect } from 'react';
import axios from 'axios';

export const useAnalytics = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [weekly, monthly] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/analytics/weekly`),
        axios.get(`${import.meta.env.VITE_API_URL}/analytics/monthly`)
      ]);

      setWeeklyData(weekly.data);
      setMonthlyData(monthly.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { weeklyData, monthlyData, loading, error };
};