import React from 'react';

const steps = [
  {
    number: '01',
    title: 'SIGN UP',
    description: 'Create your account. Free. Easy. No credit card needed.',
    color: 'bg-primary text-primary-foreground',
  },
  {
    number: '02',
    title: 'UPLOAD ASSETS',
    description: 'Drop your designs. Set your price. Keep 80% of every sale.',
    color: 'bg-secondary text-secondary-foreground',
  },
  {
    number: '03',
    title: 'GET PAID',
    description: 'Sell your work. Build your audience. Cash out instantly.',
    color: 'bg-accent text-accent-foreground',
  },
];

export default function HowItWorks() {
  return (
    <section className='py-20 px-6 lg:px-8 bg-foreground text-background'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='mb-16 text-center'>
          <h2 className='text-5xl md:text-6xl font-black mb-4 uppercase'>
            HOW IT WORKS
          </h2>
          <p className='text-xl font-medium max-w-2xl mx-auto opacity-80'>
            Three steps. Zero complexity. Maximum profit.
          </p>
        </div>

        {/* Steps */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
          {steps.map((step, index) => (
            <div
              key={index}
              className='relative'
            >
              {/* Connector Arrow (desktop only) */}
              {index < steps.length - 1 && (
                <div className='hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10'>
                  <div className='text-4xl font-black opacity-50'>→</div>
                </div>
              )}

              {/* Step Card */}
              <div
                className={`${step.color} border-5 border-background p-8 shadow-[8px_8px_0_0_rgba(255,255,255,0.3)] hover:shadow-[12px_12px_0_0_rgba(255,255,255,0.3)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-100`}
              >
                {/* Number */}
                <div className='text-7xl font-black mb-4 opacity-20'>{step.number}</div>

                {/* Title */}
                <h3 className='text-3xl font-black mb-4 uppercase'>{step.title}</h3>

                {/* Description */}
                <p className='text-lg font-medium opacity-90'>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className='text-center'>
          <button className='px-10 py-5 bg-background text-foreground border-5 border-background shadow-[8px_8px_0_0_rgba(255,255,255,0.3)] hover:shadow-[12px_12px_0_0_rgba(255,255,255,0.3)] hover:translate-x-[-3px] hover:translate-y-[-3px] transition-all duration-100 font-black uppercase text-xl'>
            START SELLING TODAY →
          </button>
        </div>
      </div>
    </section>
  );
}
