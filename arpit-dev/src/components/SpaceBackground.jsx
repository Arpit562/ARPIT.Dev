import { Canvas } from '@react-three/fiber'
import useIsMobile from '../hooks/useIsMobile.js'
import SpaceScene from '../three/SpaceScene.jsx'
import LoadingScreen from './LoadingScreen.jsx'
import SceneErrorBoundary from './SceneErrorBoundary.jsx'

function SpaceBackground({
  currentRoomId,
  isHome,
  navigationRef,
  onRouteChange,
}) {
  const isMobile = useIsMobile()

  return (
    <div className="world-canvas" id="world-canvas">
      <div className="world-canvas-stage">
        <SceneErrorBoundary
          fallback={
            <div className="scene-fallback" role="status">
              Interactive room unavailable. Portfolio content remains accessible.
            </div>
          }
        >
          <Canvas
            fallback={
              <div className="scene-fallback" role="status">
                WebGL is unavailable. Portfolio content remains accessible.
              </div>
            }
            camera={{ position: [0, 2.4, 9], fov: 50 }}
            dpr={isMobile ? [1, 1.15] : [1, 1.35]}
            gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
            shadows={!isMobile}
          >
            <SpaceScene
              currentRoomId={currentRoomId}
              isHome={isHome}
              isMobile={isMobile}
              navigationRef={navigationRef}
              onRouteChange={onRouteChange}
            />
          </Canvas>
        </SceneErrorBoundary>
      </div>
      <LoadingScreen />
    </div>
  )
}

export default SpaceBackground
