import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Sparkles, Calendar, Share2, TrendingUp, Image, Video, Loader2 } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: socialAccounts, isLoading: accountsLoading } = trpc.socialAccounts.list.useQuery();
  const { data: scheduledPosts, isLoading: postsLoading } = trpc.scheduledPosts.list.useQuery();
  const { data: generatedContent, isLoading: contentLoading } = trpc.content.list.useQuery({ limit: 10 });

  const stats = [
    {
      title: "Connected Accounts",
      value: socialAccounts?.length || 0,
      icon: Share2,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Scheduled Posts",
      value: scheduledPosts?.filter((p) => p.status === "scheduled").length || 0,
      icon: Calendar,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Generated Content",
      value: generatedContent?.length || 0,
      icon: Sparkles,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Total Posts",
      value: scheduledPosts?.filter((p) => p.status === "posted").length || 0,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  ];

  const recentContent = generatedContent?.slice(0, 5) || [];
  const isLoading = accountsLoading || postsLoading || contentLoading;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-slate-600 mt-2">
            Welcome back! Here's an overview of your social media automation.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="bg-white shadow-sm border-slate-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                      <p className="text-3xl font-bold mt-2">
                        {isLoading ? (
                          <Loader2 className="h-8 w-8 animate-spin text-slate-300" />
                        ) : (
                          stat.value
                        )}
                      </p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="bg-white shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                onClick={() => setLocation("/generate")}
                className="h-auto py-6 flex flex-col items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                <Sparkles className="h-6 w-6" />
                <span>Generate Content</span>
              </Button>
              <Button
                onClick={() => setLocation("/schedule")}
                variant="outline"
                className="h-auto py-6 flex flex-col items-center gap-2 border-indigo-200 hover:bg-indigo-50"
              >
                <Calendar className="h-6 w-6 text-indigo-600" />
                <span className="text-indigo-600">Schedule Post</span>
              </Button>
              <Button
                onClick={() => setLocation("/accounts")}
                variant="outline"
                className="h-auto py-6 flex flex-col items-center gap-2 border-purple-200 hover:bg-purple-50"
              >
                <Share2 className="h-6 w-6 text-purple-600" />
                <span className="text-purple-600">Connect Account</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Content */}
        <Card className="bg-white shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Recent Generated Content</CardTitle>
          </CardHeader>
          <CardContent>
            {contentLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
              </div>
            ) : recentContent.length === 0 ? (
              <div className="text-center py-12">
                <Sparkles className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No content generated yet</p>
                <Button
                  onClick={() => setLocation("/generate")}
                  className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-500"
                >
                  Generate Your First Content
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentContent.map((content) => (
                  <div
                    key={content.id}
                    className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {content.contentType === "image" ? (
                        <Image className="h-5 w-5 text-blue-600" />
                      ) : content.contentType === "video" ? (
                        <Video className="h-5 w-5 text-indigo-600" />
                      ) : (
                        <Sparkles className="h-5 w-5 text-purple-600" />
                      )}
                      <span className="text-sm font-medium capitalize">
                        {content.contentType}
                      </span>
                      <span
                        className={`ml-auto text-xs px-2 py-1 rounded-full ${
                          content.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : content.status === "generating"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {content.status}
                      </span>
                    </div>
                    {content.contentUrl && content.contentType === "image" && (
                      <img
                        src={content.contentUrl}
                        alt="Generated content"
                        className="w-full h-32 object-cover rounded-md mb-2"
                      />
                    )}
                    {content.caption && (
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {content.caption}
                      </p>
                    )}
                    {content.prompt && !content.caption && (
                      <p className="text-xs text-slate-400 line-clamp-2">
                        Prompt: {content.prompt}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

