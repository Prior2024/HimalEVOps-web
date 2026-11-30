import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// 1. TELL NEXT.JS WHICH POSTS EXIST
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

// 2. DYNAMIC SEO FOR EACH POST
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);

  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

// 3. THE ACTUAL PAGE
export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);

  // This is the fix: If no post is found, stop rendering.
  if (!post) {
    notFound(); 
  }

  // TypeScript now knows for a fact that `post` exists below this line.
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <Link href="/blog" className="text-[#DC143C] font-mono text-sm hover:underline mb-8 inline-block">
        ← Back to all posts
      </Link>
      
      <h1 className="text-4xl md:text-6xl font-bold text-white font-space mb-4 leading-tight">
        {post.title}
      </h1>
      <p className="text-gray-500 font-mono mb-8">{post.date}</p>

      <div className="relative h-[400px] w-full rounded-3xl overflow-hidden mb-12 border border-white/10">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
      </div>

      <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-6">
        {post.content.map((paragraph: string, index: number) => (
          <p key={index} className="leading-relaxed">{paragraph}</p>
        ))}
      </div>
    </div>
  );
}