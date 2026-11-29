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
                <div className="text-5xl border-2 border-white rounded-xl p-4 bg-black/50">
                  <SplitText text="seth-green" className="font-bold text-white font-mono" />
                </div>
              </div>
             <div className="text-2xl md:text-3xl font-medium mb-12">
                <ShinyText
                  text="its like they never died  "
                  disabled={false}
                  speed={5}
                  className="text-2xl md:text-3xl"
                />
              </div>

              <img
                src="/images/projectcards/solder2.png"
                alt="solder"
                className="w-full rounded-3xl shadow-2xl mb-12"
              />
              <img
                src="/images/projectcards/solder3.png"
                alt="solder"
                className="w-full rounded-3xl shadow-2xl mb-12"
              />


              <div className="max-w-4xl mx-auto p-8">
                <Card className="bg-black border-2 border-white">
                  <CardContent className="space-y-6">

                    <div className="prose prose-lg max-w-none">
                      <CardHeader>
                        <CardTitle className="text-3xl text-white">About this project</CardTitle>
                      </CardHeader>
                      <p className="text-lg text-white">
                        I made this for solder and it was my introduction to desinging pcbs
                      </p>

                      <CardHeader>
                        <CardTitle className="text-3xl text-white">What does it do?</CardTitle>
                      </CardHeader>
                      <p className="text-lg text-white">
                        Its a pcb that lights up and "roars"(make a little noise) when you press a button
                      </p>

                      <CardHeader>
                        <CardTitle className="text-3xl text-white">what would you change?</CardTitle>
                      </CardHeader>
                      <ul className="list-disc list-inside text-white text-lg space-y-2 mb-6">
                        <li>I might complete this in the future because i was really lazy and never got to actually finishing it</li>
                        <li>Having more of a purpose than just looking funny</li>
                        <li>If i could make a more complex or funnier pcb shape would be more useful IF i finished it</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
                                <Button asChild className="font-mono flex-1 bg-white text-black hover:bg-gray-200 rounded-full transition-all">
                    <a href="https://github.com/reghev/seth-green" target="_blank" rel="noopener noreferrer">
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