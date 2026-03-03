import Link from "next/link";
import { AuthHeader } from "@/components/AuthHeader";

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 shadow-md p-4 space-y-4 bg-white">
        <h2 className="text-lg font-bold mb-4">ERP Admin</h2>
        <nav className="space-y-2">
          <Link href="/private" className="block hover:text-blue-600 py-2">Dashboard</Link>
          <Link href="/private/buildings" className="block hover:text-blue-600 py-2">Buildings</Link>
          <Link href="/private/orders" className="block hover:text-blue-600 py-2">Orders</Link>
          <Link href="/private/users" className="block hover:text-blue-600 py-2">Users</Link>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <AuthHeader />
        <div className="p-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
