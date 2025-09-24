export * from './user';
export * from './patient';
export * from './appointment';
export * from './dentist';
export * from './clinic';
export * from './insurer';
export * from './api';

export interface Filter {
  type?: string;
  value?: number; // Define the value property here
}

