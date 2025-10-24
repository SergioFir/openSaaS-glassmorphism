import React from 'react';
import { CategoryBadge } from '../../components/ui/category-badge';

const categories = [
  { name: 'Icons', count: 847, variant: 'primary' as const, rotation: 'left' as const },
  { name: 'UI Kits', count: 234, variant: 'secondary' as const, rotation: 'right' as const },
  { name: 'Illustrations', count: 562, variant: 'accent' as const, rotation: 'none' as const },
  { name: 'Fonts', count: 189, variant: 'success' as const, rotation: 'left' as const },
  { name: 'Mockups', count: 423, variant: 'primary' as const, rotation: 'right' as const },
  { name: 'Patterns', count: 356, variant: 'secondary' as const, rotation: 'none' as const },
  { name: '3D Assets', count: 198, variant: 'accent' as const, rotation: 'left' as const },
  { name: 'Templates', count: 445, variant: 'success' as const, rotation: 'right' as const },
];

export default function Categories() {
  return (
    <section className='py-20 px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='mb-12 text-center'>
          <h2 className='text-5xl md:text-6xl font-black mb-4 uppercase'>
            BROWSE BY CATEGORY
          </h2>
          <p className='text-xl text-muted-foreground font-medium max-w-2xl mx-auto'>
            Find exactly what you need. From icons to templates.
          </p>
        </div>

        {/* Categories */}
        <div className='flex flex-wrap justify-center gap-4 mb-12'>
          {categories.map((category, index) => (
            <CategoryBadge
              key={index}
              variant={category.variant}
              size='lg'
              rotation={category.rotation}
              count={category.count}
            >
              {category.name}
            </CategoryBadge>
          ))}
        </div>

        {/* Featured Category Showcase */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-16'>
          {/* Large Featured */}
          <div className='md:col-span-2 border-6 border-border bg-primary text-primary-foreground p-12 shadow-brutal-xl hover:shadow-brutal-xl hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-100 rotate-brutal-1 cursor-pointer'>
            <span className='inline-block px-4 py-2 bg-background text-foreground border-3 border-border shadow-brutal-sm font-black text-xs uppercase mb-4'>
              FEATURED
            </span>
            <h3 className='text-4xl md:text-5xl font-black mb-4 uppercase'>BRUTAL ICON PACK</h3>
            <p className='text-lg mb-6 opacity-90'>500+ hand-crafted icons. Sharp. Bold. Perfect.</p>
            <div className='flex items-center gap-4'>
              <span className='text-3xl font-black'>$49</span>
              <button className='px-6 py-3 bg-background text-foreground border-3 border-border shadow-brutal font-black uppercase text-sm hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all duration-100'>
                VIEW PACK →
              </button>
            </div>
          </div>

          {/* Small Featured */}
          <div className='border-5 border-border bg-accent text-accent-foreground p-8 shadow-brutal-lg hover:shadow-brutal-xl hover:translate-x-[-3px] hover:translate-y-[-3px] transition-all duration-100 rotate-brutal-r-1 cursor-pointer'>
            <span className='inline-block px-3 py-1 bg-background text-foreground border-3 border-border shadow-brutal-sm font-black text-xs uppercase mb-4'>
              NEW
            </span>
            <h3 className='text-2xl font-black mb-3 uppercase'>UI KIT 2025</h3>
            <p className='text-sm mb-4'>Modern components. Zero BS.</p>
            <span className='text-2xl font-black'>$39</span>
          </div>
        </div>
      </div>
    </section>
  );
}
