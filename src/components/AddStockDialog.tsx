import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { CreateStockRequest } from "@/types/stock";

interface AddStockDialogProps {
  onAdd: (stock: CreateStockRequest) => void;
}

export const AddStockDialog = ({ onAdd }: AddStockDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<CreateStockRequest>({
    name: "",
    date: new Date().toISOString().split("T")[0],
    openValue: 0,
    closeValue: 0,
    volume: 0,
    companyId: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setOpen(false);
    setFormData({
      name: "",
      date: new Date().toISOString().split("T")[0],
      openValue: 0,
      closeValue: 0,
      volume: 0,
      companyId: 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Ajouter un stock
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau stock</DialogTitle>
            <DialogDescription>
              Remplissez les informations du stock à ajouter.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nom du stock</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Ex: TESLA"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="openValue">Valeur d'ouverture</Label>
                <Input
                  id="openValue"
                  type="number"
                  step="0.01"
                  value={formData.openValue}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      openValue: parseFloat(e.target.value),
                    })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="closeValue">Valeur de clôture</Label>
                <Input
                  id="closeValue"
                  type="number"
                  step="0.01"
                  value={formData.closeValue}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      closeValue: parseFloat(e.target.value),
                    })
                  }
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="volume">Volume</Label>
              <Input
                id="volume"
                type="number"
                step="0.01"
                value={formData.volume}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    volume: parseFloat(e.target.value),
                  })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="companyId">Company ID</Label>
              <Input
                id="companyId"
                type="number"
                value={formData.companyId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    companyId: parseInt(e.target.value),
                  })
                }
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Ajouter</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
