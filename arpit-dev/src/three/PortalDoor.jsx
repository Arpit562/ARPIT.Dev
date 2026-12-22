import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'

const plaqueTextures = new Map()

function createPlaqueTexture(text) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext('2d')

  context.fillStyle = '#21180f'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.strokeStyle = '#b28a58'
  context.lineWidth = 6
  context.strokeRect(8, 8, canvas.width - 16, canvas.height - 16)
  context.fillStyle = '#e1c99f'
  context.font = '600 38px Georgia, serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function getPlaqueTexture(text) {
  if (!plaqueTextures.has(text)) plaqueTextures.set(text, createPlaqueTexture(text))
  return plaqueTextures.get(text)
}

function PortalDoor({
  boundaryIndex,
  position,
  room,
  wood,
  stone,
  targetRoomId,
  plaqueText,
  onSelect,
  onRegister,
}) {
  const hinge = useRef(null)
  const handle = useRef(null)
  const [hovered, setHovered] = useState(false)
  const plaque = getPlaqueTexture(plaqueText)

  useEffect(() => {
    onRegister(boundaryIndex, hinge.current)
    return () => onRegister(boundaryIndex, null)
  }, [boundaryIndex, onRegister])

  const updateHover = useCallback((nextHovered) => {
    if (!targetRoomId) return
    setHovered(nextHovered)
  }, [targetRoomId])

  function activateDoor(event) {
    if (!targetRoomId) return
    event.stopPropagation()

    if (handle.current) {
      gsap.to(handle.current.rotation, {
        z: 0.32,
        duration: 0.12,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut',
      })
    }

    onSelect(targetRoomId, boundaryIndex)
  }

  const interactionProps = targetRoomId
    ? {
        onClick: activateDoor,
        onPointerOver: (event) => {
          event.stopPropagation()
          updateHover(true)
        },
        onPointerOut: (event) => {
          event.stopPropagation()
          updateHover(false)
        },
      }
    : {}

  return (
    <group position={position}>
      <mesh position={[-5.45, 4, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[3.9, 8, 0.48]} />
        <meshStandardMaterial
          color={room.wall}
          map={stone.map}
          bumpMap={stone.bumpMap}
          bumpScale={0.035}
          roughness={0.92}
        />
      </mesh>
      <mesh position={[5.45, 4, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[3.9, 8, 0.48]} />
        <meshStandardMaterial
          color={room.wall}
          map={stone.map}
          bumpMap={stone.bumpMap}
          bumpScale={0.035}
          roughness={0.92}
        />
      </mesh>
      <mesh position={[0, 6.55, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[7.1, 2.9, 0.48]} />
        <meshStandardMaterial
          color={room.wall}
          map={stone.map}
          bumpMap={stone.bumpMap}
          bumpScale={0.035}
          roughness={0.92}
        />
      </mesh>

      <mesh position={[-2.08, 2.55, 0.12]} castShadow>
        <boxGeometry args={[0.38, 5.18, 0.68]} />
        <meshStandardMaterial color={room.bronze} map={stone.map} roughness={0.58} metalness={0.2} />
      </mesh>
      <mesh position={[2.08, 2.55, 0.12]} castShadow>
        <boxGeometry args={[0.38, 5.18, 0.68]} />
        <meshStandardMaterial color={room.bronze} map={stone.map} roughness={0.58} metalness={0.2} />
      </mesh>
      <mesh position={[0, 5.1, 0.12]} castShadow>
        <boxGeometry args={[4.52, 0.4, 0.68]} />
        <meshStandardMaterial color={room.bronze} map={stone.map} roughness={0.58} metalness={0.2} />
      </mesh>

      <mesh position={[0, 5.58, 0.34]}>
        <planeGeometry args={[2.2, 0.55]} />
        <meshStandardMaterial map={plaque} metalness={0.28} roughness={0.52} />
      </mesh>

      <group ref={hinge} position={[-1.88, 0.12, 0.28]}>
        <mesh position={[1.88, 2.35, 0]} castShadow {...interactionProps}>
          <boxGeometry args={[3.76, 4.7, 0.2]} />
          <meshStandardMaterial
            color={hovered ? '#684b2d' : '#4b3522'}
            map={wood.map}
            bumpMap={wood.bumpMap}
            bumpScale={0.018}
            roughness={0.54}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[1.88, 3.42, 0.115]} {...interactionProps}>
          <boxGeometry args={[2.84, 1.48, 0.08]} />
          <meshStandardMaterial color="#765637" roughness={0.6} metalness={0.08} />
        </mesh>
        <mesh position={[1.88, 1.18, 0.115]} {...interactionProps}>
          <boxGeometry args={[2.84, 1.36, 0.08]} />
          <meshStandardMaterial color="#765637" roughness={0.6} metalness={0.08} />
        </mesh>
        <group ref={handle} position={[3.32, 2.3, 0.18]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.16, 0.38, 0.1]} />
            <meshStandardMaterial color="#967345" metalness={0.88} roughness={0.24} />
          </mesh>
          <mesh position={[0.14, 0, 0.06]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.07, 0.3, 12]} />
            <meshStandardMaterial color="#a17d4b" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0.32, 0, 0.06]}>
            <sphereGeometry args={[0.105, 16, 16]} />
            <meshStandardMaterial color="#b08b55" metalness={0.94} roughness={0.18} />
          </mesh>
          {targetRoomId && (
            <mesh
              position={[0.32, 0, 0.06]}
              onClick={activateDoor}
              onPointerOver={(event) => {
                event.stopPropagation()
                updateHover(true)
              }}
              onPointerOut={(event) => {
                event.stopPropagation()
                updateHover(false)
              }}
            >
              <sphereGeometry args={[0.14, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          )}
        </group>
        {[-1.55, 1.55].map((y) => (
          <mesh key={y} position={[0.08, 2.35 + y, 0.02]}>
            <cylinderGeometry args={[0.07, 0.07, 0.12, 10]} />
            <meshStandardMaterial color="#9b7545" metalness={0.9} roughness={0.22} />
          </mesh>
        ))}
      </group>

      {targetRoomId && (
        <mesh
          position={[0, 2.35, 0.45]}
          {...interactionProps}
        >
          <planeGeometry args={[4.1, 5.2]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

export default PortalDoor
