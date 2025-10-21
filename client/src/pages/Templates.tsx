import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, FileText, Trash2, Loader2, Image, MessageSquare } from "lucide-react";

export default function Templates() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [imagePrompt, setImagePrompt] = useState("");
  const [captionPrompt, setCaptionPrompt] = useState("");

  const { data: templates, isLoading } = trpc.templates.list.useQuery();
  const utils = trpc.useUtils();

  const createTemplate = trpc.templates.create.useMutation({
    onSuccess: () => {
      toast.success("Template created successfully!");
      setOpen(false);
      setName("");
      setCategory("");
      setImagePrompt("");
      setCaptionPrompt("");
      utils.templates.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create template");
    },
  });

  const deleteTemplate = trpc.templates.delete.useMutation({
    onSuccess: () => {
      toast.success("Template deleted");
      utils.templates.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete template");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      toast.error("Please provide a template name");
      return;
    }
    if (!imagePrompt && !captionPrompt) {
      toast.error("Please provide at least one prompt");
      return;
    }
    createTemplate.mutate({ name, category, imagePrompt, captionPrompt });
  };

  const predefinedTemplates = [
    {
      name: "Product Launch",
      category: "Marketing",
      imagePrompt: "Professional product photography with clean background and dramatic lighting",
      captionPrompt: "Write an exciting announcement for a new product launch with call-to-action",
    },
    {
      name: "Behind the Scenes",
      category: "Engagement",
      imagePrompt: "Candid behind-the-scenes photo showing the creative process",
      captionPrompt: "Write a casual, authentic caption showing the human side of the business",
    },
    {
      name: "Testimonial",
      category: "Social Proof",
      imagePrompt: "Customer testimonial graphic with quote overlay",
      captionPrompt: "Write a compelling testimonial post highlighting customer success",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Content Templates
            </h1>
            <p className="text-slate-600 mt-2">
              Create and manage reusable templates for your content generation.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                <Plus className="h-4 w-4 mr-2" />
                Create Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Content Template</DialogTitle>
                <DialogDescription>
                  Save reusable prompts for consistent content generation.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Template Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Product Launch Post"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="e.g., Marketing, Engagement"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imagePrompt">Image Prompt</Label>
                  <Textarea
                    id="imagePrompt"
                    placeholder="Describe the type of image to generate..."
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="captionPrompt">Caption Prompt</Label>
                  <Textarea
                    id="captionPrompt"
                    placeholder="Describe the type of caption to generate..."
                    value={captionPrompt}
                    onChange={(e) => setCaptionPrompt(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createTemplate.isPending}
                >
                  {createTemplate.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Template"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Predefined Templates */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-600" />
              Suggested Templates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {predefinedTemplates.map((template, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-semibold mb-1">{template.name}</h3>
                  <p className="text-xs text-purple-600 mb-2">{template.category}</p>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-2">
                    {template.imagePrompt}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full text-xs"
                    onClick={() => {
                      setName(template.name);
                      setCategory(template.category);
                      setImagePrompt(template.imagePrompt);
                      setCaptionPrompt(template.captionPrompt);
                      setOpen(true);
                    }}
                  >
                    Use This Template
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Templates */}
        <Card className="bg-white shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Your Templates</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
              </div>
            ) : templates && templates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        {template.category && (
                          <p className="text-xs text-blue-600 mt-1">{template.category}</p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteTemplate.mutate({ id: template.id })}
                        disabled={deleteTemplate.isPending}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {template.imagePrompt && (
                        <div className="flex items-start gap-2">
                          <Image className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <p className="text-xs text-slate-600 line-clamp-2">
                            {template.imagePrompt}
                          </p>
                        </div>
                      )}
                      {template.captionPrompt && (
                        <div className="flex items-start gap-2">
                          <MessageSquare className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <p className="text-xs text-slate-600 line-clamp-2">
                            {template.captionPrompt}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No templates created yet</p>
                <Button
                  onClick={() => setOpen(true)}
                  className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-500"
                >
                  Create Your First Template
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

