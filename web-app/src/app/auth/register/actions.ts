import apiClient from '../../../lib/api';
import { Insurer, Patient } from '../../../types';

// Fetch all insurers for Autocomplete search
export const getInsurers = async (): Promise<Insurer[]> => {
  try {
    const response = await apiClient.get('/insurers');
    return response.data as Insurer[];
  } catch (error) {
    console.error('Failed to fetch insurers:', error);
    throw error;
  }
};

// Register a new patient
export const registerPatient = async (patient: Omit<Patient, 'id'>): Promise<Patient> => {
  try {
    const response = await apiClient.post('/auth/register', patient);
    return response.data as Patient;
  } catch (error) {
    console.error('Failed to register patient:', error);
    throw error;
  }
};

// Send OTP to the provided phone number
export const sendOTP = async ({ phone }: { phone: string }): Promise<{ message: string }> => {
  try {
    const response = await apiClient.post('/sms/send-otp/' + phone);
    return response.data as { message: string };
  } catch (error) {
    console.error('Failed to send OTP:', error);
    throw new Error('Failed to send OTP');
  }
};

// Verify OTP for the provided phone number
export const verifyOTP = async ({ phone, otp }: { phone: string; otp: string }): Promise<{ message: string; is_valid: boolean }> => {
  try {
    const response = await apiClient.post('/sms/verify-otp', { phone, otp });
    return response.data as { message: string; is_valid: boolean };
  } catch (error) {
    console.error('Failed to verify OTP:', error);
    throw new Error('Failed to verify OTP');
  }
};