'use client';

import { useState, useEffect, useMemo } from 'react';
import { RevenueChart } from "@/components/app/revenue-chart";
import { InvoiceStatusChart } from "@/components/app/invoice-status-chart";
import { subscribeToInvoices, subscribeToClients } from "@/lib/firestore";
import { Invoice, Client } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { RevenueInsightsGenerator } from "@/components/app/revenue-insights-generator";
import { useAuth, useFirestore } from "@/firebase";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Filter } from "lucide-react";

export default function ReportsPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  
  const currentMonth = new Date().getMonth().toString();
  const currentYear = new Date().getFullYear().toString();
  
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth);
  const [selectedYear, setSelectedYear] = useState<string>(currentYear);

  const db = useFirestore();
  const { user, isUserLoading } = useAuth();

  useEffect(() => {
    if (isUserLoading || !db || !user?.uid) {
      setLoading(true);
      return;
    }

    const unsubInvoices = subscribeToInvoices(db, user.uid, (invoicesData) => {
      setInvoices(invoicesData);
      setLoading(false);
    });

    const unsubClients = subscribeToClients(db, user.uid, setClients);

    return () => {
        unsubInvoices();
        unsubClients();
    };
  }, [db, user?.uid, isUserLoading]);

  const clientsMap = useMemo(() => new Map(clients.map(c => [c.id, c])), [clients]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const date = new Date(inv.createdAt);
      return date.getMonth().toString() === selectedMonth && date.getFullYear().toString() === selectedYear;
    });
  }, [invoices, selectedMonth, selectedYear]);

  const enrichedFilteredInvoices = useMemo(() => 
    filteredInvoices.map(invoice => ({
      ...invoice,
      client: clientsMap.get(invoice.clientId),
    })), [filteredInvoices, clientsMap]);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const years = Array.from({ length: 5 }, (_, i) => (new Date().getFullYear() - i).toString());

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">Financial Intelligence</h1>
            <p className="text-muted-foreground">Comprehensive analysis and monthly performance reviews.</p>
        </div>
        
        <div className="flex items-center gap-2 rounded-xl bg-card p-2 shadow-sm border">
            <Filter className="ml-2 h-4 w-4 text-muted-foreground" />
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[140px] border-none bg-transparent focus:ring-0">
                    <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                    {months.map((m, i) => (
                        <SelectItem key={i} value={i.toString()}>{m}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[100px] border-none bg-transparent focus:ring-0">
                    <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                    {years.map(y => (
                        <SelectItem key={y} value={y}>{y}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>

      {loading ? (
         <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <Skeleton className="h-96" />
                </div>
                <div className="lg:col-span-2">
                  <Skeleton className="h-96" />
                </div>
            </div>
            <Skeleton className="h-48" />
        </div>
      ) : (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
                <div className="xl:col-span-3">
                    <RevenueChart invoices={enrichedFilteredInvoices} />
                </div>
                <div className="xl:col-span-2">
                    <InvoiceStatusChart invoices={enrichedFilteredInvoices} />
                </div>
            </div>
            
            {enrichedFilteredInvoices.length > 0 ? (
                <div>
                    <RevenueInsightsGenerator invoices={enrichedFilteredInvoices} clients={clients} />
                </div>
            ) : (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <CalendarIcon className="mb-4 h-12 w-12 text-muted-foreground/20" />
                        <h3 className="text-xl font-bold">No Data for {months[parseInt(selectedMonth)]} {selectedYear}</h3>
                        <p className="text-muted-foreground">Select a different period or record more sales to generate insights.</p>
                    </CardContent>
                </Card>
            )}
        </div>
      )}
    </div>
  );
}
