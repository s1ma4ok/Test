import React from 'react';
import styles from './Input.module.css';

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'textarea';
  error?: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}

export const Input: React.FC<InputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  error,
  required,
  placeholder,
  rows = 4,
  maxLength,
}) => {
  return (
    <div className={styles.inputWrapper}>
      <label className={styles.label}>
        {label} {required && <span className={styles.required}>*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`${styles.input} ${styles.textarea} ${error ? styles.error : ''}`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`${styles.input} ${error ? styles.error : ''}`}
        />
      )}
      {maxLength && (
        <div className={styles.charCount}>
          {value.length}/{maxLength}
        </div>
      )}
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};
