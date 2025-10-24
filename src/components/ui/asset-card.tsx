import * as React from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from './card';

export interface AssetCardProps {
  title: string;
  creator: string;
  price: number;
  image?: string;
  category: string;
  downloads?: number;
  featured?: boolean;
  className?: string;
  onClick?: () => void;
}

export function AssetCard({
  title,
  creator,
  price,
  image,
  category,
  downloads = 0,
  featured = false,
  className,
  onClick,
}: AssetCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer overflow-hidden group',
        featured && 'rotate-brutal-1 border-6',
        className
      )}
      variant={featured ? 'accent' : 'default'}
      onClick={onClick}
    >
      {/* Asset Preview */}
      <div
        className={cn(
          'aspect-square bg-muted border-b-5 border-border relative overflow-hidden',
          !image && 'flex items-center justify-center'
        )}
      >
        {image ? (
          <img src={image} alt={title} className='w-full h-full object-cover' />
        ) : (
          <div className='text-6xl font-black text-muted-foreground opacity-20'>ASSET</div>
        )}

        {/* Category Badge */}
        <div className='absolute top-3 left-3'>
          <span className='px-3 py-1 bg-secondary text-secondary-foreground border-3 border-border shadow-brutal-sm font-bold text-xs uppercase'>
            {category}
          </span>
        </div>

        {/* Featured Badge */}
        {featured && (
          <div className='absolute top-3 right-3'>
            <span className='px-3 py-1 bg-primary text-primary-foreground border-3 border-border shadow-brutal-sm font-bold text-xs uppercase rotate-brutal-r-2'>
              HOT
            </span>
          </div>
        )}
      </div>

      <CardContent className='p-4'>
        {/* Title */}
        <h3 className='font-black text-lg mb-2 uppercase tracking-tight line-clamp-1'>{title}</h3>

        {/* Creator */}
        <p className='text-sm text-muted-foreground mb-3 font-medium'>by {creator}</p>

        {/* Stats & Price Row */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <span className='text-xs font-bold uppercase text-muted-foreground'>{downloads} DL</span>
          </div>
          <div className='px-4 py-2 bg-foreground text-background border-3 border-border shadow-brutal-sm font-black text-sm'>
            ${price}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
