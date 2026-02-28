#!/bin/bash
# ===========================================
# Next.js 16 Route Group Setup Script
# Public & Private folder structure
# ===========================================

echo "🚀 Setting up Next.js (public/private) route structure..."

# Navigate to app directory
cd app || { echo "❌ 'app' directory not found. Run this in your Next.js root."; exit 1; }

# ===== Root Layout =====
cat > layout.tsx <<'EOF'
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My App",
  description: "Next.js App with Public and Private Routes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
EOF

# ===== (public) =====
mkdir -p "(public)/aboutus"

# Public layout
cat > "(public)/layout.tsx" <<'EOF'
import Link from "next/link";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white shadow-sm">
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
EOF

# Public home page
cat > "(public)/page.tsx" <<'EOF'
export default function HomePage() {
  return <h1 className="text-3xl font-semibold">Welcome to MyApp!</h1>;
}
EOF

# About us page
cat > "(public)/aboutus/page.tsx" <<'EOF'
export default function AboutUsPage() {
  return <h1 className="text-2xl font-semibold">About Us</h1>;
}
EOF

# ===== (private) =====
mkdir -p "(private)/dashboard" "(private)/orders"

# Private layout
cat > "(private)/layout.tsx" <<'EOF'
import Link from "next/link";
import { redirect } from "next/navigation";
// import { getSession } from "@/lib/auth"; // optional auth check

export default async function PrivateLayout({ children }: { children: React.ReactNode }) {
  // const session = await getSession();
  // if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-4 space-y-4">
        <h2 className="text-lg font-bold mb-4">Dashboard</h2>
        <nav className="space-y-2">
          <Link href="/dashboard" className="block hover:text-blue-600">Dashboard</Link>
          <Link href="/orders" className="block hover:text-blue-600">Orders</Link>
          <Link href="/logout" className="block text-red-500">Logout</Link>
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
EOF

# Private dashboard page
cat > "(private)/dashboard/page.tsx" <<'EOF'
export default function DashboardPage() {
  return <h1 className="text-2xl font-semibold">Dashboard Overview</h1>;
}
EOF

# Private orders page
cat > "(private)/orders/page.tsx" <<'EOF'
export default function OrdersPage() {
  return <h1 className="text-2xl font-semibold">Orders List</h1>;
}
EOF

echo "✅ Structure created successfully!"
tree -L 3
