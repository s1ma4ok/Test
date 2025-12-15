import React from 'react';
import { Link } from 'react-router-dom';
import { Request } from '../../entities/request';
import styles from './RequestList.module.css';

interface RequestListProps {
  requests: Request[];
}

export const RequestList: React.FC<RequestListProps> = ({ requests }) => {
  if (requests.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>📭</div>
        <h3 className={styles.emptyTitle}>Нет данных</h3>
        <p className={styles.emptyText}>Создайте первую заявку, чтобы начать работу</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {requests.map((request) => (
        <Link
          key={request.id}
          to={`/requests/${request.id}`}
          className={styles.card}
        >
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{request.title}</h3>
            <span className={styles.badge}>{request.category}</span>
          </div>
          <div className={styles.cardFooter}>
            <span className={styles.date}>
              📅 {new Date(request.createdAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </span>
            <span className={styles.arrow}>→</span>
          </div>
        </Link>
      ))}
    </div>
  );
};
