import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function InstancedBoxes({
  size,
  color,
  placements,
  roughness = 0.72,
  metalness = 0.18,
  castShadow = false,
  receiveShadow = false,
}) {
  const meshRef = useRef(null)
  const geometry = useMemo(() => new THREE.BoxGeometry(...size), [size])
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
  }), [color, roughness, metalness])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const instance = new THREE.Object3D()
    placements.forEach(([x, y, z, rotationY = 0], index) => {
      instance.position.set(x, y, z)
      instance.rotation.set(0, rotationY, 0)
      instance.updateMatrix()
      mesh.setMatrixAt(index, instance.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [placements])

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, placements.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  )
}

export default InstancedBoxes
