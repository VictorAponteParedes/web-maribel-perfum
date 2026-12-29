import { httpClient } from '@/lib/httpClient';
import { DepartmentLocation } from '../types/checkout.types';

export const locationsService = {
  fetchActiveDepartments: async (): Promise<DepartmentLocation[]> => {
    const response = await httpClient.get('/locations/departments', {
      params: { activeOnly: 'true' },
    });
    const data = response.data?.data ?? response.data;
    return Array.isArray(data) ? data : [];
  },
};
