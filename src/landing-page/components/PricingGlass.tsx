import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';

const pricingPlans = [
  {
    name: 'Personal',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individuals getting started',
    features: [
      '10 GB storage',
      '5 GB file upload limit',
      'Basic file sharing',
      '30-day version history',
      'Mobile & desktop apps',
    ],
    cta: 'Start Free',
    variant: 'default' as const,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: 'month',
    description: 'For professionals who need more',
    features: [
      '1 TB storage',
      '100 GB file upload limit',
      'Advanced sharing & permissions',
      '365-day version history',
      'Priority support',
      'Offline access',
      'Smart search',
    ],
    cta: 'Go Pro',
    variant: 'accent' as const,
    popular: true,
  },
  {
    name: 'Team',
    price: '$19.99',
    period: 'user/month',
    description: 'For teams that collaborate',
    features: [
      '5 TB shared storage',
      'Unlimited file upload',
      'Team collaboration tools',
      'Unlimited version history',
      'Dedicated support',
      'Advanced admin controls',
      'SSO & custom branding',
    ],
    cta: 'Start Team Trial',
    variant: 'strong' as const,
  },
];

export default function PricingGlass() {
  return (
    <section className='py-24 w-full relative overflow-hidden'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 -z-10'></div>
      <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10'></div>
      <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10'></div>

      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div className='text-center mb-20'>
          <h2 className='text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-accent'>
            Simple, transparent pricing
          </h2>
          <p className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto'>
            Choose the plan that's right for you. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto'>
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              variant={plan.variant}
              className='flex flex-col relative overflow-hidden'
            >
              {plan.popular && (
                <div className='absolute -top-4 left-1/2 transform -translate-x-1/2 z-10'>
                  <span className='glass-strong border-white/40 px-6 py-2 rounded-glass-xl shadow-glass-md text-xs font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent backdrop-blur-glass-md'>
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className='text-center pb-8 pt-10'>
                <CardTitle className='text-2xl font-semibold mb-2'>{plan.name}</CardTitle>
                <div className='mt-6'>
                  <span className='text-5xl font-bold bg-gradient-to-br from-foreground to-primary bg-clip-text text-transparent'>
                    {plan.price}
                  </span>
                  <span className='text-muted-foreground ml-2'>/ {plan.period}</span>
                </div>
                <p className='text-sm text-muted-foreground mt-4'>{plan.description}</p>
              </CardHeader>

              <CardContent className='flex-grow'>
                <ul className='space-y-4'>
                  {plan.features.map((feature, index) => (
                    <li key={index} className='flex items-start gap-3'>
                      <div className='w-5 h-5 rounded-glass glass-subtle border-white/20 flex items-center justify-center flex-shrink-0 mt-0.5'>
                        <svg className='w-3 h-3 text-success' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7' />
                        </svg>
                      </div>
                      <span className='text-sm text-foreground leading-relaxed'>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className='pt-6'>
                <Button
                  size='lg'
                  variant={plan.popular ? 'default' : 'outline'}
                  className='w-full'
                  asChild
                >
                  <WaspRouterLink to={routes.SignupRoute.to}>
                    {plan.cta}
                  </WaspRouterLink>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Trust Message */}
        <div className='mt-16 text-center'>
          <div className='glass-subtle inline-block rounded-glass-xl px-6 py-4 border-white/10 shadow-glass'>
            <p className='text-sm text-muted-foreground'>
              ✨ 14-day free trial on all paid plans. No credit card required.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
