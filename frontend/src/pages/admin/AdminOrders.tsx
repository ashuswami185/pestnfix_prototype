import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { AdminOrdersApi, type Order } from "@/lib/api";
import { getAdminToken } from "@/hooks/use-admin-auth";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, Eye, ChevronLeft, ChevronRight } from "lucide-react";

const AdminOrders = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  });
  const [filters, setFilters] = useState({
    status: "all",
    search: "",
  });
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    status: "" as Order["orderStatus"],
    assignedTechnician: "",
    cancellationReason: "",
  });

  const fetchOrders = async (page = 1) => {
    setLoading(true);
    const token = getAdminToken();

    try {
      const response = await AdminOrdersApi.getAll(
        {
          page,
          limit: pagination.limit,
          status: filters.status,
          search: filters.search,
        },
        token || undefined
      );

      setOrders(response.orders);
      setPagination(response.pagination);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to load orders",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filters.status]);

  const handleSearch = () => {
    fetchOrders(1);
  };

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailsDialog(true);
  };

  const handleUpdateStatus = (order: Order) => {
    setSelectedOrder(order);
    setUpdateForm({
      status: order.orderStatus,
      assignedTechnician: order.assignedTechnician || "",
      cancellationReason: order.cancellationReason || "",
    });
    setShowUpdateDialog(true);
  };

  const submitStatusUpdate = async () => {
    if (!selectedOrder) return;

    const token = getAdminToken();
    try {
      await AdminOrdersApi.updateStatus(
        selectedOrder._id,
        updateForm,
        token || undefined
      );

      toast({
        title: "Success",
        description: "Order status updated successfully",
      });

      setShowUpdateDialog(false);
      fetchOrders(pagination.page);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to update order",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      "in-progress": "bg-purple-100 text-purple-800",
      completed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status as keyof typeof styles] || styles.pending}`}>
        {status.replace("-", " ").toUpperCase()}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Orders Management</h1>
        <p className="text-muted-foreground">Manage all customer orders</p>
      </div>

      {/* Filters */}
      <Card className="p-6 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="status">Status Filter</Label>
            <Select
              value={filters.status}
              onValueChange={(value) => setFilters({ ...filters, status: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="search">Search</Label>
            <div className="flex gap-2">
              <Input
                id="search"
                placeholder="Search by order ID, customer name, email, or phone..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="p-6 shadow-card">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No orders found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold">Service</th>
                    <th className="text-left py-3 px-4 font-semibold">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold">Payment</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="border-b border-border hover:bg-accent/50">
                      <td className="py-3 px-4 font-medium">{order.orderNumber}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{order.name}</p>
                          <p className="text-sm text-muted-foreground">{order.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{order.serviceName}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-semibold">₹{order.amount.toLocaleString()}</p>
                          {order.discountAmount && order.discountAmount > 0 && (
                            <p className="text-xs text-green-600">
                              Discount: ₹{order.discountAmount}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs capitalize">
                          {order.paymentMethod} / {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(order.orderStatus)}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewDetails(order)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleUpdateStatus(order)}
                          >
                            Update
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing {orders.length} of {pagination.total} orders
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={pagination.page === 1}
                  onClick={() => fetchOrders(pagination.page - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={pagination.page === pagination.pages}
                  onClick={() => fetchOrders(pagination.page + 1)}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* View Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>Order #{selectedOrder?.orderNumber}</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Customer Name</Label>
                  <p className="font-medium">{selectedOrder.name}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="font-medium">{selectedOrder.email}</p>
                </div>
                <div>
                  <Label>Phone</Label>
                  <p className="font-medium">{selectedOrder.phone}</p>
                </div>
                <div>
                  <Label>Service</Label>
                  <p className="font-medium">{selectedOrder.serviceName}</p>
                </div>
                <div>
                  <Label>Amount</Label>
                  <p className="font-medium">₹{selectedOrder.amount.toLocaleString()}</p>
                </div>
                <div>
                  <Label>Payment Method</Label>
                  <p className="font-medium capitalize">{selectedOrder.paymentMethod}</p>
                </div>
                <div>
                  <Label>Order Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedOrder.orderStatus)}</div>
                </div>
                <div>
                  <Label>Payment Status</Label>
                  <p className="font-medium capitalize">{selectedOrder.paymentStatus}</p>
                </div>
              </div>
              
              <div>
                <Label>Address</Label>
                <p className="font-medium">{selectedOrder.address}</p>
              </div>

              {selectedOrder.bookingDate && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Booking Date</Label>
                    <p className="font-medium">
                      {new Date(selectedOrder.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <Label>Time Slot</Label>
                    <p className="font-medium">{selectedOrder.bookingTimeSlot || "N/A"}</p>
                  </div>
                </div>
              )}

              {selectedOrder.assignedTechnician && (
                <div>
                  <Label>Assigned Technician</Label>
                  <p className="font-medium">{selectedOrder.assignedTechnician}</p>
                </div>
              )}

              {selectedOrder.message && (
                <div>
                  <Label>Customer Message</Label>
                  <p className="font-medium">{selectedOrder.message}</p>
                </div>
              )}

              {selectedOrder.promoCode && (
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Promo Code</Label>
                    <p className="font-medium">{selectedOrder.promoCode}</p>
                  </div>
                  <div>
                    <Label>Original Amount</Label>
                    <p className="font-medium">₹{selectedOrder.originalAmount?.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label>Discount</Label>
                    <p className="font-medium text-green-600">
                      -₹{selectedOrder.discountAmount?.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <Label>Created At</Label>
                <p className="font-medium">{new Date(selectedOrder.createdAt).toLocaleString()}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Update Status Dialog */}
      <Dialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Order Status</DialogTitle>
            <DialogDescription>Order #{selectedOrder?.orderNumber}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="updateStatus">Status</Label>
              <Select
                value={updateForm.status}
                onValueChange={(value: any) => setUpdateForm({ ...updateForm, status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="technician">Assigned Technician</Label>
              <Input
                id="technician"
                value={updateForm.assignedTechnician}
                onChange={(e) => setUpdateForm({ ...updateForm, assignedTechnician: e.target.value })}
                placeholder="Enter technician name"
              />
            </div>

            {updateForm.status === "cancelled" && (
              <div>
                <Label htmlFor="cancellationReason">Cancellation Reason</Label>
                <Textarea
                  id="cancellationReason"
                  value={updateForm.cancellationReason}
                  onChange={(e) => setUpdateForm({ ...updateForm, cancellationReason: e.target.value })}
                  placeholder="Enter reason for cancellation"
                  rows={3}
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpdateDialog(false)}>
              Cancel
            </Button>
            <Button variant="secondary" onClick={submitStatusUpdate}>
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrders;

