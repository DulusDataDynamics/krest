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
import { MoreHorizontal, PlusCircle, Package, Layers } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { deleteLoad, subscribeToLoads } from '@/lib/firestore';
import { Load } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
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
import { LoadForm } from '@/components/app/load-form';
import { useAuth, useFirestore } from '@/firebase';

export default function LoadsPage() {
  const db = useFirestore();
  const { user, isUserLoading } = useAuth();
  const [loads, setLoads] = useState<Load[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [loadToDelete, setLoadToDelete] = useState<Load | null>(null);
  
  useEffect(() => {
    if (isUserLoading || !db || !user?.uid) {
      setLoading(true);
      return;
    }

    const unsubscribe = subscribeToLoads(db, user.uid, (loadsData) => {
      setLoads(loadsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [db, user?.uid, isUserLoading]);

  const handleAddLoad = () => {
    setSelectedLoad(null);
    setIsFormOpen(true);
  };

  const handleEditLoad = (load: Load) => {
    setSelectedLoad(load);
    setIsFormOpen(true);
  };

  const handleDeleteLoad = (load: Load) => {
    setLoadToDelete(load);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (loadToDelete && db && user?.uid) {
      await deleteLoad(db, user.uid, loadToDelete.id);
      setIsDeleteDialogOpen(false);
      setLoadToDelete(null);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedLoad(null);
  };
  
  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black uppercase tracking-tighter text-foreground">Loads & Cargo</h1>
          <p className="text-muted-foreground">Master your business inventory and shipping items.</p>
        </div>

        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Inventory Assets</CardTitle>
                  <CardDescription>View and manage all registered cargo items.</CardDescription>
                </div>
              </div>
              <Button onClick={handleAddLoad} disabled={loading || !db || !user} className="shadow-lg shadow-primary/20">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Load Item
              </Button>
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
                    <TableHead className="w-[150px] font-bold">SKU</TableHead>
                    <TableHead className="font-bold">Item Name</TableHead>
                    <TableHead className="hidden md:table-cell font-bold">Category</TableHead>
                    <TableHead className="text-right font-bold">Market Value</TableHead>
                    <TableHead className="w-[80px]">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loads.length > 0 ? (
                    loads.map((load) => (
                      <TableRow key={load.id} className="group transition-colors hover:bg-primary/5">
                        <TableCell className="font-mono text-xs text-primary font-bold">{load.sku}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-bold text-foreground">{load.name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest md:hidden">{load.category}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Badge variant="outline" className="bg-background group-hover:bg-primary/10 transition-colors">
                            <Layers className="mr-1.5 h-3 w-3" />
                            {load.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-lg font-black text-foreground">R {load.price.toLocaleString()}</span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button aria-haspopup="true" size="icon" variant="ghost" className="hover:bg-primary/20">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuLabel>Manage Load</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => handleEditLoad(load)}>Edit Details</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDeleteLoad(load)} className="text-destructive font-bold">Delete Item</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                        No load items found. Start by adding a new one.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
      
      {db && user?.uid && (
        <LoadForm 
          db={db}
          userId={user.uid}
          isOpen={isFormOpen}
          onClose={handleFormClose}
          load={selectedLoad}
        />
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-destructive">Wait a second!</AlertDialogTitle>
            <AlertDialogDescription className="text-lg">
              Are you sure you want to permanently delete <strong className="text-foreground">{loadToDelete?.name}</strong>? 
              This action is final.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-xl border-2">Keep Item</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90 rounded-xl px-8">Delete Forever</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}