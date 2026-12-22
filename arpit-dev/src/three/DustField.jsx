import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createDustGeometry(count) {
  const positions = new Float32Array(count * 3)
  let seed = 193

  function random() {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (random() - 0.5) * 12
    positions[index * 3 + 1] = 0.25 + random() * 6.4
    positions[index * 3 + 2] = 4 - random() * 78
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return geometry
}

function DustField({ count = 180, paused = false }) {
  const dust = useRef(null)
  const geometry = useMemo(() => createDustGeometry(count), [count])

  useFrame((_, delta) => {
    if (!paused && dust.current) dust.current.rotation.y += delta * 0.0014
  })

  return (
    <points ref={dust} geometry={geometry}>
      <pointsMaterial
        color="#d5b98d"
        size={0.035}
        transparent
        opacity={0.38}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

export default DustField
