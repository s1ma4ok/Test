import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteRequest } from '../../entities/request';

export const useDeleteRequest = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      '⚠️ Вы уверены, что хотите удалить эту заявку?\n\nЭто действие нельзя отменить.'
    );
    
    if (confirmed) {
      try {
        dispatch(deleteRequest(id));
        navigate('/requests');
      } catch (error) {
        console.error('Ошибка при удалении заявки:', error);
        alert('Произошла ошибка при удалении заявки. Попробуйте еще раз.');
      }
    }
  };

  return { handleDelete };
};
