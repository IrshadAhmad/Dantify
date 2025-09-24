'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
      router.push('/auth/login'); // Redirect to login if the user is not authenticated
    } else {
      switch (user.role_id) {
        case 1:
          router.push('/superadmin');
          break;
        case 2:
          router.push('/clinic');
          break;
        case 3:
          router.push('/dentist');
          break;
        case 4:
          router.push('/patient');
          break;
        default:
          router.push('/auth/login');
      }
    }
  }, [router]);

  return <div>Loading...</div>;
}