# Real Estate ERP - Application Structure

> Complete folder structure and architecture for a Real Estate ERP System with Buildings, Owners, Flats, Tenants, Service Charges, Rent Collection, and more.

---

## Table of Contents

1. [Module Overview](#module-overview)
2. [Application Architecture Overview](#application-architecture-overview)
3. [Complete Folder Structure](#complete-folder-structure)
4. [Customer Portal Structure](#customer-portal-structure)
5. [Module Descriptions](#module-descriptions)
6. [Data Models Overview](#data-models-overview)
7. [Key Workflows](#key-workflows)
8. [Implementation Priority](#implementation-priority)

---

## Module Overview

### Core Business Modules (Real Estate)

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **Buildings** | Manage multiple buildings/properties | Info, location, amenities, facilities |
| **Owners** | Property owners management | Contact, ownership details, documents |
| **Flats/Units** | Individual units within buildings | Size, type, floor, owner assignment |
| **Tenants** | Tenant management & leases | Lease agreements, KYC, history |
| **Service Charges** | Monthly service charge billing | Common area maintenance, utilities |
| **Rent Collection** | Monthly rent tracking | Rent amount, due date, payments |
| **Parking** | Parking slot management | Allocation, rental, ownership |
| **Community Hall** | Hall reservation system | Booking, availability, charges |

### Operational Modules

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **Bills & Invoices** | Generate bills automatically | Service charge, rent, parking bills |
| **Payments & Collections** | Track all money inflow | Receipts, dues, payment methods |
| **Maintenance** | Complaints & repairs | Tickets, work orders, vendors |
| **Inventory** | Stock & asset management | Items, suppliers, stock levels |
| **Communication** | Notices & announcements | SMS, email, in-app notifications |

### HR & Workforce Modules

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **HRM** | Employee management | Records, documents, leave, attendance |
| **Payroll** | Salary processing | Salary structure, payslips, taxes |
| **Attendance** | Time tracking | Check-in/out, shifts, overtime |

### Finance & Accounting Modules

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **Accounts** | Double-entry bookkeeping | Ledgers, journals, balance sheet |
| **Expense** | Expense tracking & approval | Categories, budgets, reimbursements |
| **Income** | All income sources | Rent, fees, fines, other income |
| **Bank & Cash** | Money management | Multiple banks, cash books, reconciliations |
| **Vouchers & Receipts** | Financial documents | Payment vouchers, receipts, invoices |

### Reporting & Analytics

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **Reports** | Standard reports | Collection, dues, occupancy, etc. |
| **Dashboard** | At-a-glance overview | KPIs, charts, quick stats |
| **Analytics** | Deep insights | Trends, forecasts, comparisons |

### Administration

| Module | Purpose | Key Features |
|--------|---------|--------------|
| **Users & Roles** | Access control | Permissions, role-based access |
| **Settings** | App configuration | Company info, defaults, preferences |
| **Audit Logs** | Activity tracking | Who did what, when |

---

## Application Architecture Overview

### Three-Tier Structure

The application is divided into **three distinct portals** to serve different user types:

```
┌─────────────────────────────────────────────────────────────────┐
│                     ROOT LAYOUT                                 │
│  (HTML, Body, Global Styles, Providers)                        │
└─────────────────────────────────────────────────────────────────┘
           │                    │                    │
           ▼                    ▼                    ▼
    ┌──────────┐         ┌──────────┐         ┌──────────┐
    │  PUBLIC  │         │  CONSOLE  │         │  CONSOLE  │
    │  PORTAL  │         │ TENANT   │         │  ADMIN   │
    │          │         │ /MEMBER  │         │          │
    │  No Auth │         │          │         │          │
    │  Required│         │  Auth    │         │  Auth    │
    │          │         │  Required│         │  Required│
    │ Landing  │         │ Tenants  │         │ Admin    │
    │ About    │         │ Members  │         │ Staff    │
    │ Contact  │         │ (Owners) │         │          │
    │          │         │          │         │ Full ERP │
    └──────────┘         └──────────┘         └──────────┘
```

### Portal Comparison

| Feature | Public Portal | Console (Tenant/Member) | Console (Admin/Staff) |
|---------|--------------|-------------------------|----------------------|
| **Authentication** | None required | Customer login required | Admin/Staff login required |
| **Target Users** | Visitors, Prospects | Tenants, Flat Owners (Members) | Admin, Staff, Management |
| **Purpose** | Marketing, Information | Self-service, Reservations | Full management |
| **Layout** | Marketing layout | Customer dashboard | Admin dashboard |
| **URL Prefix** | `/` | `/console/tenant` or `/console/member` | `/console/admin` |
| **Access to** | Public info only | Own data + Reservations | All data + Settings |

### User Type Terminology

| Term | Meaning | Usage |
|------|---------|-------|
| **Tenant** | Person renting and living in a flat | `/console/tenant/*` |
| **Member** | Flat owner (may or may not live there) | `/console/member/*` |
| **Admin** | Full system access | `/console/admin/*` |
| **Staff** | Limited access (assigned modules) | `/console/[module]/*` |

> **Note**: We use **"member"** instead of "owner" because:
> - More commonly used in housing societies and co-ops
> - Neutral and inclusive term
> - Distinguishes from "tenant" clearly
> - Widely accepted in property management industry

### Route Structure Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                          URL STRUCTURE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  PUBLIC PAGES (No Auth)                                         │
│  ├── /                          → Home page                     │
│  ├── /about                     → About us                      │
│  ├── /buildings                 → Building listings             │
│  └── /contact                   → Contact form                  │
│                                                                 │
│  CONSOLE (Auth Required)                                        │
│  ├── /console/login              → Login page                    │
│  │                                                                │
│  ├── /console/tenant/*         → Tenant dashboard & features  │
│  │   ├── dashboard              → Tenant home                  │
│  │   ├── my-flat                → Current flat info            │
│  │   ├── my-bills               → View & pay bills             │
│  │   └── bookings               → Community hall reservations │
│  │                                                                │
│  ├── /console/member/*         → Member (flat owner) features │
│  │   ├── dashboard              → Member home                  │
│  │   ├── my-flats               → Owned flats list             │
│  │   ├── statements             → Financial statements         │
│  │   └── bookings               → Community hall reservations │
│  │                                                                │
│  ├── /console/admin/*          → Full admin ERP                │
│  │   ├── dashboard              → Admin dashboard              │
│  │   ├── buildings              → Manage buildings             │
│  │   ├── tenants                → Manage tenants               │
│  │   ├── members                → Manage members (owners)      │
│  │   ├── bills                  → Billing system               │
│  │   └── [all ERP modules...]   → Complete ERP                 │
│  │                                                                │
│  └── /console/[module]/*       → Direct module access (staff)  │
│      ├── /console/accounts/*    → Accounts module              │
│      ├── /console/hrm/*         → HRM module                   │
│      ├── /console/inventory/*   → Inventory module             │
│      └── /console/payroll/*     → Payroll module               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Complete Folder Structure

```
app/
├── layout.tsx                          # Root layout (HTML, Body, Providers)
├── page.tsx                            # → / (Public landing page)
├── globals.css                         # Global styles
│
├── (marketing)/                        # 🌐 MARKETING PAGES (No Auth Required)
│   ├── layout.tsx                      # Public marketing layout (Header, Footer)
│   ├── loading.tsx                     # Public pages loading state
│   ├── not-found.tsx                   # Public 404 page
│   │
│   ├── page.tsx                        # → / (Landing/Home page)
│   ├── about/
│   │   └── page.tsx                    # → /about
│   ├── contact/
│   │   └── page.tsx                    # → /contact
│   ├── services/
│   │   └── page.tsx                    # → /services
│   ├── buildings/
│   │   ├── page.tsx                    # → /buildings (Public listing)
│   │   └── [buildingId]/
│   │       └── page.tsx                # → /buildings/123 (Building showcase)
│   ├── amenities/
│   │   └── page.tsx                    # → /amenities
│   ├── gallery/
│   │   └── page.tsx                    # → /gallery
│   ├── pricing/
│   │   └── page.tsx                    # → /pricing
│   ├── faq/
│   │   └── page.tsx                    # → /faq
│   └── terms-privacy/
│       ├── terms/
│       │   └── page.tsx                # → /terms-privacy/terms
│       └── privacy/
│           └── page.tsx                # → /terms-privacy/privacy
│
├── console/                            # 🔐 CONSOLE (Auth Required - Unified Prefix)
│   ├── layout.tsx                      # Console layout (Sidebar, Header)
│   ├── loading.tsx                     # Console loading state
│   ├── error.tsx                       # Console error boundary
│   ├── not-found.tsx                   # Console 404 page
│   │
│   ├── login/
│   │   └── page.tsx                    # → /console/login
│   ├── register/
│   │   └── page.tsx                    # → /console/register
│   ├── forgot-password/
│   │   └── page.tsx                    # → /console/forgot-password
│   ├── reset-password/
│   │   └── page.tsx                    # → /console/reset-password
│   ├── verify-email/
│   │   └── page.tsx                    # → /console/verify-email
│   │
│   # ═══════════════════════════════════════════════════════════════
│   # 👤 TENANT PORTAL (console/tenant/*)
│   # ═══════════════════════════════════════════════════════════════
│   ├── tenant/
│   │   ├── layout.tsx                  # Tenant-specific layout
│   │   ├── page.tsx                    # → /console/tenant (Redirect to dashboard)
│   │   ├── dashboard/
│   │   │   └── page.tsx                # → /console/tenant/dashboard
│   │   │
│   │   ├── profile/
│   │   │   ├── page.tsx                # → /console/tenant/profile
│   │   │   ├── edit/
│   │   │   │   └── page.tsx            # → /console/tenant/profile/edit
│   │   │   ├── password/
│   │   │   │   └── page.tsx            # → /console/tenant/profile/password
│   │   │   └── kyc/
│   │   │       ├── page.tsx            # → /console/tenant/profile/kyc
│   │   │       └── upload/
│   │   │           └── page.tsx        # → /console/tenant/profile/kyc/upload
│   │   │
│   │   ├── my-flat/
│   │   │   ├── page.tsx                # → /console/tenant/my-flat
│   │   │   ├── details/
│   │   │   │   └── page.tsx            # → /console/tenant/my-flat/details
│   │   │   ├── meter-readings/
│   │   │   │   ├── page.tsx            # → /console/tenant/my-flat/meter-readings
│   │   │   │   └── submit/
│   │   │   │       └── page.tsx        # → /console/tenant/my-flat/meter-readings/submit
│   │   │   └── documents/
│   │   │       └── page.tsx            # → /console/tenant/my-flat/documents
│   │   │
│   │   ├── my-bills/
│   │   │   ├── page.tsx                # → /console/tenant/my-bills
│   │   │   ├── service-charge/
│   │   │   │   └── page.tsx            # → /console/tenant/my-bills/service-charge
│   │   │   ├── rent/
│   │   │   │   └── page.tsx            # → /console/tenant/my-bills/rent
│   │   │   ├── parking/
│   │   │   │   └── page.tsx            # → /console/tenant/my-bills/parking
│   │   │   ├── overdue/
│   │   │   │   └── page.tsx            # → /console/tenant/my-bills/overdue
│   │   │   └── [billId]/
│   │   │       ├── page.tsx            # → /console/tenant/my-bills/123
│   │   │       ├── view/
│   │   │       │   └── page.tsx        # → /console/tenant/my-bills/123/view
│   │   │       └── pay/
│   │   │           └── page.tsx        # → /console/tenant/my-bills/123/pay
│   │   │
│   │   ├── my-payments/
│   │   │   ├── page.tsx                # → /console/tenant/my-payments
│   │   │   ├── [paymentId]/
│   │   │   │   ├── page.tsx            # → /console/tenant/my-payments/456
│   │   │   │   └── receipt/
│   │   │   │       └── page.tsx        # → /console/tenant/my-payments/456/receipt
│   │   │   └── make-payment/
│   │   │       └── page.tsx            # → /console/tenant/my-payments/make-payment
│   │   │
│   │   ├── bookings/
│   │   │   ├── page.tsx                # → /console/tenant/bookings
│   │   │   ├── community-hall/
│   │   │   │   ├── page.tsx            # → /console/tenant/bookings/community-hall
│   │   │   │   ├── calendar/
│   │   │   │   │   └── page.tsx        # → /console/tenant/bookings/community-hall/calendar
│   │   │   │   ├── availability/
│   │   │   │   │   └── page.tsx        # → /console/tenant/bookings/community-hall/availability
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx        # → /console/tenant/bookings/community-hall/new
│   │   │   │   ├── [bookingId]/
│   │   │   │   │   ├── page.tsx        # → /console/tenant/bookings/community-hall/789
│   │   │   │   │   ├── cancel/
│   │   │   │   │   │   └── page.tsx    # → /console/tenant/bookings/community-hall/789/cancel
│   │   │   │   │   └── payment/
│   │   │   │   │       └── page.tsx    # → /console/tenant/bookings/community-hall/789/payment
│   │   │   │   └── history/
│   │   │   │       └── page.tsx        # → /console/tenant/bookings/community-hall/history
│   │   │   └── visitor-parking/
│   │   │       ├── page.tsx            # → /console/tenant/bookings/visitor-parking
│   │   │       └── new/
│   │   │           └── page.tsx        # → /console/tenant/bookings/visitor-parking/new
│   │   │
│   │   ├── complaints/
│   │   │   ├── page.tsx                # → /console/tenant/complaints
│   │   │   ├── new/
│   │   │   │   └── page.tsx            # → /console/tenant/complaints/new
│   │   │   └── [complaintId]/
│   │   │       ├── page.tsx            # → /console/tenant/complaints/123
│   │   │       └── status/
│   │   │           └── page.tsx        # → /console/tenant/complaints/123/status
│   │   │
│   │   ├── notices/
│   │   │   └── page.tsx                # → /console/tenant/notices
│   │   │
│   │   ├── statements/
│   │   │   └── page.tsx                # → /console/tenant/statements
│   │   │
│   │   └── help/
│   │       └── page.tsx                # → /console/tenant/help
│   │
│   # ═══════════════════════════════════════════════════════════════
│   # 🏠 MEMBER PORTAL (console/member/*) - Flat Owners
│   # ═══════════════════════════════════════════════════════════════
│   ├── member/
│   │   ├── layout.tsx                  # Member-specific layout
│   │   ├── page.tsx                    # → /console/member (Redirect to dashboard)
│   │   ├── dashboard/
│   │   │   └── page.tsx                # → /console/member/dashboard
│   │   │
│   │   ├── profile/
│   │   │   ├── page.tsx                # → /console/member/profile
│   │   │   ├── edit/
│   │   │   │   └── page.tsx            # → /console/member/profile/edit
│   │   │   ├── password/
│   │   │   │   └── page.tsx            # → /console/member/profile/password
│   │   │   └── kyc/
│   │   │       ├── page.tsx            # → /console/member/profile/kyc
│   │   │       └── upload/
│   │   │           └── page.tsx        # → /console/member/profile/kyc/upload
│   │   │
│   │   ├── my-flats/
│   │   │   ├── page.tsx                # → /console/member/my-flats (List owned flats)
│   │   │   ├── [flatId]/
│   │   │   │   ├── page.tsx            # → /console/member/my-flats/123
│   │   │   │   ├── details/
│   │   │   │   │   └── page.tsx        # → /console/member/my-flats/123/details
│   │   │   │   ├── tenant/
│   │   │   │   │   └── page.tsx        # → /console/member/my-flats/123/tenant
│   │   │   │   ├── service-charge/
│   │   │   │   │   └── page.tsx        # → /console/member/my-flats/123/service-charge
│   │   │   │   └── documents/
│   │   │   │       └── page.tsx        # → /console/member/my-flats/123/documents
│   │   │   └── statements/
│   │   │       └── page.tsx            # → /console/member/my-flats/statements
│   │   │
│   │   ├── my-bills/
│   │   │   ├── page.tsx                # → /console/member/my-bills
│   │   │   ├── service-charge/
│   │   │   │   └── page.tsx            # → /console/member/my-bills/service-charge
│   │   │   ├── parking/
│   │   │   │   └── page.tsx            # → /console/member/my-bills/parking
│   │   │   ├── overdue/
│   │   │   │   └── page.tsx            # → /console/member/my-bills/overdue
│   │   │   └── [billId]/
│   │   │       ├── page.tsx            # → /console/member/my-bills/456
│   │   │       ├── view/
│   │   │       │   └── page.tsx        # → /console/member/my-bills/456/view
│   │   │       └── pay/
│   │   │           └── page.tsx        # → /console/member/my-bills/456/pay
│   │   │
│   │   ├── my-payments/
│   │   │   ├── page.tsx                # → /console/member/my-payments
│   │   │   ├── [paymentId]/
│   │   │   │   ├── page.tsx            # → /console/member/my-payments/789
│   │   │   │   └── receipt/
│   │   │   │       └── page.tsx        # → /console/member/my-payments/789/receipt
│   │   │   └── make-payment/
│   │   │       └── page.tsx            # → /console/member/my-payments/make-payment
│   │   │
│   │   ├── bookings/
│   │   │   ├── page.tsx                # → /console/member/bookings
│   │   │   ├── community-hall/
│   │   │   │   ├── page.tsx            # → /console/member/bookings/community-hall
│   │   │   │   ├── calendar/
│   │   │   │   │   └── page.tsx        # → /console/member/bookings/community-hall/calendar
│   │   │   │   ├── availability/
│   │   │   │   │   └── page.tsx        # → /console/member/bookings/community-hall/availability
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx        # → /console/member/bookings/community-hall/new
│   │   │   │   ├── [bookingId]/
│   │   │   │   │   ├── page.tsx        # → /console/member/bookings/community-hall/101
│   │   │   │   │   ├── cancel/
│   │   │   │   │   │   └── page.tsx    # → /console/member/bookings/community-hall/101/cancel
│   │   │   │   │   └── payment/
│   │   │   │   │       └── page.tsx    # → /console/member/bookings/community-hall/101/payment
│   │   │   │   └── history/
│   │   │   │       └── page.tsx        # → /console/member/bookings/community-hall/history
│   │   │   └── visitor-parking/
│   │   │       ├── page.tsx            # → /console/member/bookings/visitor-parking
│   │   │       └── new/
│   │   │           └── page.tsx        # → /console/member/bookings/visitor-parking/new
│   │   │
│   │   ├── complaints/
│   │   │   ├── page.tsx                # → /console/member/complaints
│   │   │   ├── new/
│   │   │   │   └── page.tsx            # → /console/member/complaints/new
│   │   │   └── [complaintId]/
│   │   │       ├── page.tsx            # → /console/member/complaints/456
│   │   │       └── status/
│   │   │           └── page.tsx        # → /console/member/complaints/456/status
│   │   │
│   │   ├── notices/
│   │   │   └── page.tsx                # → /console/member/notices
│   │   │
│   │   ├── statements/
│   │   │   └── page.tsx                # → /console/member/statements (Full statements)
│   │   │
│   │   └── help/
│   │       └── page.tsx                # → /console/member/help
│   │
│   # ═══════════════════════════════════════════════════════════════
│   # 🏢 ADMIN ERP (console/admin/*) - Full System Access
│   # ═══════════════════════════════════════════════════════════════
    ├── layout.tsx                      # Main ERP Layout (Sidebar, Header)
    ├── loading.tsx                     # Global loading state
    ├── error.tsx                       # Global error boundary
    ├── not-found.tsx                   # Custom 404
    │
    ├── page.tsx                        # → / (Dashboard)
    │
    # ═══════════════════════════════════════════════════════════════
    # 📊 DASHBOARD & OVERVIEW
    # ═══════════════════════════════════════════════════════════════
    ├── dashboard/
    │   ├── page.tsx                    # → /dashboard (Main dashboard)
    │   ├── analytics/
    │   │   └── page.tsx                # → /dashboard/analytics
    │   └── widgets/
    │       └── page.tsx                # → /dashboard/widgets (Configure)
    │
    # ═══════════════════════════════════════════════════════════════
    # 🏢 BUILDINGS & PROPERTY MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── buildings/
    │   ├── page.tsx                    # → /buildings (List all buildings)
    │   ├── new/
    │   │   └── page.tsx                # → /buildings/new (Add building)
    │   ├── [buildingId]/
    │   │   ├── page.tsx                # → /buildings/123 (Building details)
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /buildings/123/edit
    │   │   ├── flats/
    │   │   │   ├── page.tsx            # → /buildings/123/flats
    │   │   │   └── new/
    │   │   │       └── page.tsx        # → /buildings/123/flats/new
    │   │   ├── owners/
    │   │   │   ├── page.tsx            # → /buildings/123/owners
    │   │   │   └── [ownerId]/
    │   │   │       └── page.tsx        # → /buildings/123/owners/456
    │   │   ├── parking/
    │   │   │   ├── page.tsx            # → /buildings/123/parking
    │   │   │   └── slots/
    │   │   │       ├── page.tsx        # → /buildings/123/parking/slots
    │   │   │       └── new/
    │   │   │           └── page.tsx    # → /buildings/123/parking/slots/new
    │   │   ├── facilities/
    │   │   │   └── page.tsx            # → /buildings/123/facilities
    │   │   ├── maintenance/
    │   │   │   ├── page.tsx            # → /buildings/123/maintenance
    │   │   │   └── requests/
    │   │   │       ├── page.tsx        # → /buildings/123/maintenance/requests
    │   │   │       └── [requestId]/
    │   │   │           └── page.tsx    # → /buildings/123/maintenance/requests/789
    │   │   └── documents/
    │   │       └── page.tsx            # → /buildings/123/documents
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ BUILDING CONFIGURATION CRUDS (Flat Types, Facilities, etc)
    # ═══════════════════════════════════════════════════════════════
    ├── flat-types/
    │   ├── page.tsx                    # → /flat-types
    │   ├── new/
    │   │   └── page.tsx                # → /flat-types/new
    │   └── [typeId]/
    │       ├── page.tsx                # → /flat-types/123
    │       └── edit/
    │           └── page.tsx            # → /flat-types/123/edit
    ├── facility-types/
    │   ├── page.tsx                    # → /facility-types
    │   ├── new/
    │   │   └── page.tsx                # → /facility-types/new
    │   └── [typeId]/
    │       ├── page.tsx                # → /facility-types/111
    │       └── edit/
    │           └── page_tsx            # → /facility-types/111/edit
    └── amenity-types/
        ├── page.tsx                    # → /amenity-types
        ├── new/
        │   └── page_tsx                # → /amenity-types/new
        └── [typeId]/
            ├── page_tsx                # → /amenity-types/222
            └── edit/
                └── page_tsx            # → /amenity-types/222/edit
    │
    # ═══════════════════════════════════════════════════════════════
    # 👥 OWNERS MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── owners/
    │   ├── page.tsx                    # → /owners (All owners list)
    │   ├── new/
    │   │   └── page.tsx                # → /owners/new
    │   ├── [ownerId]/
    │   │   ├── page.tsx                # → /owners/123 (Profile)
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /owners/123/edit
    │   │   ├── flats/
    │   │   │   └── page.tsx            # → /owners/123/flats (Owner's flats)
    │   │   ├── tenants/
    │   │   │   └── page.tsx            # → /owners/123/tenants
    │   │   ├── bills/
    │   │   │   └── page.tsx            # → /owners/123/bills
    │   │   ├── payments/
    │   │   │   └── page.tsx            # → /owners/123/payments
    │   │   ├── statements/
    │   │   │   └── page.tsx            # → /owners/123/statements
    │   │   └── documents/
    │   │       └── page.tsx            # → /owners/123/documents
    │
    # ═══════════════════════════════════════════════════════════════
    # 🏠 FLATS / UNITS MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── flats/
    │   ├── page.tsx                    # → /flats (All flats across buildings)
    │   ├── [flatId]/
    │   │   ├── page.tsx                # → /flats/456 (Details)
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /flats/456/edit
    │   │   ├── tenant/
    │   │   │   ├── page.tsx            # → /flats/456/tenant (Current tenant)
    │   │   │   └── history/
    │   │   │       └── page.tsx        # → /flats/456/tenant/history
    │   │   ├── service-charge/
    │   │   │   ├── page.tsx            # → /flats/456/service-charge
    │   │   │   ├── history/
    │   │   │   │   └── page.tsx        # → /flats/456/service-charge/history
    │   │   │   └── settings/
    │   │   │       └── page.tsx        # → /flats/456/service-charge/settings
    │   │   ├── rent/
    │   │   │   ├── page.tsx            # → /flats/456/rent
    │   │   │   ├── history/
    │   │   │   │   └── page.tsx        # → /flats/456/rent/history
    │   │   │   └── settings/
    │   │   │       └── page.tsx        # → /flats/456/rent/settings
    │   │   ├── bills/
    │   │   │   └── page.tsx            # → /flats/456/bills
    │   │   ├── payments/
    │   │   │   └── page.tsx            # → /flats/456/payments
    │   │   ├── meter-readings/
    │   │   │   ├── page.tsx            # → /flats/456/meter-readings
    │   │   │   └── new/
    │   │   │       └── page.tsx        # → /flats/456/meter-readings/new
    │   │   └── documents/
    │   │       └── page.tsx            # → /flats/456/documents
    │
    # ═══════════════════════════════════════════════════════════════
    # 👨‍👩‍👧‍👦 TENANTS MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── tenants/
    │   ├── page.tsx                    # → /tenants (All tenants)
    │   ├── new/
    │   │   └── page.tsx                # → /tenants/new (Add tenant)
    │   ├── [tenantId]/
    │   │   ├── page.tsx                # → /tenants/789 (Profile)
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /tenants/789/edit
    │   │   ├── lease/
    │   │   │   ├── page.tsx            # → /tenants/789/lease (Current lease)
    │   │   │   ├── renew/
    │   │   │   │   └── page.tsx        # → /tenants/789/lease/renew
    │   │   │   ├── terminate/
    │   │   │   │   └── page.tsx        # → /tenants/789/lease/terminate
    │   │   │   └── history/
    │   │   │       └── page.tsx        # → /tenants/789/lease/history
    │   │   ├── flat/
    │   │   │   └── page.tsx            # → /tenants/789/flat
    │   │   ├── bills/
    │   │   │   └── page.tsx            # → /tenants/789/bills
    │   │   ├── payments/
    │   │   │   └── page.tsx            # → /tenants/789/payments
    │   │   ├── dues/
    │   │   │   └── page.tsx            # → /tenants/789/dues
    │   │   ├── complaints/
    │   │   │   └── page.tsx            # → /tenants/789/complaints
    │   │   ├── documents/
    │   │   │   └── page.tsx            # → /tenants/789/documents (KYC, etc)
    │   │   └── communications/
    │   │       └── page.tsx            # → /tenants/789/communications
    │
    # ═══════════════════════════════════════════════════════════════
    # 💰 SERVICE CHARGES
    # ═══════════════════════════════════════════════════════════════
    ├── service-charges/
    │   ├── page.tsx                    # → /service-charges (Overview)
    │   ├── generate/
    │   │   └── page.tsx                # → /service-charges/generate
    │   ├── bulk-generate/
    │   │   └── page.tsx                # → /service-charges/bulk-generate
    │   ├── [chargeId]/
    │   │   ├── page.tsx                # → /service-charges/123
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /service-charges/123/edit
    │   │   └── payment/
    │   │       └── page.tsx            # → /service-charges/123/payment
    │   ├── settings/
    │   │   └── page.tsx                # → /service-charges/settings (Default rates)
    │   └── history/
    │       └── page.tsx                # → /service-charges/history
    │
    # ═══════════════════════════════════════════════════════════════
    # 💵 RENT MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── rent/
    │   ├── page.tsx                    # → /rent (Overview)
    │   ├── generate/
    │   │   └── page.tsx                # → /rent/generate
    │   ├── bulk-generate/
    │   │   └── page.tsx                # → /rent/bulk-generate
    │   ├── [rentId]/
    │   │   ├── page.tsx                # → /rent/456
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /rent/456/edit
    │   │   └── payment/
    │   │       └── page.tsx            # → /rent/456/payment
    │   ├── settings/
    │   │   └── page.tsx                # → /rent/settings (Default rent rules)
    │   └── history/
    │       └── page.tsx                # → /rent/history
    │
    # ═══════════════════════════════════════════════════════════════
    # 🅿️ PARKING MANAGEMENT
    # ═══════════════════════════════════════════════════════════════
    ├── parking/
    │   ├── page.tsx                    # → /parking (All parking overview)
    │   ├── slots/
    │   │   ├── page.tsx                # → /parking/slots
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /parking/slots/new
    │   │   └── [slotId]/
    │   │       ├── page.tsx            # → /parking/slots/789
    │   │       └── edit/
    │   │           └── page.tsx        # → /parking/slots/789/edit
    │   ├── allocation/
    │   │   ├── page.tsx                # → /parking/allocation
    │   │   └── [allocationId]/
    │   │       └── page.tsx            # → /parking/allocation/123
    │   ├── rental/
    │   │   ├── page.tsx                # → /parking/rental (Rent out slots)
    │   │   └── [rentalId]/
    │   │       └── page.tsx            # → /parking/rental/456
    │   ├── ownership/
    │   │   └── page.tsx                # → /parking/ownership (Owned slots)
    │   ├── visitors/
    │   │   └── page.tsx                # → /parking/visitors (Visitor parking)
    │   └── charges/
    │       └── page.tsx                # → /parking/charges
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ PARKING CONFIGURATION CRUDS (Vehicle Types, Parking Types)
    # ═══════════════════════════════════════════════════════════════
    ├── vehicle-types/
    │   ├── page.tsx                    # → /vehicle-types
    │   ├── new/
    │   │   └── page.tsx                # → /vehicle-types/new
    │   └── [typeId]/
    │       ├── page.tsx                # → /vehicle-types/123
    │       └── edit/
    │           └── page_tsx            # → /vehicle-types/123/edit
    ├── vehicles/
    │   ├── page.tsx                    # → /vehicles (Vehicle registry)
    │   ├── new/
    │   │   └── page.tsx                # → /vehicles/new
    │   └── [vehicleId]/
    │       ├── page.tsx                # → /vehicles/456
    │       └── edit/
    │           └── page_tsx            # → /vehicles/456/edit
    └── parking-types/
        ├── page.tsx                    # → /parking-types
        ├── new/
        │   └── page_tsx                # → /parking-types/new
        └── [typeId]/
            ├── page_tsx                # → /parking-types/333
            └── edit/
                └── page_tsx            # → /parking-types/333/edit
    │
    # ═══════════════════════════════════════════════════════════════
    # 🏛️ COMMUNITY HALL
    # ═══════════════════════════════════════════════════════════════
    ├── community-hall/
    │   ├── page.tsx                    # → /community-hall (Overview)
    │   ├── calendar/
    │   │   └── page.tsx                # → /community-hall/calendar
    │   ├── bookings/
    │   │   ├── page.tsx                # → /community-hall/bookings
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /community-hall/bookings/new
    │   │   └── [bookingId]/
    │   │       ├── page.tsx            # → /community-hall/bookings/123
    │   │       ├── edit/
    │   │       │   └── page.tsx        # → /community-hall/bookings/123/edit
    │   │       ├── cancel/
    │   │       │   └── page.tsx        # → /community-hall/bookings/123/cancel
    │   │       └── payment/
    │   │           └── page.tsx        # → /community-hall/bookings/123/payment
    │   ├── availability/
    │   │   └── page.tsx                # → /community-hall/availability
    │   ├── pricing/
    │   │   └── page.tsx                # → /community-hall/pricing
    │   ├── facilities/
    │   │   └── page.tsx                # → /community-hall/facilities
    │   ├── rules/
    │   │   └── page.tsx                # → /community-hall/rules
    │   └── history/
    │       └── page.tsx                # → /community-hall/history
    │
    # ═══════════════════════════════════════════════════════════════
    # 🧾 BILLS & INVOICES
    # ═══════════════════════════════════════════════════════════════
    ├── bills/
    │   ├── page.tsx                    # → /bills (All bills list)
    │   ├── generate/
    │   │   └── page.tsx                # → /bills/generate
    │   ├── [billId]/
    │   │   ├── page.tsx                # → /bills/123 (Details)
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /bills/123/edit
    │   │   ├── send/
    │   │   │   └── page.tsx            # → /bills/123/send (Email/SMS)
    │   │   ├── print/
    │   │   │   └── page.tsx            # → /bills/123/print
    │   │   └── payment/
    │   │       └── page.tsx            # → /bills/123/payment (Record payment)
    │   ├── service-charge/
    │   │   └── page.tsx                # → /bills/service-charge
    │   ├── rent/
    │   │   └── page.tsx                # → /bills/rent
    │   ├── parking/
    │   │   └── page.tsx                # → /bills/parking
    │   ├── community-hall/
    │   │   └── page.tsx                # → /bills/community-hall
    │   ├── overdue/
    │   │   └── page.tsx                # → /bills/overdue
    │   └── settings/
    │       └── page.tsx                # → /bills/settings (Bill templates)
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ BILLING CONFIGURATION CRUDS (Charge Types, Penalties, Discounts)
    # ═══════════════════════════════════════════════════════════════
    ├── charge-types/
    │   ├── page.tsx                    # → /charge-types
    │   ├── new/
    │   │   └── page.tsx                # → /charge-types/new
    │   └── [typeId]/
    │       ├── page.tsx                # → /charge-types/444
    │       └── edit/
    │           └── page_tsx            # → /charge-types/444/edit
    ├── penalty-rules/
    │   ├── page.tsx                    # → /penalty-rules
    │   ├── new/
    │   │   └── page_tsx                # → /penalty-rules/new
    │   └── [ruleId]/
    │       ├── page_tsx                # → /penalty-rules/555
    │       └── edit/
    │           └── page_tsx            # → /penalty-rules/555/edit
    └── discount-rules/
        ├── page.tsx                    # → /discount-rules
        ├── new/
        │   └── page_tsx                # → /discount-rules/new
        └── [ruleId]/
            ├── page_tsx                # → /discount-rules/666
            └── edit/
                └── page_tsx            # → /discount-rules/666/edit
    │
    # ═══════════════════════════════════════════════════════════════
    # 💳 PAYMENTS & COLLECTIONS
    # ═══════════════════════════════════════════════════════════════
    ├── payments/
    │   ├── page.tsx                    # → /payments (All payments)
    │   ├── collect/
    │   │   └── page.tsx                # → /payments/collect (New payment)
    │   ├── [paymentId]/
    │   │   ├── page.tsx                # → /payments/456
    │   │   ├── receipt/
    │   │   │   └── page.tsx            # → /payments/456/receipt
    │   │   └── refund/
    │   │       └── page.tsx            # → /payments/456/refund
    │   ├── service-charge/
    │   │   └── page.tsx                # → /payments/service-charge
    │   ├── rent/
    │   │   └── page.tsx                # → /payments/rent
    │   ├── pending/
    │   │   └── page.tsx                # → /payments/pending
    │   ├── dues/
    │   │   └── page.tsx                # → /payments/dues (Outstanding)
    │   ├── receipts/
    │   │   └── page.tsx                # → /payments/receipts
    │   └── methods/
    │       └── page.tsx                # → /payments/methods (Cash, Bank, etc)
    │
    # ═══════════════════════════════════════════════════════════════
    # 🔧 MAINTENANCE
    # ═══════════════════════════════════════════════════════════════
    ├── maintenance/
    │   ├── page.tsx                    # → /maintenance (All requests)
    │   ├── requests/
    │   │   ├── page.tsx                # → /maintenance/requests
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /maintenance/requests/new
    │   │   └── [requestId]/
    │   │       ├── page.tsx            # → /maintenance/requests/123
    │   │       ├── assign/
    │   │       │   └── page.tsx        # → /maintenance/requests/123/assign
    │   │       ├── update/
    │   │       │   └── page.tsx        # → /maintenance/requests/123/update
    │   │       └── complete/
    │   │           └── page.tsx        # → /maintenance/requests/123/complete
    │   ├── work-orders/
    │   │   └── page.tsx                # → /maintenance/work-orders
    │   ├── vendors/
    │   │   ├── page.tsx                # → /maintenance/vendors
    │   │   └── new/
    │   │       └── page.tsx            # → /maintenance/vendors/new
    │   ├── schedule/
    │   │   └── page.tsx                # → /maintenance/schedule
    │   ├── materials/
    │   │   └── page.tsx                # → /maintenance/materials
    │   └── history/
    │       └── page.tsx                # → /maintenance/history
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ MAINTENANCE CONFIGURATION CRUDS
    # ═══════════════════════════════════════════════════════════════
    ├── maintenance-types/
    │   ├── page.tsx                    # → /maintenance-types
    │   ├── new/
    │   │   └── page.tsx                # → /maintenance-types/new
    │   └── [typeId]/
    │       ├── page.tsx                # → /maintenance-types/808
    │       └── edit/
    │           └── page.tsx            # → /maintenance-types/808/edit
    │
    # ═══════════════════════════════════════════════════════════════
    # 📦 INVENTORY
    # ═══════════════════════════════════════════════════════════════
    ├── inventory/
    │   ├── page.tsx                    # → /inventory (Overview)
    │   ├── items/
    │   │   ├── page.tsx                # → /inventory/items
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /inventory/items/new
    │   │   └── [itemId]/
    │   │       ├── page.tsx            # → /inventory/items/123
    │   │       ├── edit/
    │   │       │   └── page.tsx        # → /inventory/items/123/edit
    │   │       ├── stock/
    │   │       │   └── page.tsx        # → /inventory/items/123/stock
    │   │       └── movements/
    │   │           └── page.tsx        # → /inventory/items/123/movements
    │   ├── categories/
    │   │   └── page.tsx                # → /inventory/categories
    │   ├── stock/
    │   │   ├── page.tsx                # → /inventory/stock
    │   │   └── adjust/
    │   │       └── page.tsx            # → /inventory/stock/adjust
    │   ├── movements/
    │   │   └── page.tsx                # → /inventory/movements (In/Out)
    │   ├── suppliers/
    │   │   ├── page.tsx                # → /inventory/suppliers
    │   │   └── new/
    │   │       └── page.tsx            # → /inventory/suppliers/new
    │   ├── purchase-orders/
    │   │   ├── page.tsx                # → /inventory/purchase-orders
    │   │   └── [orderId]/
    │   │       └── page.tsx            # → /inventory/purchase-orders/456
    │   ├── warehouses/
    │   │   └── page.tsx                # → /inventory/warehouses
    │   └── reports/
    │       └── page.tsx                # → /inventory/reports
    │
    # ═══════════════════════════════════════════════════════════════
    # 📢 COMMUNICATION
    # ═══════════════════════════════════════════════════════════════
    ├── communications/
    │   ├── page.tsx                    # → /communications (Overview)
    │   ├── notices/
    │   │   ├── page.tsx                # → /communications/notices
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /communications/notices/new
    │   │   └── [noticeId]/
    │   │       └── page.tsx            # → /communications/notices/123
    │   ├── announcements/
    │   │   └── page.tsx                # → /communications/announcements
    │   ├── sms/
    │   │   └── page.tsx                # → /communications/sms (Bulk SMS)
    │   ├── email/
    │   │   └── page.tsx                # → /communications/email (Bulk Email)
    │   ├── templates/
    │   │   └── page.tsx                # → /communications/templates
    │   └── history/
    │       └── page.tsx                # → /communications/history
    │
    # ═══════════════════════════════════════════════════════════════
    # 👥 HRM & PAYROLL
    # ═══════════════════════════════════════════════════════════════
    ├── hrm/
    │   ├── page.tsx                    # → /hrm (Overview)
    │   ├── employees/
    │   │   ├── page.tsx                # → /hrm/employees
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /hrm/employees/new
    │   │   └── [employeeId]/
    │   │       ├── page.tsx            # → /hrm/employees/123
    │   │       ├── edit/
    │   │       │   └── page.tsx        # → /hrm/employees/123/edit
    │   │       ├── profile/
    │   │       │   └── page.tsx        # → /hrm/employees/123/profile
    │   │       ├── documents/
    │   │       │   └── page.tsx        # → /hrm/employees/123/documents
    │   │       ├── salary/
    │   │       │   └── page.tsx        # → /hrm/employees/123/salary
    │   │       ├── leave/
    │   │       │   └── page.tsx        # → /hrm/employees/123/leave
    │   │       └── attendance/
    │   │           └── page.tsx        # → /hrm/employees/123/attendance
    │   ├── departments/
    │   │   └── page.tsx                # → /hrm/departments
    │   ├── designations/
    │   │   └── page.tsx                # → /hrm/designations
    │   ├── leave/
    │   │   ├── page.tsx                # → /hrm/leave (All leave requests)
    │   │   ├── requests/
    │   │   │   └── page.tsx            # → /hrm/leave/requests
    │   │   ├── balance/
    │   │   │   └── page.tsx            # → /hrm/leave/balance
    │   │   └── types/
    │   │       └── page.tsx            # → /hrm/leave/types
    │   ├── attendance/
    │   │   ├── page.tsx                # → /hrm/attendance
    │   │   ├── register/
    │   │   │   └── page.tsx            # → /hrm/attendance/register
    │   │   ├── regularize/
    │   │   │   └── page.tsx            # → /hrm/attendance/regularize
    │   │   └── report/
    │   │       └── page.tsx            # → /hrm/attendance/report
    │   └── documents/
    │       └── page.tsx                # → /hrm/documents
    │
    ├── payroll/
    │   ├── page.tsx                    # → /payroll (Overview)
    │   ├── run/
    │   │   └── page.tsx                # → /payroll/run (Process payroll)
    │   ├── [payrollId]/
    │   │   ├── page.tsx                # → /payroll/456
    │   │   └── payslips/
    │   │       └── page.tsx            # → /payroll/456/payslips
    │   ├── salary-structure/
    │   │   ├── page.tsx                # → /payroll/salary-structure
    │   │   └── [structureId]/
    │   │       └── page.tsx            # → /payroll/salary-structure/123
    │   ├── payslips/
    │   │   └── page.tsx                # → /payroll/payslips
    │   ├── tax/
    │   │   └── page.tsx                # → /payroll/tax
    │   ├── bonuses/
    │   │   └── page.tsx                # → /payroll/bonuses
    │   ├── deductions/
    │   │   └── page.tsx                # → /payroll/deductions
    │   └── history/
    │       └── page.tsx                # → /payroll/history
    │
    # ═══════════════════════════════════════════════════════════════
    # 💼 ACCOUNTS
    # ═══════════════════════════════════════════════════════════════
    ├── accounts/
    │   ├── page.tsx                    # → /accounts (Overview)
    │   ├── dashboard/
    │   │   └── page.tsx                # → /accounts/dashboard
    │   ├── ledgers/
    │   │   ├── page.tsx                # → /accounts/ledgers
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /accounts/ledgers/new
    │   │   └── [ledgerId]/
    │   │       ├── page.tsx            # → /accounts/ledgers/123
    │   │       └── transactions/
    │   │           └── page.tsx        # → /accounts/ledgers/123/transactions
    │   ├── journals/
    │   │   ├── page.tsx                # → /accounts/journals
    │   │   └── new/
    │   │       └── page.tsx            # → /accounts/journals/new
    │   ├── vouchers/
    │   │   ├── page.tsx                # → /accounts/vouchers
    │   │   ├── receipt/
    │   │   │   └── page.tsx            # → /accounts/vouchers/receipt
    │   │   ├── payment/
    │   │   │   └── page.tsx            # → /accounts/vouchers/payment
    │   │   ├── contra/
    │   │   │   └── page.tsx            # → /accounts/vouchers/contra
    │   │   └── journal/
    │   │       └── page.tsx            # → /accounts/vouchers/journal
    │   ├── bank-cash/
    │   │   ├── page.tsx                # → /accounts/bank-cash
    │   │   ├── banks/
    │   │   │   ├── page.tsx            # → /accounts/bank-cash/banks
    │   │   │   └── [bankId]/
    │   │   │       └── page.tsx        # → /accounts/bank-cash/banks/123
    │   │   └── cash/
    │   │       └── page.tsx            # → /accounts/bank-cash/cash
    │   ├── reconciliation/
    │   │   └── page.tsx                # → /accounts/reconciliation
    │   ├── trial-balance/
    │   │   └── page.tsx                # → /accounts/trial-balance
    │   ├── profit-loss/
    │   │   └── page.tsx                # → /accounts/profit-loss
    │   ├── balance-sheet/
    │   │   └── page.tsx                # → /accounts/balance-sheet
    │   └── settings/
    │       └── page.tsx                # → /accounts/settings (FY, etc)
    │
    # ═══════════════════════════════════════════════════════════════
    # 💸 EXPENSE
    # ═══════════════════════════════════════════════════════════════
    ├── expense/
    │   ├── page.tsx                    # → /expense (Overview)
    │   ├── claims/
    │   │   ├── page.tsx                # → /expense/claims
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /expense/claims/new
    │   │   └── [claimId]/
    │   │       ├── page.tsx            # → /expense/claims/123
    │   │       └── approve/
    │   │           └── page.tsx        # → /expense/claims/123/approve
    │   ├── categories/
    │   │   └── page.tsx                # → /expense/categories
    │   ├── budgets/
    │   │   └── page.tsx                # → /expense/budgets
    │   ├── payments/
    │   │   └── page.tsx                # → /expense/payments
    │   └── reports/
    │       └── page.tsx                # → /expense/reports
    │
    # ═══════════════════════════════════════════════════════════════
    # 💵 INCOME
    # ═══════════════════════════════════════════════════════════════
    ├── income/
    │   ├── page.tsx                    # → /income (Overview)
    │   ├── sources/
    │   │   └── page.tsx                # → /income/sources
    │   ├── rent/
    │   │   └── page.tsx                # → /income/rent
    │   ├── service-charge/
    │   │   └── page.tsx                # → /income/service-charge
    │   ├── parking/
    │   │   └── page.tsx                # → /income/parking
    │   ├── community-hall/
    │   │   └── page.tsx                # → /income/community-hall
    │   ├── other/
    │   │   └── page.tsx                # → /income/other (Fines, fees, etc)
    │   └── reports/
    │       └── page.tsx                # → /income/reports
    │
    # ═══════════════════════════════════════════════════════════════
    # 📊 REPORTS
    # ═══════════════════════════════════════════════════════════════
    ├── reports/
    │   ├── page.tsx                    # → /reports (Report center)
    │   ├── property/
    │   │   ├── occupancy/
    │   │   │   └── page.tsx            # → /reports/property/occupancy
    │   │   ├── collection/
    │   │   │   └── page.tsx            # → /reports/property/collection
    │   │   ├── dues/
    │   │   │   └── page.tsx            # → /reports/property/dues
    │   │   └── owners/
    │   │       └── page.tsx            # → /reports/property/owners
    │   ├── financial/
    │   │   ├── cash-flow/
    │   │   │   └── page.tsx            # → /reports/financial/cash-flow
    │   │   ├── income-statement/
    │   │   │   └── page.tsx            # → /reports/financial/income-statement
    │   │   ├── balance-sheet/
    │   │   │   └── page.tsx            # → /reports/financial/balance-sheet
    │   │   └── aged-receivables/
    │   │       └── page.tsx            # → /reports/financial/aged-receivables
    │   ├── hr/
    │   │   ├── attendance/
    │   │   │   └── page.tsx            # → /reports/hr/attendance
    │   │   ├── payroll/
    │   │   │   └── page.tsx            # → /reports/hr/payroll
    │   │   └── leave/
    │   │       └── page.tsx            # → /reports/hr/leave
    │   ├── inventory/
    │   │   ├── stock/
    │   │   │   └── page.tsx            # → /reports/inventory/stock
    │   │   └── valuation/
    │   │       └── page.tsx            # → /reports/inventory/valuation
    │   └── custom/
    │       └── page.tsx                # → /reports/custom (Build custom reports)
    │
    # ═══════════════════════════════════════════════════════════════
    # 📦 ORDERS (If you sell products/services)
    # ═══════════════════════════════════════════════════════════════
    ├── orders/
    │   ├── page.tsx                    # → /orders (All orders)
    │   ├── new/
    │   │   └── page.tsx                # → /orders/new
    │   ├── [orderId]/
    │   │   ├── page.tsx                # → /orders/123
    │   │   ├── edit/
    │   │   │   └── page.tsx            # → /orders/123/edit
    │   │   └── invoice/
    │   │       └── page.tsx            # → /orders/123/invoice
    │   └── returns/
    │       └── page.tsx                # → /orders/returns
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ SETTINGS & ADMINISTRATION
    # ═══════════════════════════════════════════════════════════════
    ├── settings/
    │   ├── page.tsx                    # → /settings (General settings)
    │   ├── organization/
    │   │   └── page.tsx                # → /settings/organization
    │   ├── users/
    │   │   ├── page.tsx                # → /settings/users
    │   │   ├── new/
    │   │   │   └── page.tsx            # → /settings/users/new
    │   │   └── [userId]/
    │   │       ├── page.tsx            # → /settings/users/123
    │   │       └── └── permissions/
    │   │           └── page.tsx        # → /settings/users/123/permissions
    │   ├── roles/
    │   │   ├── page.tsx                # → /settings/roles
    │   │   └── [roleId]/
    │   │       └── page.tsx            # → /settings/roles/456
    │   ├── permissions/
    │   │   └── page.tsx                # → /settings/permissions
    │   ├── financial-year/
    │   │   └── page.tsx                # → /settings/financial-year
    │   ├── billing/
    │   │   └── page.tsx                # → /settings/billing (Auto-bill rules)
    │   ├── notifications/
    │   │   └── page.tsx                # → /settings/notifications
    │   ├── integrations/
    │   │   └── page.tsx                # → /settings/integrations (SMS, Payment Gateway)
    │   └── backup/
    │       └── page.tsx                # → /settings/backup
    │
    # ═══════════════════════════════════════════════════════════════
    # ⚙️ GLOBAL CONFIGURATION CRUDS (Integrations, Categories, Reference Data)
    # ═══════════════════════════════════════════════════════════════
    ├── sms-providers/
    │   ├── page.tsx                    # → /sms-providers
    │   ├── new/
    │   │   └── page.tsx                # → /sms-providers/new
    │   └── [providerId]/
    │       ├── page.tsx                # → /sms-providers/789
    │       ├── edit/
    │       │   └── page_tsx            # → /sms-providers/789/edit
    │       ├── test/
    │       │   └── page_tsx            # → /sms-providers/789/test
    │       └── templates/
    │           └── page_tsx            # → /sms-providers/789/templates
    ├── sms-templates/
    │   ├── page.tsx                    # → /sms-templates
    │   ├── new/
    │   │   └── page_tsx                # → /sms-templates/new
    │   └── [templateId]/
    │       ├── page_tsx                # → /sms-templates/101
    │       ├── edit/
    │       │   └── page_tsx            # → /sms-templates/101/edit
    │       └── preview/
    │           └── page_tsx            # → /sms-templates/101/preview
    ├── email-providers/
    │   ├── page.tsx                    # → /email-providers
    │   ├── new/
    │   │   └── page_tsx                # → /email-providers/new
    │   └── [providerId]/
    │       ├── page_tsx                # → /email-providers/202
    │       ├── edit/
    │       │   └── page_tsx            # → /email-providers/202/edit
    │       └── test/
    │           └── page_tsx            # → /email-providers/202/test
    ├── email-templates/
    │   ├── page_tsx                    # → /email-templates
    │   ├── new/
    │   │   └── page_tsx                # → /email-templates/new
    │   └── [templateId]/
    │       ├── page_tsx                # → /email-templates/303
    │       ├── edit/
    │       │   └── page_tsx            # → /email-templates/303/edit
    │       └── preview/
    │           └── page_tsx            # → /email-templates/303/preview
    ├── payment-gateways/
    │   ├── page_tsx                    # → /payment-gateways
    │   ├── new/
    │   │   └── page_tsx                # → /payment-gateways/new
    │   └── [gatewayId]/
    │       ├── page_tsx                # → /payment-gateways/404
    │       ├── edit/
    │       │   └── page_tsx            # → /payment-gateways/404/edit
    │       ├── test/
    │       │   └── page_tsx            # → /payment-gateways/404/test
    │       └── credentials/
    │           └── page_tsx            # → /payment-gateways/404/credentials
    ├── categories/
    │   ├── expense-categories/
    │   │   ├── page_tsx                # → /categories/expense-categories
    │   │   ├── new/
    │   │   │   └── page_tsx            # → /categories/expense-categories/new
    │   │   └── [categoryId]/
    │   │       ├── page_tsx            # → /categories/expense-categories/505
    │   │       └── edit/
    │   │           └── page_tsx        # → /categories/expense-categories/505/edit
    │   ├── income-categories/
    │   │   ├── page_tsx                # → /categories/income-categories
    │   │   ├── new/
    │   │   │   └── page_tsx            # → /categories/income-categories/new
    │   │   └── [categoryId]/
    │   │       ├── page_tsx            # → /categories/income-categories/606
    │   │       └── edit/
    │   │           └── page_tsx        # → /categories/income-categories/606/edit
    │   └── complaint-categories/
    │       ├── page_tsx                # → /categories/complaint-categories
    │       ├── new/
    │       │   └── page_tsx            # → /categories/complaint-categories/new
    │       └── [categoryId]/
    │           ├── page_tsx            # → /categories/complaint-categories/707
    │           └── edit/
    │               └── page_tsx        # → /categories/complaint-categories/707/edit
    ├── banks/
    │   ├── page_tsx                    # → /banks
    │   ├── new/
    │   │   └── page_tsx                # → /banks/new
    │   └── [bankId]/
    │       ├── page_tsx                # → /banks/777
    │       └── edit/
    │           └── page_tsx            # → /banks/777/edit
    ├── document-types/
    │   ├── page_tsx                    # → /document-types
    │   ├── new/
    │   │   └── page_tsx                # → /document-types/new
    │   └── [typeId]/
    │       ├── page_tsx                # → /document-types/888
    │       └── edit/
    │           └── page_tsx            # → /document-types/888/edit
    ├── id-types/
    │   ├── page_tsx                    # → /id-types (NID, Passport, etc.)
    │   ├── new/
    │   │   └── page_tsx                # → /id-types/new
    │   └── [typeId]/
    │       ├── page_tsx                # → /id-types/999
    │       └── edit/
    │           └── page_tsx            # → /id-types/999/edit
    ├── countries/
    │   ├── page_tsx                    # → /countries
    │   ├── new/
    │   │   └── page_tsx                # → /countries/new
    │   └── [countryId]/
    │       ├── page_tsx                # → /countries/111
    │       └── edit/
    │           └── page_tsx            # → /countries/111/edit
    └── currencies/
        ├── page_tsx                    # → /currencies
        ├── new/
        │   └── page_tsx                # → /currencies/new
        └── [currencyId]/
            ├── page_tsx                # → /currencies/222
            └── edit/
                └── page_tsx            # → /currencies/222/edit
    │
```

---

## Customer Portal Structure

### Overview

The **Customer Portal** (`(customer)` route group) provides self-service capabilities for tenants and owners to manage their own data, view bills, make payments, and book community facilities.

### Customer Types

| Customer Type | Access To | Authentication |
|---------------|-----------|----------------|
| **Tenant** | Current flat, bills, payments, bookings | Email/Phone + OTP |
| **Owner** | Owned flats, statements, bookings | Email/Phone + OTP |
| **Prospective** | Public listings, contact forms | None (use Public portal) |

### Customer Portal Layout

```
┌────────────────────────────────────────────────────────────┐
│              CUSTOMER PORTAL LAYOUT                        │
├────────────────────────────────────────────────────────────┤
│  Header: Logo | My Flat | Bills | Bookings | Profile | ▼  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  [Customer Dashboard / Page Content]                       │
│                                                            │
│  - Welcome message with name                               │
│  - Quick actions (Pay bill, Book hall, Submit reading)     │
│  - Pending bills alert                                     │
│  - Recent activity timeline                                │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  Footer: Help | Contact Us | Terms | Privacy               │
└────────────────────────────────────────────────────────────┘
```

### Customer Portal Routes Explained

#### 1. Authentication Routes
```
/customer/login          → Customer login page
/customer/register       → New customer registration
/customer/forgot-password → Password reset request
/customer/reset-password → Reset password with token
/customer/verify-email   → Email verification after registration
```

**Features:**
- Login with Email/Phone + OTP or Password
- Role detection (Tenant vs Owner)
- Session management
- Remember me option

#### 2. Dashboard
```
/customer/dashboard      → Customer home base
```

**Shows:**
- User greeting
- Quick stats (pending bills, upcoming bookings)
- Quick actions
- Recent notifications
- Account status

#### 3. Profile Management
```
/customer/profile        → View and edit profile
/customer/profile/edit   → Update personal info
/customer/profile/password → Change password
/customer/profile/kyc    → View KYC documents
/customer/profile/kyc/upload → Upload KYC docs
```

**Profile Data:**
- Name, contact info
- Address details
- KYC documents (NID, passport, photo)
- Bank details for payments
- Emergency contact

#### 4. My Flat
```
/customer/my-flat               → Overview of current flat
/customer/my-flat/details       → Detailed flat information
/customer/my-flat/meter-readings → Submit utility readings
/customer/my-flat/documents     → Flat-related documents
```

**For Tenants:**
- Current flat details
- Lease information
- Rent amount & due date
- Service charge details
- Meter reading submission

**For Owners:**
- List of owned flats
- Flat details for each
- Current tenant info
- Service charge configuration
- Monthly statements

#### 5. My Bills
```
/customer/my-bills                    → All bills list
/customer/my-bills/service-charge     → Service charge bills
/customer/my-bills/rent               → Rent bills
/customer/my-bills/parking            → Parking bills
/customer/my-bills/overdue            → Overdue bills
/customer/my-bills/[id]               → Bill details
/customer/my-bills/[id]/view          → View/download PDF
/customer/my-bills/[id]/pay           → Pay bill online
```

**Bill Features:**
- Filter by type, status, date
- View bill details
- Download PDF invoice
- Pay online (payment gateway)
- View payment history per bill
- Set up auto-pay (optional)

#### 6. My Payments
```
/customer/my-payments              → Payment history
/customer/my-payments/[id]         → Payment details
/customer/my-payments/[id]/receipt → Download receipt
/customer/my-payments/make-payment → Make ad-hoc payment
```

**Payment Features:**
- Complete payment history
- Download receipts
- Filter by date, amount, type
- Make advance payments
- View pending payments

#### 7. Bookings (Community Hall & Parking)
```
/customer/bookings                          → All my bookings
/customer/bookings/community-hall           → Community hall bookings
/customer/bookings/community-hall/calendar  → View availability calendar
/customer/bookings/community-hall/availability → Check available slots
/customer/bookings/community-hall/new       → Create new booking
/customer/bookings/community-hall/[id]      → Booking details
/customer/bookings/community-hall/[id]/cancel → Cancel booking
/customer/bookings/community-hall/[id]/payment → Pay for booking
/customer/bookings/community-hall/history   → Past bookings
/customer/bookings/visitor-parking          → Visitor parking booking
/customer/bookings/visitor-parking/new     → Book visitor parking
```

**Booking Workflow:**
```
1. Check Availability (Calendar view)
   ↓
2. Select Date & Time Slot
   ↓
3. Enter Details (Purpose, Attendees, Facilities needed)
   ↓
4. Calculate Charges
   ↓
5. Confirm & Pay
   ↓
6. Receive Booking Confirmation
```

**Booking Features:**
- Real-time availability calendar
- Slot selection (date/time)
- Facility add-ons (AC, projector, sound system)
- Automatic charge calculation
- Online payment
- Booking cancellation (with refund rules)
- Booking history
- Reminder notifications

#### 8. Complaints
```
/customer/complaints          → My complaints list
/customer/complaints/new      → Lodge new complaint
/customer/complaints/[id]     → Complaint details
/customer/complaints/[id]/status → Track status
```

**Complaint Features:**
- Lodge complaints online
- Category selection (electrical, plumbing, etc.)
- Upload photos
- Track complaint status
- View complaint history
- Chat with maintenance team

#### 9. Notices
```
/customer/notices            → Building notices & announcements
```

**Notice Types:**
- General announcements
- Maintenance schedules
- Payment reminders
- Emergency alerts
- AGM notices

#### 10. Statements
```
/customer/statements         → Account statements
```

**Statement Features:**
- Monthly account statement
- Transaction history
- Outstanding balance
- Download PDF

#### 11. Help & Support
```
/customer/help              → FAQ and support
```

**Help Features:**
- Frequently asked questions
- How-to guides
- Contact support
- Report issue

### Customer Portal Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      CUSTOMER AUTH FLOW                         │
└─────────────────────────────────────────────────────────────────┘

1. Customer visits /customer/dashboard
         │
         ▼
2. Check Authentication Status
         │
         ├── NOT LOGGED IN → Redirect to /customer/login
         │                         │
         │                         ▼
         │                 3. Enter Email/Phone
         │                         │
         │                         ▼
         │                 4. Send OTP
         │                         │
         │                         ▼
         │                 5. Verify OTP
         │                         │
         │                         ├── SUCCESS → Create session
         │                         │              │
         │                         │              ▼
         │                         │         6. Redirect to dashboard
         │                         │
         │                         └── FAILED → Show error, retry
         │
         └── LOGGED IN → Check role (Tenant/Owner)
                           │
                           ├── TENANT → Show tenant dashboard
                           │            (current flat, bills, bookings)
                           │
                           └── OWNER → Show owner dashboard
                                        (owned flats, statements)
```

### Protected Routes in Customer Portal

All routes under `(customer)` are **protected** and require authentication:

| Route | Protection | Redirect If Not Auth |
|-------|-----------|---------------------|
| `/customer/*` | Auth Required | `/customer/login` |
| `/customer/bookings/*` | Auth + Tenant/Owner check | `/customer/login` |
| `/customer/my-bills/*` | Auth Required | `/customer/login` |
| `/customer/my-payments/*` | Auth Required | `/customer/login` |
| `/customer/my-flat/*` | Auth Required | `/customer/login` |

### Access Control by Role

| Feature | Tenant | Owner |
|---------|--------|-------|
| View current flat | ✅ | ❌ |
| View owned flats | ❌ | ✅ |
| View rent bills | ✅ | ❌ |
| View service charge bills | ✅ | ✅ |
| Book community hall | ✅ | ✅ |
| Book visitor parking | ✅ | ✅ |
| Submit meter readings | ✅ | ❌ |
| View statements | Limited | Full |
| Lodge complaints | ✅ | ✅ |

### Customer Portal - Key Workflows

#### 1. Community Hall Booking (Customer)

```
Login → /customer/bookings/community-hall
    ↓
View Availability Calendar
    ↓
Select Date → View Available Slots
    ↓
Select Time Slot (e.g., 6 PM - 10 PM)
    ↓
Enter Details:
    - Purpose (Birthday, Meeting, etc.)
    - Number of attendees
    - Facilities needed (AC, Projector, etc.)
    ↓
System Calculates Total Charges
    ↓
Review & Confirm Booking
    ↓
Make Payment (Online)
    ↓
Booking Confirmed → Email/SMS Confirmation
    ↓
Add to Calendar, Download Receipt
```

#### 2. View & Pay Bills (Customer)

```
Login → /customer/my-bills
    ↓
Filter by Type (Service Charge / Rent / Parking)
    ↓
Click on Bill
    ↓
View Bill Details:
    - Bill amount
    - Due date
    - Breakup details
    ↓
Options:
    - View PDF
    - Download Invoice
    - Pay Now
    ↓
Click "Pay Now"
    ↓
Select Payment Method (Card, Mobile Banking)
    ↓
Complete Payment
    ↓
Payment Successful → Download Receipt
```

#### 3. Submit Meter Reading (Tenant)

```
Login → /customer/my-flat/meter-readings
    ↓
Current Month Shown
    ↓
Enter Readings:
    - Electric meter
    - Water meter
    - Gas meter (if applicable)
    ↓
Upload Photo (optional but recommended)
    ↓
Submit
    ↓
Reading Recorded → Will be verified by admin
```

#### 4. Lodge Complaint (Customer)

```
Login → /customer/complaints/new
    ↓
Enter Details:
    - Category (Electrical, Plumbing, Civil)
    - Subject
    - Description
    - Priority
    - Upload Photos
    ↓
Submit
    ↓
Complaint Registered → Ticket Number Generated
    ↓
Track Status at /customer/complaints/[id]
```

---

## Module Descriptions

### 🏢 Buildings Management

**Purpose**: Central management of all properties/buildings

**Key Features**:
- Building information (name, address, location)
- Building facilities (lift, generator, water, etc.)
- Building documents (permits, certificates)
- Associated flats, owners, parking

**Data Points**:
```
Building
├── id, name, code
├── address, location, geo-coordinates
├── total_floors, total_flats
├── facilities (lift, parking, gym, etc)
├── contact_person, phone
└── documents
```

### 👥 Owners Management

**Purpose**: Manage all property owners across buildings

**Key Features**:
- Owner profile & KYC
- Ownership details (flats owned)
- Owner statements (bills, payments)
- Document management (deed, papers)

**Data Points**:
```
Owner
├── id, name, code
├── contact (phone, email, address)
├── kyc_documents (nid, passport, photo)
├── bank_details
├── flats_owned (relation)
└── documents
```

### 🏠 Flats/Units Management

**Purpose**: Individual unit management with owner & tenant mapping

**Key Features**:
- Flat details (size, floor, type)
- Current owner assignment
- Current tenant assignment
- Service charge configuration
- Rent configuration
- Meter readings (utilities)

**Data Points**:
```
Flat
├── id, flat_number, building_id
├── floor, size_sqft, type (1BHK, 2BHK, etc)
├── owner_id (current owner)
├── tenant_id (current tenant)
├── service_charge_amount
├── rent_amount
├── meter_readings (electric, water, gas)
└── status (occupied, vacant, owned)
```

### 👨‍👩‍👧‍👦 Tenants Management

**Purpose**: Complete tenant lifecycle management

**Key Features**:
- Tenant profile & KYC
- Lease agreement management
- Lease renewal & termination
- Tenant history (previous flats)
- Bills & payments tracking

**Data Points**:
```
Tenant
├── id, name, contact
├── kyc_documents
├── current_flat_id
├── lease_details
│   ├── start_date, end_date
│   ├── monthly_rent
│   ├── security_deposit
│   └── agreement_document
├── emergency_contact
└── history (previous leases)
```

### 💰 Service Charges

**Purpose**: Monthly service charge billing & collection

**Key Features**:
- Flat-wise service charge configuration
- Automatic monthly bill generation
- Service charge categories:
  - Security
  - Cleaning
  - Lift maintenance
  - Common area electricity
  - Water bill
  - Generator maintenance
  - etc.
- Separate payment tracking from rent

**Data Points**:
```
ServiceCharge
├── id, flat_id, month, year
├── breakups:
│   ├── security_charge
│   ├── cleaning_charge
│   ├── lift_maintenance
│   ├── electricity_common
│   ├── water_charge
│   └── other_charges
├── total_amount
├── due_date
├── payment_status (pending/paid/overdue)
└── payment_id
```

### 💵 Rent Management

**Purpose**: Monthly rent billing & collection (separate from service charge)

**Key Features**:
- Flat-wise rent configuration
- Automatic monthly rent generation
- Rent adjustment (increase/decrease)
- Late fee calculation
- Payment tracking

**Data Points**:
```
Rent
├── id, flat_id, month, year
├── base_rent
├── adjustments
├── late_fee
├── total_amount
├── due_date
├── payment_status
└── payment_id
```

### 🅿️ Parking Management

**Purpose**: Complete parking slot management

**Key Features**:
- Parking slot creation per building
- Ownership (slots owned by flat owners)
- Rental (rent out slots to tenants/others)
- Visitor parking
- Parking charges

**Data Points**:
```
ParkingSlot
├── id, building_id, slot_number
├── type (covered/open, two_wheeler/four_wheeler)
├── allocation_type (owned/rented/visitor/common)
├── assigned_to (flat_id or tenant_id)
├── monthly_charge (if rented)
└── status
```

### 🏛️ Community Hall

**Purpose**: Hall booking & reservation system

**Key Features**:
- Calendar view with availability
- Booking management (create, cancel, modify)
- Time-slot management
- Pricing per hour/per day
- Payment tracking
- Facility management

**Data Points**:
```
CommunityHallBooking
├── id, booking_number
├── flat_id/tenant_id (who booked)
├── start_datetime, end_datetime
├── purpose, attendees_count
├── charges
├── payment_status
├── booking_status (confirmed/cancelled/completed)
└── facilities_used
```

### 🧾 Bills & Invoices

**Purpose**: Unified billing system

**Key Features**:
- Auto-generate monthly bills
- Separate bills for service charge & rent
- Parking bills
- Community hall bills
- Email/SMS bills
- Print PDF invoices

**Bill Types**:
- Service Charge Bill
- Rent Bill
- Parking Bill
- Community Hall Booking Bill
- Miscellaneous Bill

### 💳 Payments & Collections

**Purpose**: All money inflow tracking

**Key Features**:
- Payment collection (cash, bank, mobile)
- Receipt generation
- Payment allocation (which bill)
- Dues tracking
- Payment reminders

**Payment Methods**:
- Cash
- Bank Transfer
- Cheque
- Mobile Banking (bKash, Nagad, etc.)
- Card

### 🔧 Maintenance

**Purpose**: Building maintenance & complaints

**Key Features**:
- Complaint registration
- Work order generation
- Vendor assignment
- Status tracking
- Material usage
- Completion tracking

### 📢 Communication

**Purpose**: Send notices & announcements

**Key Features**:
- Create notices (AGM, maintenance, etc.)
- Send to all tenants or specific building
- Bulk SMS
- Bulk Email
- Notice board

---

## Data Models Overview

### Core Entity Relationships

```
Building (1) ──────── (*) Flats
    │                     │
    │                     ├── (1) Owner
    │                     └── (1) Tenant
    │
    ├── (1) ──────── (*) ParkingSlots
    └── (1) ──────── (1) CommunityHall

Owner ──── (*) ──── Flats

Tenant ──── (1) ──── Flat (current lease)
         └─── (*) ──── Leases (history)

Flat ──── (*) ──── ServiceCharges (monthly)
       └─── (*) ──── Rents (monthly)
```

---

## Key Workflows

### 1. Service Charge Generation (Monthly)

```
Settings → Service Charge Rates
    ↓
Navigate to Service Charges → Generate
    ↓
Select Building & Month
    ↓
System generates bills for all flats
    ↓
Review & Confirm
    ↓
Bills created → Send to tenants
    ↓
Payments received against bills
```

### 2. Rent Generation (Monthly)

```
Navigate to Rent → Generate
    ↓
Select Building & Month
    ↓
System fetches rent amount from each flat
    ↓
Review & Adjust if needed
    ↓
Generate Bills
    ↓
Send to tenants/owners
```

### 3. Tenant Onboarding

```
Create Tenant Profile → KYC Documents
    ↓
Assign to Flat
    ↓
Create Lease Agreement
    ↓
Set Rent Amount & Start Date
    ↓
Security Deposit Received
    ↓
Tenant Active → Bills start generating
```

### 4. Community Hall Booking

```
Check Availability (Calendar)
    ↓
Create Booking Request
    ↓
Select Date, Time, Purpose
    ↓
Calculate Charges
    ↓
Confirm Booking & Pay
    ↓
Generate Receipt
```

---

## Implementation Priority

### Phase 1: Core Foundation (Week 1-4)

| Priority | Module | Why |
|----------|--------|-----|
| 1 | Dashboard | Central overview |
| 2 | Settings | Configuration base |
| 3 | Users & Roles | Access control |
| 4 | Buildings | Everything depends on this |
| 5 | Owners | Core entity |

### Phase 2: Property Management (Week 5-8)

| Priority | Module | Why |
|----------|--------|-----|
| 6 | Flats | Core property unit |
| 7 | Tenants | Occupancy management |
| 8 | Parking | Important amenity |

### Phase 3: Financial Operations (Week 9-12)

| Priority | Module | Why |
|----------|--------|-----|
| 9 | Service Charges | Major revenue |
| 10 | Rent Collection | Major revenue |
| 11 | Bills & Invoices | Billing system |
| 12 | Payments | Money tracking |

### Phase 4: Operations (Week 13-16)

| Priority | Module | Why |
|----------|--------|-----|
| 13 | Community Hall | Booking system |
| 14 | Maintenance | Operations |
| 15 | Communications | Notifications |

### Phase 5: Business Operations (Week 17-20)

| Priority | Module | Why |
|----------|--------|-----|
| 16 | Accounts | Financial tracking |
| 17 | Inventory | Stock management |
| 18 | HRM | Workforce |
| 19 | Attendance | Time tracking |
| 20 | Payroll | Salary processing |

### Phase 6: Advanced Features (Week 21+)

| Priority | Module | Why |
|----------|--------|-----|
| 21 | Expense | Expense tracking |
| 22 | Income | Income sources |
| 23 | Reports | All reports |
| 24 | Orders | If applicable |

---

## Additional Recommended Features

Based on your Real Estate ERP, I recommend adding:

### 1. Documents Module
```
/documents/
├── leases/
├── owner-papers/
├── agreements/
└── certificates/
```
Store all documents centrally with version control.

### 2. Meter Readings Module
```
/meters/
├── electric/
├── water/
└── gas/
```
Track utility consumption per flat for billing.

### 3. Notices Module (inside Communications)
```
/communications/notices/
├── general/
├── agm/
├── emergency/
└── maintenance/
```
Send notices to all residents.

### 4. Visitor Management
```
/visitors/
├── gate-log/
├── pre-approval/
└── regular-visitors/
```
Track visitors entering buildings.

### 5. Assets & Equipment
```
/assets/
├── lift/
├── generator/
├── pumps/
└── security-equipment/
```
Track building assets, maintenance schedules.

### 6. Utility Management
```
/utilities/
├── electricity/
├── water/
├── gas/
└── internet/
```
Manage utility connections per flat.

---

## Database Considerations

### Key Tables (Simplified)

```sql
-- Core
buildings, owners, flats, tenants, leases

-- Financial
service_charges, rents, bills, payments, receipts

-- Amenities
parking_slots, parking_allocations, community_hall_bookings

-- Operations
maintenance_requests, notices, documents

-- HR & Payroll
employees, departments, attendance, payroll_runs

-- Accounts
ledgers, journals, vouchers, bank_accounts

-- Inventory
items, stock, suppliers, purchase_orders

-- Admin
users, roles, permissions, audit_logs
```

---

## Quick Tips for Implementation

1. **Start with Settings First** - Configure organization, financial year, etc.
2. **Master Data Management** - Create buildings, owners, flats structure
3. **Then Operations** - Add tenants, generate bills
4. **Finally Reports** - Once data exists

2. **Use Sub-layouts for Complex Modules**:
   ```
   /buildings/
   ├── layout.tsx        # Buildings layout
   ├── page.tsx          # List
   └── [id]/
       └── layout.tsx    # Individual building layout
   ```

3. **Common Components to Build First**:
   - Data tables with filters
   - Forms (create/edit)
   - PDF generation (bills, receipts)
   - Date range pickers
   - Currency formatters

4. **Authentication**:
   - Protect entire `(erp)` route group
   - Role-based access for modules
   - Audit log for all actions

---

## API Routes Structure

Next.js App Router uses **Route Handlers** (`route.ts` files) to create API endpoints. Here's the recommended API structure:

```
app/
├── api/                                          # 🌐 API Routes
│   ├── auth/                                     # Authentication endpoints
│   │   ├── login/
│   │   │   └── route.ts                         # POST /api/auth/login
│   │   ├── logout/
│   │   │   └── route.ts                         # POST /api/auth/logout
│   │   ├── refresh/
│   │   │   └── route.ts                         # POST /api/auth/refresh
│   │   ├── verify-otp/
│   │   │   └── route.ts                         # POST /api/auth/verify-otp
│   │   └── send-otp/
│   │       └── route.ts                         # POST /api/auth/send-otp
│   │
│   ├── public/                                   # Public API (no auth)
│   │   ├── buildings/
│   │   │   ├── route.ts                         # GET /api/public/buildings
│   │   │   └── [buildingId]/
│   │   │       └── route.ts                     # GET /api/public/buildings/123
│   │   ├── contact/
│   │   │   └── route.ts                         # POST /api/public/contact
│   │   └── availability/
│   │       └── community-hall/
│   │           └── route.ts                     # GET /api/public/availability/community-hall
│   │
│   ├── customer/                                 # Customer API (customer auth)
│   │   ├── profile/
│   │   │   ├── route.ts                         # GET/PUT /api/customer/profile
│   │   │   ├── kyc/
│   │   │   │   └── route.ts                     # POST /api/customer/profile/kyc
│   │   │   └── password/
│   │   │       └── route.ts                     # PUT /api/customer/profile/password
│   │   ├── my-flat/
│   │   │   ├── route.ts                         # GET /api/customer/my-flat
│   │   │   ├── meter-readings/
│   │   │   │   └── route.ts                     # POST /api/customer/my-flat/meter-readings
│   │   │   └── documents/
│   │   │       └── route.ts                     # GET /api/customer/my-flat/documents
│   │   ├── bills/
│   │   │   ├── route.ts                         # GET /api/customer/bills
│   │   │   ├── [billId]/
│   │   │   │   └── route.ts                     # GET /api/customer/bills/123
│   │   │   └── pay/
│   │   │       └── route.ts                     # POST /api/customer/bills/pay
│   │   ├── payments/
│   │   │   ├── route.ts                         # GET /api/customer/payments
│   │   │   └── [paymentId]/
│   │   │       └── route.ts                     # GET /api/customer/payments/456
│   │   ├── bookings/
│   │   │   ├── community-hall/
│   │   │   │   ├── route.ts                     # GET/POST /api/customer/bookings/community-hall
│   │   │   │   ├── [bookingId]/
│   │   │   │   │   ├── route.ts                 # GET/PUT/DELETE /api/customer/bookings/community-hall/789
│   │   │   │   │   ├── cancel/
│   │   │   │   │   │   └── route.ts             # POST /api/customer/bookings/community-hall/789/cancel
│   │   │   │   │   └── payment/
│   │   │   │   │       └── route.ts             # POST /api/customer/bookings/community-hall/789/payment
│   │   │   │   ├── availability/
│   │   │   │   │   └── route.ts                 # GET /api/customer/bookings/community-hall/availability
│   │   │   │   └── calendar/
│   │   │   │       └── route.ts                 # GET /api/customer/bookings/community-hall/calendar
│   │   │   └── visitor-parking/
│   │   │       └── route.ts                     # GET/POST /api/customer/bookings/visitor-parking
│   │   ├── complaints/
│   │   │   ├── route.ts                         # GET/POST /api/customer/complaints
│   │   │   └── [complaintId]/
│   │   │       └── route.ts                     # GET /api/customer/complaints/123
│   │   ├── notices/
│   │   │   └── route.ts                         # GET /api/customer/notices
│   │   └── statements/
│   │       └── route.ts                         # GET /api/customer/statements
│   │
│   ├── admin/                                    # Admin API (admin auth)
│   │   ├── dashboard/
│   │   │   └── route.ts                         # GET /api/admin/dashboard
│   │   ├── buildings/
│   │   │   ├── route.ts                         # GET/POST /api/admin/buildings
│   │   │   ├── [buildingId]/
│   │   │   │   └── route.ts                     # GET/PUT/DELETE /api/admin/buildings/123
│   │   │   └── bulk-import/
│   │   │       └── route.ts                     # POST /api/admin/buildings/bulk-import
│   │   ├── owners/
│   │   │   ├── route.ts                         # GET/POST /api/admin/owners
│   │   │   ├── [ownerId]/
│   │   │   │   └── route.ts                     # GET/PUT/DELETE /api/admin/owners/456
│   │   │   └── statements/
│   │   │       └── route.ts                     # GET /api/admin/owners/456/statements
│   │   ├── flats/
│   │   │   ├── route.ts                         # GET/POST /api/admin/flats
│   │   │   ├── [flatId]/
│   │   │   │   └── route.ts                     # GET/PUT/DELETE /api/admin/flats/789
│   │   │   ├── service-charge/
│   │   │   │   └── route.ts                     # PUT /api/admin/flats/789/service-charge
│   │   │   └── rent/
│   │   │       └── route.ts                     # PUT /api/admin/flats/789/rent
│   │   ├── tenants/
│   │   │   ├── route.ts                         # GET/POST /api/admin/tenants
│   │   │   ├── [tenantId]/
│   │   │   │   └── route.ts                     # GET/PUT/DELETE /api/admin/tenants/101
│   │   │   └── lease/
│   │   │       └── route.ts                     # POST /api/admin/tenants/101/lease
│   │   ├── service-charges/
│   │   │   ├── route.ts                         # GET/POST /api/admin/service-charges
│   │   │   ├── generate/
│   │   │   │   └── route.ts                     # POST /api/admin/service-charges/generate
│   │   │   ├── bulk-generate/
│   │   │   │   └── route.ts                     # POST /api/admin/service-charges/bulk-generate
│   │   │   └── [chargeId]/
│   │   │       └── route.ts                     # GET/PUT/DELETE /api/admin/service-charges/202
│   │   ├── rent/
│   │   │   ├── route.ts                         # GET/POST /api/admin/rent
│   │   │   ├── generate/
│   │   │   │   └── route.ts                     # POST /api/admin/rent/generate
│   │   │   ├── bulk-generate/
│   │   │   │   └── route.ts                     # POST /api/admin/rent/bulk-generate
│   │   │   └── [rentId]/
│   │   │       └── route.ts                     # GET/PUT/DELETE /api/admin/rent/303
│   │   ├── bills/
│   │   │   ├── route.ts                         # GET /api/admin/bills
│   │   │   ├── generate/
│   │   │   │   └── route.ts                     # POST /api/admin/bills/generate
│   │   │   ├── send/
│   │   │   │   └── route.ts                     # POST /api/admin/bills/send
│   │   │   └── [billId]/
│   │   │       └── route.ts                     # GET/PUT/DELETE /api/admin/bills/404
│   │   ├── payments/
│   │   │   ├── route.ts                         # GET/POST /api/admin/payments
│   │   │   ├── [paymentId]/
│   │   │   │   └── route.ts                     # GET/PUT /api/admin/payments/505
│   │   │   └── receipt/
│   │   │       └── route.ts                     # GET /api/admin/payments/505/receipt
│   │   ├── parking/
│   │   │   ├── slots/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/parking/slots
│   │   │   │   └── [slotId]/
│   │   │   │       └── route.ts                 # GET/PUT/DELETE /api/admin/parking/slots/606
│   │   │   └── allocations/
│   │   │       └── route.ts                     # GET/POST /api/admin/parking/allocations
│   │   ├── community-hall/
│   │   │   ├── bookings/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/community-hall/bookings
│   │   │   │   ├── [bookingId]/
│   │   │   │   │   ├── route.ts                 # GET/PUT/DELETE /api/admin/community-hall/bookings/707
│   │   │   │   │   ├── approve/
│   │   │   │   │   │   └── route.ts             # POST /api/admin/community-hall/bookings/707/approve
│   │   │   │   │   └── reject/
│   │   │   │   │       └── route.ts             # POST /api/admin/community-hall/bookings/707/reject
│   │   │   │   └── calendar/
│   │   │   │       └── route.ts                 # GET /api/admin/community-hall/bookings/calendar
│   │   │   ├── pricing/
│   │   │   │   └── route.ts                     # GET/PUT /api/admin/community-hall/pricing
│   │   │   └── facilities/
│   │   │       └── route.ts                     # GET/POST /api/admin/community-hall/facilities
│   │   ├── maintenance/
│   │   │   ├── requests/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/maintenance/requests
│   │   │   │   └── [requestId]/
│   │   │   │       ├── route.ts                 # GET/PUT /api/admin/maintenance/requests/808
│   │   │   │       ├── assign/
│   │   │   │       │   └── route.ts             # POST /api/admin/maintenance/requests/808/assign
│   │   │   │       ├── update/
│   │   │   │       │   └── route.ts             # POST /api/admin/maintenance/requests/808/update
│   │   │   │       └── complete/
│   │   │   │           └── route.ts             # POST /api/admin/maintenance/requests/808/complete
│   │   │   └── vendors/
│   │   │       └── route.ts                     # GET/POST /api/admin/maintenance/vendors
│   │   ├── inventory/
│   │   │   ├── items/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/inventory/items
│   │   │   │   └── [itemId]/
│   │   │   │       └── route.ts                 # GET/PUT/DELETE /api/admin/inventory/items/909
│   │   │   ├── stock/
│   │   │   │   └── route.ts                     # GET /api/admin/inventory/stock
│   │   │   └── purchase-orders/
│   │   │       └── route.ts                     # GET/POST /api/admin/inventory/purchase-orders
│   │   ├── hrm/
│   │   │   ├── employees/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/hrm/employees
│   │   │   │   ├── [employeeId]/
│   │   │   │   │   └── route.ts                 # GET/PUT/DELETE /api/admin/hrm/employees/111
│   │   │   │   └── attendance/
│   │   │   │       └── route.ts                 # GET/POST /api/admin/hrm/employees/111/attendance
│   │   │   ├── departments/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/hrm/departments
│   │   │   ├── leave/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/hrm/leave
│   │   │   └── attendance/
│   │   │       └── route.ts                     # GET /api/admin/hrm/attendance
│   │   ├── payroll/
│   │   │   ├── run/
│   │   │   │   └── route.ts                     # POST /api/admin/payroll/run
│   │   │   ├── [payrollId]/
│   │   │   │   └── route.ts                     # GET/PUT /api/admin/payroll/222
│   │   │   ├── salary-structure/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/payroll/salary-structure
│   │   │   └── payslips/
│   │   │       └── route.ts                     # GET /api/admin/payroll/payslips
│   │   ├── accounts/
│   │   │   ├── ledgers/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/accounts/ledgers
│   │   │   │   └── [ledgerId]/
│   │   │   │       └── route.ts                 # GET/PUT /api/admin/accounts/ledgers/333
│   │   │   ├── journals/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/accounts/journals
│   │   │   ├── vouchers/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/accounts/vouchers
│   │   │   ├── trial-balance/
│   │   │   │   └── route.ts                     # GET /api/admin/accounts/trial-balance
│   │   │   ├── profit-loss/
│   │   │   │   └── route.ts                     # GET /api/admin/accounts/profit-loss
│   │   │   └── balance-sheet/
│   │   │       └── route.ts                     # GET /api/admin/accounts/balance-sheet
│   │   ├── reports/
│   │   │   ├── property/
│   │   │   │   ├── route.ts                     # GET /api/admin/reports/property
│   │   │   │   ├── occupancy/
│   │   │   │   │   └── route.ts                 # GET /api/admin/reports/property/occupancy
│   │   │   │   ├── collection/
│   │   │   │   │   └── route.ts                 # GET /api/admin/reports/property/collection
│   │   │   │   └── dues/
│   │   │   │       └── route.ts                 # GET /api/admin/reports/property/dues
│   │   │   ├── financial/
│   │   │   │   ├── route.ts                     # GET /api/admin/reports/financial
│   │   │   │   ├── cash-flow/
│   │   │   │   │   └── route.ts                 # GET /api/admin/reports/financial/cash-flow
│   │   │   │   └── income-statement/
│   │   │   │       └── route.ts                 # GET /api/admin/reports/financial/income-statement
│   │   │   └── custom/
│   │   │       └── route.ts                     # POST /api/admin/reports/custom
│   │   ├── settings/
│   │   │   ├── route.ts                         # GET/PUT /api/admin/settings
│   │   │   ├── organization/
│   │   │   │   └── route.ts                     # GET/PUT /api/admin/settings/organization
│   │   │   ├── users/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/settings/users
│   │   │   │   └── [userId]/
│   │   │   │       └── route.ts                 # GET/PUT/DELETE /api/admin/settings/users/444
│   │   │   ├── roles/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/settings/roles
│   │   │   │   └── [roleId]/
│   │   │   │       └── route.ts                 # GET/PUT/DELETE /api/admin/settings/roles/555
│   │   │   ├── permissions/
│   │   │   │   └── route.ts                     # GET /api/admin/settings/permissions
│   │   │   ├── financial-year/
│   │   │   │   └── route.ts                     # GET/POST /api/admin/settings/financial-year
│   │   │   └── backup/
│   │   │       └── route.ts                     # POST /api/admin/settings/backup
│   │   ├── communications/
│   │   │   ├── notices/
│   │   │   │   ├── route.ts                     # GET/POST /api/admin/communications/notices
│   │   │   │   ├── [noticeId]/
│   │   │   │   │   └── route.ts                 # GET/PUT/DELETE /api/admin/communications/notices/666
│   │   │   │   └── send/
│   │   │   │       └── route.ts                 # POST /api/admin/communications/notices/send
│   │   │   ├── sms/
│   │   │   │   └── route.ts                     # POST /api/admin/communications/sms
│   │   │   └── email/
│   │   │       └── route.ts                     # POST /api/admin/communications/email
│   │   └── audit-logs/
│   │       └── route.ts                         # GET /api/admin/audit-logs
│   │
│   └── webhooks/                                 # Webhook endpoints
│       ├── payment/
│       │   └── route.ts                         # POST /api/webhooks/payment
│       └── sms/
│           └── route.ts                         # POST /api/webhooks/sms
```

### API Route Handler Example

```typescript
// app/api/admin/buildings/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { buildingService } from "@/lib/services/building-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const buildings = await buildingService.getAll();
    return NextResponse.json(buildings);
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const building = await buildingService.create(body);
    return NextResponse.json(building, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

---

## Configuration CRUDs - Complete Guide

### What are Configuration CRUDs?

Configuration CRUDs (Create, Read, Update, Delete) are **master data** or **lookup tables** that control how your application behaves. These are typically:

- **Reference Data**: Lists used in dropdowns (vehicle types, countries, banks)
- **Integration Settings**: SMS providers, email providers, payment gateways
- **Classification Data**: Categories, types, classifications
- **Business Rules**: Charge types, penalty rules, discount rules

### Where to Put Configuration CRUDs?

**Modular-Based Architecture**: Configuration CRUDs are distributed across their respective modules for better organization and maintainability.

```
/console/admin/[module]/[config-crud]/
```

**Examples**:
- Vehicle types → `/console/admin/parking/vehicle-types/` (within Parking module)
- Flat types → `/console/admin/buildings/flat-types/` (within Buildings module)
- Charge types → `/console/admin/bills/charge-types/` (within Bills module)
- SMS providers → `/console/admin/settings/sms-providers/` (within Settings module)

---

## Configuration CRUD Structure Examples

### 1. Vehicle Types CRUD (Modular - Parking Module)

**Purpose**: Manage types of vehicles (for visitor parking, vehicle registry, etc.)

**Location**: `/console/admin/parking/vehicle-types/`

#### Page Routes
```
/console/admin/parking/vehicle-types/
├── page.tsx                # List all vehicle types
├── new/
│   └── page.tsx            # Create new vehicle type
└── [vehicleTypeId]/
    ├── page.tsx            # View vehicle type details
    └── edit/
        └── page.tsx        # Edit vehicle type
```

#### API Routes
```
/api/admin/parking/vehicle-types/
├── route.ts                # GET (list), POST (create)
└── [vehicleTypeId]/
    └── route.ts            # GET (view), PUT (update), DELETE (delete)
```

#### Data Model Example
```typescript
// Vehicle Type
{
  id: string;              // "vt_123"
  name: string;            // "Car", "Motorcycle", "SUV", "Truck"
  code: string;            // "CAR", "BIKE", "SUV", "TRUCK"
  description?: string;    // Optional description
  parking_slots: number;   // Slots required (1 for car, 0.5 for bike)
  monthly_charge: number;  // Monthly parking charge
  is_active: boolean;      // Enable/disable
  created_at: Date;
  updated_at: Date;
}
```

#### UI Example
```
┌─────────────────────────────────────────────────────────────┐
│  Configuration > Vehicle Types                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [+ Add New Vehicle Type]  [Search...]                      │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Code │ Name      │ Slots │ Charge │ Status │ Actions│   │
│  ├─────────────────────────────────────────────────────┤   │
│  │ CAR  │ Car       │ 1.0   │ $50    │ Active │ ⋮     │   │
│  │ BIKE │ Motorcycle│ 0.5   │ $25    │ Active │ ⋮     │   │
│  │ SUV  │ SUV       │ 1.5   │ $75    │ Active │ ⋮     │   │
│  │ TRUCK│ Truck     │ 2.0   │ $100   │ Inactive│⋮     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 2. SMS Providers CRUD

**Purpose**: Manage SMS service provider integrations (Twilio, Nexmo, etc.)

#### Page Routes
```
/console/admin/configuration/sms-providers/
├── page.tsx                # List all SMS providers
├── new/
│   └── page.tsx            # Add new SMS provider
└── [providerId]/
    ├── page.tsx            # View provider details
    ├── edit/
    │   └── page.tsx        # Edit provider configuration
    ├── test/
    │   └── page.tsx        # Send test SMS
    └── templates/
        └── page.tsx        # Manage templates for this provider
```

#### API Routes
```
/api/admin/configuration/sms-providers/
├── route.ts                # GET (list), POST (create)
└── [providerId]/
    ├── route.ts            # GET (view), PUT (update), DELETE (delete)
    ├── test/
    │   └── route.ts        # POST (send test SMS)
    └── templates/
        └── route.ts        # GET (list templates)
```

#### Data Model Example
```typescript
// SMS Provider
{
  id: string;              // "sms_123"
  name: string;            // "Twilio", "Nexmo", "MessageBird"
  provider_type: string;   // "twilio", "nexmo", "messagebird"
  api_key: string;         // Encrypted API key
  api_secret: string;      // Encrypted API secret
  sender_id: string;       // Sender ID/Number
  webhook_url?: string;    // Delivery receipt webhook
  is_default: boolean;     // Is this the default provider?
  is_active: boolean;      // Enable/disable
  priority: number;        // Fallback priority (1, 2, 3...)
  created_at: Date;
  updated_at: Date;
}

// Test SMS Request
{
  to: string;              // Phone number to send test
  message: string;         // Test message
}
```

#### UI Example
```
┌─────────────────────────────────────────────────────────────┐
│  Configuration > SMS Providers                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [+ Add New Provider]  [Search...]                           │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │Name    │ Type   │ Default│ Status│ Priority│ Actions│   │
│  ├─────────────────────────────────────────────────────┤   │
│  │Twilio  │ Twilio│ ✓ Yes │Active │   1    │ Test ⋮  │   │
│  │Nexmo   │ Nexmo │       │Active │   2    │ Test ⋮  │   │
│  │MsgBird│ MsgBird│       │Inactive│  3   │ Test ⋮  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 3. SMS Templates CRUD

**Purpose**: Manage SMS message templates with variables

#### Page Routes
```
/console/admin/configuration/sms-templates/
├── page.tsx                # List all SMS templates
├── new/
│   └── page.tsx            # Create new template
└── [templateId]/
    ├── page.tsx            # View template
    ├── edit/
    │   └── page.tsx        # Edit template
    └── preview/
        └── page.tsx        # Preview with sample data
```

#### API Routes
```
/api/admin/configuration/sms-templates/
├── route.ts                # GET (list), POST (create)
├── [templateId]/
│   └── route.ts            # GET (view), PUT (update), DELETE (delete)
└── preview/
    └── route.ts            # POST (preview with sample data)
```

#### Data Model Example
```typescript
// SMS Template
{
  id: string;              // "tpl_123"
  name: string;            // "Payment Reminder", "Welcome Message"
  code: string;            // "PAYMENT_REMINDER", "WELCOME"
  category: string;        // "billing", "general", "alert"
  content: string;         // "Hello {{name}}, your bill of {{amount}} is due on {{due_date}}"
  variables: string[];     // ["name", "amount", "due_date"]
  sms_provider_id: string; // Link to SMS provider
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// Preview Request
{
  template_id: string;
  sample_data: {
    name: "John Doe";
    amount: "$500";
    due_date: "2025-03-15";
  };
}
```

---

### 4. Payment Gateways CRUD

**Purpose**: Manage payment gateway integrations (Stripe, PayPal, etc.)

#### Page Routes
```
/console/admin/configuration/payment-gateways/
├── page.tsx                # List payment gateways
├── new/
│   └── page.tsx            # Add new gateway
└── [gatewayId]/
    ├── page.tsx            # View gateway
    ├── edit/
    │   └── page.tsx        # Edit gateway
    ├── test/
    │   └── page.tsx        # Test connection
    └── credentials/
        └── page.tsx        # Update API credentials
```

#### Data Model Example
```typescript
// Payment Gateway
{
  id: string;              // "pg_123"
  name: string;            // "Stripe", "PayPal", "bKash"
  gateway_type: string;    // "stripe", "paypal", "bkash"
  public_key: string;      // Publishable key
  secret_key: string;      // Secret key (encrypted)
  webhook_secret?: string; // Webhook signature
  supported_methods: string[]; // ["card", "bank_transfer"]
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}
```

---

## Modular Configuration CRUD Architecture

### Configuration CRUD Distribution by Module

| Module | Configuration CRUDs | URL Pattern |
|--------|-------------------|-------------|
| **Parking** | `vehicle-types`, `vehicles`, `parking-types` | `/console/admin/parking/*` |
| **Buildings** | `flat-types`, `facility-types`, `amenity-types` | `/console/admin/buildings/*` |
| **Bills** | `charge-types`, `penalty-rules`, `discount-rules` | `/console/admin/bills/*` |
| **Settings** | `sms-providers`, `email-providers`, `payment-gateways`, `categories`, `banks`, `document-types`, etc. | `/console/admin/settings/*` |
| **Maintenance** | `maintenance-types` | `/console/admin/maintenance/*` |

### Benefits of Modular Configuration CRUDs

| Benefit | Description |
|---------|-------------|
| **Self-Contained Modules** | Each module owns its configuration data |
| **Better Permissions** | Grant module access = grant config access |
| **Easier Maintenance** | All related code in one place |
| **Team Scalability** | Different teams can own different modules |
| **Logical Organization** | Configs live with the features they affect |

### Configuration CRUD Location Rules

1. **Module-Specific Configs** → Put in the module itself
   - Vehicle types → Parking module (used for parking)
   - Flat types → Buildings module (used for buildings)
   - Charge types → Bills module (used for billing)

2. **Global Configs** → Put in Settings module
   - SMS providers, Email providers (used across app)
   - Payment gateways (used across app)
   - Categories (shared across modules)
   - Reference data (banks, countries, etc.)

---

## Common Configuration CRUD Patterns

### Standard CRUD Operations

| Operation | Page Route | API Route | Description |
|-----------|-----------|-----------|-------------|
| **List** | `/console/admin/configuration/[resource]/` | `GET /api/admin/configuration/[resource]/` | Show all items with search/filter |
| **Create** | `/console/admin/configuration/[resource]/new` | `POST /api/admin/configuration/[resource]/` | Create new item |
| **View** | `/console/admin/configuration/[resource]/[id]` | `GET /api/admin/configuration/[resource]/[id]` | View single item |
| **Edit** | `/console/admin/configuration/[resource]/[id]/edit` | `PUT /api/admin/configuration/[resource]/[id]` | Update item |
| **Delete** | (Action button on list) | `DELETE /api/admin/configuration/[resource]/[id]` | Delete item |
| **Toggle** | (Action button on list) | `PATCH /api/admin/configuration/[resource]/[id]/toggle` | Enable/disable |

### Standard Data Fields

Most configuration CRUDs should have these fields:

```typescript
{
  id: string;              // Unique identifier
  name: string;            // Display name
  code: string;            // Unique code for API
  description?: string;    // Optional description
  is_active: boolean;      // Enable/disable (soft delete)
  display_order?: number;  // Sort order in dropdowns
  created_at: Date;
  updated_at: Date;
}
```

---

## Complete Configuration CRUD List

### Category: Vehicles
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Vehicle Types** | Vehicle classifications | Car, Motorcycle, SUV, Truck |
| **Vehicles** | Individual vehicles | Vehicle registration, owner mapping |

### Category: Communication
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **SMS Providers** | SMS service integrations | Twilio, Nexmo, MessageBird |
| **SMS Templates** | Reusable SMS templates | Payment reminder, Welcome message |
| **Email Providers** | Email service integrations | SendGrid, Mailgun, AWS SES |
| **Email Templates** | Reusable email templates | Invoice email, Welcome email |

### Category: Payments
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Payment Gateways** | Payment processors | Stripe, PayPal, bKash |
| **Payment Methods** | Payment method types | Card, Bank Transfer, Cash |

### Category: Classifications
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Expense Categories** | Expense classification | Rent, Utilities, Maintenance |
| **Income Categories** | Income source classification | Rent, Parking, Hall Booking |
| **Complaint Categories** | Complaint types | Electrical, Plumbing, Civil |
| **Maintenance Types** | Maintenance job types | Routine, Emergency, Preventive |

### Category: Property
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Flat Types** | Flat/Unit classifications | 1BHK, 2BHK, 3BHK, Studio |
| **Facility Types** | Facility classifications | Lift, Generator, Water Tank |
| **Amenity Types** | Amenity classifications | Gym, Pool, Garden, Play Area |
| **Parking Types** | Parking slot types | Covered, Open, Two-Wheeler |

### Category: Charges
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Charge Types** | Service charge types | Security, Cleaning, Lift Maintenance |
| **Penalty Rules** | Late payment penalties | 5% after 5 days, 10% after 15 days |
| **Discount Rules** | Early payment discounts | 2% if paid before 5th |

### Category: Reference Data
| CRUD | Purpose | Example Items |
|------|---------|---------------|
| **Banks** | Bank list | Citibank, HSBC, DBBL |
| **Document Types** | Document classifications | NID, Passport, Utility Bill |
| **ID Types** | ID proof types | National ID, Passport, Driving License |
| **Countries** | Country list | USA, UK, Bangladesh |
| **Currencies** | Currency list | USD, GBP, BDT, EUR |

---

## Implementation Tips

### 1. Reuse CRUD Components

Create a generic CRUD component that can be reused:

```typescript
// components/configuration/ConfigurationCRUD.tsx
interface ConfigurationCRUDProps {
  resource: string;
  columns: Column[];
  fields: Field[];
  apiEndpoint: string;
}

// Usage
<ConfigurationCRUD
  resource="vehicle-types"
  columns={[
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'parking_slots', label: 'Slots' },
  ]}
  fields={[
    { name: 'code', type: 'text', required: true },
    { name: 'name', type: 'text', required: true },
    { name: 'parking_slots', type: 'number', required: true },
  ]}
  apiEndpoint="/api/admin/configuration/vehicle-types"
/>
```

### 2. Use Soft Delete

Never hard delete configuration data. Use `is_active` flag:

```typescript
// Instead of DELETE
DELETE /api/admin/configuration/vehicle-types/123

// Use soft delete (toggle active)
PATCH /api/admin/configuration/vehicle-types/123/toggle
{ "is_active": false }
```

### 3. Add Audit Trail

Track who changed what:

```typescript
{
  id: string;
  name: string;
  is_active: boolean;
  created_by: string;      // User who created
  updated_by: string;      // User who last updated
  created_at: Date;
  updated_at: Date;
}
```

### 4. Use Codes Instead of Names

Use `code` field for API references, `name` for display:

```typescript
{
  code: "CAR",            // Use in API, database, code
  name: "Car"             // Use in UI
}
```

### 5. Order Matters

Add `display_order` to control dropdown order:

```typescript
[
  { code: "CAR", name: "Car", display_order: 1 },
  { code: "BIKE", name: "Motorcycle", display_order: 2 },
  { code: "SUV", name: "SUV", display_order: 3 }
]
```

---

## Summary

Configuration CRUDs are essential for managing master data in your ERP:

✅ **Location**: `/console/admin/configuration/*`
✅ **Pattern**: Standard CRUD (List, Create, View, Edit, Delete/Toggle)
✅ **API**: `/api/admin/configuration/*`
✅ **Best Practice**: Soft delete, audit trail, use codes
✅ **Common Types**: Vehicles, SMS, Email, Payments, Categories, Reference Data

---

## Summary

Your Real Estate ERP now has a **unified console architecture**:

### URL Structure Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONSOLE PREFIX ARCHITECTURE                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  PUBLIC (No Auth)                                               │
│  ├── /                          → Landing page                  │
│  ├── /about, /contact, etc.    → Marketing pages               │
│                                                                 │
│  CONSOLE (Auth Required)                                        │
│  ├── /console/login              → Unified login                │
│  │                                                                │
│  ├── /console/tenant/*          → Tenant dashboard             │
│  │   └── For residents renting flats                           │
│  │                                                                │
│  ├── /console/member/*          → Member (flat owner) dashboard│
│  │   └── For flat owners (may/may not live there)               │
│  │                                                                │
│  ├── /console/admin/*           → Admin ERP (full access)      │
│  │   └── For system administrators                               │
│  │                                                                │
│  └── /console/[module]/*         → Module-specific (staff)      │
│      ├── /console/accounts/*     → Accounts module access       │
│      ├── /console/hrm/*          → HRM module access            │
│      ├── /console/inventory/*    → Inventory module access      │
│      ├── /console/payroll/*      → Payroll module access        │
│      └── /console/reports/*      → Reports module access        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### User Roles & Access

| Role | URL Path | Access | Example Users |
|------|----------|--------|---------------|
| **Public** | `/` | No login | Visitors, prospects |
| **Tenant** | `/console/tenant/*` | Own flat data, bills, bookings | Person renting a flat |
| **Member** | `/console/member/*` | Owned flats data, statements | Flat owner(s) |
| **Admin** | `/console/admin/*` | Full ERP access | System admin, manager |
| **Staff** | `/console/[module]/*` | Assigned modules only | Accountant, HR staff |

### Key Benefits of Console Prefix

| Benefit | Description |
|---------|-------------|
| **Unified Access** | Single `/console/` prefix for all private routes |
| **Clean URLs** | Easy to understand and remember |
| **Centralized Auth** | One authentication system for all console routes |
| **Role-Based** | Easy to implement role-based access control |
| **Modular** | Direct module access for staff members |
| **Scalable** | Easy to add new modules under `/console/` |

### Protected Routes Summary

| Route Pattern | Protection | Who Can Access |
|---------------|------------|----------------|
| `/` | Public | Anyone |
| `/about`, `/contact`, etc. | Public | Anyone |
| `/console/*` | 🔐 Auth Required | All authenticated users |
| `/console/tenant/*` | 🔐 Tenant Role | Tenants only |
| `/console/member/*` | 🔐 Member Role | Flat owners only |
| `/console/admin/*` | 🔐 Admin Role | Admin users only |
| `/console/accounts/*` | 🔐 Permission Based | Staff with accounts permission |
| `/console/hrm/*` | 🔐 Permission Based | Staff with HRM permission |

### Module-Based Access (Staff)

Staff members can be granted direct access to specific modules:

```
Accountant → /console/accounts/*  (full accounts module access)
HR Manager  → /console/hrm/*       (full HRM module access)
Store Keeper → /console/inventory/* (full inventory module access)
```

This allows you to:
- Grant department-specific access without full admin rights
- Each module can have its own layout and navigation
- Staff see only what they need, nothing more

### User Type Clarification

| Term | We Use | Why |
|------|--------|-----|
| Person renting flat | **Tenant** (`/console/tenant`) | Clear, industry standard |
| Person who owns flat | **Member** (`/console/member`) | Common in housing societies, co-ops |
| System administrator | **Admin** (`/console/admin`) | Clear, unambiguous |
| Department staff | **Staff** (`/console/[module]`) | Module-based access |

### Console Portal Highlights

**Tenant Portal (`/console/tenant`):**
- Current flat information with meter reading submission
- Rent bills tracking and payment
- Service charge bills tracking and payment
- Community hall booking with availability calendar
- Visitor parking booking
- Complaints management

**Member Portal (`/console/member`):**
- List of owned flats with details
- Current tenant information for each flat
- Service charge configuration per flat
- Complete financial statements
- Community hall booking
- Property documents management

**Admin Portal (`/console/admin`):**
- Complete ERP with all modules
- Buildings, tenants, members management
- Billing and payment collection
- Accounts, HRM, inventory, payroll
- Reports and analytics
- Settings and configurations

### Terminology Decision: Why "Member"?

Instead of "owner", we use **"member"** because:

✅ **Industry Standard**: Widely used in housing societies, cooperatives, and property management
✅ **Neutral & Inclusive**: Doesn't sound possessive
✅ **Clear Distinction**: Easily differentiated from "tenant"
✅ **Professional**: Common in formal property management contexts
✅ **Scalable**: Works for single buildings to large communities

**Alternative terms considered:**
- "owner" - ❌ Too generic, can be confusing
- "proprietor" - ❌ Too formal/legal
- "property-owner" - ❌ Too long for URLs
- "unit-holder" - ❌ Not commonly used
- **"member"** - ✅ Perfect balance
- **Complaints**: Lodge and track maintenance complaints
- **Profile Management**: Update personal info and KYC documents

---

This structure should give you a solid foundation for building your Real Estate ERP with a customer-facing front-end and protected reservation system! Let me know if you need me to expand on any specific module or create detailed workflows! 🚀
