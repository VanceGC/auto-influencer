import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import {
  Users,
  DollarSign,
  TrendingUp,
  Gift,
  Loader2,
  Shield,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

export default function Admin() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedUserId, setSelectedUserId] = useState("");
  const [giftPlan, setGiftPlan] = useState<"starter" | "creator" | "pro">("creator");
  const [giftMonths, setGiftMonths] = useState(1);
  const [creditPosts, setCreditPosts] = useState(0);
  const [creditImages, setCreditImages] = useState(0);
  const [creditVideos, setCreditVideos] = useState(0);

  // Redirect if not admin
  if (user && user.role !== "admin") {
    setLocation("/dashboard");
    return null;
  }

  const { data: stats, isLoading: statsLoading } = trpc.admin.getStats.useQuery();
  const { data: users, isLoading: usersLoading } = trpc.admin.getAllUsers.useQuery({
    limit: 100,
  });
  const utils = trpc.useUtils();

  const giftSubscription = trpc.admin.giftSubscription.useMutation({
    onSuccess: () => {
      toast.success("Subscription gifted successfully!");
      setSelectedUserId("");
      utils.admin.getAllUsers.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to gift subscription");
    },
  });

  const addCredits = trpc.admin.addCredits.useMutation({
    onSuccess: () => {
      toast.success("Credits added successfully!");
      setSelectedUserId("");
      setCreditPosts(0);
      setCreditImages(0);
      setCreditVideos(0);
      utils.admin.getAllUsers.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add credits");
    },
  });

  const resetUsage = trpc.admin.resetUserUsage.useMutation({
    onSuccess: () => {
      toast.success("Usage reset successfully!");
      utils.admin.getAllUsers.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reset usage");
    },
  });

  const updateRole = trpc.admin.updateUserRole.useMutation({
    onSuccess: () => {
      toast.success("User role updated!");
      utils.admin.getAllUsers.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update role");
    },
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-slate-600 mt-2">
              Manage users, subscriptions, and platform settings.
            </p>
          </div>
          <Shield className="h-12 w-12 text-purple-600" />
        </div>

        {/* Stats Cards */}
        {statsLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.totalUsers || 0}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.activeSubscriptions || 0}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${stats?.totalRevenue || 0}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Plan Distribution</CardTitle>
                <Users className="h-4 w-4 text-indigo-600" />
              </CardHeader>
              <CardContent>
                <div className="text-xs space-y-1">
                  <div>Starter: {stats?.planDistribution.starter || 0}</div>
                  <div>Creator: {stats?.planDistribution.creator || 0}</div>
                  <div>Pro: {stats?.planDistribution.pro || 0}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
          </CardHeader>
          <CardContent>
            {usersLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Name</th>
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">Plan</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Usage</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users?.map((u) => (
                        <tr key={u.id} className="border-b hover:bg-slate-50">
                          <td className="p-2">{u.name || "N/A"}</td>
                          <td className="p-2">{u.email || "N/A"}</td>
                          <td className="p-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                              {u.subscriptionPlan || "none"}
                            </span>
                          </td>
                          <td className="p-2">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                u.subscriptionStatus === "active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-slate-100 text-slate-800"
                              }`}
                            >
                              {u.subscriptionStatus || "none"}
                            </span>
                          </td>
                          <td className="p-2 text-xs">
                            P:{u.postsThisMonth || 0} I:{u.imagesThisMonth || 0} V:
                            {u.videosThisMonth || 0}
                          </td>
                          <td className="p-2 space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedUserId(u.id)}
                                >
                                  <Gift className="h-3 w-3" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Gift Subscription</DialogTitle>
                                  <DialogDescription>
                                    Grant free access to {u.name || u.email}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <Label>Plan</Label>
                                    <Select
                                      value={giftPlan}
                                      onValueChange={(v: any) => setGiftPlan(v)}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="starter">Starter</SelectItem>
                                        <SelectItem value="creator">Creator</SelectItem>
                                        <SelectItem value="pro">Pro</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label>Duration (months)</Label>
                                    <Input
                                      type="number"
                                      min={1}
                                      max={12}
                                      value={giftMonths}
                                      onChange={(e) => setGiftMonths(Number(e.target.value))}
                                    />
                                  </div>
                                  <Button
                                    onClick={() =>
                                      giftSubscription.mutate({
                                        userId: u.id,
                                        plan: giftPlan,
                                        durationMonths: giftMonths,
                                      })
                                    }
                                    disabled={giftSubscription.isPending}
                                    className="w-full"
                                  >
                                    {giftSubscription.isPending ? (
                                      <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Gifting...
                                      </>
                                    ) : (
                                      "Gift Subscription"
                                    )}
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>

                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedUserId(u.id)}
                                >
                                  <DollarSign className="h-3 w-3" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Add Credits</DialogTitle>
                                  <DialogDescription>
                                    Refund or add credits to {u.name || u.email}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <Label>Posts</Label>
                                    <Input
                                      type="number"
                                      min={0}
                                      value={creditPosts}
                                      onChange={(e) => setCreditPosts(Number(e.target.value))}
                                    />
                                  </div>
                                  <div>
                                    <Label>Images</Label>
                                    <Input
                                      type="number"
                                      min={0}
                                      value={creditImages}
                                      onChange={(e) => setCreditImages(Number(e.target.value))}
                                    />
                                  </div>
                                  <div>
                                    <Label>Videos</Label>
                                    <Input
                                      type="number"
                                      min={0}
                                      value={creditVideos}
                                      onChange={(e) => setCreditVideos(Number(e.target.value))}
                                    />
                                  </div>
                                  <Button
                                    onClick={() =>
                                      addCredits.mutate({
                                        userId: u.id,
                                        posts: creditPosts,
                                        images: creditImages,
                                        videos: creditVideos,
                                      })
                                    }
                                    disabled={addCredits.isPending}
                                    className="w-full"
                                  >
                                    {addCredits.isPending ? (
                                      <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Adding...
                                      </>
                                    ) : (
                                      "Add Credits"
                                    )}
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => resetUsage.mutate({ userId: u.id })}
                              disabled={resetUsage.isPending}
                            >
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

