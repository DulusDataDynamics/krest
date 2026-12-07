'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Client, Quotation, BusinessProfile, InvoiceSettings } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { Download, Printer, ArrowRightLeft, CheckCircle, Ban } from 'lucide-react';
import { useState } from 'react';
import { QuotationPDFView } from './quotation-pdf-view';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface ViewQuotationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  quotation: Quotation | null;
  client: Client | null;
  profile: BusinessProfile | null;
  settings: InvoiceSettings | null;
  onConvertToInvoice: (q: Quotation) => void;
}

export function ViewQuotationDialog({ isOpen, onClose, quotation, client, profile, settings, onConvertToInvoice }: ViewQuotationDialogProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const downloadPdf = async () => {
    if (!quotation || !client || !profile) {
      toast({ variant: 'destructive', title: 'Error', description: 'Data is not fully loaded.' });
      return;
    }

    setIsDownloading(true);
    try {
      // @ts-ignore
      const html2pdf = (await import('html2pdf.js')).default;
      const element = document.getElementById("quotation-preview");

      if (!element) {
        throw new Error("Preview element not found");
      }

      const opt = {
        margin: [10, 10, 10, 10],
        filename: `Quotation-${quotation.quotationNumber || quotation.id.substring(0, 6).toUpperCase()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      await html2pdf().from(element).set(opt).save();
      toast({ title: 'Success', description: 'Quotation downloaded as PDF.' });
    } catch (error) {
      console.error('PDF generation error:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not generate PDF.' });
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    if (!quotation) return;
    // For now, we reuse the print engine by generating it in a new window or using download
    downloadPdf();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
                <DialogTitle className="text-2xl font-black uppercase tracking-tight">Quotation Details</DialogTitle>
                <DialogDescription>
                    Proposal for {client?.name} • Status: <span className="font-bold text-foreground">{quotation?.status}</span>
                </DialogDescription>
            </div>
            {quotation?.status === 'Accepted' && (
                <Button onClick={() => onConvertToInvoice(quotation)} className="bg-emerald-600 hover:bg-emerald-700 animate-pulse">
                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                    Convert to Invoice
                </Button>
            )}
          </div>
        </DialogHeader>
        <div className="py-4 bg-muted/30 rounded-xl">
          <ScrollArea className="h-[65vh]">
            {client && quotation && profile && settings ? (
              <div className="flex justify-center p-4">
                <div id="quotation-preview" className="bg-white shadow-2xl rounded-sm">
                  <QuotationPDFView
                    client={client}
                    quotation={quotation}
                    profile={profile}
                    settings={settings}
                  />
                </div>
              </div>
            ) : (
              <div className="p-8">
                <Skeleton className="h-[500px] w-full" />
              </div>
            )}
          </ScrollArea>
        </div>
        <DialogFooter className="gap-2 sm:justify-between items-center">
          <div className="flex gap-2">
             <Button type="button" variant="outline" onClick={onClose}>Close</Button>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={handlePrint} disabled={!quotation}>
                <Printer className="mr-2 h-4 w-4" />
                Print / Save
            </Button>
            <Button type="button" onClick={downloadPdf} disabled={isDownloading || !quotation}>
                <Download className="mr-2 h-4 w-4" />
                {isDownloading ? 'Processing...' : 'Download PDF'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
