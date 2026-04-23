import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { apiUrl, getApiErrorMessage } from '../lib/api';

const StockContext = createContext();

export const StockProvider = ({ children }) => {
  const [selectedStock, setSelectedStock] = useState('TSLA');
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPrediction = async (symbol) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(apiUrl(`/prediction/predict-full?symbol=${symbol}`));
      setPredictionData(response.data);
      setSelectedStock(symbol);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to fetch prediction data.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrediction(selectedStock);
  }, []);

  return (
    <StockContext.Provider value={{ 
      selectedStock, 
      setSelectedStock, 
      predictionData, 
      fetchPrediction, 
      loading, 
      error 
    }}>
      {children}
    </StockContext.Provider>
  );
};

export const useStock = () => useContext(StockContext);
