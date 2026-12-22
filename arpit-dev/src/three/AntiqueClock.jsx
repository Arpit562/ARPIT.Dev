import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function AntiqueClock({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  paused = false,
}) {
  const secondHand = useRef(null)
  const minuteHand = useRef(null)
  const hourHand = useRef(null)
  const ticks = useRef(null)
  const elapsed = useRef(0)
  const tickGeometry = useMemo(() => new THREE.BoxGeometry(0.045, 0.16, 0.045), [])
  const tickMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#765630',
    metalness: 0.72,
    roughness: 0.3,
  }), [])
  const tickPlacements = 12

  useLayoutEffect(() => {
    if (!ticks.current) return

    const marker = new THREE.Object3D()
    for (let index = 0; index < tickPlacements; index += 1) {
      const angle = (index / tickPlacements) * Math.PI * 2
      marker.position.set(Math.sin(angle) * 0.67, Math.cos(angle) * 0.67, 0.055)
      marker.rotation.z = -angle
      marker.scale.set(1, index % 3 === 0 ? 1.35 : 0.8, 1)
      marker.updateMatrix()
      ticks.current.setMatrixAt(index, marker.matrix)
    }

    ticks.current.instanceMatrix.needsUpdate = true
  }, [])

  useFrame((_, delta) => {
    if (paused) return
    elapsed.current += delta
    if (secondHand.current) secondHand.current.rotation.z = -(elapsed.current / 60) * Math.PI * 2
    if (minuteHand.current) minuteHand.current.rotation.z = -(elapsed.current / 3600) * Math.PI * 2
    if (hourHand.current) hourHand.current.rotation.z = -(elapsed.current / 43200) * Math.PI * 2
  })

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.91, 0.91, 0.16, 48]} />
        <meshStandardMaterial color="#654722" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.086]}>
        <circleGeometry args={[0.82, 48]} />
        <meshStandardMaterial color="#e6d9bf" roughness={0.78} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.09]}>
        <torusGeometry args={[0.88, 0.055, 10, 48]} />
        <meshStandardMaterial color="#b18855" metalness={0.84} roughness={0.24} />
      </mesh>
      <instancedMesh ref={ticks} args={[tickGeometry, tickMaterial, tickPlacements]} />
      <group ref={hourHand} position={[0, 0, 0.12]}>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[0.075, 0.48, 0.035]} />
          <meshStandardMaterial color="#33261a" metalness={0.42} roughness={0.38} />
        </mesh>
      </group>
      <group ref={minuteHand} position={[0, 0, 0.15]}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.045, 0.64, 0.03]} />
          <meshStandardMaterial color="#49351f" metalness={0.5} roughness={0.32} />
        </mesh>
      </group>
      <group ref={secondHand} position={[0, 0, 0.18]}>
        <mesh position={[0, 0.33, 0]}>
          <boxGeometry args={[0.018, 0.72, 0.018]} />
          <meshStandardMaterial color="#9a543b" metalness={0.36} roughness={0.38} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.2]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#9a7343" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  )
}

export default AntiqueClock
