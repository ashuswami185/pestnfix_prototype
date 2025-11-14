import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AdminPromoApi, type PromoCode } from "@/lib/api";
import { getAdminToken } from "@/hooks/use-admin-auth";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Edit, Trash2, Tag } from "lucide-react";

const AdminPromoCodes = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editingPromo, setEditingPromo] = useState<PromoCode | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    description: "",
    discountType: "percentage" as "percentage" | "fixed",
    discountValue: 0,
    minOrderAmount: 0,
    maxDiscountAmount: 0,
    validFrom: "",
    validUntil: "",
    usageLimit: 0,
    firstTimeOnly: false,
    isActive: true,
  });

  const fetchPromoCodes = async () => {
    setLoading(true);
    const token = getAdminToken();
    try {
      const response = await AdminPromoApi.getAll(token || undefined);
      setPromoCodes(response.promoCodes);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to load promo codes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromoCodes();
  }, []);

  const handleAddNew = () => {
    setEditingPromo(null);
    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    setFormData({
      code: "",
      description: "",
      discountType: "percentage",
      discountValue: 0,
      minOrderAmount: 0,
      maxDiscountAmount: 0,
      validFrom: now.toISOString().split("T")[0],
      validUntil: nextMonth.toISOString().split("T")[0],
      usageLimit: 0,
      firstTimeOnly: false,
      isActive: true,
    });
    setShowDialog(true);
  };

  const handleEdit = (promo: PromoCode) => {
    setEditingPromo(promo);
    setFormData({
      code: promo.code,
      description: promo.description,
      discountType: promo.discountType,
      discountValue: promo.discountValue,
      minOrderAmount: promo.minOrderAmount || 0,
      maxDiscountAmount: promo.maxDiscountAmount || 0,
      validFrom: new Date(promo.validFrom).toISOString().split("T")[0],
      validUntil: new Date(promo.validUntil).toISOString().split("T")[0],
      usageLimit: promo.usageLimit || 0,
      firstTimeOnly: promo.firstTimeOnly,
      isActive: promo.isActive,
    });
    setShowDialog(true);
  };

  const handleSubmit = async () => {
    const token = getAdminToken();
    try {
      if (editingPromo) {
        await AdminPromoApi.update(editingPromo._id, formData, token || undefined);
        toast({ title: "Success", description: "Promo code updated successfully" });
      } else {
        await AdminPromoApi.create(formData, token || undefined);
        toast({ title: "Success", description: "Promo code created successfully" });
      }
      setShowDialog(false);
      fetchPromoCodes();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Operation failed",
        variant: "destructive",
      });
    }
  };

  const handleToggle = async (promo: PromoCode) => {
    const token = getAdminToken();
    try {
      await AdminPromoApi.toggle(promo._id, token || undefined);
      toast({
        title: "Success",
        description: `Promo code ${promo.isActive ? "deactivated" : "activated"} successfully`,
      });
      fetchPromoCodes();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to toggle promo code",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (promo: PromoCode) => {
    if (!confirm(`Delete promo code "${promo.code}"? This action cannot be undone.`)) return;
    const token = getAdminToken();
    try {
      await AdminPromoApi.delete(promo._id, token || undefined);
      toast({ title: "Success", description: "Promo code deleted successfully" });
      fetchPromoCodes();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to delete promo code",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Promo Codes Management</h1>
          <p className="text-muted-foreground">Manage discount codes and promotions</p>
        </div>
        <Button variant="secondary" onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add Promo Code
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promoCodes.map((promo) => {
          const isExpired = new Date(promo.validUntil) < new Date();
          const usageLimitReached = promo.usageLimit && promo.usedCount >= promo.usageLimit;

          return (
            <Card key={promo._id} className="p-6 shadow-card">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="h-5 w-5 text-secondary" />
                    <h3 className="text-xl font-bold">{promo.code}</h3>
                  </div>
                  {promo.isActive && !isExpired && !usageLimitReached ? (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                      Inactive
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground">{promo.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount:</span>
                    <span className="font-semibold">
                      {promo.discountType === "percentage"
                        ? `${promo.discountValue}%`
                        : `₹${promo.discountValue}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Used:</span>
                    <span className="font-semibold">
                      {promo.usedCount} {promo.usageLimit ? `/ ${promo.usageLimit}` : ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Valid Until:</span>
                    <span className="font-semibold">
                      {new Date(promo.validUntil).toLocaleDateString()}
                    </span>
                  </div>
                  {promo.firstTimeOnly && (
                    <div className="flex justify-between">
                      <span className="text-xs text-blue-600">First-time customers only</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(promo)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant={promo.isActive ? "outline" : "secondary"}
                    size="sm"
                    onClick={() => handleToggle(promo)}
                  >
                    {promo.isActive ? "Disable" : "Enable"}
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(promo)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingPromo ? "Edit Promo Code" : "Add New Promo Code"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Code *</Label>
                <Input
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value.toUpperCase() })
                  }
                  placeholder="SAVE20"
                  disabled={!!editingPromo}
                />
              </div>
              <div>
                <Label>Discount Type *</Label>
                <Select
                  value={formData.discountType}
                  onValueChange={(value: any) => setFormData({ ...formData, discountType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Description *</Label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="20% off for first-time customers"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Discount Value *</Label>
                <Input
                  type="number"
                  value={formData.discountValue}
                  onChange={(e) =>
                    setFormData({ ...formData, discountValue: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <Label>Min Order Amount</Label>
                <Input
                  type="number"
                  value={formData.minOrderAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, minOrderAmount: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <Label>Max Discount</Label>
                <Input
                  type="number"
                  value={formData.maxDiscountAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, maxDiscountAmount: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Valid From *</Label>
                <Input
                  type="date"
                  value={formData.validFrom}
                  onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                />
              </div>
              <div>
                <Label>Valid Until *</Label>
                <Input
                  type="date"
                  value={formData.validUntil}
                  onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                />
              </div>
              <div>
                <Label>Usage Limit</Label>
                <Input
                  type="number"
                  value={formData.usageLimit}
                  onChange={(e) => setFormData({ ...formData, usageLimit: Number(e.target.value) })}
                  placeholder="0 = unlimited"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="firstTimeOnly"
                checked={formData.firstTimeOnly}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, firstTimeOnly: !!checked })
                }
              />
              <label
                htmlFor="firstTimeOnly"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                First-time customers only
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: !!checked })}
              />
              <label
                htmlFor="isActive"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Active
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={handleSubmit}>
              {editingPromo ? "Update" : "Create"} Promo Code
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPromoCodes;

