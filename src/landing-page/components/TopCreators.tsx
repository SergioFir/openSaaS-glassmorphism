import React from 'react';
import { CreatorProfile } from '../../components/ui/creator-profile';

const topCreators = [
  {
    name: 'DesignBeast',
    assetsCount: 47,
    totalSales: 12400,
    verified: true,
    bio: 'Brutal design specialist. Icons that slap. No compromises.',
  },
  {
    name: 'PixelPunk',
    assetsCount: 32,
    totalSales: 9800,
    verified: true,
    bio: 'UI kits for rebels. Making interfaces uncomfortable since 2020.',
  },
  {
    name: 'ArtBrutal',
    assetsCount: 28,
    totalSales: 8500,
    verified: true,
    bio: 'Illustrations with attitude. Harsh lines, bold statements.',
  },
  {
    name: 'TypeSlap',
    assetsCount: 19,
    totalSales: 6200,
    verified: false,
    bio: 'Typography that punches you in the face. Bold. Raw. Unapologetic.',
  },
];

export default function TopCreators() {
  return (
    <section className='py-20 px-6 lg:px-8 bg-muted/30'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='mb-12'>
          <div className='inline-block mb-6'>
            <span className='px-6 py-2 bg-accent text-accent-foreground border-3 border-border shadow-brutal font-black uppercase text-sm rotate-brutal-1 inline-block'>
              ⭐ Hall of Fame
            </span>
          </div>
          <h2 className='text-5xl md:text-6xl font-black mb-4 uppercase'>
            TOP CREATORS
          </h2>
          <p className='text-xl text-muted-foreground font-medium max-w-2xl'>
            The artists making waves. The designers pushing boundaries. The creators shipping pixels.
          </p>
        </div>

        {/* Creators Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
          {topCreators.map((creator, index) => (
            <CreatorProfile
              key={index}
              name={creator.name}
              assetsCount={creator.assetsCount}
              totalSales={creator.totalSales}
              verified={creator.verified}
              bio={creator.bio}
              size='md'
            />
          ))}
        </div>

        {/* CTA */}
        <div className='text-center md:text-left'>
          <button className='px-8 py-4 bg-secondary text-secondary-foreground border-5 border-border shadow-brutal-lg hover:shadow-brutal-xl hover:translate-x-[-3px] hover:translate-y-[-3px] transition-all duration-100 font-black uppercase text-lg rotate-brutal-r-1'>
            BECOME A CREATOR →
          </button>
        </div>
      </div>
    </section>
  );
}
