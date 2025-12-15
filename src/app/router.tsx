import { Routes, Route, Navigate } from 'react-router-dom';
import { RequestsPage } from '../pages/RequestsPage';
import { CreateRequestPage } from '../pages/CreateRequestPage';
import { RequestDetailPage } from '../pages/RequestDetailPage';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/requests" replace />} />
      <Route path="/requests" element={<RequestsPage />} />
      <Route path="/requests/new" element={<CreateRequestPage />} />
      <Route path="/requests/:id" element={<RequestDetailPage />} />
      <Route path="*" element={<Navigate to="/requests" replace />} />
    </Routes>
  );
};
