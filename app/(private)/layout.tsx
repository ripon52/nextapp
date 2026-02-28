import Link from "next/link";
import { redirect } from "next/navigation";
// import { getSession } from "@/lib/auth"; // optional auth check

export default async function PrivateLayout({ children }: { children: React.ReactNode }) {
  // const session = await getSession();
  // if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-screen ">
      <aside className="w-64 shadow-md p-4 space-y-4">
        <h2 className="text-lg font-bold mb-4">Dashboard</h2>
        <nav className="space-y-2">
          <Link href="/dashboard" className="block hover:text-blue-600">Dashboard</Link>
          <Link href="/orders" className="block hover:text-blue-600">Orders</Link>
          <Link href="/users" className="block hover:text-blue-600">Users</Link>
          <Link href="/logout" className="block text-red-500">Logout</Link>
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
