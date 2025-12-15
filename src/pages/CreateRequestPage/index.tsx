import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RequestForm } from '../../widgets/RequestForm';
import { useCreateRequest } from '../../features/create-request';
import { Button } from '../../shared/ui/Button';
import styles from './CreateRequestPage.module.css';

export const CreateRequestPage = () => {
  const navigate = useNavigate();
  const { handleCreate } = useCreateRequest();

  return (
    <div className={styles.page}>
      <Button 
        variant="secondary" 
        onClick={() => navigate('/requests')}
      >
        ← Назад к списку
      </Button>
      
      <div className={styles.content}>
        <h2 className={styles.title}>📝 Создание новой заявки</h2>
        <p className={styles.subtitle}>Заполните форму для создания заявки</p>
        
        <div className={styles.formWrapper}>
          <RequestForm
            onSubmit={handleCreate}
            onCancel={() => navigate('/requests')}
            submitLabel="Создать заявку"
          />
        </div>
      </div>
    </div>
  );
};
