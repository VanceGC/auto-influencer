import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Image, Video, FileText, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function GenerateContent() {
  const [imagePrompt, setImagePrompt] = useState("");
  const [videoPrompt, setVideoPrompt] = useState("");
  const [captionPrompt, setCaptionPrompt] = useState("");

  const utils = trpc.useUtils();

  const generateImage = trpc.content.generateImage.useMutation({
    onSuccess: () => {
      toast.success("Image generation started!");
      setImagePrompt("");
      utils.content.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to generate image");
    },
  });

  const generateVideo = trpc.content.generateVideo.useMutation({
    onSuccess: () => {
      toast.success("Video generation started!");
      setVideoPrompt("");
      utils.content.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to generate video");
    },
  });

  const generateCaption = trpc.content.generateCaption.useMutation({
    onSuccess: () => {
      toast.success("Caption generated!");
      setCaptionPrompt("");
      utils.content.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to generate caption");
    },
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Generate Content
          </h1>
          <p className="text-slate-600 mt-2">
            Use AI to create stunning images, videos, and engaging captions for your social media posts.
          </p>
        </div>

        <Tabs defaultValue="image" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="image" className="flex items-center gap-2">
              <Image className="h-4 w-4" />
              Image
            </TabsTrigger>
            <TabsTrigger value="video" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Video
            </TabsTrigger>
            <TabsTrigger value="caption" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Caption
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image">
            <Card className="bg-white shadow-sm border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  Generate AI Image
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="imagePrompt">Describe the image you want to create</Label>
                  <Textarea
                    id="imagePrompt"
                    placeholder="E.g., A professional product photo of a smartphone on a marble desk with natural lighting..."
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
                <Button
                  onClick={() => generateImage.mutate({ prompt: imagePrompt })}
                  disabled={!imagePrompt.trim() || generateImage.isPending}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
                >
                  {generateImage.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Image
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="video">
            <Card className="bg-white shadow-sm border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-600" />
                  Generate AI Video
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="videoPrompt">Describe the video content</Label>
                  <Textarea
                    id="videoPrompt"
                    placeholder="E.g., A professional presenter explaining the benefits of our new product..."
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
                <Button
                  onClick={() => generateVideo.mutate({ prompt: videoPrompt })}
                  disabled={!videoPrompt.trim() || generateVideo.isPending}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                >
                  {generateVideo.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Video
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="caption">
            <Card className="bg-white shadow-sm border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  Generate AI Caption
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="captionPrompt">What should the caption be about?</Label>
                  <Textarea
                    id="captionPrompt"
                    placeholder="E.g., Write an engaging Instagram caption about launching a new fitness app..."
                    value={captionPrompt}
                    onChange={(e) => setCaptionPrompt(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
                <Button
                  onClick={() => generateCaption.mutate({ prompt: captionPrompt })}
                  disabled={!captionPrompt.trim() || generateCaption.isPending}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  {generateCaption.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Caption
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

