import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/db';
import { blogPost, user } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { auth } from '@/lib/auth';

// GET /api/blogs - List all blog posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'published';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = (page - 1) * limit;

    const posts = await db
      .select({
        id: blogPost.id,
        title: blogPost.title,
        slug: blogPost.slug,
        excerpt: blogPost.excerpt,
        featuredImage: blogPost.featuredImage,
        status: blogPost.status,
        publishedAt: blogPost.publishedAt,
        createdAt: blogPost.createdAt,
        updatedAt: blogPost.updatedAt,
        author: {
          name: user.name,
          email: user.email,
          image: user.image,
        },
      })
      .from(blogPost)
      .leftJoin(user, eq(blogPost.authorId, user.id))
      .where(eq(blogPost.status, status as any))
      .orderBy(desc(blogPost.publishedAt || blogPost.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total: posts.length,
      },
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}

// POST /api/blogs - Create a new blog post
export async function POST(request: NextRequest) {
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

    const body = await request.json();

    // Validation schema
    const createPostSchema = z.object({
      title: z.string().min(1, 'Title is required').max(255),
      slug: z.string().min(1, 'Slug is required').max(255),
      excerpt: z.string().max(500).optional(),
      markdownContent: z.string().min(1, 'Content is required'),
      featuredImage: z.string().url().optional(),
      status: z.enum(['draft', 'published']).default('draft'),
    });

    const validatedData = createPostSchema.parse(body);

    // Create the blog post
    const [newPost] = await db.insert(blogPost).values({
      title: validatedData.title,
      slug: validatedData.slug,
      excerpt: validatedData.excerpt,
      markdownContent: validatedData.markdownContent,
      featuredImage: validatedData.featuredImage,
      status: validatedData.status,
      authorId: session.user.id,
      publishedAt: validatedData.status === 'published' ? new Date() : null,
    }).returning();

    return NextResponse.json({
      success: true,
      data: newPost,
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

    console.error('Error creating blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}