'use client';

import { useEffect, useState, useMemo } from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon, Plus, Trash2 } from 'lucide-react';
import { cn, calculateInvoiceTotals } from '@/lib/utils';
import { format } from 'date-fns';
import { Client, Quotation, InvoiceSettings } from '@/lib/types';
import { saveQuotation, subscribeToClients } from '@/lib/firestore';
import type { Firestore } from 'firebase/firestore';
import { ScrollArea } from '../ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';

const quotationItemSchema = z.object({
  description: z.string().min(1, "Description is required."),
  quantity: z.coerce.number().min(0, "Quantity must be a positive number."),
  price: z.coerce.number().min(0, "Price must be a positive number."),
});

const formSchema = z.object({
  clientId: z.string().min(1, 'Please select a client.'),
  quotationNumber: z.string().min(1, 'Quotation number is required.'),
  issueDate: z.date({ required_error: 'An issue date is required.' }),
  expiryDate: z.date({ required_error: 'An expiry date is required.' }),
  items: z.array(quotationItemSchema).min(1, "At least one item is required."),
  notes: z.string().optional(),
  terms: z.string().optional(),
});

type QuotationFormValues = z.infer<typeof formSchema>;

interface QuotationFormProps {
  db: Firestore;
  userId: string;
  isOpen: boolean;
  onClose: () => void;
  quotation: Quotation | null;
  settings: InvoiceSettings | null;
}

export function QuotationForm({ db, userId, isOpen, onClose, quotation, settings }: QuotationFormProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const { toast } = useToast();

  const form = useForm<QuotationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientId: '',
      quotationNumber: '',
      items: [{ description: '', quantity: 1, price: 0 }],
      notes: '',
      terms: '',
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items'
  });

  const watchedItems = useWatch({
    control: form.control,
    name: 'items',
  });

  const { total: displayTotal } = useMemo(() => 
    calculateInvoiceTotals(watchedItems || []), 
  [watchedItems]);

  useEffect(() => {
    if (!db || !userId) return;
    const unsubscribe = subscribeToClients(db, userId, setClients);
    return () => unsubscribe();
  }, [db, userId]);

  useEffect(() => {
    if (isOpen) {
      if (quotation) {
        form.reset({
          ...quotation,
          issueDate: new Date(quotation.issueDate),
          expiryDate: new Date(quotation.expiryDate),
        });
      } else {
        const prefix = settings?.quotationPrefix || 'Q-';
        const randomId = Math.floor(1000 + Math.random() * 9000);
        form.reset({
          clientId: '',
          quotationNumber: `${prefix}${randomId}`,
          issueDate: new Date(),
          expiryDate: new Date(new Date().setDate(new Date().getDate() + 14)),
          items: [{ description: '', quantity: 1, price: 0 }],
          notes: '',
          terms: settings?.paymentTerms || '',
        });
      }
    }
  }, [quotation, form, isOpen, settings]);

  const onSubmit = async (data: QuotationFormValues) => {
    if (!db || !userId) return;
    
    const { total } = calculateInvoiceTotals(data.items);
    
    const quotationData = {
      ...data,
      issueDate: format(data.issueDate, 'yyyy-MM-dd'),
      expiryDate: format(data.expiryDate, 'yyyy-MM-dd'),
      total,
      status: quotation?.status || 'Draft',
      createdAt: quotation?.createdAt || new Date().toISOString(),
    };

    try {
      await saveQuotation(db, userId, quotation?.id || null, quotationData as any);
      toast({
        title: quotation ? "Quotation Updated" : "Quotation Created",
        description: "The document has been successfully saved to your records.",
      });
      onClose();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not save quotation. Please try again.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle>{quotation ? 'Edit Quotation' : 'Create Quotation'}</DialogTitle>
          <DialogDescription>
            Prepare a professional proposal for your client. Add rows and items as needed.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
            <ScrollArea className="flex-1">
              <div className="space-y-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <FormField
                    control={form.control}
                    name="clientId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} disabled={!!quotation}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select client" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>{clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="quotationNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quote Number</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="issueDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Issue Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button variant="outline" className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                                {field.value ? format(field.value, 'PPP') : <span>Pick date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="expiryDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Expiry Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button variant="outline" className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                                {field.value ? format(field.value, 'PPP') : <span>Pick date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="rounded-xl border bg-muted/20 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/40">
                      <TableRow>
                        <TableHead className="w-2/5">Item Description</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit Price</TableHead>
                        <TableHead className="text-right">Line Total</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {fields.map((item, index) => {
                        const qty = Number(watchedItems?.[index]?.quantity ?? 0);
                        const prc = Number(watchedItems?.[index]?.price ?? 0);
                        const rowTotal = Math.round(qty * prc * 100) / 100;

                        return (
                          <TableRow key={item.id}>
                            <TableCell>
                              <FormField control={form.control} name={`items.${index}.description`} render={({ field }) => (
                                <FormItem><FormControl><Input {...field} placeholder="e.g. Consultation Services" /></FormControl></FormItem>
                              )} />
                            </TableCell>
                             <TableCell>
                               <FormField control={form.control} name={`items.${index}.quantity`} render={({ field }) => (
                                 <FormItem><FormControl><Input type="number" step="any" {...field} /></FormControl></FormItem>
                               )} />
                             </TableCell>
                             <TableCell>
                               <FormField control={form.control} name={`items.${index}.price`} render={({ field }) => (
                                 <FormItem><FormControl><Input type="number" step="any" {...field} /></FormControl></FormItem>
                               )} />
                             </TableCell>
                             <TableCell className="text-right font-bold text-foreground">
                              R {rowTotal.toFixed(2)}
                             </TableCell>
                            <TableCell>
                              <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  <div className="p-4 bg-muted/10 border-t">
                     <Button type="button" variant="outline" size="sm" onClick={() => append({ description: '', quantity: 1, price: 0 })}>
                        <Plus className="mr-2 h-4 w-4" /> Add Item Row
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 pb-12">
                    <div className="space-y-4">
                         <FormField control={form.control} name="notes" render={({ field }) => (
                            <FormItem><FormLabel>Notes to Client</FormLabel><FormControl><Textarea {...field} placeholder="Visible on the document..." /></FormControl></FormItem>
                        )} />
                        <FormField control={form.control} name="terms" render={({ field }) => (
                            <FormItem><FormLabel>Terms & Conditions</FormLabel><FormControl><Textarea {...field} placeholder="Quotation validity, payment conditions, etc." /></FormControl></FormItem>
                        )} />
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="w-full max-w-xs space-y-4 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                            <div className="flex justify-between text-muted-foreground font-bold uppercase tracking-widest text-xs">
                                <span>Subtotal</span>
                                <span>R {displayTotal.toFixed(2)}</span>
                            </div>
                            <div className="h-px bg-primary/20" />
                            <div className="flex justify-between text-2xl font-black text-foreground uppercase tracking-tighter">
                                <span>Total</span>
                                <span className="text-primary">R {displayTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </ScrollArea>
            <DialogFooter className="p-6 bg-muted/20 border-t">
              <Button type="button" variant="ghost" onClick={onClose}>Discard</Button>
              <Button type="submit" className="px-8 font-black uppercase tracking-tight">Save Quotation</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
