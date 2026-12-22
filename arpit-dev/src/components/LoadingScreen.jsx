import { useProgress } from '@react-three/drei'

function LoadingScreen() {
  const { active, progress } = useProgress()

  if (!active) return null

  return (
    <div className="scene-loading" role="status" aria-live="polite">
      <span className="loading-label">PREPARING THE ROOM</span>
      <span className="loading-percentage">{Math.round(progress)}%</span>
      <span className="loading-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </span>
    </div>
  )
}

export default LoadingScreen
