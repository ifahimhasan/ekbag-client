import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api, errorMessage, query } from './api';
import { STATUS_LABEL } from './format';
import type {
  BloodGroup,
  Donor,
  Fundings,
  OpenRequests,
  RequestDetails,
  RequestRows,
  Stats,
  Status,
  User,
  UserRows,
} from './types';

/* Reading */

export const useOpenRequests = (filters: { page?: number; limit?: number; bloodGroup?: string; district?: string }) =>
  useQuery({
    queryKey: ['requests', 'open', filters],
    queryFn: () => api<OpenRequests>(`/donation-requests${query(filters)}`),
    placeholderData: keepPreviousData,
  });

export const useRequestRows = (scope: 'mine' | 'all', filters: { page?: number; limit?: number; status?: Status }) =>
  useQuery({
    queryKey: ['requests', scope, filters],
    queryFn: () => api<RequestRows>(`/donation-requests/${scope}${query(filters)}`, { auth: true }),
    placeholderData: keepPreviousData,
  });

export const useRequest = (id: string) =>
  useQuery({
    queryKey: ['requests', 'one', id],
    queryFn: () => api<RequestDetails>(`/donation-requests/${id}`, { auth: true }),
  });

export const useUsers = (filters: { page: number; limit: number; status?: User['status'] }) =>
  useQuery({
    queryKey: ['users', filters],
    queryFn: () => api<UserRows>(`/users${query(filters)}`, { auth: true }),
    placeholderData: keepPreviousData,
  });

export const useStats = () => useQuery({ queryKey: ['stats'], queryFn: () => api<Stats>('/stats', { auth: true }) });

export const useFundings = (page: number, limit: number) =>
  useQuery({
    queryKey: ['fundings', page, limit],
    queryFn: () => api<Fundings>(`/fundings${query({ page, limit })}`, { auth: true }),
    placeholderData: keepPreviousData,
  });

export interface DonorSearch {
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
}

export const useDonors = (search: DonorSearch | null, matching: boolean) =>
  useQuery({
    queryKey: ['donors', search, matching],
    queryFn: () => api<Donor[]>(`/donors${query({ ...search!, matching })}`),
    enabled: search !== null,
  });

export const useReach = (bloodGroup: BloodGroup, district: string) =>
  useQuery({
    queryKey: ['donors', 'reach', bloodGroup, district],
    queryFn: () => api<{ count: number; groups: BloodGroup[] }>(`/donors/reach${query({ bloodGroup, district })}`),
    placeholderData: keepPreviousData,
  });

/* Changing */

function useChange<T>(change: (input: T) => Promise<unknown>, done: (input: T) => string, keys: string[]) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: change,
    onSuccess: (_data, input) => toast.success(done(input)),
    onError: (error) => toast.error(errorMessage(error)),
    onSettled: () => Promise.all(keys.map((key) => client.invalidateQueries({ queryKey: [key] }))),
  });
}

export const useSetRequestStatus = () =>
  useChange(
    ({ id, status }: { id: string; status: Status; name: string }) =>
      api(`/donation-requests/${id}/status`, { method: 'PATCH', auth: true, body: { status } }),
    ({ name, status }) => `${name}: status is now ${STATUS_LABEL[status].toLowerCase()}`,
    ['requests', 'stats'],
  );

export const useDeleteRequest = () =>
  useChange(
    (id: string) => api(`/donation-requests/${id}`, { method: 'DELETE', auth: true }),
    () => 'Request deleted',
    ['requests', 'stats'],
  );

export const useDonate = () =>
  useChange(
    (id: string) => api(`/donation-requests/${id}/donate`, { method: 'POST', auth: true }),
    () => 'Thank you. The request is now in progress.',
    ['requests', 'stats'],
  );

export const useSetUserStatus = () =>
  useChange(
    ({ id, status }: { id: string; status: User['status']; name: string }) =>
      api(`/users/${id}/status`, { method: 'PATCH', auth: true, body: { status } }),
    ({ name, status }) => (status === 'blocked' ? `${name} is blocked` : `${name} is active again`),
    ['users'],
  );

export const useSetUserRole = () =>
  useChange(
    ({ id, role }: { id: string; role: 'volunteer' | 'admin'; name: string }) =>
      api(`/users/${id}/role`, { method: 'PATCH', auth: true, body: { role } }),
    ({ name, role }) => `${name} is now ${role === 'admin' ? 'an admin' : 'a volunteer'}`,
    ['users', 'stats'],
  );
