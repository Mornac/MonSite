'use client';

import React from 'react';
import BlogSectionButton from '@/components/uiStyled/blog-section-button';
import SafeImage from '@/components/uiStyled/SafeImage';

interface ActionCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ActionSectionCard({
  title,
  description,
  image,
  link,
}: ActionCardProps) {
  const normalizedImage = image || '/logozafira.png';
  const isVideo = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(normalizedImage);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col w-[360px] min-h-[520px]">
      {/* Image fixe */}
      <div className="relative w-full h-56 bg-[var(--color-bg-alt)] rounded-t-2xl overflow-hidden">
        {isVideo ? (
          <video
            src={normalizedImage}
            className="h-full w-full object-contain"
            controls
            preload="metadata"
          />
        ) : (
          <SafeImage
            src={normalizedImage}
            alt={title}
            fill
            className="object-contain p-4"
            unoptimized
          />
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>

        {/* Bouton centré */}
        <div className="flex justify-center mt-4">
          <BlogSectionButton href={link}>
            En savoir plus
          </BlogSectionButton>
        </div>
      </div>
    </div>
  );
}
