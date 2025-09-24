// src/app/clinic/patients/actions.ts
import apiClient from '../../../lib/api';
import { Insurer, Patient, User } from '../../../types';

// Fetch all patients
export const getPatients = async (): Promise<Patient[]> => {
  try {
    const response = await apiClient.get('/patients');
    return response.data as Patient[];
  } catch (error) {
    console.error('Failed to fetch patients:', error);
    throw error;
  }
};

// Fetch all insurers for Autocompelete search
export const getInsurers = async (): Promise<Insurer[]> => {
  try {
    const response = await apiClient.get('/insurers');
    return response.data as Insurer[];
  } catch (error) {
    console.error('Failed to fetch insurers:', error);
    throw error;
  }
};

// Fetch all insurers for Autocompelete search
export const getUsers = async (): Promise<User[]> => {
  try {
    const response = await apiClient.get('/users');
    return response.data as User[];
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error;
  }
};

// Fetch a single patient by ID
export const getPatientById = async (id: number): Promise<Patient> => {
  try {
    const response = await apiClient.get(`/patients/${id}`);
    return response.data as Patient;
  } catch (error) {
    console.error(`Failed to fetch patient with ID ${id}:`, error);
    throw error;
  }
};

// Create a new patient
export const createPatient = async (patient: Omit<Patient, 'id'>): Promise<Patient> => {
  try {
    const response = await apiClient.post('/patients', patient);
    return response.data as Patient;
  } catch (error) {
    console.error('Failed to create patient:', error);
    throw error;
  }
};

// Update a patient
export const updatePatient = async (id: number, patient: Partial<Patient>): Promise<Patient> => {
  try {
    const response = await apiClient.put(`/patients/${id}`, patient);
    return response.data as Patient;
  } catch (error) {
    console.error(`Failed to update patient with ID ${id}:`, error);
    throw error;
  }
};

// Delete a patient
export const deletePatient = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/patients/${id}`);
  } catch (error) {
    console.error(`Failed to delete patient with ID ${id}:`, error);
    throw error;
  }
};

// Search patients by email
export const searchPatientsByEmail = async (email: string): Promise<Patient[]> => {
  try {
    const response = await apiClient.get('/patients/searchByEmail', {
      params: { email },
    });
    return response.data as Patient[];
  } catch (error) {
    console.error('Failed to search patients by email:', error);
    throw error;
  }
};

// Search patients by phone
export const searchPatientsByPhone = async (phone: string): Promise<Patient[]> => {
  try {
    const response = await apiClient.get('/patients/searchByPhone', {
      params: { phone },
    });
    return response.data as Patient[];
  } catch (error) {
    console.error('Failed to search patients by phone:', error);
    throw error;
  }
};