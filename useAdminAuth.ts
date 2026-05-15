'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function useAdminAuth() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch('/api/admin/analytics');
        if (res.status === 401 || res.status === 403) {
          router.replace('/admin');
        }
      } catch {
        router.replace('/admin');
      } finally {
        setChecking(false);
      }
    };
    verify();
  }, [router]);

  return { checking };
}
