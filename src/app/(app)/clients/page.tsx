'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, MessageSquare, Search, Phone, Mail, Send } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { deleteClient, subscribeToClients } from '@/lib/firestore';
import { Client } from '@/lib/types';
import { useEffect, useState, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ClientForm } from '@/components/app/client-form';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { Input } from '@/components/ui/input';

export default function ClientsPage() {
  const db = useFirestore();
  const { user, isUserLoading } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();
  
  useEffect(() => {
    if (isUserLoading || !db || !user?.uid) {
      setLoading(true);
      return;
    }

    const unsubscribe = subscribeToClients(db, user.uid, (clientsData) => {
      setClients(clientsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [db, user?.uid, isUserLoading]);

  const filteredClients = useMemo(() => {
    if (!searchQuery) return clients;
    return clients.filter(client =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.phone && client.phone.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [clients, searchQuery]);

  const handleAddClient = () => {
    setSelectedClient(null);
    setIsFormOpen(true);
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setIsFormOpen(true);
  };
  
  const handleDeleteClient = (client: Client) => {
    setClientToDelete(client);
    setIsDeleteDialogOpen(true);
  };

  const handleSendMessage = (client: Client) => {
    if (!client.phone) {
      toast({
        variant: 'destructive',
        title: 'No Phone Number',
        description: `Client ${client.name} does not have a phone number saved.`,
      });
      return;
    }
    const phoneNumber = client.phone.replace(/\D/g, '');
    const url = `https://wa.me/${phoneNumber}`;
    window.open(url, '_blank');
  };

  const handleSendEmail = (client: Client) => {
    if (!client.email) {
      toast({
        variant: 'destructive',
        title: 'No Email',
        description: `Client ${client.name} does not have an email address saved.`,
      });
      return;
    }
    
    const mailtoUrl = `mailto:${client.email}?subject=${encodeURIComponent('Hello from KREST')}`;
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
  };

  const confirmDelete = async () => {
    if (clientToDelete && db && user?.uid) {
      await deleteClient(db, user.uid, clientToDelete.id);
      setIsDeleteDialogOpen(false);
      setClientToDelete(null);
      toast({
        title: "Client Removed",
        description: "The client and their history have been deleted.",
      });
    }
  };


  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedClient(null);
  };
  
  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
           <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">Client Registry</h1>
           <Button size="sm" onClick={handleAddClient} disabled={loading || !db || !user} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
              <PlusCircle className="mr-2 h-4 w-4" />
              Register Client
            </Button>
        </div>

        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Active Contacts</CardTitle>
                <CardDescription>Manage your business network and communications.</CardDescription>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Filter clients..."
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
                    <TableHead className="font-bold">Client Identity</TableHead>
                    <TableHead className="hidden md:table-cell font-bold text-center">Messaging</TableHead>
                    <TableHead className="hidden sm:table-cell font-bold">Contact Info</TableHead>
                    <TableHead className="w-[80px]">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id} className="group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-black uppercase shadow-inner">
                            {client.name.substring(0, 2)}
                          </div>
                          <span className="font-black text-foreground text-lg uppercase tracking-tight">{client.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-center">
                        <div className="flex items-center justify-center gap-2">
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-primary hover:bg-primary/10 rounded-full"
                                onClick={() => handleSendMessage(client)}
                            >
                                <MessageSquare className="mr-2 h-4 w-4" />
                                Chat
                            </Button>
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-primary hover:bg-primary/10 rounded-full"
                                onClick={() => handleSendEmail(client)}
                            >
                                <Send className="mr-2 h-4 w-4" />
                                Email
                            </Button>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Mail className="mr-2 h-3 w-3" />
                            {client.email}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground font-mono">
                            <Phone className="mr-2 h-3 w-3" />
                            {client.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEditClient(client)}>Update Profile</DropdownMenuItem>
                             <DropdownMenuItem onClick={() => handleSendMessage(client)}>
                              Open WhatsApp
                            </DropdownMenuItem>
                             <DropdownMenuItem onClick={() => handleSendEmail(client)}>
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleDeleteClient(client)} className="text-destructive font-bold">Remove Client</DropdownMenuItem>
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
        <ClientForm 
          db={db}
          userId={user.uid}
          isOpen={isFormOpen}
          onClose={handleFormClose}
          client={selectedClient}
        />
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-destructive">Confirm Removal</AlertDialogTitle>
            <AlertDialogDescription className="text-lg">
              Removing <strong className="text-foreground">{clientToDelete?.name}</strong> will delete their history. 
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl border-2">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90 rounded-xl px-8">Delete Client</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
