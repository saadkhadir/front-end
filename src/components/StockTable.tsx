import { Stock } from "@/types/stock";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface StockTableProps {
  stocks: Stock[];
  onDelete: (id: number) => void;
}

export const StockTable = ({ stocks, onDelete }: StockTableProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  };

  const formatVolume = (volume: number) => {
    return new Intl.NumberFormat("fr-FR").format(volume);
  };

  const calculateChange = (open: number, close: number) => {
    return ((close - open) / open) * 100;
  };

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Ouverture</TableHead>
            <TableHead className="text-right">Clôture</TableHead>
            <TableHead className="text-right">Variation</TableHead>
            <TableHead className="text-right">Volume</TableHead>
            <TableHead className="text-right">Company ID</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stocks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground">
                Aucun stock disponible
              </TableCell>
            </TableRow>
          ) : (
            stocks.map((stock) => {
              const change = calculateChange(stock.openValue, stock.closeValue);
              const isPositive = change >= 0;

              return (
                <TableRow key={stock.id} className="hover:bg-muted/50">
                  <TableCell className="font-semibold">{stock.name}</TableCell>
                  <TableCell>{new Date(stock.date).toLocaleDateString("fr-FR")}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(stock.openValue)}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(stock.closeValue)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={isPositive ? "default" : "destructive"}
                      className={`font-semibold ${
                        isPositive
                          ? "bg-success hover:bg-success/90"
                          : ""
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        {isPositive ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {isPositive ? "+" : ""}
                        {change.toFixed(2)}%
                      </span>
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {formatVolume(stock.volume)}
                  </TableCell>
                  <TableCell className="text-right">{stock.companyId}</TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(stock.id)}
                      className="hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};
