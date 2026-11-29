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
                  <SplitText text="flipper-1" className="font-bold text-white font-mono" />
                </div>
              </div>
            <div className="text-2xl md:text-3xl font-medium mb-12">
                <ShinyText
                  text="flipper zeros f student cousin"
                  disabled={false}
                  speed={5}
                  className="text-2xl md:text-3xl"
                />
              </div>

              <img
                src="/images/projectcards/flipper-1.png"
                alt="flipper-1"
                className="w-full rounded-3xl shadow-2xl mb-12"
              />

              <div className="max-w-4xl mx-auto p-8">
                <Card className="bg-black/50 border-2 border-white">
                  <CardContent className="space-y-6">

                    <div className="prose prose-lg max-w-none">
                      <CardHeader>
                        <CardTitle className="text-3xl text-white">About this project</CardTitle>
                      </CardHeader>
                      <p className="text-lg text-white">
                        A super basic pcb with a button and an IR light that made tvs turn off that I also burned because I didn't like the way i made it cause it was supa jank
                      </p>

                      <CardHeader>
                        <CardTitle className="text-3xl text-white">What does it do?</CardTitle>
                      </CardHeader>
                      <p className="text-lg text-white">
                          Turn off tvs
                      </p>

                      <CardHeader>
                        <CardTitle className="text-3xl text-white">what would you change?</CardTitle>
                      </CardHeader>
                      <ul className="list-disc list-inside text-white text-lg space-y-2 mb-6">
                        <li>Building it again</li>
                        <li>making the pcb look funny </li>
                        <li>making it have really nice soldering and look really put together and not jank</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
                                <Button asChild className="font-mono flex-1 bg-white text-black hover:bg-gray-200 rounded-full transition-all font-mono">
                    <a href="https://github.com/reghev/WHYISTHETVTURNINGOFF" target="_blank" rel="noopener noreferrer font-mono">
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