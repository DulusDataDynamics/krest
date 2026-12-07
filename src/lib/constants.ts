import {
  LayoutDashboard,
  Users,
  FileText,
  CheckCircle2,
  BarChart3,
  Settings,
  LifeBuoy,
  Truck,
  Boxes,
  ClipboardList,
} from 'lucide-react';

export const MAIN_NAV = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/clients',
    icon: Users,
    label: 'Clients',
  },
];

export const SALES_NAV = [
  {
    href: '/quotations',
    icon: ClipboardList,
    label: 'Quotations',
  },
  {
    href: '/invoices',
    icon: FileText,
    label: 'Invoices',
  },
  {
    href: '/transport-invoices',
    icon: Truck,
    label: 'Transport Invoices',
  },
];

export const OPERATIONS_NAV = [
  {
    href: '/tasks',
    icon: CheckCircle2,
    label: 'Tasks',
  },
  {
    href: '/loads',
    icon: Boxes,
    label: 'Loads',
  },
  {
    href: '/reports',
    icon: BarChart3,
    label: 'Reports',
  },
];

export const SUPPORT_LINKS = [
  {
    href: '/settings',
    icon: Settings,
    label: 'Settings',
  },
  {
    href: '/support',
    icon: LifeBuoy,
    label: 'Support',
  },
];
