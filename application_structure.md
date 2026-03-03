# Next.js Application Structure Guide

> A comprehensive guide for freshers to understand how Next.js layouts, route groups, and file-based routing work together.

---

## Table of Contents

1. [Root Layout (The Foundation)](#root-layout)
2. [Nested Layouts (Children Layouts)](#nested-layouts)
3. [Route Groups (Portals)](#route-groups)
4. [Core Files Per Route](#core-files-per-route)
5. [Practical Example: `/aboutus` Route](#practical-example-aboutus-route)
6. [Separating Public & Private Routes](#separating-public--private-routes)
7. [Best Practices for Freshers](#best-practices)

---

## Root Layout

### What is the Root Layout?

The **Root Layout** is the **top-most layout** in your Next.js application. It lives at `app/layout.tsx` and wraps every single page in your application.

### Key Characteristics

```typescript
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
```

### What the Root Layout Does

| Responsibility | Description |
|----------------|-------------|
| **HTML Structure** | Wraps the entire app with `<html>` and `<body>` tags |
| **Global Styles** | Imports global CSS files (e.g., `globals.css`) |
| **Metadata** | Sets default SEO metadata for all pages |
| **Global Providers** | Can add Context Providers, Theme Providers, etc. |

### Important Rules

1. **Must include** `<html>` and `<body>` tags
2. **Cannot be deleted** - Next.js requires at least one root layout
3. **Applies to ALL routes** - public and private
4. **Runs first** in the layout hierarchy

---

## Nested Layouts (Children Layouts)

### How Layout Nesting Works

Next.js layouts **nest** inside each other. This means a child layout wraps its pages, but the entire child layout (including its pages) is wrapped by the parent layout.

### Layout Hierarchy Example

```
Root Layout (app/layout.tsx)
    │
    ├─ Public Layout (app/(public)/layout.tsx)
    │      │
    │      └─ Home Page (app/(public)/page.tsx)
    │
    └─ Private Layout (app/(private)/layout.tsx)
           │
           └─ Dashboard Page (app/(private)/dashboard/page.tsx)
```

### What Actually Renders

For URL `/dashboard`:

```tsx
<RootLayout>
  <html lang="en">
    <body>
      <PrivateLayout>
        <aside>Sidebar</aside>
        <main>
          {/* Dashboard page content here */}
        </main>
      </PrivateLayout>
    </body>
  </html>
</RootLayout>
```

### Key Point: Children Prop

The `children` prop is where **child layouts and pages** render:

```tsx
export default function SomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h1>Layout Header</h1>
      {/* This is where child layouts or pages render */}
      {children}
      <footer>Layout Footer</footer>
    </div>
  );
}
```

---

## Route Groups (Portals)

### What are Route Groups?

Route groups are **folders wrapped in parentheses** like `(public)` or `(private)`. They organize routes **without affecting the URL structure**.

### Why Use Route Groups?

| Use Case | Example |
|----------|---------|
| Separate layouts | Public pages vs. Private dashboard |
| Organize routes | Admin routes vs. User routes |
| Share layout | Multiple routes using same layout |

### Route Group Rules

```
app/
├── (public)/          # Group name - NOT part of URL
│   ├── layout.tsx     # Layout for all public pages
│   ├── page.tsx       # → URL: / (not /public)
│   └── aboutus/
│       └── page.tsx   # → URL: /aboutus (not /public/aboutus)
│
└── (private)/         # Different group, different layout
    ├── layout.tsx     # Layout for all private pages
    └── dashboard/
        └── page.tsx   # → URL: /dashboard (not /private/dashboard)
```

### Key Points

1. **Parentheses** = Route Group (doesn't appear in URL)
2. **No parentheses** = Actual URL segment
3. Each group can have its **own layout**
4. Groups can be **nested** for deeper organization

---

## Core Files Per Route

### The Big Six Special Files

Next.js recognizes these **special filenames** in any route folder:

| File | Purpose | Required? |
|------|---------|-----------|
| `page.tsx` | The actual page content | ✅ Yes (for route to exist) |
| `layout.tsx` | UI wrapper for this route and children | ❌ Optional |
| `loading.tsx` | Loading state shown while page loads | ❌ Optional |
| `error.tsx` | Error boundary for this route segment | ❌ Optional |
| `not-found.tsx` | Custom 404 for this route segment | ❌ Optional |
| `template.tsx` | Like layout, but remounts on navigation | ❌ Rarely used |

### File Hierarchy Order

When you visit a route, Next.js checks files in this order:

```
1. layout.tsx     → Wraps everything below
2. loading.tsx    → Shown while page.tsx loads
3. error.tsx      → Catches errors in page.tsx
4. not-found.tsx  → Shown if route not found
5. page.tsx       → The actual page content
```

---

## Practical Example: `/aboutus` Route

### File Structure

```
app/
└── (public)/
    ├── layout.tsx         # Public layout (header, footer)
    ├── loading.tsx        # Loading spinner for public routes
    ├── not-found.tsx      # Custom 404 for public routes
    └── aboutus/           # ← The route folder
        ├── page.tsx       # ✅ Required - The About Us page
        ├── loading.tsx    # Optional - Loading just for /aboutus
        ├── error.tsx      # Optional - Error handling just for /aboutus
        └── not-found.tsx  # Optional - 404 just for /aboutus children
```

### What Renders at `/aboutus`?

```tsx
// Order of rendering (outer to inner):

<RootLayout>                    {/* app/layout.tsx */}
  <html>
    <body>
      <PublicLayout>            {/* app/(public)/layout.tsx */}
        <header>...</header>

        {/* If loading, show Loading component */}
        <AboutUsPage>           {/* app/(public)/aboutus/page.tsx */}
          <h1>About Us</h1>
        </AboutUsPage>

        <footer>...</footer>
      </PublicLayout>
    </body>
  </html>
</RootLayout>
```

### Minimal `/aboutus` Route (Only Required Files)

```
app/
└── aboutus/
    └── page.tsx    # That's it! Only page.tsx is required.
```

### Complete `/aboutus` Route (All Possible Files)

```
app/
└── aboutus/
    ├── page.tsx       # ✅ Required
    ├── layout.tsx     # Optional - Adds sidebar/section wrapper
    ├── loading.tsx    # Optional - Custom loading state
    ├── error.tsx      # Optional - Custom error handling
    ├── not-found.tsx  # Optional - Custom 404 for children
    └── template.tsx   # Optional - Rarely needed
```

---

## Separating Public & Private Routes

### Strategy: Route Groups with Auth

```
app/
├── layout.tsx              # Root layout (applies everywhere)
│
├── (public)/               # Public routes - No auth required
│   ├── layout.tsx          # Public layout (header, footer)
│   ├── page.tsx            # → / (home page)
│   ├── aboutus/
│   │   └── page.tsx        # → /aboutus
│   └── login/
│       └── page.tsx        # → /login
│
└── (private)/              # Private routes - Auth required
    ├── layout.tsx          # Private layout (sidebar, auth check)
    ├── loading.tsx         # Loading for private pages
    ├── not-found.tsx       # Custom 404 for private routes
    ├── dashboard/
    │   └── page.tsx        # → /dashboard
    ├── orders/
    │   └── page.tsx        # → /orders
    └── dashboard/
        └── users/
            └── page.tsx    # → /dashboard/users
```

### Implementation: Protected Private Layout

```tsx
// app/(private)/layout.tsx
import { redirect } from "next/navigation";
// import { getSession } from "@/lib/auth";

export default async function PrivateLayout({
  children
}: {
  children: React.ReactNode
}) {
  // 🔐 Auth Check - Protect entire (private) group
  // const session = await getSession();
  // if (!session?.user) {
  //   redirect("/login");
  // }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar for all private routes */}
      <aside className="w-64">
        <nav>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/orders">Orders</Link>
        </nav>
      </aside>

      {/* Private page content */}
      <main>{children}</main>
    </div>
  );
}
```

### Why This Approach Works

| Benefit | Explanation |
|---------|-------------|
| **Centralized Auth** | Check auth once in layout, protects all private routes |
| **Shared UI** | Sidebar, header, nav shared across private pages |
| **Clean URLs** | `/dashboard` not `/private/dashboard` |
| **Separation** | Public and private layouts are completely independent |

---

## Best Practices for Freshers

### 1. File Naming & Organization

| ✅ Do | ❌ Don't |
|-------|----------|
| Use lowercase folders: `aboutus/` | Use uppercase: `AboutUs/` |
| Use kebab-case for files: `user-profile.tsx` | Use spaces: `user profile.tsx` |
| Group related files in route folder | Scatter files randomly |

### 2. Layout Best Practices

```tsx
// ✅ GOOD: Layout wraps children properly
export default function GoodLayout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

// ❌ BAD: Forgetting to render children
export default function BadLayout({ children }) {
  return (
    <div>
      <Header />
      <Footer />
      {/* Children never renders! Pages will be blank */}
    </div>
  );
}
```

### 3. When to Create a Layout

| Scenario | Create Layout? |
|----------|----------------|
| Header/footer needed on multiple pages | ✅ Yes |
| Sidebar needed for a section | ✅ Yes |
| Single page with unique UI | ❌ No, use just `page.tsx` |
| Auth protection needed for routes | ✅ Yes, in route group layout |

### 4. Route Group Guidelines

```
✅ GOOD: Organize by layout needs
app/
├── (marketing)/   # Public marketing pages
├── (app)/         # Main app (requires login)
└── (admin)/       # Admin panel (requires admin role)

❌ AVOID: Too many groups
app/
├── (group1)/
├── (group2)/
├── (group3)/
└── (group4)/      # Confusing! What goes where?
```

### 5. Component Placement

```
app/
├── (public)/
│   ├── aboutus/
│   │   └── page.tsx        # ✅ Route-specific page
│   └── layout.tsx          # ✅ Shared layout
│
└── components/             # ✅ Reusable components go here
    ├── Button.tsx
    ├── Card.tsx
    └── forms/
        └── ContactForm.tsx
```

**Rule of Thumb:**
- `page.tsx` = Route-specific content
- `layout.tsx` = Shared UI for routes
- `components/` = Reusable UI components

### 6. Loading States

```tsx
// ✅ GOOD: Add loading.tsx for slow pages
// app/(private)/loading.tsx
export default function Loading() {
  return <Spinner />;
}

// ❌ AVOID: Loading states everywhere
// Only add loading.tsx where pages are actually slow!
```

### 7. Error Handling

```tsx
// ✅ GOOD: Add error.tsx for critical routes
// app/(private)/error.tsx
"use client";
export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

### 8. Keep It Simple

**For a fresher, start with:**

```
app/
├── layout.tsx              # Root layout
├── page.tsx                # Home page
├── about/
│   └── page.tsx            # About page
└── contact/
    └── page.tsx            # Contact page
```

**Add complexity only when needed:**
- Need different layouts? → Add route groups `(public)` `(private)`
- Need auth protection? → Add check in private layout
- Need loading states? → Add `loading.tsx`
- Need error handling? → Add `error.tsx`

### 9. Common Pitfalls to Avoid

| Pitfall | Solution |
|---------|----------|
| Forgetting `{children}` in layout | Always render `{children}` prop |
| Expecting `(group)` in URL | Remember: parentheses don't affect URLs |
| Creating `page.tsx` in root layout folder | `page.tsx` goes in route folders, not next to `layout.tsx` |
| Mixing up `layout.tsx` and `template.tsx` | Use `layout.tsx` for persistent UI, `template.tsx` for remounting |

---

## Quick Reference: Route Files

```
route-folder/
├── page.tsx       ✅ Required - Creates the route
├── layout.tsx     🔧 Optional - Wraps route + children
├── loading.tsx    ⏳ Optional - Shown during load
├── error.tsx      ❌ Optional - Catches errors
├── not-found.tsx  🔍 Optional - Custom 404
└── template.tsx   🔄 Optional - Remounts on nav (rare)
```

---

## Summary

1. **Root Layout** = The foundation, wraps everything with `<html>` and `<body>`
2. **Nested Layouts** = Children layouts wrap inside parent layouts
3. **Route Groups** = `(parentheses)` organize routes without affecting URLs
4. **Core Files** = `page.tsx` is required, others are optional
5. **Public/Private** = Use route groups with separate layouts and auth checks
6. **Best Practice** = Start simple, add complexity when needed

---

**Happy Coding! 🚀**

For more details, visit: [Next.js Documentation](https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts)
