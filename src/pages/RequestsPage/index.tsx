import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectAllRequests, selectRequestsCount } from '../../entities/request';
import { RequestList } from '../../widgets/RequestList';
import { Button } from '../../shared/ui/Button';
import styles from './RequestsPage.module.css';

export const RequestsPage = () => {
  const requests = useSelector(selectAllRequests);
  const count = useSelector(selectRequestsCount);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Список заявок</h2>
          <p className={styles.count}>Всего заявок: {count}</p>
        </div>
        <Link to="/requests/new" className={styles.link}>
          <Button variant="primary">+ Создать заявку</Button>
        </Link>
      </div>

      <RequestList requests={requests} />
    </div>
  );
};
