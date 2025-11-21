import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/db';
import { blogPost, user } from '@/db/schema';
import { eq, and, isNull } from 'drizzle-orm';
import { auth } from '@/lib/auth';

// GET /api/blogs/[id] - Get a single blog post
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Find the blog post
    const [post] = await db
      .select({
        id: blogPost.id,
        title: blogPost.title,
        slug: blogPost.slug,
        excerpt: blogPost.excerpt,
        markdownContent: blogPost.markdownContent,
        htmlContent: blogPost.htmlContent,
        featuredImage: blogPost.featuredImage,
        status: blogPost.status,
        publishedAt: blogPost.publishedAt,
        createdAt: blogPost.createdAt,
        updatedAt: blogPost.updatedAt,
        author: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        },
      })
      .from(blogPost)
      .leftJoin(user, eq(blogPost.authorId, user.id))
      .where(eq(blogPost.id, id));

    if (!post) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }

    // If post is not published, check if user is authenticated and is the author
    if (post.status !== 'published') {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      if (!session || session.user.id !== post.author.id) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized access to draft post' },
          { status: 403 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog post' },
      { status: 500 }
    );
  }
}

// PUT /api/blogs/[id] - Update a blog post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check authentication
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = params;
    const body = await request.json();

    // Check if post exists and user is the author
    const [existingPost] = await db
      .select()
      .from(blogPost)
      .where(eq(blogPost.id, id));

    if (!existingPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }

    if (existingPost.authorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Only the author can edit this post' },
        { status: 403 }
      );
    }

    // Validation schema
    const updatePostSchema = z.object({
      title: z.string().min(1, 'Title is required').max(255).optional(),
      slug: z.string().min(1, 'Slug is required').max(255).optional(),
      excerpt: z.string().max(500).optional(),
      markdownContent: z.string().min(1, 'Content is required').optional(),
      htmlContent: z.string().optional(),
      featuredImage: z.string().url().optional(),
      status: z.enum(['draft', 'published', 'archived']).optional(),
    });

    const validatedData = updatePostSchema.parse(body);

    // Prepare update data
    const updateData: any = {
      updatedAt: new Date(),
      ...validatedData,
    };

    // Set publishedAt if status is changing to published
    if (validatedData.status === 'published' && existingPost.status !== 'published') {
      updateData.publishedAt = new Date();
    }

    // Update the blog post
    const [updatedPost] = await db
      .update(blogPost)
      .set(updateData)
      .where(eq(blogPost.id, id))
      .returning();

    return NextResponse.json({
      success: true,
      data: updatedPost,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation error',
          details: error.errors,
        },
        { status: 400 }
      );
    }

    console.error('Error updating blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

// DELETE /api/blogs/[id] - Delete a blog post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check authentication
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = params;

    // Check if post exists and user is the author
    const [existingPost] = await db
      .select()
      .from(blogPost)
      .where(eq(blogPost.id, id));

    if (!existingPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }

    if (existingPost.authorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Only the author can delete this post' },
        { status: 403 }
      );
    }

    // Delete the blog post
    await db.delete(blogPost).where(eq(blogPost.id, id));

    return NextResponse.json({
      success: true,
      message: 'Blog post deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}