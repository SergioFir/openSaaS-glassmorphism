import * as React from 'react';
import { cn } from '../../lib/utils';

export interface CreatorProfileProps {
  name: string;
  avatar?: string;
  assetsCount: number;
  totalSales: number;
  verified?: boolean;
  bio?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CreatorProfile({
  name,
  avatar,
  assetsCount,
  totalSales,
  verified = false,
  bio,
  size = 'md',
  className,
}: CreatorProfileProps) {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const avatarSizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div
      className={cn(
        'border-5 border-border bg-card shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-100',
        sizeClasses[size],
        className
      )}
    >
      <div className='flex items-start gap-4'>
        {/* Avatar */}
        <div
          className={cn(
            'border-3 border-border bg-muted flex-shrink-0 overflow-hidden',
            avatarSizes[size]
          )}
        >
          {avatar ? (
            <img src={avatar} alt={name} className='w-full h-full object-cover' />
          ) : (
            <div className='w-full h-full flex items-center justify-center text-2xl font-black text-muted-foreground'>
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Info */}
        <div className='flex-1 min-w-0'>
          <div className='flex items-center gap-2 mb-2'>
            <h3 className='font-black text-xl uppercase tracking-tight truncate'>{name}</h3>
            {verified && (
              <span className='px-2 py-1 bg-success text-success-foreground border-2 border-border text-xs font-bold uppercase flex-shrink-0'>
                ✓
              </span>
            )}
          </div>

          {bio && <p className='text-sm text-muted-foreground mb-3 line-clamp-2'>{bio}</p>}

          {/* Stats */}
          <div className='flex gap-3'>
            <div className='px-3 py-1 border-3 border-border bg-background shadow-brutal-sm'>
              <span className='font-black text-sm'>{assetsCount}</span>
              <span className='text-xs uppercase ml-1 text-muted-foreground font-bold'>Assets</span>
            </div>
            <div className='px-3 py-1 border-3 border-border bg-background shadow-brutal-sm'>
              <span className='font-black text-sm'>${totalSales}</span>
              <span className='text-xs uppercase ml-1 text-muted-foreground font-bold'>Sales</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
