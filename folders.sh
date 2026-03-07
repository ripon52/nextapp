#!/bin/bash

# =============================================================================
# Next.js ERP - Production Folder Structure Generator
# Stack : Next.js 14+ App Router • TypeScript • Sanctum API
# Modules: HR, Inventory, Accounting, CRM, Purchase, Sales,
#          Projects, Community, Parking, Rent
# =============================================================================

set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

log()    { echo -e "${GREEN}[CREATE]${NC} $1"; }
section(){ echo -e "\n${CYAN}━━━ $1 ━━━${NC}"; }
warn()   { echo -e "${YELLOW}[SKIP]${NC} $1 already exists"; }

mkf() {
    if [ ! -f "$1" ]; then
        mkdir -p "$(dirname "$1")"
        touch "$1"
        log "$1"
    else
        warn "$1"
    fi
}

mkd() {
    if [ ! -d "$1" ]; then
        mkdir -p "$1"
        log "$1/"
    fi
}

echo -e "${BLUE}"
echo "  ███████╗██████╗ ██████╗      ███████╗████████╗██████╗ ██╗   ██╗ ██████╗████████╗██╗   ██╗██████╗ ███████╗"
echo "  ██╔════╝██╔══██╗██╔══██╗     ██╔════╝╚══██╔══╝██╔══██╗██║   ██║██╔════╝╚══██╔══╝██║   ██║██╔══██╗██╔════╝"
echo "  █████╗  ██████╔╝██████╔╝     ███████╗   ██║   ██████╔╝██║   ██║██║        ██║   ██║   ██║██████╔╝█████╗  "
echo "  ██╔══╝  ██╔══██╗██╔═══╝      ╚════██║   ██║   ██╔══██╗██║   ██║██║        ██║   ██║   ██║██╔══██╗██╔══╝  "
echo "  ███████╗██║  ██║██║          ███████║   ██║   ██║  ██║╚██████╔╝╚██████╗   ██║   ╚██████╔╝██║  ██║███████╗"
echo "  ╚══════╝╚═╝  ╚═╝╚═╝          ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝  ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚══════╝"
echo -e "${NC}"
echo "  Next.js ERP Structure Generator"
echo "  Stack  : App Router • TypeScript • Sanctum API"
echo "  Modules: HR • Inventory • Accounting • CRM • Purchase • Sales"
echo "           Projects • Community • Parking • Rent"
echo ""

# =============================================================================
section "APP ROUTER — Root"
# =============================================================================

mkf "app/layout.tsx"
mkf "app/page.tsx"
mkf "app/not-found.tsx"
mkf "app/error.tsx"
mkf "app/loading.tsx"
mkf "middleware.ts"

# =============================================================================
section "APP ROUTER — Auth Pages"
# =============================================================================

mkf "app/(auth)/login/page.tsx"
mkf "app/(auth)/forgot-password/page.tsx"
mkf "app/(auth)/reset-password/page.tsx"
mkf "app/(auth)/layout.tsx"

# =============================================================================
section "APP ROUTER — Dashboard"
# =============================================================================

mkf "app/(erp)/layout.tsx"
mkf "app/(erp)/dashboard/page.tsx"
mkf "app/(erp)/dashboard/loading.tsx"

# =============================================================================
section "APP ROUTER — HR & Payroll"
# =============================================================================

mkf "app/(erp)/hr/employees/page.tsx"
mkf "app/(erp)/hr/employees/create/page.tsx"
mkf "app/(erp)/hr/employees/[id]/page.tsx"
mkf "app/(erp)/hr/employees/[id]/edit/page.tsx"
mkf "app/(erp)/hr/departments/page.tsx"
mkf "app/(erp)/hr/designations/page.tsx"
mkf "app/(erp)/hr/attendance/page.tsx"
mkf "app/(erp)/hr/leave/page.tsx"
mkf "app/(erp)/hr/leave/[id]/page.tsx"
mkf "app/(erp)/hr/payroll/page.tsx"
mkf "app/(erp)/hr/payroll/generate/page.tsx"
mkf "app/(erp)/hr/payroll/[id]/page.tsx"

# =============================================================================
section "APP ROUTER — Accounting"
# =============================================================================

mkf "app/(erp)/accounting/chart-of-accounts/page.tsx"
mkf "app/(erp)/accounting/journal-entries/page.tsx"
mkf "app/(erp)/accounting/journal-entries/create/page.tsx"
mkf "app/(erp)/accounting/journal-entries/[id]/page.tsx"
mkf "app/(erp)/accounting/ledger/page.tsx"
mkf "app/(erp)/accounting/transactions/page.tsx"
mkf "app/(erp)/accounting/balance-sheet/page.tsx"
mkf "app/(erp)/accounting/profit-loss/page.tsx"
mkf "app/(erp)/accounting/trial-balance/page.tsx"

# =============================================================================
section "APP ROUTER — Inventory"
# =============================================================================

mkf "app/(erp)/inventory/products/page.tsx"
mkf "app/(erp)/inventory/products/create/page.tsx"
mkf "app/(erp)/inventory/products/[id]/page.tsx"
mkf "app/(erp)/inventory/products/[id]/edit/page.tsx"
mkf "app/(erp)/inventory/categories/page.tsx"
mkf "app/(erp)/inventory/warehouses/page.tsx"
mkf "app/(erp)/inventory/stock-movements/page.tsx"
mkf "app/(erp)/inventory/adjustments/page.tsx"
mkf "app/(erp)/inventory/adjustments/create/page.tsx"

# =============================================================================
section "APP ROUTER — Purchase"
# =============================================================================

mkf "app/(erp)/purchase/vendors/page.tsx"
mkf "app/(erp)/purchase/vendors/create/page.tsx"
mkf "app/(erp)/purchase/vendors/[id]/page.tsx"
mkf "app/(erp)/purchase/vendors/[id]/edit/page.tsx"
mkf "app/(erp)/purchase/orders/page.tsx"
mkf "app/(erp)/purchase/orders/create/page.tsx"
mkf "app/(erp)/purchase/orders/[id]/page.tsx"
mkf "app/(erp)/purchase/bills/page.tsx"
mkf "app/(erp)/purchase/bills/[id]/page.tsx"
mkf "app/(erp)/purchase/payments/page.tsx"

# =============================================================================
section "APP ROUTER — Sales"
# =============================================================================

mkf "app/(erp)/sales/customers/page.tsx"
mkf "app/(erp)/sales/customers/create/page.tsx"
mkf "app/(erp)/sales/customers/[id]/page.tsx"
mkf "app/(erp)/sales/customers/[id]/edit/page.tsx"
mkf "app/(erp)/sales/orders/page.tsx"
mkf "app/(erp)/sales/orders/create/page.tsx"
mkf "app/(erp)/sales/orders/[id]/page.tsx"
mkf "app/(erp)/sales/invoices/page.tsx"
mkf "app/(erp)/sales/invoices/create/page.tsx"
mkf "app/(erp)/sales/invoices/[id]/page.tsx"
mkf "app/(erp)/sales/payments/page.tsx"

# =============================================================================
section "APP ROUTER — CRM"
# =============================================================================

mkf "app/(erp)/crm/leads/page.tsx"
mkf "app/(erp)/crm/leads/create/page.tsx"
mkf "app/(erp)/crm/leads/[id]/page.tsx"
mkf "app/(erp)/crm/contacts/page.tsx"
mkf "app/(erp)/crm/contacts/[id]/page.tsx"
mkf "app/(erp)/crm/pipelines/page.tsx"
mkf "app/(erp)/crm/activities/page.tsx"

# =============================================================================
section "APP ROUTER — Projects"
# =============================================================================

mkf "app/(erp)/projects/page.tsx"
mkf "app/(erp)/projects/create/page.tsx"
mkf "app/(erp)/projects/[id]/page.tsx"
mkf "app/(erp)/projects/[id]/edit/page.tsx"
mkf "app/(erp)/projects/[id]/tasks/page.tsx"
mkf "app/(erp)/projects/[id]/tasks/create/page.tsx"
mkf "app/(erp)/projects/[id]/milestones/page.tsx"
mkf "app/(erp)/projects/[id]/members/page.tsx"

# =============================================================================
section "APP ROUTER — Community Module"
# =============================================================================

mkf "app/(erp)/community/members/page.tsx"
mkf "app/(erp)/community/members/create/page.tsx"
mkf "app/(erp)/community/members/[id]/page.tsx"
mkf "app/(erp)/community/members/[id]/edit/page.tsx"
mkf "app/(erp)/community/announcements/page.tsx"
mkf "app/(erp)/community/announcements/create/page.tsx"
mkf "app/(erp)/community/announcements/[id]/page.tsx"
mkf "app/(erp)/community/events/page.tsx"
mkf "app/(erp)/community/events/create/page.tsx"
mkf "app/(erp)/community/events/[id]/page.tsx"
mkf "app/(erp)/community/notices/page.tsx"
mkf "app/(erp)/community/complaints/page.tsx"
mkf "app/(erp)/community/complaints/[id]/page.tsx"

# =============================================================================
section "APP ROUTER — Parking Module"
# =============================================================================

mkf "app/(erp)/parking/slots/page.tsx"
mkf "app/(erp)/parking/slots/create/page.tsx"
mkf "app/(erp)/parking/slots/[id]/page.tsx"
mkf "app/(erp)/parking/bookings/page.tsx"
mkf "app/(erp)/parking/bookings/create/page.tsx"
mkf "app/(erp)/parking/bookings/[id]/page.tsx"
mkf "app/(erp)/parking/vehicles/page.tsx"
mkf "app/(erp)/parking/vehicles/[id]/page.tsx"
mkf "app/(erp)/parking/rates/page.tsx"
mkf "app/(erp)/parking/payments/page.tsx"
mkf "app/(erp)/parking/reports/page.tsx"

# =============================================================================
section "APP ROUTER — Rent Module"
# =============================================================================

mkf "app/(erp)/rent/properties/page.tsx"
mkf "app/(erp)/rent/properties/create/page.tsx"
mkf "app/(erp)/rent/properties/[id]/page.tsx"
mkf "app/(erp)/rent/properties/[id]/edit/page.tsx"
mkf "app/(erp)/rent/units/page.tsx"
mkf "app/(erp)/rent/units/create/page.tsx"
mkf "app/(erp)/rent/units/[id]/page.tsx"
mkf "app/(erp)/rent/tenants/page.tsx"
mkf "app/(erp)/rent/tenants/create/page.tsx"
mkf "app/(erp)/rent/tenants/[id]/page.tsx"
mkf "app/(erp)/rent/agreements/page.tsx"
mkf "app/(erp)/rent/agreements/create/page.tsx"
mkf "app/(erp)/rent/agreements/[id]/page.tsx"
mkf "app/(erp)/rent/collections/page.tsx"
mkf "app/(erp)/rent/collections/create/page.tsx"
mkf "app/(erp)/rent/maintenance/page.tsx"
mkf "app/(erp)/rent/maintenance/[id]/page.tsx"
mkf "app/(erp)/rent/reports/page.tsx"

# =============================================================================
section "APP ROUTER — Settings"
# =============================================================================

mkf "app/(erp)/settings/company/page.tsx"
mkf "app/(erp)/settings/users/page.tsx"
mkf "app/(erp)/settings/users/create/page.tsx"
mkf "app/(erp)/settings/users/[id]/page.tsx"
mkf "app/(erp)/settings/roles/page.tsx"
mkf "app/(erp)/settings/permissions/page.tsx"
mkf "app/(erp)/settings/integrations/page.tsx"
mkf "app/(erp)/settings/notifications/page.tsx"

# =============================================================================
section "COMPONENTS — Shared UI"
# =============================================================================

mkf "components/layout/Sidebar.tsx"
mkf "components/layout/Header.tsx"
mkf "components/layout/Footer.tsx"
mkf "components/layout/MobileSidebar.tsx"
mkf "components/layout/Breadcrumb.tsx"
mkf "components/layout/PageHeader.tsx"

mkf "components/ui/Button.tsx"
mkf "components/ui/Input.tsx"
mkf "components/ui/Select.tsx"
mkf "components/ui/Modal.tsx"
mkf "components/ui/Drawer.tsx"
mkf "components/ui/Table.tsx"
mkf "components/ui/Badge.tsx"
mkf "components/ui/Card.tsx"
mkf "components/ui/Alert.tsx"
mkf "components/ui/Spinner.tsx"
mkf "components/ui/Skeleton.tsx"
mkf "components/ui/Pagination.tsx"
mkf "components/ui/Tabs.tsx"
mkf "components/ui/Tooltip.tsx"
mkf "components/ui/Dropdown.tsx"
mkf "components/ui/DatePicker.tsx"
mkf "components/ui/FileUpload.tsx"
mkf "components/ui/Avatar.tsx"
mkf "components/ui/StatusBadge.tsx"

mkf "components/forms/FormField.tsx"
mkf "components/forms/FormError.tsx"
mkf "components/forms/SearchInput.tsx"
mkf "components/forms/FilterBar.tsx"

mkf "components/data/DataTable.tsx"
mkf "components/data/EmptyState.tsx"
mkf "components/data/StatCard.tsx"
mkf "components/data/Charts.tsx"
mkf "components/data/KanbanBoard.tsx"

mkf "components/common/ConfirmDialog.tsx"
mkf "components/common/ErrorBoundary.tsx"
mkf "components/common/PermissionGate.tsx"
mkf "components/common/PrintWrapper.tsx"

# =============================================================================
section "MODULES — Feature-based (self-contained)"
# =============================================================================

MODULES=(hr accounting inventory purchase sales crm projects community parking rent settings)

for MODULE in "${MODULES[@]}"; do
    mkf "modules/$MODULE/components/.gitkeep"
    mkf "modules/$MODULE/hooks/.gitkeep"
    mkf "modules/$MODULE/services/.gitkeep"
    mkf "modules/$MODULE/context/.gitkeep"
    mkf "modules/$MODULE/types/.gitkeep"
    mkf "modules/$MODULE/utils/.gitkeep"
done

# --- HR ---
mkf "modules/hr/components/EmployeeForm.tsx"
mkf "modules/hr/components/EmployeeTable.tsx"
mkf "modules/hr/components/PayslipCard.tsx"
mkf "modules/hr/components/AttendanceCalendar.tsx"
mkf "modules/hr/hooks/useEmployees.ts"
mkf "modules/hr/hooks/usePayroll.ts"
mkf "modules/hr/hooks/useAttendance.ts"
mkf "modules/hr/services/employeeService.ts"
mkf "modules/hr/services/payrollService.ts"
mkf "modules/hr/context/HrContext.tsx"
mkf "modules/hr/types/employee.ts"
mkf "modules/hr/types/payroll.ts"

# --- Accounting ---
mkf "modules/accounting/components/JournalEntryForm.tsx"
mkf "modules/accounting/components/LedgerTable.tsx"
mkf "modules/accounting/components/BalanceSheet.tsx"
mkf "modules/accounting/components/ProfitLossReport.tsx"
mkf "modules/accounting/hooks/useAccounts.ts"
mkf "modules/accounting/hooks/useJournalEntries.ts"
mkf "modules/accounting/services/accountingService.ts"
mkf "modules/accounting/context/AccountingContext.tsx"
mkf "modules/accounting/types/account.ts"
mkf "modules/accounting/types/journal.ts"

# --- Inventory ---
mkf "modules/inventory/components/ProductForm.tsx"
mkf "modules/inventory/components/ProductTable.tsx"
mkf "modules/inventory/components/StockAdjustmentForm.tsx"
mkf "modules/inventory/components/WarehouseMap.tsx"
mkf "modules/inventory/hooks/useProducts.ts"
mkf "modules/inventory/hooks/useStock.ts"
mkf "modules/inventory/services/inventoryService.ts"
mkf "modules/inventory/context/InventoryContext.tsx"
mkf "modules/inventory/types/product.ts"
mkf "modules/inventory/types/stock.ts"

# --- Purchase ---
mkf "modules/purchase/components/PurchaseOrderForm.tsx"
mkf "modules/purchase/components/VendorForm.tsx"
mkf "modules/purchase/components/BillForm.tsx"
mkf "modules/purchase/hooks/usePurchaseOrders.ts"
mkf "modules/purchase/hooks/useVendors.ts"
mkf "modules/purchase/services/purchaseService.ts"
mkf "modules/purchase/context/PurchaseContext.tsx"
mkf "modules/purchase/types/purchaseOrder.ts"
mkf "modules/purchase/types/vendor.ts"

# --- Sales ---
mkf "modules/sales/components/InvoiceForm.tsx"
mkf "modules/sales/components/InvoicePrint.tsx"
mkf "modules/sales/components/CustomerForm.tsx"
mkf "modules/sales/components/SalesOrderForm.tsx"
mkf "modules/sales/hooks/useInvoices.ts"
mkf "modules/sales/hooks/useCustomers.ts"
mkf "modules/sales/services/salesService.ts"
mkf "modules/sales/context/SalesContext.tsx"
mkf "modules/sales/types/invoice.ts"
mkf "modules/sales/types/customer.ts"

# --- CRM ---
mkf "modules/crm/components/LeadForm.tsx"
mkf "modules/crm/components/PipelineBoard.tsx"
mkf "modules/crm/components/ActivityTimeline.tsx"
mkf "modules/crm/components/ContactForm.tsx"
mkf "modules/crm/hooks/useLeads.ts"
mkf "modules/crm/hooks/useContacts.ts"
mkf "modules/crm/services/crmService.ts"
mkf "modules/crm/context/CrmContext.tsx"
mkf "modules/crm/types/lead.ts"
mkf "modules/crm/types/contact.ts"

# --- Projects ---
mkf "modules/projects/components/ProjectForm.tsx"
mkf "modules/projects/components/TaskBoard.tsx"
mkf "modules/projects/components/TaskForm.tsx"
mkf "modules/projects/components/MilestoneList.tsx"
mkf "modules/projects/components/GanttChart.tsx"
mkf "modules/projects/hooks/useProjects.ts"
mkf "modules/projects/hooks/useTasks.ts"
mkf "modules/projects/services/projectService.ts"
mkf "modules/projects/context/ProjectContext.tsx"
mkf "modules/projects/types/project.ts"
mkf "modules/projects/types/task.ts"

# --- Community ---
mkf "modules/community/components/MemberForm.tsx"
mkf "modules/community/components/MemberTable.tsx"
mkf "modules/community/components/AnnouncementForm.tsx"
mkf "modules/community/components/AnnouncementCard.tsx"
mkf "modules/community/components/EventForm.tsx"
mkf "modules/community/components/EventCalendar.tsx"
mkf "modules/community/components/ComplaintForm.tsx"
mkf "modules/community/components/NoticeBoard.tsx"
mkf "modules/community/hooks/useMembers.ts"
mkf "modules/community/hooks/useAnnouncements.ts"
mkf "modules/community/hooks/useEvents.ts"
mkf "modules/community/hooks/useComplaints.ts"
mkf "modules/community/services/communityService.ts"
mkf "modules/community/context/CommunityContext.tsx"
mkf "modules/community/types/member.ts"
mkf "modules/community/types/announcement.ts"
mkf "modules/community/types/event.ts"

# --- Parking ---
mkf "modules/parking/components/SlotMap.tsx"
mkf "modules/parking/components/SlotForm.tsx"
mkf "modules/parking/components/BookingForm.tsx"
mkf "modules/parking/components/BookingTable.tsx"
mkf "modules/parking/components/VehicleForm.tsx"
mkf "modules/parking/components/RateForm.tsx"
mkf "modules/parking/components/ParkingReceipt.tsx"
mkf "modules/parking/hooks/useSlots.ts"
mkf "modules/parking/hooks/useBookings.ts"
mkf "modules/parking/hooks/useVehicles.ts"
mkf "modules/parking/services/parkingService.ts"
mkf "modules/parking/context/ParkingContext.tsx"
mkf "modules/parking/types/slot.ts"
mkf "modules/parking/types/booking.ts"
mkf "modules/parking/types/vehicle.ts"

# --- Rent ---
mkf "modules/rent/components/PropertyForm.tsx"
mkf "modules/rent/components/PropertyCard.tsx"
mkf "modules/rent/components/UnitForm.tsx"
mkf "modules/rent/components/UnitTable.tsx"
mkf "modules/rent/components/TenantForm.tsx"
mkf "modules/rent/components/TenantProfile.tsx"
mkf "modules/rent/components/AgreementForm.tsx"
mkf "modules/rent/components/AgreementPrint.tsx"
mkf "modules/rent/components/RentCollectionForm.tsx"
mkf "modules/rent/components/MaintenanceForm.tsx"
mkf "modules/rent/components/RentReceipt.tsx"
mkf "modules/rent/hooks/useProperties.ts"
mkf "modules/rent/hooks/useUnits.ts"
mkf "modules/rent/hooks/useTenants.ts"
mkf "modules/rent/hooks/useAgreements.ts"
mkf "modules/rent/hooks/useRentCollections.ts"
mkf "modules/rent/services/rentService.ts"
mkf "modules/rent/context/RentContext.tsx"
mkf "modules/rent/types/property.ts"
mkf "modules/rent/types/unit.ts"
mkf "modules/rent/types/tenant.ts"
mkf "modules/rent/types/agreement.ts"

# =============================================================================
section "LIB — Core Infrastructure"
# =============================================================================

mkf "lib/auth.ts"
mkf "lib/apiClient.ts"

mkf "lib/context/AuthContext.tsx"
mkf "lib/context/ThemeContext.tsx"
mkf "lib/context/NotificationContext.tsx"

mkf "lib/hooks/useAuth.ts"
mkf "lib/hooks/usePermission.ts"
mkf "lib/hooks/useDebounce.ts"
mkf "lib/hooks/usePagination.ts"
mkf "lib/hooks/useLocalStorage.ts"
mkf "lib/hooks/useMediaQuery.ts"
mkf "lib/hooks/useConfirm.ts"

mkf "lib/Support/Interface/Login/LoginInterface.ts"
mkf "lib/Support/Interface/Api/ApiInterface.ts"
mkf "lib/Support/Interface/User/UserInterface.ts"
mkf "lib/Support/Interface/Pagination/PaginationInterface.ts"

# =============================================================================
section "UTILS & CONFIG"
# =============================================================================

mkf "utils/helper.ts"
mkf "utils/formatter.ts"
mkf "utils/validator.ts"
mkf "utils/permission.ts"
mkf "utils/date.ts"
mkf "utils/currency.ts"
mkf "utils/pdf.ts"
mkf "utils/export.ts"

mkf "config/app.ts"
mkf "config/menu.ts"
mkf "config/permissions.ts"

mkf "constants/routes.ts"
mkf "constants/status.ts"
mkf "constants/roles.ts"

mkf "types/global.d.ts"
mkf "types/api.ts"
mkf "types/common.ts"

# =============================================================================
section "PUBLIC ASSETS"
# =============================================================================

mkd "public/images/logo"
mkd "public/images/icons"
mkd "public/fonts"

# =============================================================================

FILE_COUNT=$(find . -type f ! -path './.git/*' | wc -l | tr -d ' ')
DIR_COUNT=$(find . -type d ! -path './.git/*' | wc -l | tr -d ' ')

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  ✅  ERP Structure Generated Successfully!${NC}"
echo -e "${GREEN}  📄  Files: $FILE_COUNT   📁  Directories: $DIR_COUNT${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "  📁 Structure Overview:"
echo "  ├── app/(auth)/          → Login, Forgot Password, Reset"
echo "  ├── app/(erp)/           → All ERP module pages"
echo "  │   ├── hr/              → Employees, Attendance, Payroll"
echo "  │   ├── accounting/      → Accounts, Journal, Reports"
echo "  │   ├── inventory/       → Products, Warehouses, Stock"
echo "  │   ├── purchase/        → Vendors, Orders, Bills"
echo "  │   ├── sales/           → Customers, Invoices, Orders"
echo "  │   ├── crm/             → Leads, Contacts, Pipeline"
echo "  │   ├── projects/        → Projects, Tasks, Milestones"
echo "  │   ├── community/       → Members, Announcements, Events"
echo "  │   ├── parking/         → Slots, Bookings, Vehicles"
echo "  │   ├── rent/            → Properties, Tenants, Agreements"
echo "  │   └── settings/        → Company, Users, Roles"
echo "  ├── components/          → Shared UI components"
echo "  ├── modules/             → Feature modules (self-contained)"
echo "  │   └── {module}/        → components, hooks, services,"
echo "  │                           context, types, utils"
echo "  ├── lib/                 → Auth, API client, Context, Hooks"
echo "  │   └── Support/         → TypeScript Interfaces"
echo "  ├── utils/               → Helpers & formatters"
echo "  ├── config/              → App config & menu"
echo "  ├── constants/           → Routes, status, roles"
echo "  └── types/               → Global TypeScript types"
echo ""
echo "  💡 Run from your Next.js project root:"
echo "     chmod +x create-erp-structure.sh"
echo "     ./create-erp-structure.sh"
echo ""