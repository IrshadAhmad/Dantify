'use client'; // Mark this as a client component

import { ComponentType } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthProvider';

export default function withAuth<T extends object>(Component: ComponentType<T>) {
  return function ProtectedRoute(props: T) {
    const { token } = useAuth(); // Access the authenticated user from AuthContext
    const router = useRouter();

    useEffect(() => {
      if (!token) {
        router.push('/auth/login'); // Redirect to login if the user is not authenticated
      }
    }, [token, router]);

    // If the user is authenticated, render the component
    return <Component {...props} />;
  };
}
