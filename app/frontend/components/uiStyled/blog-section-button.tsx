'use client';

import React from 'react';
import {Button} from '@/components/ui/button';

type ButtonVariant = React.ComponentProps<typeof Button>['variant'];
type ButtonSize = React.ComponentProps<typeof Button>['size'];

interface BlogSectionButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export default function BlogSectionButton({
  children,
  href,
  onClick,
  variant = 'default',
  size = 'default',
}: BlogSectionButtonProps) {
  return (
    <Button href={href} onClick={onClick} variant={variant} size={size}>
      {children}
    </Button>
  );
}
