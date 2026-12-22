import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import gsap from 'gsap'
import * as THREE from 'three'
import DustField from './DustField.jsx'
import PortalDoor from './PortalDoor.jsx'
import RoomZone from './RoomZone.jsx'
import { roomZones } from '../data/rooms.js'
import { getProceduralTextures } from './proceduralTextures.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { useRoomScrollProgress } from './CameraController.jsx'

const ROOM_LENGTH = 13
const ROOM_CAMERA_OFFSET = 3.8

function getRoomIndex(roomId) {
  const index = roomZones.findIndex((room) => room.id === roomId)
  return index < 0 ? 0 : index
}

function disposeEnvironment(environment) {
  environment.traverse((object) => {
    object.geometry?.dispose()
    if (Array.isArray(object.material)) {
      object.material.forEach((material) => material.dispose())
    } else {
      object.material?.dispose()
    }
  })
}

function setSceneEnvironment(scene, texture, intensity) {
  scene.environment = texture
  scene.environmentIntensity = intensity
}

function SpaceScene({
  currentRoomId,
  routeRoomId,
  isHome = false,
  isMobile = false,
  navigationRef,
  onRouteChange,
}) {
  const world = useRef(null)
  const doorHinges = useRef(new Map())
  const transition = useRef({ active: false, timeline: null })
  const lookTarget = useRef(new THREE.Vector3(0, 2.55, -0.7))
  const lookGoal = useRef(new THREE.Vector3())
  const cameraGoal = useRef(new THREE.Vector3())
  const textures = useMemo(() => getProceduralTextures(), [])
  const reducedMotion = useReducedMotion()
  const scrollState = useRoomScrollProgress({ enabled: isHome, reducedMotion })
  const { camera, gl, scene } = useThree()
  const activeRoomIndex = getRoomIndex(currentRoomId)
  const routeRoomIndex = getRoomIndex(routeRoomId)

  useEffect(() => {
    const previousEnvironment = scene.environment
    const previousIntensity = scene.environmentIntensity
    const generator = new THREE.PMREMGenerator(gl)
    const roomEnvironment = new RoomEnvironment()
    let target

    try {
      target = generator.fromScene(roomEnvironment, 0.04)
      setSceneEnvironment(scene, target.texture, isMobile ? 0.2 : 0.32)
    } catch (error) {
      console.error('Unable to generate the procedural room environment map.', error)
    }

    return () => {
      setSceneEnvironment(scene, previousEnvironment, previousIntensity)
      target?.dispose()
      generator.dispose()
      disposeEnvironment(roomEnvironment)
    }
  }, [gl, isMobile, scene])

  useLayoutEffect(() => {
    const roomZ = -routeRoomIndex * ROOM_LENGTH + ROOM_CAMERA_OFFSET
    const initialZ = isHome ? ROOM_CAMERA_OFFSET : roomZ
    camera.position.set(0, 2.45, initialZ)
    lookTarget.current.set(0, 2.55, initialZ - 4.5)
    camera.lookAt(lookTarget.current)
    camera.updateProjectionMatrix()
  }, [camera, isHome, routeRoomIndex])

  const registerDoor = useCallback((boundaryIndex, hinge) => {
    if (hinge) doorHinges.current.set(boundaryIndex, hinge)
    else doorHinges.current.delete(boundaryIndex)
  }, [])

  const navigateThroughRooms = useCallback((targetRoomId) => {
    const sourceRoomId = isHome ? currentRoomId : routeRoomId
    const sourceIndex = getRoomIndex(sourceRoomId)
    const targetIndex = getRoomIndex(targetRoomId)

    if (transition.current.active) return
    if (sourceIndex === targetIndex) {
      if (targetRoomId === 'home' && isHome) window.scrollTo({ top: 0, behavior: 'auto' })
      else onRouteChange(targetRoomId)
      return
    }

    const step = targetIndex > sourceIndex ? 1 : -1
    const boundaryIndexes = []
    for (let index = sourceIndex; index !== targetIndex; index += step) {
      boundaryIndexes.push(step > 0 ? index : index - 1)
    }

    const doors = boundaryIndexes.map((index) => doorHinges.current.get(index))
    if (doors.some((door) => !door)) {
      console.error('A required room doorway is not ready for the transition.')
      onRouteChange(targetRoomId)
      return
    }

    transition.current.active = true
    const duration = reducedMotion ? 0.2 : 0.8
    const timeline = gsap.timeline({
      onComplete: () => {
        transition.current.active = false
        transition.current.timeline = null
        world.current?.rotation.set(0, 0, 0)
        if (targetRoomId === 'home') window.scrollTo({ top: 0, behavior: 'auto' })
        onRouteChange(targetRoomId)
      },
      onInterrupt: () => {
        transition.current.active = false
        transition.current.timeline = null
      },
    })
    transition.current.timeline = timeline
    timeline.to(world.current.rotation, {
      y: 0,
      z: 0,
      duration: reducedMotion ? 0.16 : 0.72,
      ease: 'power2.inOut',
    }, 0)

    boundaryIndexes.forEach((boundaryIndex, boundaryOrder) => {
      const direction = step
      const boundaryZ = -boundaryIndex * ROOM_LENGTH - ROOM_LENGTH / 2
      const approachZ = boundaryZ + direction * 2.7
      const crossZ = boundaryZ - direction * 2.7
      const nextRoomIndex = boundaryIndex + (direction > 0 ? 1 : 0)
      const nextCenterZ = -nextRoomIndex * ROOM_LENGTH + ROOM_CAMERA_OFFSET
      const door = doors[boundaryOrder]

      timeline.to(camera.position, {
        x: 0,
        y: 2.45,
        z: approachZ,
        duration,
        ease: 'power2.inOut',
      })
      timeline.to(lookTarget.current, {
        x: 0,
        y: 2.55,
        z: boundaryZ - direction * 4.5,
        duration,
        ease: 'power2.inOut',
      }, '<')
      timeline.to(door.rotation, {
        y: direction * 1.38,
        duration: reducedMotion ? 0.16 : 0.72,
        ease: 'power2.inOut',
      }, '<')
      timeline.to(camera.position, {
        z: crossZ,
        duration: reducedMotion ? 0.24 : 0.78,
        ease: 'power2.inOut',
      })
      timeline.to(lookTarget.current, {
        z: crossZ - direction * 4.5,
        duration: reducedMotion ? 0.24 : 0.78,
        ease: 'power2.inOut',
      }, '<')
      timeline.to(door.rotation, {
        y: 0,
        duration: reducedMotion ? 0.14 : 0.46,
        ease: 'power2.inOut',
      }, '<0.25')
      timeline.to(camera.position, {
        z: nextCenterZ,
        duration: reducedMotion ? 0.12 : 0.32,
        ease: 'power1.out',
      })
      timeline.to(lookTarget.current, {
        z: nextCenterZ - direction * 4.5,
        duration: reducedMotion ? 0.12 : 0.32,
        ease: 'power1.out',
      }, '<')
    })

  }, [camera.position, currentRoomId, isHome, onRouteChange, reducedMotion, routeRoomId])

  useEffect(() => {
    if (!navigationRef) return undefined

    navigationRef.current = navigateThroughRooms
    return () => {
      if (navigationRef.current === navigateThroughRooms) navigationRef.current = null
    }
  }, [navigateThroughRooms, navigationRef])

  useEffect(() => () => {
    transition.current.timeline?.kill()
  }, [])

  useFrame((_, delta) => {
    if (transition.current.active) {
      camera.lookAt(lookTarget.current)
      return
    }

    if (isHome) {
      const progress = THREE.MathUtils.clamp(scrollState.current.progress / 0.91, 0, 1)
      const targetZ = ROOM_CAMERA_OFFSET - progress * (ROOM_LENGTH * (roomZones.length - 1))
      const targetX = Math.sin(progress * Math.PI * 2) * (isMobile ? 0.1 : 0.18)
      const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 1.8)

      cameraGoal.current.set(targetX, 2.45, targetZ)
      camera.position.lerp(cameraGoal.current, smoothing)
      lookGoal.current.set(targetX * 0.25, 2.55, targetZ - 4.5)
      lookTarget.current.lerp(lookGoal.current, smoothing)
      camera.lookAt(lookTarget.current)

      if (world.current) {
        world.current.rotation.y = reducedMotion
          ? 0
          : Math.sin(progress * Math.PI) * 0.035
      }
    } else {
      camera.lookAt(lookTarget.current)
    }
  })

  const handleDoorSelect = useCallback((targetRoomId) => {
    navigateThroughRooms(targetRoomId)
  }, [navigateThroughRooms])

  return (
    <>
      <color attach="background" args={['#17130e']} />
      <fog attach="fog" args={['#17130e', 42, 116]} />
      <ambientLight intensity={0.42} color="#c7b9a2" />
      <hemisphereLight args={['#dfd0b8', '#211b15', 0.58]} />
      <directionalLight
        position={[-5, 11, 6]}
        intensity={1.8}
        color="#f0ddbd"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={10}
        shadow-camera-bottom={-5}
        shadow-camera-far={112}
        shadow-bias={-0.00012}
      />
      <DustField count={isMobile ? 48 : 120} paused={reducedMotion} />
      <group ref={world}>
        {roomZones.map((room, index) => (
          <RoomZone
            key={room.id}
            room={room}
            index={index}
            paused={reducedMotion || Math.abs(index - activeRoomIndex) > 1}
            stone={textures.stone}
            wood={textures.wood}
            courtyard={textures.courtyard}
          />
        ))}
        <PortalDoor
          boundaryIndex={-1}
          position={[0, 0, ROOM_LENGTH / 2]}
          room={roomZones[0]}
          wood={textures.wood}
          stone={textures.stone}
          plaqueText="Entrance"
          onRegister={registerDoor}
          onSelect={handleDoorSelect}
        />
        {roomZones.slice(0, -1).map((room, index) => {
          const targetRoomId = activeRoomIndex === index
            ? roomZones[index + 1].id
            : activeRoomIndex === index + 1
              ? room.id
              : null
          return (
            <PortalDoor
              key={`boundary-${room.id}`}
              boundaryIndex={index}
              position={[0, 0, -index * ROOM_LENGTH - ROOM_LENGTH / 2]}
              room={room}
              wood={textures.wood}
              stone={textures.stone}
              targetRoomId={targetRoomId}
              plaqueText={`Passage ${String(index + 1).padStart(2, '0')}`}
              onRegister={registerDoor}
              onSelect={handleDoorSelect}
            />
          )
        })}
        <PortalDoor
          boundaryIndex={roomZones.length - 1}
          position={[0, 0, -(roomZones.length - 1) * ROOM_LENGTH - ROOM_LENGTH / 2]}
          room={roomZones[roomZones.length - 1]}
          wood={textures.wood}
          stone={textures.stone}
          plaqueText="End of journey"
          onRegister={registerDoor}
          onSelect={handleDoorSelect}
        />
      </group>
    </>
  )
}

export default SpaceScene
