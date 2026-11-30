import Waves from '../../components/Waves';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import LineSidebar from '../../components/LineSidebar';
import { GithubPushFeed } from '../../components/GithubPushFeed';

export default function Now() {
  const items = ['30/11/2026'];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-black relative overflow-hidden">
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

      <div className="relative z-10 w-full">
        <Navigation />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center w-full px-6 md:px-16">
        <div className="relative flex items-center w-full max-w-6xl">
          <div className="flex items-center shrink-0">
            <LineSidebar
              items={items}
              accentColor="#A855F7"
              textColor="#c4c4c4"
              markerColor="#6c6c6c"
              showMarker
              proximityRadius={100}
              maxShift={30}
              falloff="sharp"
              markerLength={60}
              markerGap={0}
              tickScale={0}
              scaleTick
              itemGap={48}
              fontSize={1.1}
              smoothing={100}
              defaultActive={0}
              onItemClick={(index, label) => console.log(index, label)}
            />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-[48px] pl-6">
            {items.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center w-full max-w-2xl min-h-[140px] rounded-xl border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md p-6 shadow-2xl"
              >
                <div className="w-full flex items-center justify-center">
                  <GithubPushFeed username="reghev" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="relative z-10 w-full">
        <Footer />
      </div>
    </div>
  );
}