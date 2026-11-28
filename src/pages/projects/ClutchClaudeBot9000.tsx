import { SplitText } from '@/components/ui/split-text'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import Waves from '@/components/Waves'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ShinyText from '@/components/ShinyText'
import DepthCarousel from '@/components/DepthCarousel';

export default function About() {
  const items = [
    { image: 'A:\web.site\public\images\projectcards\stasis1.png', alt: 'one' }.
 { image: 'A:\web.site\public\images\projectcards\stasis2.png', alt: 'two' },
    { image: 'A:\web.site\public\images\projectcards\stasis3.png', alt: 'three' },
    { image: 'A:\web.site\public\images\projectcards\stasis4.png', alt: 'four' },
    { image: 'A:\web.site\public\images\projectcards\stasis5.png', alt: 'five' },
    { image: 'A:\web.site\public\images\projectcards\stasis6.png', alt: 'six' },
    { image: 'A:\web.site\public\images\projectcards\stasis7.png', alt: 'seven' },
  ];

  return (
    <div className="h-full bg-black relative font-mono">
      <Navigation />
      <div className="fixed inset-0 pointer-events-none">
        <Waves
          lineColor="#0F0F0F"
          backgroundColor="rgba(15, 15, 15, 1)"
          waveSpeedX={0.003}
          waveSpeedY={0.002}
          waveAmpX={30}
          waveAmpY={15}
          friction={0.95}
          tension={0.01}
          maxCursorMove={80}
          xGap={16}
          yGap={40}
        />
      </div>
      <div className="relative z-10">
        <div className="pt-32 pb-20 px-8">
          <div className="max-w-4xl mx-auto">
            <div className=" flex items-center justify-center mt-24 mb-12">
              <div className="text-5xl border-2 border-white rounded-xl p-4 bg-black/50 font-mono">
                <SplitText text="ClutchClaudeBot9000" className="font-bold text-white" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-medium mb-12 font-mono">
              <ShinyText
                text="the worlds worst car since whatever BMW did with the iX series"
                disabled={false}
                speed={5}
                className="text-2xl md:text-3xl"
              />
            </div>

            <div style={{ height: '500px', position: 'relative' }}>
              <DepthCarousel
                items={items}
                depth={220}
                spread={90}
                tilt={22}
                tiltDirection="right"
                perspective={1400}
                visibleCards={4}
                falloff={0.2}
                blur={6}
                autoplay={false}
                loop
                cardWidth={300}
                cardHeight={380}
                radius={18}
                tint="#05060a"
                duration={700}
                ease="power3.out"
                autoplayDelay={3200}
                showControls
                showIndicators
              />
            </div>

            <div className="max-w-4xl mx-auto p-8">
              <Card className="bg-black border-2 border-white">
                <CardContent className="space-y-6">

                  <div className="prose prose-lg max-w-none font-mono">
                    <CardHeader>
                      <CardTitle className="text-3xl text-white font-mono">About this project</CardTitle>
                    </CardHeader>
                    <p className="text-lg text-white font-mono">
                      This was at Stasis with my 2 friends Hira and Johnny it was super fun to work on this with them and overall it genuinely made my year to spend this time at an event like this with friends and to make cool stuff like whatever this was
                    </p>

                    <CardHeader>
                      <CardTitle className="text-3xl text-white font-mono">What does it do?</CardTitle>
                    </CardHeader>
                    <p className="text-lg text-white font-mono">
                      We wanted to make a car that uses a pedal board as a kind of manual gear switch, so we did with a random pedal board we found and we also made a spinout function where if you accelerated too fast youd spin out for 3 seconds or something
                    </p>

                    <CardHeader>
                      <CardTitle className="text-3xl text-white">what would you change?</CardTitle>
                    </CardHeader>
                    <ul className="list-disc list-inside text-white text-lg space-y-2 mb-6">
                      <li>I would definitely work on the car design</li>
                      <li>It would be awesome to use something better for the controller instead of a joystick in a hotglued box</li>
                      <li>I wish I couldve kept it but johnny was the only one with bag space and somehow it works at his house</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <Footer></Footer>
      </div>
    </div>
  )
}