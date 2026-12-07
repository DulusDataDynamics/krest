export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type InvoiceStatus = 'Draft' | 'Unpaid' | 'Paid' | 'Overdue';
export type QuotationStatus = 'Draft' | 'Sent' | 'Accepted' | 'Declined' | 'Expired' | 'Converted';

export type InvoiceItem = {
  description: string;
  quantity: number;
  price: number;
};

export type TripRow = {
  date: string;
  from: string;
  to: string;
  container: string;
  rate: number;
};

export type InvoiceType = 'standard' | 'transport';

export type Invoice = {
  id: string;
  clientId: string;
  type: InvoiceType;
  status: InvoiceStatus;
  items: InvoiceItem[];
  trips?: TripRow[];
  total: number;
  dueDate: string; // ISO Date
  createdAt: string; // ISO Date
  sourceQuotationId?: string;
  sourceQuotationNumber?: string;
};

export type Quotation = {
  id: string;
  clientId: string;
  quotationNumber: string;
  status: QuotationStatus;
  items: InvoiceItem[];
  total: number;
  issueDate: string; // ISO Date
  expiryDate: string; // ISO Date
  createdAt: string; // ISO Date
  notes?: string;
  terms?: string;
  convertedInvoiceId?: string;
  acceptedAt?: string;
  acceptedBy?: string;
};

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignedTo?: string;
};

export type Load = {
  id: string;
  name: string;
  sku?: string;
  category?: string;
  quantity: number;
  price: number;
  reorderLevel?: number;
};

export type BusinessProfile = {
  companyName?: string;
  ownerName?: string;
  businessEmail?: string;
  businessPhone?: string;
  businessAddress?: string;
  website?: string;
  taxNumber?: string;
  bankName?: string;
  accountHolder?: string;
  accountNumber?: string;
  branchCode?: string;
  defaultCurrency?: string;
};

export type InvoiceSettings = {
  companyLogoUrl?: string;
  signatureImageUrl?: string;
  brandColor?: string;
  invoiceContactName?: string;
  invoiceContactEmail?: string;
  invoiceContactPhone?: string;
  invoicePrefix?: string;
  quotationPrefix?: string;
  defaultDueDays?: number;
  paymentTerms?: string;
  footerMessage?: string;
  showWatermark?: boolean;
};
