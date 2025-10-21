import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, Calendar as CalendarIcon, Trash2, Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function SchedulePosts() {
  const [open, setOpen] = useState(false);
  const [socialAccountId, setSocialAccountId] = useState("");
  const [caption, setCaption] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  const { data: accounts } = trpc.socialAccounts.list.useQuery();
  const { data: posts, isLoading } = trpc.scheduledPosts.list.useQuery();
  const utils = trpc.useUtils();

  const createPost = trpc.scheduledPosts.create.useMutation({
    onSuccess: () => {
      toast.success("Post scheduled successfully!");
      setOpen(false);
      setSocialAccountId("");
      setCaption("");
      setScheduledTime("");
      utils.scheduledPosts.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to schedule post");
    },
  });

  const deletePost = trpc.scheduledPosts.delete.useMutation({
    onSuccess: () => {
      toast.success("Post deleted");
      utils.scheduledPosts.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete post");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialAccountId || !caption || !scheduledTime) {
      toast.error("Please fill in all required fields");
      return;
    }
    createPost.mutate({ socialAccountId, caption, scheduledTime });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "posted":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />;
      case "cancelled":
        return <XCircle className="h-4 w-4 text-gray-600" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "posted":
        return "bg-green-100 text-green-700";
      case "failed":
        return "bg-red-100 text-red-700";
      case "cancelled":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const optimalTimes = [
    { platform: "Instagram", time: "15:00", day: "Monday" },
    { platform: "Facebook", time: "09:00", day: "Tuesday" },
    { platform: "Twitter", time: "08:00", day: "Weekdays" },
    { platform: "TikTok", time: "22:00", day: "Friday" },
    { platform: "YouTube", time: "14:00", day: "Thursday" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Schedule Posts
            </h1>
            <p className="text-slate-600 mt-2">
              Schedule your content to be posted at optimal times across all platforms.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                <Plus className="h-4 w-4 mr-2" />
                Schedule Post
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule New Post</DialogTitle>
                <DialogDescription>
                  Create a scheduled post for your social media accounts.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="account">Social Account *</Label>
                  <Select value={socialAccountId} onValueChange={setSocialAccountId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account" />
                    </SelectTrigger>
                    <SelectContent>
                      {accounts?.map((account) => (
                        <SelectItem key={account.id} value={account.id}>
                          {account.accountName} ({account.platform})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="caption">Caption *</Label>
                  <Textarea
                    id="caption"
                    placeholder="Write your post caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Schedule Time *</Label>
                  <Input
                    id="scheduledTime"
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createPost.isPending}
                >
                  {createPost.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Scheduling...
                    </>
                  ) : (
                    "Schedule Post"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Optimal Times Card */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Optimal Posting Times
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {optimalTimes.map((item) => (
                <div key={item.platform} className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="font-semibold text-sm">{item.platform}</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{item.time}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.day}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Scheduled Posts List */}
        <Card className="bg-white shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Scheduled Posts</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
              </div>
            ) : posts && posts.length > 0 ? (
              <div className="space-y-4">
                {posts.map((post) => {
                  const account = accounts?.find((a) => a.id === post.socialAccountId);
                  return (
                    <div
                      key={post.id}
                      className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-medium text-sm">
                              {account?.accountName || "Unknown Account"}
                            </span>
                            <span className="text-xs text-slate-500 capitalize">
                              {account?.platform}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${getStatusColor(post.status)}`}>
                              {getStatusIcon(post.status)}
                              {post.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                            {post.caption}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CalendarIcon className="h-3 w-3" />
                            {post.scheduledTime && format(new Date(post.scheduledTime), "PPp")}
                          </div>
                        </div>
                        {post.status === "scheduled" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deletePost.mutate({ id: post.id })}
                            disabled={deletePost.isPending}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <CalendarIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No scheduled posts yet</p>
                <Button
                  onClick={() => setOpen(true)}
                  className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-500"
                >
                  Schedule Your First Post
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

