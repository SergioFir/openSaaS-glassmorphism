import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

export default function FeaturesGlass() {
  return (
    <section className='py-24 w-full relative'>
      {/* Background Gradient */}
      <div className='absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 -z-10'></div>

      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div className='text-center mb-20'>
          <h2 className='text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-primary'>
            Everything you need to go viral
          </h2>
          <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto'>
            AI-powered tools to write, schedule, and analyze tweets that get attention.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {/* Feature 1 - AI Writer */}
          <Card variant='default' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>AI Tweet Writer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Generate engaging tweets with AI. Just describe your idea, and get viral-worthy content in seconds.
              </p>
            </CardContent>
          </Card>

          {/* Feature 2 - Smart Scheduler */}
          <Card variant='strong' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-accent' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>Smart Scheduler</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Schedule tweets when your audience is most active. Optimize posting times with AI insights.
              </p>
            </CardContent>
          </Card>

          {/* Feature 3 - Thread Builder */}
          <Card variant='default' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-secondary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>Thread Builder</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Create engaging Twitter threads effortlessly. AI helps structure your ideas into viral threads.
              </p>
            </CardContent>
          </Card>

          {/* Feature 4 - Analytics */}
          <Card variant='default' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-success' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>Performance Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Track engagement, impressions, and growth. See what works and optimize your content strategy.
              </p>
            </CardContent>
          </Card>

          {/* Feature 5 - Content Ideas */}
          <Card variant='strong' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>Content Ideas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Never run out of ideas. Get AI-powered content suggestions based on trending topics.
              </p>
            </CardContent>
          </Card>

          {/* Feature 6 - Hashtag Generator */}
          <Card variant='default' className='overflow-hidden group'>
            <div className='absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <CardHeader>
              <div className='w-14 h-14 rounded-glass glass-strong border-white/30 flex items-center justify-center mb-4 shadow-glass'>
                <svg className='w-7 h-7 text-accent' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 20l4-16m2 16l4-16M6 9h14M4 15h14' />
                </svg>
              </div>
              <CardTitle className='text-xl font-semibold'>Hashtag Generator</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-muted-foreground leading-relaxed'>
                Find the perfect hashtags to boost reach. AI suggests relevant, trending hashtags for your content.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
