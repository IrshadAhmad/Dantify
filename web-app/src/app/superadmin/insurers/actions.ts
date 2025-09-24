// src/app/superadmin/insurers/actions.ts
import apiClient from '../../../lib/api';
import { Insurer } from '../../../types';

// Fetch all insurers
export const getInsurers = async (): Promise<Insurer[]> => {
  try {
    const response = await apiClient.get('/insurers');
    return response.data as Insurer[];
  } catch (error) {
    console.error('Failed to fetch insurers:', error);
    throw error;
  }
};

// Fetch a single insurer by ID
export const getInsurerById = async (id: number): Promise<Insurer> => {
  try {
    const response = await apiClient.get(`/insurers/${id}`);
    return response.data as Insurer;
  } catch (error) {
    console.error(`Failed to fetch insurer with ID ${id}:`, error);
    throw error;
  }
};

// Create a new insurer
export const createInsurer = async (insurer: Omit<Insurer, 'id'>): Promise<Insurer> => {
  try {
    const response = await apiClient.post('/insurers', insurer);
    return response.data as Insurer;
  } catch (error) {
    console.error('Failed to create insurer:', error);
    throw error;
  }
};

// Update a insurer
export const updateInsurer = async (id: number, insurer: Partial<Insurer>): Promise<Insurer> => {
  try {
    const response = await apiClient.put(`/insurers/${id}`, insurer);
    return response.data as Insurer;
  } catch (error) {
    console.error(`Failed to update insurer with ID ${id}:`, error);
    throw error;
  }
};

// Delete a insurer
export const deleteInsurer = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/insurers/${id}`);
  } catch (error) {
    console.error(`Failed to delete insurer with ID ${id}:`, error);
    throw error;
  }
};

// Search insurers by email
export const searchInsurersByEmail = async (email: string): Promise<Insurer[]> => {
  try {
    const response = await apiClient.get('/insurers/searchByEmail', {
      params: { email },
    });
    return response.data as Insurer[];
  } catch (error) {
    console.error('Failed to search insurers by email:', error);
    throw error;
  }
};

// Search insurers by phone
export const searchInsurersByPhone = async (phone: string): Promise<Insurer[]> => {
  try {
    const response = await apiClient.get('/insurers/searchByPhone', {
      params: { phone },
    });
    return response.data as Insurer[];
  } catch (error) {
    console.error('Failed to search insurers by phone:', error);
    throw error;
  }
};