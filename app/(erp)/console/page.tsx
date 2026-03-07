'use client';

import { redirect } from 'next/navigation';

export default function ConsolePage() {
  redirect('/console/admin/dashboard');
}
