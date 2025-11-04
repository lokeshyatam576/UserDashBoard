import { api } from '../../api/axiosInstance';
import { User } from './types';
export const fetchUsers = (params?: any) => api.get<User[]>('/users', { params });
export const fetchUser = (id: string) => api.get<User>(`/users/${id}`);
export const createUser = (payload: Omit<User, 'id'>) => api.post<User>('/users', payload);
export const updateUser = (id: string, payload: Partial<User>) => api.patch<User>(`/users/${id}`, payload);
export const deleteUser = (id: string) => api.delete(`/users/${id}`);
