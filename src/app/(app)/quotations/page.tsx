'use client';

import { useEffect, useState, useMemo, useTransition } from 'react';
import { useAuth, useFirestore } from '@/firebase';
import { Client, Quotation, QuotationStatus, BusinessProfile, InvoiceSettings } from '@/lib/types';
import {
  subscribeToClients,
  subscribeToQuotations,
  deleteQuotation,
  updateQuotationStatus,
  getBusinessProfile,
  getInvoiceSettings,
  convertQuotationToInvoice,
} from '@/lib/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle, Trash, Eye, CheckCircle, Clock, AlertCircle, CircleDot, Pencil, Send, MessageSquare, Mail, Search, FileCheck, Ban, ArrowRightLeft, ClipboardList } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { QuotationForm } from '@/components/app/quotation-form';
import { ViewQuotationDialog } from '@/components/app/view-quotation-dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { StatCard } from '@/components/app/stat-card';
import { useRouter } from 'next/navigation';

export default function QuotationsPage() {
  const { user, isUserLoading } = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState<Client[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [invoiceSettings, setInvoiceSettings] = useState<InvoiceSettings | null>(null);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);

  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewingQuotation, setViewingQuotation] = useState<Quotation | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [quotationToDelete, setQuotationToDelete] = useState<Quotation | null>(null);
  const [isProcessing, startTransition] = useTransition();

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isUserLoading || !db || !user?.uid) {
      setLoading(true);
      return;
    }

    const unsubClients = subscribeToClients(db, user.uid, setClients);
    const unsubQuotations = subscribeToQuotations(db, user.uid, (data) => {
      setQuotations(data);
      setLoading(false);
    });

    getBusinessProfile(db, user.uid).then(setBusinessProfile);
    getInvoiceSettings(db, user.uid).then(setInvoiceSettings);

    return () => {
      unsubClients();
      unsubQuotations();
    };
  }, [db, user?.uid, isUserLoading]);

  const clientsMap = useMemo(() => new Map(clients.map(c => [c.id, c.name])), [clients]);

  const stats = useMemo(() => {
    const total = quotations.length;
    const awaiting = quotations.filter(q => q.status === 'Sent').length;
    const accepted = quotations.filter(q => q.status === 'Accepted' || q.status === 'Converted').length;
    const totalValue = quotations.reduce((sum, q) => sum + (q.total || 0), 0);

    return { total, awaiting, accepted, totalValue };
  }, [quotations]);

  const filteredQuotations = useMemo(() => {
    const query = searchQuery.toLowerCase();
    if (!query) return quotations;

    return quotations.filter(q => {
      const clientName = (clientsMap.get(q.clientId) || '').toLowerCase();
      const qIdShort = q.id.substring(0, 6).toLowerCase();
      const qNum = (q.quotationNumber || '').toLowerCase();
      
      return (
        clientName.includes(query) ||
        q.status.toLowerCase().includes(query) ||
        qIdShort.includes(query) ||
        qNum.includes(query)
      );
    });
  }, [quotations, searchQuery, clientsMap]);

  const handleAddQuotation = () => {
    setSelectedQuotation(null);
    setIsFormOpen(true);
  };

  const handleEditQuotation = (q: Quotation) => {
    if (q.status !== 'Draft') {
      toast({
        variant: 'destructive',
        title: 'Cannot Edit Sent Quotation',
        description: 'Only draft quotations can be edited.',
      });
      return;
    }
    setSelectedQuotation(q);
    setIsFormOpen(true);
  };
  
  const handleViewQuotation = (q: Quotation) => {
    setViewingQuotation(q);
    setIsViewOpen(true);
  };

  const handleDeleteClick = (q: Quotation) => {
    setQuotationToDelete(q);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (quotationToDelete && db && user?.uid) {
      await deleteQuotation(db, user.uid, quotationToDelete.id);
      toast({ title: 'Quotation deleted successfully.' });
      setIsDeleteDialogOpen(false);
      setQuotationToDelete(null);
    }
  };

  const handleStatusChange = (qId: string, status: QuotationStatus) => {
    if (!db || !user?.uid) return;
    startTransition(async () => {
      await updateQuotationStatus(db, user.uid, qId, status);
      toast({ title: `Status updated to ${status}.` });
    });
  };

  const handleConvertToInvoice = (q: Quotation) => {
    if (q.status !== 'Accepted') {
      toast({
        variant: 'destructive',
        title: 'Status Restriction',
        description: 'Only accepted quotations can be converted to invoices.',
      });
      return;
    }

    startTransition(async () => {
        try {
            const invoiceId = await convertQuotationToInvoice(db, user!.uid, q.id);
            toast({ title: 'Success', description: 'Quotation converted to invoice.' });
            router.push('/invoices');
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.message });
        }
    });
  };

  const handleSendWhatsApp = (q: Quotation) => {
      const client = clients.find(c => c.id === q.clientId);
      if (!client || !client.phone) {
          toast({
              variant: 'destructive',
              title: 'Cannot Send Message',
              description: 'This client does not have a phone number saved.',
          });
          return;
      }
      const phoneNumber = client.phone.replace(/\D/g, '');
      const message = `Hi ${client.name},\n\nPlease find your quotation ${q.quotationNumber || q.id.substring(0, 6).toUpperCase()} for R ${q.total.toFixed(2)}.\n\nThank you!`;
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
  };

  const handleSendEmail = (q: Quotation) => {
    const client = clients.find(c => c.id === q.clientId);
    if (!client || !client.email) {
      toast({
          variant: 'destructive',
          title: 'Cannot Send Email',
          description: 'This client does not have a valid email address saved.',
      });
      return;
    }
    const subject = `Quotation ${q.quotationNumber || q.id.substring(0, 6).toUpperCase()} from KREST`;
    const body = `Hi ${client.name},\n\nPlease find your quotation attached for R ${q.total.toFixed(2)}.\n\nBest regards,\nKREST Team`;
    const mailtoUrl = `mailto:${client.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
  };

  const getStatusBadge = (status: QuotationStatus) => {
    switch (status) {
      case 'Converted': return <Badge variant="default" className="bg-green-600"><FileCheck className="mr-1 h-3 w-3" />Converted</Badge>;
      case 'Accepted': return <Badge variant="default" className="bg-emerald-500"><CheckCircle className="mr-1 h-3 w-3" />Accepted</Badge>;
      case 'Sent': return <Badge variant="secondary"><Send className="mr-1 h-3 w-3" />Sent</Badge>;
      case 'Declined': return <Badge variant="destructive"><Ban className="mr-1 h-3 w-3" />Declined</Badge>;
      case 'Expired': return <Badge variant="outline" className="text-muted-foreground"><Clock className="mr-1 h-3 w-3" />Expired</Badge>;
      case 'Draft':
      default:
        return <Badge variant="outline"><CircleDot className="mr-1 h-3 w-3" />Draft</Badge>;
    }
  };

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
           <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">Quotation Registry</h1>
           <Button onClick={handleAddQuotation} disabled={loading} className="shadow-lg shadow-primary/20">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Quotation
            </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? (
                <>
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                </>
            ) : (
                <>
                    <StatCard title="Total Quotations" value={stats.total.toString()} icon={ClipboardList} />
                    <StatCard title="Awaiting Response" value={stats.awaiting.toString()} icon={Clock} />
                    <StatCard title="Accepted" value={stats.accepted.toString()} icon={CheckCircle} />
                    <StatCard title="Total Quoted Value" value={`R ${stats.totalValue.toLocaleString()}`} icon={FileCheck} />
                </>
            )}
        </div>

        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Active Quotations</CardTitle>
                <CardDescription>Manage and track your client proposals.</CardDescription>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Filter quotations..."
                  className="rounded-xl bg-background/50 pl-8 focus:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
              </div>
            ) : (
            <ScrollArea className="h-[calc(100vh-22rem)] rounded-xl border bg-background/50">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="font-bold">Quote #</TableHead>
                    <TableHead className="font-bold">Client</TableHead>
                    <TableHead className="hidden sm:table-cell font-bold">Status</TableHead>
                    <TableHead className="hidden md:table-cell font-bold">Issue Date</TableHead>
                    <TableHead className="text-right font-bold">Total Amount</TableHead>
                    <TableHead className="w-[80px]">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQuotations.map((q) => (
                    <TableRow key={q.id} className="group">
                      <TableCell className="font-mono font-bold text-primary">
                        {q.quotationNumber || q.id.substring(0, 6).toUpperCase()}
                      </TableCell>
                      <TableCell className="font-bold text-foreground">
                        {clientsMap.get(q.clientId) || 'Unknown Client'}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {getStatusBadge(q.status)}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {new Date(q.issueDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right font-black text-foreground">
                        R {q.total.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" disabled={isProcessing}><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => handleViewQuotation(q)}><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleEditQuotation(q)} disabled={q.status !== 'Draft'}><Pencil className="mr-2 h-4 w-4" /> Edit Draft</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleConvertToInvoice(q)} disabled={q.status !== 'Accepted'} className="font-bold text-primary"><ArrowRightLeft className="mr-2 h-4 w-4" /> Convert to Invoice</DropdownMenuItem>
                             <DropdownMenuSub>
                                <DropdownMenuSubTrigger><Send className="mr-2 h-4 w-4" /> Share with Client</DropdownMenuSubTrigger>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem onSelect={() => handleSendWhatsApp(q)}><MessageSquare className="mr-2 h-4 w-4" /> via WhatsApp</DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleSendEmail(q)}><Mail className="mr-2 h-4 w-4" /> via Email</DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>Change Status</DropdownMenuSubTrigger>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem onSelect={() => handleStatusChange(q.id, 'Draft')}>Draft</DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleStatusChange(q.id, 'Sent')}>Sent</DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleStatusChange(q.id, 'Accepted')}>Accepted</DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleStatusChange(q.id, 'Declined')}>Declined</DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => handleStatusChange(q.id, 'Expired')}>Expired</DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onSelect={() => handleDeleteClick(q)} className="text-destructive font-bold">
                              <Trash className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
      
      {db && user?.uid && (
        <QuotationForm 
            db={db}
            userId={user.uid}
            isOpen={isFormOpen}
            onClose={() => setIsFormOpen(false)}
            quotation={selectedQuotation}
            settings={invoiceSettings}
        />
      )}

      {db && viewingQuotation && (
        <ViewQuotationDialog 
            isOpen={isViewOpen}
            onClose={() => setIsViewOpen(false)}
            quotation={viewingQuotation}
            client={clients.find(c => c.id === viewingQuotation.clientId) || null}
            profile={businessProfile}
            settings={invoiceSettings}
            onConvertToInvoice={handleConvertToInvoice}
        />
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-destructive">Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription className="text-lg">
              This will permanently delete this quotation. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl border-2">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90 rounded-xl px-8">Delete Quotation</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
