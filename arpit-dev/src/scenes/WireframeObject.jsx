import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import usePointerPosition from '../hooks/usePointerPosition.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

function createSculptureGeometry(radius, detail, seed) {
  const geometry = new THREE.IcosahedronGeometry(radius, detail)
  const positions = geometry.attributes.position

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index)
    const y = positions.getY(index)
    const z = positions.getZ(index)
    const variation = 1 + Math.sin(index * 17.73 + seed) * 0.16
      + Math.cos(index * 4.13 + seed * 1.7) * 0.08
    positions.setXYZ(index, x * variation, y * variation, z * variation)
  }

  geometry.computeVertexNormals()
  return geometry
}

function SculptureForm({
  radius,
  detail,
  seed,
  position,
  rotation,
  scale = 1,
  opacity,
}) {
  const geometry = useMemo(
    () => createSculptureGeometry(radius, detail, seed),
    [detail, radius, seed],
  )
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 1), [geometry])

  useEffect(() => () => {
    geometry.dispose()
    edges.dispose()
  }, [edges, geometry])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#d5d5d5"
          roughness={0.46}
          metalness={0.28}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          flatShading
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#eeeeee" transparent opacity={0.58} />
      </lineSegments>
    </group>
  )
}

function WireframeObject({ scrollProgress, isMobile }) {
  const sculpture = useRef(null)
  const pointer = usePointerPosition()
  const reducedMotion = useReducedMotion()

  useFrame((_, delta) => {
    if (!sculpture.current) return
    const progress = scrollProgress.current.value
    const point = pointer.current
    const targetX = (reducedMotion ? 0 : point.y * 0.14) + progress * 0.22
    const targetY = (reducedMotion ? 0 : point.x * 0.22) + progress * 0.42

    sculpture.current.rotation.x = THREE.MathUtils.damp(
      sculpture.current.rotation.x,
      targetX,
      2.4,
      delta,
    )
    sculpture.current.rotation.y += reducedMotion ? 0 : delta * 0.08
    sculpture.current.rotation.y = THREE.MathUtils.damp(
      sculpture.current.rotation.y,
      targetY + (reducedMotion ? 0 : Math.sin(performance.now() * 0.00022) * 0.06),
      1.6,
      delta,
    )
    sculpture.current.position.x = THREE.MathUtils.damp(
      sculpture.current.position.x,
      reducedMotion ? 0 : point.x * 0.18,
      2,
      delta,
    )
    const targetScale = (isMobile ? 0.84 : 1) * (1 - progress * 0.1)
    sculpture.current.scale.setScalar(THREE.MathUtils.damp(
      sculpture.current.scale.x,
      targetScale,
      2,
      delta,
    ))
  })

  return (
    <group ref={sculpture} position={[0, 0, 0]}>
      <SculptureForm
        radius={1.8}
        detail={2}
        seed={5}
        position={[0, 0, 0]}
        rotation={[0.15, 0.2, 0]}
        scale={1.08}
        opacity={0.12}
      />
      <SculptureForm
        radius={1.38}
        detail={1}
        seed={21}
        position={[0.55, -0.02, 0.5]}
        rotation={[0.4, 0.7, 0.52]}
        scale={1.12}
        opacity={0.18}
      />
      <SculptureForm
        radius={1.05}
        detail={1}
        seed={39}
        position={[-0.55, 0.32, -0.45]}
        rotation={[-0.3, 0.2, -0.55]}
        scale={1.35}
        opacity={0.1}
      />
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.38} />
      </mesh>
    </group>
  )
}

export default WireframeObject
