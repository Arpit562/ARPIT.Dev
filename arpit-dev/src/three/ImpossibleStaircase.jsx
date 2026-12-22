import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function ImpossibleStaircase({ position, inverted = false, color = '#87633d' }) {
  const steps = 14
  const meshRef = useRef(null)
  const geometry = useMemo(() => new THREE.BoxGeometry(0.92, 0.18, 1.22), [])
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color,
    roughness: 0.52,
    metalness: 0.24,
  }), [color])
  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const step = new THREE.Object3D()
    for (let index = 0; index < steps; index += 1) {
      step.position.set(-3.2 + index * 0.48, 0.3 + index * 0.32, -1.8 + index * 0.24)
      step.rotation.z = inverted ? Math.PI : 0
      step.updateMatrix()
      mesh.setMatrixAt(index, step.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [inverted])

  return (
    <group position={position} rotation={[0, -0.18, inverted ? Math.PI : 0]}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, steps]}
        castShadow
        receiveShadow
      />
      <mesh position={[-0.2, inverted ? -0.8 : 3.45, -1.8]} castShadow>
        <boxGeometry args={[1.4, 0.2, 5.4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.22} />
      </mesh>
    </group>
  )
}

export default ImpossibleStaircase
