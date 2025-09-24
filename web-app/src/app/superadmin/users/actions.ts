// src/app/superadmin/users/actions.ts
import apiClient from '../../../lib/api';
import { User } from '../../../types';

// Fetch all users
export const getUsers = async (): Promise<User[]> => {
  try {
    const response = await apiClient.get('/users');
    return response.data as User[];
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error;
  }
};

// Fetch a single user by ID
export const getUserById = async (id: number): Promise<User> => {
  try {
    const response = await apiClient.get(`/users/${id}`);
    return response.data as User;
  } catch (error) {
    console.error(`Failed to fetch user with ID ${id}:`, error);
    throw error;
  }
};

// Create a new user
export const createUser = async (user: Omit<User, 'id'>): Promise<User> => {
  try {
    const response = await apiClient.post('/users', user);
    return response.data as User;
  } catch (error) {
    console.error('Failed to create user:', error);
    throw error;
  }
};

// Update a user
export const updateUser = async (id: number, user: Partial<User>): Promise<User> => {
  try {
    const response = await apiClient.put(`/users/${id}`, user);
    return response.data as User;
  } catch (error) {
    console.error(`Failed to update user with ID ${id}:`, error);
    throw error;
  }
};

// Delete a user
export const deleteUser = async (id: number): Promise<void> => {
  try {
    await apiClient.delete(`/users/${id}`);
  } catch (error) {
    console.error(`Failed to delete user with ID ${id}:`, error);
    throw error;
  }
};

// Search users by email
export const searchUsersByEmail = async (email: string): Promise<User[]> => {
  try {
    const response = await apiClient.get('/users/searchByEmail', {
      params: { email },
    });
    return response.data as User[];
  } catch (error) {
    console.error('Failed to search users by email:', error);
    throw error;
  }
};

// Search users by phone
export const searchUsersByPhone = async (phone: string): Promise<User[]> => {
  try {
    const response = await apiClient.get('/users/searchByPhone', {
      params: { phone },
    });
    return response.data as User[];
  } catch (error) {
    console.error('Failed to search users by phone:', error);
    throw error;
  }
};