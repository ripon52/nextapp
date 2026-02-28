import Link from "next/link";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className=" shadow-sm">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold">MyApp</h1>
          <div className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/aboutus">About Us</Link>
            <Link href="/login">Login</Link>
          </div>
        </nav>
      </header>

      <main className="flex-grow container mx-auto px-6 py-8">
        {children}
      </main>

      <footer className="bg-gray-100 text-center py-4 border-t">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
