import Waves from '../../components/Waves';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import LineSidebar from '../../components/LineSidebar';

export default function Now() {
  const items = ['1/12/2026', '30/11/2026'];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-black relative overflow-x-hidden">
            <div className="relative z-10 w-full">
        <Navigation />
      </div>
      <div className="fixed inset-0 pointer-events-none z-0">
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



      <main className="relative z-10 flex-1 flex items-center justify-center w-full px-6 md:px-16 py-24">
        <div className="relative flex items-center w-full max-w-7xl">
          <div className="flex items-center shrink-0">
            <LineSidebar
              items={items}
              accentColor="#ffffff"
              textColor="#c4c4c4"
              markerColor="#6c6c6c"
              showIndex={false}
              showMarker
              proximityRadius={100}
              maxShift={30}
              falloff="smooth"
              markerLength={60}
              markerGap={0}
              tickScale={0}
              scaleTick
              itemGap={304}
              fontSize={1.1}
              smoothing={100}
              defaultActive={0}
              onItemClick={(index, label) => console.log(index, label)}
            />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-16 pl-8">
            <div className="relative flex flex-col justify-between w-full max-w-4xl h-[260px] rounded-xl border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md p-8 shadow-2xl">
              <h1 className="text-2xl font-bold text-white text-left font-mono">
                nothing happened today
              </h1>
              <div className="flex-1 flex items-center justify-center">
                <p className="text-base text-zinc-400 text-center font-mono break-all">
                  still working on crossroads projects
                </p>
              </div>
            </div>

            <div className="relative flex flex-col justify-between w-full max-w-4xl h-[260px] rounded-xl border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md p-8 shadow-2xl">
              <h1 className="text-2xl font-bold text-white text-left font-mono">
                now
              </h1>
              <div className="flex-1 flex items-center justify-center">
                <p className="text-base text-zinc-400 text-center font-mono break-all">
                  testingfortestingtestsitneiorgnfsdorbnfvodfbn
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="relative z-10 w-full">
        <Footer />
      </div>
    </div>
  );
}