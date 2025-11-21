"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Save, Eye, ArrowLeft, Trash2 } from "lucide-react";
import MDEditor from "@uiw/react-md-editor";
import Link from "next/link";
import { z } from "zod";

const postSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title must be less than 255 characters"),
  slug: z.string().min(1, "Slug is required").max(255, "Slug must be less than 255 characters"),
  excerpt: z.string().max(500, "Excerpt must be less than 500 characters").optional(),
  markdownContent: z.string().min(1, "Content is required"),
  featuredImage: z.string().url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]),
});

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  markdownContent: string;
  featuredImage?: string;
  status: 'draft' | 'published' | 'archived';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export default function EditBlogPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [post, setPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    markdownContent: "",
    featuredImage: "",
    status: "draft" as "draft" | "published" | "archived",
  });

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      setFetchLoading(true);
      const response = await fetch(`/api/blogs/${postId}`);
      const data = await response.json();

      if (data.success) {
        setPost(data.data);
        setFormData({
          title: data.data.title,
          slug: data.data.slug,
          excerpt: data.data.excerpt || "",
          markdownContent: data.data.markdownContent,
          featuredImage: data.data.featuredImage || "",
          status: data.data.status,
        });
      } else {
        setErrors({ fetch: data.error || "Failed to fetch post" });
      }
    } catch (error) {
      console.error("Error fetching post:", error);
      setErrors({ fetch: "Failed to fetch post" });
    } finally {
      setFetchLoading(false);
    }
  };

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

  const handleSubmit = async (e: React.FormEvent, action: "save" | "publish" | "unpublish") => {
    e.preventDefault();

    let status = formData.status;
    if (action === "publish") {
      status = "published";
    } else if (action === "unpublish") {
      status = "draft";
    }

    const submitData = { ...formData, status };

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/blogs/${postId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (data.success) {
        // Update the local post data
        setPost(data.data);
        setFormData({
          title: data.data.title,
          slug: data.data.slug,
          excerpt: data.data.excerpt || "",
          markdownContent: data.data.markdownContent,
          featuredImage: data.data.featuredImage || "",
          status: data.data.status,
        });
      } else {
        setErrors({ submit: data.error || "Failed to update post" });
      }
    } catch (error) {
      console.error("Error updating post:", error);
      setErrors({ submit: "Failed to update post" });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`/api/blogs/${postId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        router.push("/dashboard/blogs");
      } else {
        alert(data.error || "Failed to delete post");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post");
    }
  };

  const getPreviewUrl = () => {
    if (formData.slug) {
      return `/blog/${formData.slug}`;
    }
    return "#";
  };

  if (fetchLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (errors.fetch || !post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-destructive mb-4">{errors.fetch || "Post not found"}</p>
          <Link href="/dashboard/blogs">
            <Button>Back to Posts</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/blogs">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Posts
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Edit Post</h1>
              <p className="text-muted-foreground">
                Modify your blog post content and settings
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={post.status === "published" ? "default" : "secondary"}>
              {post.status}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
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
                  Edit your post content in markdown format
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
                    onValueChange={(value: "draft" | "published" | "archived") =>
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
                          <span>Published and visible</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="archived">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Archived</Badge>
                          <span>Archived (not visible)</span>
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
                    type="submit"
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
                        Save Changes
                      </>
                    )}
                  </Button>

                  {formData.status !== "published" && (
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
                  )}

                  {formData.status === "published" && (
                    <Button
                      type="button"
                      onClick={(e) => handleSubmit(e, "unpublish")}
                      disabled={loading}
                      className="w-full"
                      variant="secondary"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Unpublishing...
                        </>
                      ) : (
                        "Unpublish Post"
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Post Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span>{new Date(post.updatedAt).toLocaleDateString()}</span>
                </div>
                {post.publishedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Published:</span>
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {formData.slug && post.status === "published" && (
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
                    View Live Post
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