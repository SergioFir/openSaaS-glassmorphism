import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { Button } from '../../components/ui/button';

export default function Hero() {
  return (
    <div className='relative pt-32 pb-24 w-full overflow-hidden min-h-screen flex items-center'>
      {/* Animated Gradient Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-background -z-10'>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(99,102,241,0.15)_0%,_transparent_50%)]'></div>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(168,85,247,0.15)_0%,_transparent_50%)]'></div>
      </div>

      <div className='mx-auto max-w-7xl px-6 lg:px-8 w-full'>
        <div className='mx-auto max-w-4xl text-center'>
          {/* Glass Badge */}
          <div className='inline-flex mb-8 animate-glass-float'>
            <span className='glass-strong border-white/30 inline-block px-6 py-3 rounded-glass-xl shadow-glass font-medium text-sm backdrop-blur-glass-md'>
              🚀 Trusted by 50K+ content creators
            </span>
          </div>

          {/* Main Headline */}
          <h1 className='text-glass-xl mb-6 leading-none bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-primary/80'>
            TweetCraft
          </h1>

          <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold mb-8 leading-tight'>
            Write viral tweets with{' '}
            <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
              AI magic
            </span>
          </h2>

          <p className='mt-6 mx-auto max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground'>
            Generate engaging tweets in seconds, schedule ahead, and grow your audience faster.
            <span className='block mt-2'>
              10x your Twitter presence with AI-powered creativity.
            </span>
          </p>

          <div className='mt-12 flex flex-col sm:flex-row items-center justify-center gap-4'>
            <Button size='lg' variant='default' asChild>
              <WaspRouterLink to={routes.SignupRoute.to}>
                Get Started Free
              </WaspRouterLink>
            </Button>
            <Button size='lg' variant='outline' asChild>
              <WaspRouterLink to={routes.PricingPageRoute.to}>
                See Pricing
              </WaspRouterLink>
            </Button>
          </div>

          {/* Stats with Glass Cards */}
          <div className='mt-20 grid grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto'>
            <div className='glass border-white/20 rounded-glass-lg p-4 md:p-6 shadow-glass hover:shadow-glass-lg transition-all duration-300'>
              <div className='text-3xl md:text-4xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent'>
                2M+
              </div>
              <div className='text-xs md:text-sm font-medium mt-2 text-muted-foreground'>Tweets Generated</div>
            </div>
            <div className='glass-strong border-white/30 rounded-glass-lg p-4 md:p-6 shadow-glass-md hover:shadow-glass-lg transition-all duration-300'>
              <div className='text-3xl md:text-4xl font-bold bg-gradient-to-br from-accent to-secondary bg-clip-text text-transparent'>
                50K+
              </div>
              <div className='text-xs md:text-sm font-medium mt-2 text-muted-foreground'>Active Creators</div>
            </div>
            <div className='glass border-white/20 rounded-glass-lg p-4 md:p-6 shadow-glass hover:shadow-glass-lg transition-all duration-300'>
              <div className='text-3xl md:text-4xl font-bold bg-gradient-to-br from-success to-primary bg-clip-text text-transparent'>
                3.2x
              </div>
              <div className='text-xs md:text-sm font-medium mt-2 text-muted-foreground'>Avg. Engagement ↑</div>
            </div>
          </div>
        </div>

        {/* Hero Visual - Tweet Preview Cards */}
        <div className='mt-24 max-w-5xl mx-auto relative'>
          <div className='glass-strong border-white/30 rounded-glass-xl p-6 md:p-12 shadow-glass-xl backdrop-blur-glass-lg'>
            <div className='space-y-4'>
              {/* Sample Tweet 1 */}
              <div className='glass border-white/20 rounded-glass-lg p-4 md:p-6 shadow-glass hover:shadow-glass-lg transition-all duration-300'>
                <div className='flex items-start gap-3'>
                  <div className='w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex-shrink-0'></div>
                  <div className='flex-1'>
                    <p className='text-sm md:text-base text-foreground leading-relaxed'>
                      Just launched our new feature! 🚀 <br />
                      <span className='text-muted-foreground'>This changes everything for content creators...</span>
                    </p>
                    <div className='flex gap-6 mt-3 text-xs text-muted-foreground'>
                      <span>❤️ 342</span>
                      <span>🔄 89</span>
                      <span>💬 23</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample Tweet 2 */}
              <div className='glass border-white/20 rounded-glass-lg p-4 md:p-6 shadow-glass hover:shadow-glass-lg transition-all duration-300 opacity-75'>
                <div className='flex items-start gap-3'>
                  <div className='w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex-shrink-0'></div>
                  <div className='flex-1'>
                    <p className='text-sm md:text-base text-foreground leading-relaxed'>
                      Here's what I learned after 100 days of consistent tweeting... 🧵
                    </p>
                    <div className='flex gap-6 mt-3 text-xs text-muted-foreground'>
                      <span>❤️ 1.2K</span>
                      <span>🔄 234</span>
                      <span>💬 67</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
