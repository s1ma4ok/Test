import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Request, RequestState } from './types';

const STORAGE_KEY = 'requests_app_data';

const loadFromLocalStorage = (): Request[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return [];
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Ошибка загрузки из localStorage:', error);
        return [];
    }
};

const saveToLocalStorage = (requests: Request[]) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch (error) {
        console.error('Ошибка сохранения в localStorage:', error);
    }
};

const initialState: RequestState = {
    requests: loadFromLocalStorage(),
    loading: false,
    error: null,
};

const requestsSlice = createSlice({
    name: 'requests',
    initialState,
    reducers: {
        addRequest: (state, action: PayloadAction<Omit<Request, 'id' | 'createdAt'>>) => {
            const titleExists = state.requests.some(
                req => req.title.trim().toLowerCase() === action.payload.title.trim().toLowerCase()
            );

            if (titleExists) {
                state.error = 'Заявка с таким названием уже существует';
                return;
            }

            const newRequest: Request = {
                ...action.payload,
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                createdAt: new Date().toISOString(),
            };
            state.requests.unshift(newRequest);
            state.error = null;
            saveToLocalStorage(state.requests);
        },
        updateRequest: (state, action: PayloadAction<Request>) => {
            const index = state.requests.findIndex(req => req.id === action.payload.id);

            if (index === -1) {
                state.error = 'Заявка не найдена';
                return;
            }

            const titleExists = state.requests.some(
                req => req.id !== action.payload.id &&
                    req.title.trim().toLowerCase() === action.payload.title.trim().toLowerCase()
            );

            if (titleExists) {
                state.error = 'Заявка с таким названием уже существует';
                return;
            }

            state.requests[index] = action.payload;
            state.error = null;
            saveToLocalStorage(state.requests);
        },
        deleteRequest: (state, action: PayloadAction<string>) => {
            state.requests = state.requests.filter(req => req.id !== action.payload);
            saveToLocalStorage(state.requests);
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
});

export const {
    addRequest,
    updateRequest,
    deleteRequest,
    setLoading,
    setError,
    clearError
} = requestsSlice.actions;

export default requestsSlice.reducer;
