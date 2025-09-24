// src/app/superadmin/clinics/actions.ts
import apiClient from '../../../lib/api';
import { Clinic } from '../../../types';

// Fetch all clinics
export const getClinics = async (): Promise<Clinic[]> => {
  try {
    const response = await apiClient.get('/clinics');
    return response.data as Clinic[];
  } catch (error) {
    console.error('Failed to fetch clinics:', error);
    throw error;
  }
};

// Fetch a single clinic by ID
export const getClinicById = async (id: number): Promise<Clinic> => {
  try {
    const response = await apiClient.get(`/clinics/${id}`);
    return response.data as Clinic;
  } catch (error) {
    console.error(`Failed to fetch clinic with ID ${id}:`, error);
    throw error;
  }
};

// Create a new clinic
export const createClinic = async (clinic: Omit<Clinic, 'id'>): Promise<Clinic> => {
  try {
    const response = await apiClient.post('/clinics', clinic);
    return response.data as Clinic;
  } catch (error) {
    console.error('Failed to create clinic:', error);
    throw error;
  }
};

// Update a clinic
export const updateClinic = async (id: number, clinic: Partial<Clinic>): Promise<Clinic> => {
  try {
    const response = await apiClient.put(`/clinics/${id}`, clinic);
    return response.data as Clinic;
  } catch (error) {
    console.error(`Failed to update clinic with ID ${id}:`, error);
    throw error;
  }
};

// Delete a clinic
export const deleteClinic = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/clinics/${id}`);
  } catch (error) {
    console.error(`Failed to delete clinic with ID ${id}:`, error);
    throw error;
  }
};

// Search clinics by email
export const searchClinicsByEmail = async (email: string): Promise<Clinic[]> => {
  try {
    const response = await apiClient.get('/clinics/searchByEmail', {
      params: { email },
    });
    return response.data as Clinic[];
  } catch (error) {
    console.error('Failed to search clinics by email:', error);
    throw error;
  }
};

// Search clinics by phone
export const searchClinicsByPhone = async (phone: string): Promise<Clinic[]> => {
  try {
    const response = await apiClient.get('/clinics/searchByPhone', {
      params: { phone },
    });
    return response.data as Clinic[];
  } catch (error) {
    console.error('Failed to search clinics by phone:', error);
    throw error;
  }
};