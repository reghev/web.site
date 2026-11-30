import Waves from '../../components/Waves';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer'
import LineSidebar from '../../components/LineSidebar';
import { GithubPushFeed } from '../../components/GithubPushFeed';

export default function Now() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">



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



      <LineSidebar
        items={['30/11/2026',]}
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



      <div className="relative z-10">
        <Navigation />
      </div>

      <GithubPushFeed username="reghev" />
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
