'use client';

import { useRouter } from 'next/navigation';
import { Auth } from '@/lib/auth';
import { useEffect, useState } from 'react';
import { getUser, getUserEmail, getUserFullName } from '@/utils/helper';
import { useAuth } from '@/lib/Support/hook/authHook';
import { log } from 'console';

export function AuthHeader() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Logout Hook
  const { logout } = useAuth();


  useEffect(() => {
    setUser(getUser());
  }, []);
  

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold">ERP Dashboard : {getUserFullName()}</h2>
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {getUserFullName()} ({getUserEmail()})
            </span>
          <button
            onClick={logout}
            className="px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
