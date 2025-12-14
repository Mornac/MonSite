import React from 'react';
import Image from 'next/image';
import BlogSectionButton from '../uiStyled/blog-section-button.ssr';

interface BlogCardProps {
  title: string;
  excerpt: string;
  image?: string | null;
  mediaUrl?: string | null;
  mediaType?: 'IMAGE' | 'VIDEO' | null;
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
  const normalizedImage =
    image || (mediaType && mediaType !== 'VIDEO' ? mediaUrl : null);
  const showVideo = !image && mediaType === 'VIDEO' && mediaUrl;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col">
      {/* Media */}
      <div className="w-full h-56 relative bg-black">
        {showVideo ? (
          <video
            src={mediaUrl ?? undefined}
            className="w-full h-full object-cover"
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <Image
            src={normalizedImage || '/images/placeholder.jpg'}
            alt={title}
            fill
            className="object-cover rounded-t-2xl"
            unoptimized
          />
        )}
      </div>

      {/* Contenu centré */}
      <div className="p-6 text-center">
        <h3 className="text-xl md:text-2xl font-semibold break-words">
          {title}
        </h3>

        <p className="text-gray-600 mb-4 break-words">{excerpt}</p>

        <BlogSectionButton href={link}>
          Lire la suite
        </BlogSectionButton>
      </div>
    </div>
  );
}
