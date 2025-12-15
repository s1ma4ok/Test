import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { selectRequestById } from '../../entities/request';
import { EditRequestFeature } from '../../features/edit-request';
import { useDeleteRequest } from '../../features/delete-request';
import { Button } from '../../shared/ui/Button';
import styles from './RequestDetailPage.module.css';

export const RequestDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const request = useSelector(selectRequestById(id!));
  const { handleDelete } = useDeleteRequest();

  if (!request) {
    return (
      <div className={styles.notFound}>
        <div className={styles.notFoundIcon}>😕</div>
        <h2 className={styles.notFoundTitle}>Заявка не найдена</h2>
        <p className={styles.notFoundText}>Возможно, она была удалена</p>
        <Button variant="primary" onClick={() => navigate('/requests')}>
          ← Вернуться к списку
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Button 
        variant="secondary" 
        onClick={() => navigate('/requests')}
      >
        ← Назад к списку
      </Button>

      <div className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>{request.title}</h2>
          <span className={styles.badge}>{request.category}</span>
        </div>

        <div className={styles.info}>
          <div className={styles.infoItem}>
            <span className={styles.label}>📅 Дата создания:</span>
            <span className={styles.value}>
              {new Date(request.createdAt).toLocaleString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>🔖 ID заявки:</span>
            <span className={styles.value}>{request.id}</span>
          </div>
        </div>

        <div className={styles.description}>
          <h3 className={styles.descriptionTitle}>📄 Описание</h3>
          <p className={styles.descriptionText}>{request.description}</p>
        </div>

        <div className={styles.actions}>
          <EditRequestFeature request={request} />
          <Button variant="danger" onClick={() => handleDelete(request.id)}>
            Удалить заявку
          </Button>
        </div>
      </div>
    </div>
  );
};
