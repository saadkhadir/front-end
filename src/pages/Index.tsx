import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { stockService } from "@/services/stockService";
import { StatsCard } from "@/components/StatsCard";
import { StockTable } from "@/components/StockTable";
import { AddStockDialog } from "@/components/AddStockDialog";
import { CreateStockRequest } from "@/types/stock";
import { toast } from "sonner";
import { TrendingUp, DollarSign, Activity, Building2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

const Index = () => {
  const queryClient = useQueryClient();
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data: stocks = [], isLoading } = useQuery({
    queryKey: ["stocks"],
    queryFn: stockService.getAllStocks,
  });

  const addMutation = useMutation({
    mutationFn: stockService.createStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stocks"] });
      toast.success("Stock ajouté avec succès");
    },
    onError: () => {
      toast.error("Erreur lors de l'ajout du stock");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: stockService.deleteStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stocks"] });
      toast.success("Stock supprimé avec succès");
      setDeleteId(null);
    },
    onError: () => {
      toast.error("Erreur lors de la suppression du stock");
      setDeleteId(null);
    },
  });

  const handleAdd = (stock: CreateStockRequest) => {
    addMutation.mutate(stock);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId);
    }
  };

  const totalStocks = stocks.length;
  const totalVolume = stocks.reduce((sum, stock) => sum + stock.volume, 0);
  const averageChange =
    stocks.length > 0
      ? stocks.reduce((sum, stock) => {
          const change = ((stock.closeValue - stock.openValue) / stock.openValue) * 100;
          return sum + change;
        }, 0) / stocks.length
      : 0;
  const uniqueCompanies = new Set(stocks.map((stock) => stock.companyId)).size;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Stock Market Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Gestion et suivi des stocks boursiers en temps réel
            </p>
          </div>
          <AddStockDialog onAdd={handleAdd} />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Stocks"
            value={totalStocks}
            icon={Activity}
          />
          <StatsCard
            title="Volume Total"
            value={new Intl.NumberFormat("fr-FR").format(totalVolume)}
            icon={DollarSign}
          />
          <StatsCard
            title="Variation Moyenne"
            value={`${averageChange.toFixed(2)}%`}
            icon={TrendingUp}
            trend={{
              value: averageChange,
              isPositive: averageChange >= 0,
            }}
          />
          <StatsCard
            title="Entreprises"
            value={uniqueCompanies}
            icon={Building2}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-foreground">Liste des Stocks</h2>
            <p className="text-sm text-muted-foreground">
              {totalStocks} stock{totalStocks > 1 ? "s" : ""} au total
            </p>
          </div>
          <StockTable stocks={stocks} onDelete={handleDelete} />
        </div>
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer ce stock ? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Index;
