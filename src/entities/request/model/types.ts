export interface Request {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
}

export interface RequestState {
  requests: Request[];
  loading: boolean;
  error: string | null;
}

export const CATEGORIES = [
  'Техническая поддержка',
  'Финансы',
  'HR',
  'Общие вопросы',
  'IT',
  'Маркетинг'
] as const;
