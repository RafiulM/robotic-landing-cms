"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Save, Eye, ArrowLeft } from "lucide-react";
import MDEditor from "@uiw/react-md-editor";
import Link from "next/link";
import { z } from "zod";

const postSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title must be less than 255 characters"),
  slug: z.string().min(1, "Slug is required").max(255, "Slug must be less than 255 characters"),
  excerpt: z.string().max(500, "Excerpt must be less than 500 characters").optional(),
  markdownContent: z.string().min(1, "Content is required"),
  featuredImage: z.string().url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published"]),
});

export default function NewBlogPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    markdownContent: "",
    featuredImage: "",
    status: "draft" as "draft" | "published",
  });

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title && !formData.slug) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title, formData.slug]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    try {
      postSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path.length > 0) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent, action: "save" | "publish") => {
    e.preventDefault();

    const status = action === "publish" ? "published" : "draft";
    const submitData = { ...formData, status };

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (data.success) {
        router.push("/dashboard/blogs");
      } else {
        setErrors({ submit: data.error || "Failed to create post" });
      }
    } catch (error) {
      console.error("Error creating post:", error);
      setErrors({ submit: "Failed to create post" });
    } finally {
      setLoading(false);
    }
  };

  const getPreviewUrl = () => {
    if (formData.slug) {
      return `/blog/${formData.slug}`;
    }
    return "#";
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/dashboard/blogs">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Posts
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create New Post</h1>
            <p className="text-muted-foreground">
              Write and publish your blog post
            </p>
          </div>
        </div>
      </div>

      {errors.submit && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{errors.submit}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={(e) => handleSubmit(e, "save")}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Post Content</CardTitle>
                <CardDescription>
                  Write your post content in markdown format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="Enter post title..."
                    className={errors.title ? "border-destructive" : ""}
                  />
                  {errors.title && (
                    <p className="text-sm text-destructive mt-1">{errors.title}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => handleInputChange("excerpt", e.target.value)}
                    placeholder="Brief description of the post (optional)..."
                    rows={3}
                    className={errors.excerpt ? "border-destructive" : ""}
                  />
                  {errors.excerpt && (
                    <p className="text-sm text-destructive mt-1">{errors.excerpt}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {formData.excerpt.length}/500 characters
                  </p>
                </div>

                <div>
                  <Label htmlFor="content">Content *</Label>
                  <div className="border rounded-lg overflow-hidden">
                    <MDEditor
                      value={formData.markdownContent}
                      onChange={(value) => handleInputChange("markdownContent", value || "")}
                      height={400}
                      preview="edit"
                      hideToolbar={false}
                      visibleDragBar={false}
                    />
                  </div>
                  {errors.markdownContent && (
                    <p className="text-sm text-destructive mt-1">{errors.markdownContent}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publish Settings</CardTitle>
                <CardDescription>
                  Configure how and when your post is published
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="slug">URL Slug *</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => handleInputChange("slug", e.target.value)}
                    placeholder="url-friendly-slug"
                    className={errors.slug ? "border-destructive" : ""}
                  />
                  {errors.slug && (
                    <p className="text-sm text-destructive mt-1">{errors.slug}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    This will be part of the URL: /blog/{formData.slug || "your-slug"}
                  </p>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: "draft" | "published") =>
                      handleInputChange("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">Draft</Badge>
                          <span>Save as draft</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="published">
                        <div className="flex items-center gap-2">
                          <Badge variant="default">Published</Badge>
                          <span>Publish immediately</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="featuredImage">Featured Image URL</Label>
                  <Input
                    id="featuredImage"
                    value={formData.featuredImage}
                    onChange={(e) => handleInputChange("featuredImage", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    type="url"
                    className={errors.featuredImage ? "border-destructive" : ""}
                  />
                  {errors.featuredImage && (
                    <p className="text-sm text-destructive mt-1">{errors.featuredImage}</p>
                  )}
                </div>

                <div className="pt-4 border-t space-y-2">
                  <Button
                    type="button"
                    onClick={(e) => handleSubmit(e, "save")}
                    disabled={loading}
                    className="w-full"
                    variant="outline"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Draft
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    onClick={(e) => handleSubmit(e, "publish")}
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 mr-2" />
                        Publish Post
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {formData.slug && (
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <Link
                    href={getPreviewUrl()}
                    target="_blank"
                    className="text-primary hover:underline flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Preview
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}