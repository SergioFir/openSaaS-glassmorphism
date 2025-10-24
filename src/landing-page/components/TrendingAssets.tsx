import React from 'react';
import { AssetCard } from '../../components/ui/asset-card';

const trendingAssets = [
  {
    id: 1,
    title: 'Brutal Icon Pack',
    creator: 'DesignBeast',
    price: 29,
    category: 'Icons',
    downloads: 1243,
    featured: true,
  },
  {
    id: 2,
    title: 'Neo UI Kit',
    creator: 'PixelPunk',
    price: 49,
    category: 'UI Kit',
    downloads: 892,
    featured: false,
  },
  {
    id: 3,
    title: 'Harsh Illustrations',
    creator: 'ArtBrutal',
    price: 39,
    category: 'Illustrations',
    downloads: 654,
    featured: true,
  },
  {
    id: 4,
    title: 'Raw Mockups',
    creator: 'MockMaster',
    price: 19,
    category: 'Mockups',
    downloads: 543,
    featured: false,
  },
  {
    id: 5,
    title: 'Bold Typography',
    creator: 'TypeSlap',
    price: 35,
    category: 'Fonts',
    downloads: 789,
    featured: false,
  },
  {
    id: 6,
    title: 'Brutal Patterns',
    creator: 'PatternPro',
    price: 24,
    category: 'Patterns',
    downloads: 432,
    featured: false,
  },
];

export default function TrendingAssets() {
  return (
    <section className='py-20 px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='mb-12 text-center'>
          <div className='inline-block mb-6'>
            <span className='px-6 py-2 bg-primary text-primary-foreground border-3 border-border shadow-brutal font-black uppercase text-sm rotate-brutal-r-1 inline-block'>
              🔥 Hot Right Now
            </span>
          </div>
          <h2 className='text-5xl md:text-6xl font-black mb-4 uppercase'>
            TRENDING ASSETS
          </h2>
          <p className='text-xl text-muted-foreground font-medium max-w-2xl mx-auto'>
            Most downloaded assets this week. These pixels are on fire.
          </p>
        </div>

        {/* Assets Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {trendingAssets.map((asset) => (
            <AssetCard
              key={asset.id}
              title={asset.title}
              creator={asset.creator}
              price={asset.price}
              category={asset.category}
              downloads={asset.downloads}
              featured={asset.featured}
            />
          ))}
        </div>

        {/* CTA */}
        <div className='mt-12 text-center'>
          <button className='px-8 py-4 bg-foreground text-background border-5 border-border shadow-brutal-lg hover:shadow-brutal-xl hover:translate-x-[-3px] hover:translate-y-[-3px] transition-all duration-100 font-black uppercase text-lg'>
            BROWSE ALL ASSETS →
          </button>
        </div>
      </div>
    </section>
  );
}
