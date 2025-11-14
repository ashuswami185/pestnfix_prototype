import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { AdminServicesApi, type Service } from "@/lib/api";
import { getAdminToken } from "@/hooks/use-admin-auth";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Edit, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

const AdminServices = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    shortDescription: "",
    fullDescription: "",
    price: 0,
    duration: "",
    features: [""],
    category: "pest-control",
    active: true,
  });

  const fetchServices = async () => {
    setLoading(true);
    const token = getAdminToken();
    try {
      const response = await AdminServicesApi.getAll(token || undefined);
      setServices(response.services);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to load services",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddNew = () => {
    setEditingService(null);
    setFormData({
      name: "",
      slug: "",
      shortDescription: "",
      fullDescription: "",
      price: 0,
      duration: "",
      features: [""],
      category: "pest-control",
      active: true,
    });
    setShowDialog(true);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      slug: service.slug,
      shortDescription: service.shortDescription,
      fullDescription: service.fullDescription,
      price: service.price,
      duration: service.duration,
      features: service.features,
      category: service.category,
      active: service.active,
    });
    setShowDialog(true);
  };

  const handleSubmit = async () => {
    const token = getAdminToken();
    try {
      if (editingService) {
        await AdminServicesApi.update(editingService._id, formData, token || undefined);
        toast({ title: "Success", description: "Service updated successfully" });
      } else {
        await AdminServicesApi.create(formData, token || undefined);
        toast({ title: "Success", description: "Service created successfully" });
      }
      setShowDialog(false);
      fetchServices();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Operation failed",
        variant: "destructive",
      });
    }
  };

  const handleToggle = async (service: Service) => {
    const token = getAdminToken();
    try {
      await AdminServicesApi.toggle(service._id, token || undefined);
      toast({
        title: "Success",
        description: `Service ${service.active ? "deactivated" : "activated"} successfully`,
      });
      fetchServices();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to toggle service",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (service: Service) => {
    if (!confirm(`Delete "${service.name}"? This action cannot be undone.`)) return;
    const token = getAdminToken();
    try {
      await AdminServicesApi.delete(service._id, token || undefined);
      toast({ title: "Success", description: "Service deleted successfully" });
      fetchServices();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to delete service",
        variant: "destructive",
      });
    }
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ""] });
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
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
          <h1 className="text-3xl font-bold">Services Management</h1>
          <p className="text-muted-foreground">Manage all services offered</p>
        </div>
        <Button variant="secondary" onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service._id} className="p-6 shadow-card">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-bold">{service.name}</h3>
                {service.active ? (
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                ) : (
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                    Inactive
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {service.shortDescription}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-secondary">
                  ₹{service.price.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">{service.duration}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(service)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant={service.active ? "outline" : "secondary"}
                  size="sm"
                  onClick={() => handleToggle(service)}
                >
                  {service.active ? (
                    <>
                      <ToggleLeft className="h-4 w-4 mr-1" />
                      Disable
                    </>
                  ) : (
                    <>
                      <ToggleRight className="h-4 w-4 mr-1" />
                      Enable
                    </>
                  )}
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(service)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingService ? "Edit Service" : "Add New Service"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Slug *</Label>
                <Input
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label>Short Description *</Label>
              <Textarea
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                rows={2}
              />
            </div>

            <div>
              <Label>Full Description *</Label>
              <Textarea
                value={formData.fullDescription}
                onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                rows={4}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Price (₹) *</Label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                />
              </div>
              <div>
                <Label>Duration *</Label>
                <Input
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 2-3 hours"
                />
              </div>
              <div>
                <Label>Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pest-control">Pest Control</SelectItem>
                    <SelectItem value="waterproofing">Waterproofing</SelectItem>
                    <SelectItem value="cleaning">Cleaning</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Features *</Label>
                <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Feature
                </Button>
              </div>
              <div className="space-y-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      placeholder="Enter feature"
                    />
                    {formData.features.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => removeFeature(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={handleSubmit}>
              {editingService ? "Update" : "Create"} Service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminServices;

