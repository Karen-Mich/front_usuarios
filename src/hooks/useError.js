import { useContext } from 'react';
import { ErrorContext } from '../context/ErrorContext';

export const useError = () => {
  const context = useContext(ErrorContext);
  
  if (!context) {
    throw new Error('useError debe ser usado dentro de ErrorProvider');
  }
  
  return context;
};