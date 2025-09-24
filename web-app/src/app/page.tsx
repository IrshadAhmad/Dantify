'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/auth/login'); // Redirect to /login
  }, [router]);

  return null; // Render nothing while redirecting
}