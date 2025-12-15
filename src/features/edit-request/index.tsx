import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from '../../shared/ui/Modal';
import { RequestForm } from '../../widgets/RequestForm';
import { updateRequest, Request, selectRequestsError, clearError } from '../../entities/request';
import { Button } from '../../shared/ui/Button';

interface EditRequestFeatureProps {
  request: Request;
}

export const EditRequestFeature: React.FC<EditRequestFeatureProps> = ({ request }) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const error = useSelector(selectRequestsError);
  const isEditingRef = useRef(false);

  // Очищаем ошибку при открытии модального окна
  useEffect(() => {
    if (isModalOpen) {
      dispatch(clearError());
      isEditingRef.current = false;
    }
  }, [isModalOpen, dispatch]);

  // Следим за изменениями error во время редактирования
  useEffect(() => {
    if (isEditingRef.current) {
      if (error) {
        // Показываем ошибку
        alert(`❌ ${error}`);
        // Очищаем ошибку после показа
        dispatch(clearError());
        isEditingRef.current = false;
      } else {
        // Успех - закрываем модальное окно
        setIsModalOpen(false);
        isEditingRef.current = false;
      }
    }
  }, [error, dispatch]);

  const handleEdit = (data: { title: string; description: string; category: string }) => {
    // Очищаем ошибку и ставим флаг редактирования
    dispatch(clearError());
    isEditingRef.current = true;
    
    // Используем небольшую задержку для правильной работы useEffect
    setTimeout(() => {
      dispatch(
        updateRequest({
          ...request,
          ...data,
        })
      );
    }, 50);
  };

  return (
    <>
      <Button variant="warning" onClick={() => setIsModalOpen(true)}>
        Редактировать
      </Button>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          dispatch(clearError());
        }} 
        title="Редактирование заявки"
      >
        <RequestForm
          initialData={{
            title: request.title,
            description: request.description,
            category: request.category,
          }}
          onSubmit={handleEdit}
          onCancel={() => {
            setIsModalOpen(false);
            dispatch(clearError());
          }}
          submitLabel="Сохранить изменения"
        />
      </Modal>
    </>
  );
};
