import { useMemo } from 'react'
import * as THREE from 'three'
import AntiqueClock from './AntiqueClock.jsx'
import ImpossibleStaircase from './ImpossibleStaircase.jsx'
import InstancedBoxes from './InstancedBoxes.jsx'

const pilasterPositions = [
  [-6.74, 4, -5.85],
  [-6.74, 4, 5.85],
  [6.74, 4, -5.85],
  [6.74, 4, 5.85],
]

const moldingPositions = [
  [-6.94, 0.62, 0],
  [6.94, 0.62, 0],
  [-6.94, 7.35, 0],
  [6.94, 7.35, 0],
]

const ceilingBeamPositions = [-5.2, -2.6, 0, 2.6, 5.2].map((z) => [0, 7.88, z])

function StoneMaterial({ texture, color, roughness = 0.9 }) {
  return (
    <meshStandardMaterial
      color={color}
      map={texture.map}
      bumpMap={texture.bumpMap}
      bumpScale={0.035}
      roughnessMap={texture.bumpMap}
      roughness={roughness}
      metalness={0.035}
    />
  )
}

function RoomSideWall({ side, room, stone, courtyard }) {
  const x = side === 'left' ? -7.18 : 7.18
  const windowZ = -4.1
  const windowStart = -5.05
  const windowEnd = -3.15
  const nearLength = 6.5 - windowEnd
  const farLength = windowStart + 6.5

  return (
    <group>
      <mesh position={[x, 1.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 2.84, 13]} />
        <StoneMaterial texture={stone} color={room.wall} />
      </mesh>
      <mesh position={[x, 6.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 2.36, 13]} />
        <StoneMaterial texture={stone} color={room.wall} />
      </mesh>
      <mesh position={[x, 4.25, (windowEnd + 6.5) / 2]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 2.3, nearLength]} />
        <StoneMaterial texture={stone} color={room.wall} />
      </mesh>
      <mesh position={[x, 4.25, (windowStart - 6.5) / 2]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 2.3, farLength]} />
        <StoneMaterial texture={stone} color={room.wall} />
      </mesh>

      <RoomWindow
        position={[side === 'left' ? -6.99 : 6.99, 4.25, windowZ]}
        side={side}
        color={room.light}
        accent={room.accent}
        courtyard={courtyard}
      />
    </group>
  )
}

function RoomWindow({ position, side, color, accent, courtyard }) {
  const rotation = [0, side === 'left' ? Math.PI / 2 : -Math.PI / 2, 0]

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -6.5]}>
        <planeGeometry args={[15, 9]} />
        <meshStandardMaterial map={courtyard} roughness={0.94} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <planeGeometry args={[1.9, 2.8]} />
        <meshPhysicalMaterial
          color="#a6afb0"
          emissive={color}
          emissiveIntensity={0.05}
          roughness={0.17}
          metalness={0.2}
          transmission={0.14}
          thickness={0.18}
          transparent
          opacity={0.88}
          side={THREE.DoubleSide}
        />
      </mesh>
      <group position={[0, 0, 0.1]}>
        <mesh position={[0, 1.45, 0]}>
          <boxGeometry args={[2.18, 0.13, 0.17]} />
          <meshStandardMaterial color={accent} metalness={0.55} roughness={0.42} />
        </mesh>
        <mesh position={[0, -1.45, 0]}>
          <boxGeometry args={[2.18, 0.13, 0.17]} />
          <meshStandardMaterial color={accent} metalness={0.55} roughness={0.42} />
        </mesh>
        {[-1.02, 1.02].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <boxGeometry args={[0.13, 2.84, 0.17]} />
            <meshStandardMaterial color={accent} metalness={0.55} roughness={0.42} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[0.055, 2.7, 0.15]} />
          <meshStandardMaterial color={accent} metalness={0.5} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <boxGeometry args={[1.96, 0.055, 0.15]} />
          <meshStandardMaterial color={accent} metalness={0.5} roughness={0.45} />
        </mesh>
      </group>
    </group>
  )
}

function GalleryPedestal({ position, room, stone }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.2, 1.45]} />
        <meshStandardMaterial color={room.bronze} metalness={0.34} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 1.18, 1.05]} />
        <meshStandardMaterial
          color={room.wall}
          map={stone.map}
          bumpMap={stone.bumpMap}
          bumpScale={0.025}
          roughness={0.86}
        />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.18, 1.4]} />
        <meshStandardMaterial color={room.accent} metalness={0.24} roughness={0.58} />
      </mesh>
    </group>
  )
}

function RoomZone({ room, index, paused, stone, wood, courtyard }) {
  const roomPosition = useMemo(() => [0, 0, -index * 13], [index])
  const wallClocks = [
    { position: [-6.72, 5.15, -1.8], rotation: [0, Math.PI / 2, 0], scale: index % 2 ? 0.78 : 1 },
    { position: [6.72, 4.5, 2.1], rotation: [0, -Math.PI / 2, 0], scale: 0.72 },
  ]
  const unusualClock = index % 2 === 0
    ? { position: [0, 7.78, -2.3], rotation: [Math.PI / 2, 0, 0], scale: 0.68 }
    : { position: [2.5, 0.12, -2.4], rotation: [-Math.PI / 2, 0, 0], scale: 0.62 }

  return (
    <group position={roomPosition}>
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[14.8, 0.5, 13]} />
        <meshStandardMaterial
          color={room.floor}
          map={wood.map}
          bumpMap={wood.bumpMap}
          bumpScale={0.018}
          roughnessMap={wood.bumpMap}
          roughness={0.68}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[0, 8.15, 0]} receiveShadow>
        <boxGeometry args={[14.8, 0.3, 13]} />
        <StoneMaterial texture={stone} color={room.ceiling} />
      </mesh>
      <RoomSideWall side="left" room={room} stone={stone} courtyard={courtyard} />
      <RoomSideWall side="right" room={room} stone={stone} courtyard={courtyard} />

      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[3.9, 0.045, 10.8]} />
        <meshStandardMaterial color="#463526" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[3.1, 0.035, 10.2]} />
        <meshStandardMaterial color="#89704e" roughness={0.94} />
      </mesh>

      <InstancedBoxes
        size={[0.48, 7.55, 0.5]}
        color={room.bronze}
        placements={pilasterPositions}
        roughness={0.54}
        metalness={0.34}
      />
      <InstancedBoxes
        size={[0.18, 0.22, 13]}
        color={room.accent}
        placements={moldingPositions}
        roughness={0.64}
        metalness={0.22}
      />
      <InstancedBoxes
        size={[14.2, 0.15, 0.2]}
        color={room.bronze}
        placements={ceilingBeamPositions}
        roughness={0.64}
        metalness={0.2}
      />

      <mesh position={[0, 7.93, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.045, 8, 48]} />
        <meshStandardMaterial color={room.bronze} metalness={0.62} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.035, 8, 40]} />
        <meshStandardMaterial color={room.bronze} metalness={0.48} roughness={0.48} />
      </mesh>

      {[...wallClocks, unusualClock].map((clock, clockIndex) => (
        <AntiqueClock
          key={`${room.id}-clock-${clockIndex}`}
          position={clock.position}
          rotation={clock.rotation}
          scale={clock.scale}
          paused={paused}
        />
      ))}

      {room.staircase && (
        <ImpossibleStaircase
          position={room.staircase === 'inverted' ? [-4.6, 7.6, 0.5] : [2.4, 0.35, -2.1]}
          inverted={room.staircase === 'inverted'}
          color={room.bronze}
        />
      )}
      {room.id === 'projects' && (
        <>
          <GalleryPedestal position={[-3.4, 0, -0.6]} room={room} stone={stone} />
          <GalleryPedestal position={[0, 0, -2.8]} room={room} stone={stone} />
          <GalleryPedestal position={[3.4, 0, -0.6]} room={room} stone={stone} />
        </>
      )}
      {index % 2 === 0 && (
        <pointLight
          position={[0, 6.65, 0]}
          color={room.light}
          intensity={7}
          distance={14}
          decay={2}
        />
      )}
    </group>
  )
}

export default RoomZone
