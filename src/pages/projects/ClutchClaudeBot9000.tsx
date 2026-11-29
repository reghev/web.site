import { SplitText } from '@/components/ui/split-text'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import Waves from '@/components/Waves'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ShinyText from '@/components/ShinyText'
import { Button } from '@/components/ui/button'


export default function About() {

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

            <img
              src="/images/projectcards/stasis1.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis2.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis3.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis4.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis5.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis6.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />
            <img
              src="/images/projectcards/stasis7.jpg"
              alt="ClutchClaudeBot9000"
              className="w-full h-auto rounded-lg mb-8 border-2 border-white"
            />

            <div className="max-w-4xl mx-auto p-8">
              <Card className="bg-black/50 border-2 border-white">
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
            <Button asChild className="font-mono flex-1 bg-white text-black hover:bg-gray-200 rounded-full transition-all">
              <a href="https://github.com/Dynix7/Stasis-Project" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </Button>
          </div>
        </div>
        <Footer></Footer>
      </div>
    </div>
  )
}