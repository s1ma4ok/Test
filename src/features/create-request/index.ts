import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addRequest, selectRequestsError, clearError } from '../../entities/request';

export const useCreateRequest = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(selectRequestsError);
  const isCreatingRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Если появилась ошибка во время создания
    if (isCreatingRef.current && error) {
      // Отменяем таймер успеха, если он был установлен
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      // Показываем ошибку
      alert(`❌ ${error}`);
      dispatch(clearError());
      isCreatingRef.current = false;
    }
  }, [error, dispatch]);

  // Очистка таймера при размонтировании
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCreate = (data: { title: string; description: string; category: string }) => {
    // Очищаем предыдущую ошибку и ставим флаг создания
    dispatch(clearError());
    isCreatingRef.current = true;
    
    // Отправляем запрос на создание
    dispatch(addRequest(data));
    
    // Устанавливаем таймер для проверки успешного завершения
    timeoutRef.current = setTimeout(() => {
      // Если через 150ms нет ошибки и флаг все еще активен - успех
      if (isCreatingRef.current && !error) {
        navigate('/requests');
        isCreatingRef.current = false;
      }
      timeoutRef.current = null;
    }, 150);
  };

  return { handleCreate };
};
