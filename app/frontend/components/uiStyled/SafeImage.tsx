'use client';

import Image, {type ImageProps} from 'next/image';
import {useState} from 'react';

type SafeImageProps = Omit<ImageProps, 'src'> & {
  src?: ImageProps['src'];
  fallbackSrc?: ImageProps['src'];
};

export default function SafeImage({
  src,
  fallbackSrc = '/images/placeholder.jpg',
  onError,
  alt,
  ...rest
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState<ImageProps['src']>(
    src ?? fallbackSrc,
  );

  return (
    <Image
      {...rest}
      alt={alt ?? ''}
      src={currentSrc ?? fallbackSrc}
      onError={(event) => {
        if (onError) onError(event);
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
