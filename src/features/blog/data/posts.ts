/// <reference types="vite/client" />

import matter from "gray-matter";

import type { Post, PostMetadata } from "@/features/blog/types/post";

const mdxFiles = import.meta.glob("../content/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(fileContent: string) {
  const file = matter(fileContent);

  return {
    metadata: file.data as PostMetadata,
    content: file.content,
  };
}

function getMDXData(): Post[] {
  return Object.entries(mdxFiles).map(([filePath, rawContent]) => {
    const { metadata, content } = parseFrontmatter(rawContent);
    const fileName = filePath.split("/").pop() ?? filePath;
    const slug = fileName.replace(/\.mdx$/, "");

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getAllPosts() {
  return getMDXData().sort((a, b) => {
    if (a.metadata.pinned && !b.metadata.pinned) return -1;
    if (!a.metadata.pinned && b.metadata.pinned) return 1;

    return (
      new Date(b.metadata.createdAt).getTime() -
      new Date(a.metadata.createdAt).getTime()
    );
  });
}

export function getPostBySlug(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getPostsByCategory(category: string) {
  return getAllPosts().filter((post) => post.metadata?.category === category);
}

export function findNeighbour(posts: Post[], slug: string) {
  const len = posts.length;

  for (let i = 0; i < len; ++i) {
    if (posts[i].slug === slug) {
      return {
        previous: i > 0 ? posts[i - 1] : null,
        next: i < len - 1 ? posts[i + 1] : null,
      };
    }
  }

  return { previous: null, next: null };
}
