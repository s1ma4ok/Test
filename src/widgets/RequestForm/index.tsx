import React, { useState } from 'react';
import { Input } from '../../shared/ui/Input';
import { Button } from '../../shared/ui/Button';
import { CATEGORIES } from '../../entities/request';
import styles from './RequestForm.module.css';

interface RequestFormProps {
  initialData?: {
    title: string;
    description: string;
    category: string;
  };
  onSubmit: (data: { title: string; description: string; category: string }) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export const RequestForm: React.FC<RequestFormProps> = ({
  initialData = { title: '', description: '', category: CATEGORIES[0] },
  onSubmit,
  onCancel,
  submitLabel = 'Создать заявку',
}) => {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { title?: string; description?: string } = {};

    const trimmedTitle = formData.title.trim();
    const trimmedDescription = formData.description.trim();

    if (!trimmedTitle) {
      newErrors.title = 'Название обязательно для заполнения';
    } else if (trimmedTitle.length < 3) {
      newErrors.title = 'Название должно содержать минимум 3 символа';
    } else if (trimmedTitle.length > 100) {
      newErrors.title = 'Название не должно превышать 100 символов';
    }

    if (!trimmedDescription) {
      newErrors.description = 'Описание обязательно для заполнения';
    } else if (trimmedDescription.length < 10) {
      newErrors.description = 'Описание должно содержать минимум 10 символов';
    } else if (trimmedDescription.length > 1000) {
      newErrors.description = 'Описание не должно превышать 1000 символов';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      onSubmit({
        title: trimmedTitle,
        description: trimmedDescription,
        category: formData.category
      });
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <Input
        label="Название заявки"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
        placeholder="Введите название заявки"
        maxLength={100}
      />

      <Input
        label="Описание"
        name="description"
        value={formData.description}
        onChange={handleChange}
        type="textarea"
        error={errors.description}
        required
        placeholder="Опишите заявку подробно"
        rows={6}
        maxLength={1000}
      />

      <div className={styles.selectWrapper}>
        <label className={styles.label}>
          Категория <span className={styles.required}>*</span>
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={styles.select}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="success" disabled={isSubmitting}>
          {isSubmitting ? '⏳ Сохранение...' : `✓ ${submitLabel}`}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          ✕ Отмена
        </Button>
      </div>
    </form>
  );
};
