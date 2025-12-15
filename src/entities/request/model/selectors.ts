import { RootState } from '../../../app/store';

export const selectAllRequests = (state: RootState) => state.requests.requests;

export const selectRequestById = (id: string) => (state: RootState) =>
  state.requests.requests.find(req => req.id === id);

export const selectRequestsLoading = (state: RootState) => state.requests.loading;

export const selectRequestsError = (state: RootState) => state.requests.error;

export const selectRequestsCount = (state: RootState) => state.requests.requests.length;
