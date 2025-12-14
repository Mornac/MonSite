'use client';

import React from 'react';
import BlogSectionButton from '../uiStyled/blog-section-button';
import SafeImage from '@/components/uiStyled/SafeImage';

type MediaType = 'IMAGE' | 'VIDEO' | null | undefined;

interface BlogCardProps {
  title: string;
  excerpt: string;
  image?: string | null;
  mediaUrl?: string | null;
  mediaType?: MediaType;
  link: string;
}

export default function BlogSectionCard({
  title,
  excerpt,
  image,
  mediaUrl,
  mediaType,
  link,
}: BlogCardProps) {
  const normalizedImage = image || (mediaType !== 'VIDEO' ? mediaUrl : null);
  const showVideo = !image && mediaType === 'VIDEO' && mediaUrl;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col">
      <div className="w-full h-56 bg-black flex items-center justify-center">
        {showVideo ? (
          <video
            src={mediaUrl ?? undefined}
            className="w-full h-full object-cover"
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <SafeImage
            src={normalizedImage || undefined}
            alt={title}
            width={400}
            height={250}
            className="w-full h-56 object-contain bg-white"
            unoptimized
          />
        )}
      </div>

      <div className="p-6 flex flex-col justify-between flex-1 text-center">
        <div>
          <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
          <p className="text-gray-600 mb-4">{excerpt}</p>
        </div>

        <BlogSectionButton href={link}>Lire la suite</BlogSectionButton>
      </div>
    </div>
  );
}
