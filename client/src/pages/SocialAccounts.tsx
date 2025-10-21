import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import { Plus, Trash2, Instagram, Facebook, Twitter, Youtube, Loader2 } from "lucide-react";

const platformIcons: Record<string, any> = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  tiktok: "🎵",
};

const platformColors: Record<string, string> = {
  instagram: "from-pink-500 to-purple-500",
  facebook: "from-blue-600 to-blue-700",
  twitter: "from-sky-400 to-sky-600",
  youtube: "from-red-600 to-red-700",
  tiktok: "from-black to-gray-800",
};

export default function SocialAccounts() {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountHandle, setAccountHandle] = useState("");

  const { data: accounts, isLoading } = trpc.socialAccounts.list.useQuery();
  const utils = trpc.useUtils();

  const createAccount = trpc.socialAccounts.create.useMutation({
    onSuccess: () => {
      toast.success("Account connected successfully!");
      setOpen(false);
      setPlatform("");
      setAccountName("");
      setAccountHandle("");
      utils.socialAccounts.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to connect account");
    },
  });

  const deleteAccount = trpc.socialAccounts.delete.useMutation({
    onSuccess: () => {
      toast.success("Account removed");
      utils.socialAccounts.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to remove account");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform || !accountName) {
      toast.error("Please fill in all required fields");
      return;
    }
    createAccount.mutate({ platform: platform as any, accountName, accountHandle });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Social Accounts
            </h1>
            <p className="text-slate-600 mt-2">
              Connect and manage your social media accounts.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                <Plus className="h-4 w-4 mr-2" />
                Connect Account
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Connect Social Account</DialogTitle>
                <DialogDescription>
                  Add a social media account to start scheduling posts.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="platform">Platform *</Label>
                  <Select value={platform} onValueChange={setPlatform}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="twitter">Twitter/X</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountName">Account Name *</Label>
                  <Input
                    id="accountName"
                    placeholder="e.g., My Business Page"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountHandle">Handle/Username</Label>
                  <Input
                    id="accountHandle"
                    placeholder="e.g., @mybusiness"
                    value={accountHandle}
                    onChange={(e) => setAccountHandle(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createAccount.isPending}
                >
                  {createAccount.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    "Connect Account"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : accounts && accounts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accounts.map((account) => {
              const Icon = platformIcons[account.platform];
              const gradient = platformColors[account.platform];
              return (
                <Card key={account.id} className="bg-white shadow-sm border-slate-200">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`bg-gradient-to-r ${gradient} p-3 rounded-lg`}>
                          {typeof Icon === "string" ? (
                            <span className="text-2xl">{Icon}</span>
                          ) : (
                            <Icon className="h-6 w-6 text-white" />
                          )}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{account.accountName}</CardTitle>
                          <p className="text-sm text-slate-500 capitalize">
                            {account.platform}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteAccount.mutate({ id: account.id })}
                        disabled={deleteAccount.isPending}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {account.accountHandle && (
                      <p className="text-sm text-slate-600">{account.accountHandle}</p>
                    )}
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          account.isConnected === "yes"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {account.isConnected === "yes" ? "Connected" : "Not Connected"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="bg-white shadow-sm border-slate-200">
            <CardContent className="py-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="flex justify-center gap-3">
                  <Instagram className="h-8 w-8 text-pink-500" />
                  <Facebook className="h-8 w-8 text-blue-600" />
                  <Twitter className="h-8 w-8 text-sky-500" />
                  <Youtube className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold">No accounts connected yet</h3>
                <p className="text-slate-600">
                  Connect your social media accounts to start automating your content.
                </p>
                <Button
                  onClick={() => setOpen(true)}
                  className="bg-gradient-to-r from-blue-500 to-indigo-500"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Connect Your First Account
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

