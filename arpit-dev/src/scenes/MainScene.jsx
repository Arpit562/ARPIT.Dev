import { useEffect, useRef } from 'react'
import { AdaptiveDpr } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import ParticleWave from './ParticleWave.jsx'
import WireframeObject from './WireframeObject.jsx'
import useIsMobile from '../hooks/useIsMobile.js'
import usePointerPosition from '../hooks/usePointerPosition.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

function SceneMovement({ scrollProgress, reducedMotion }) {
  const camera = useThree((state) => state.camera)
  const cameraRef = useRef(camera)
  const pointer = usePointerPosition()

  useEffect(() => {
    cameraRef.current = camera
  }, [camera])

  useFrame((_, delta) => {
    if (reducedMotion) return
    const activeCamera = cameraRef.current
    const progress = scrollProgress.current.value
    const pointerX = pointer.current.x * 0.12
    const pointerY = pointer.current.y * 0.08
    const targetZ = 9.4 + progress * 2.3
    activeCamera.position.x = THREE.MathUtils.damp(activeCamera.position.x, pointerX, 1.8, delta)
    activeCamera.position.y = THREE.MathUtils.damp(activeCamera.position.y, pointerY, 1.8, delta)
    activeCamera.position.z = THREE.MathUtils.damp(activeCamera.position.z, targetZ, 1.4, delta)
    activeCamera.lookAt(0, 0, 0)
  })

  return null
}

function MainSceneContent({ isMobile, reducedMotion }) {
  const scrollProgress = useRef({ value: 0 })

  useEffect(() => {
    if (reducedMotion) return undefined
    gsap.registerPlugin(ScrollTrigger)

    const tween = gsap.to(scrollProgress.current, {
      value: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#main-content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.4,
      },
    })

    ScrollTrigger.refresh()
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reducedMotion])

  return (
    <>
      <color attach="background" args={['#070707']} />
      <fog attach="fog" args={['#070707', 8, 24]} />
      <ambientLight intensity={0.68} />
      <directionalLight position={[4, 5, 6]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={0.48} color="#aeb4c2" />
      <ParticleWave count={isMobile ? 100 : 220} reducedMotion={reducedMotion} />
      <WireframeObject scrollProgress={scrollProgress} isMobile={isMobile} />
      <SceneMovement scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      <AdaptiveDpr pixelated />
    </>
  )
}

function MainScene() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()

  return (
    <Canvas
      className="scene-canvas"
      frameloop={reducedMotion ? 'demand' : 'always'}
      dpr={isMobile ? [1, 1.1] : [1, 1.45]}
      gl={{ antialias: !isMobile, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 9.4], fov: 38, near: 0.1, far: 40 }}
      fallback={<div className="scene-fallback" aria-hidden="true" />}
      aria-hidden="true"
    >
      <MainSceneContent isMobile={isMobile} reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default MainScene
