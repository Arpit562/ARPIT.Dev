import { useCallback, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import usePointerPosition from '../hooks/usePointerPosition.js'

const WAVE_COUNT = 12

const vertexShader = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uStrength;
  uniform float uVelocity;
  uniform vec4 uWaves[12];
  uniform vec2 uWaveDirections[12];
  varying float vAlpha;

  void main() {
    vec3 displaced = position;
    float distanceToPointer = distance(position.xy, uPointer);
    float envelope = exp(-distanceToPointer * 0.8);
    float ripple = sin(distanceToPointer * 9.0 - uTime * 2.6);
    float waveDisplacement = 0.0;
    float waveVisibility = 0.0;

    for (int i = 0; i < 12; i++) {
      vec4 wave = uWaves[i];
      float age = uTime - wave.z;
      if (age >= 0.0 && age < 1.5 && wave.w > 0.0) {
        vec2 offset = position.xy - wave.xy;
        vec2 direction = uWaveDirections[i];
        float side = abs(offset.x * direction.y - offset.y * direction.x);
        float forward = dot(offset, direction);
        float radius = age * 1.8;
        float ringDistance = length(offset) - radius;
        float decay = wave.w * exp(-age * 1.8);
        float ring = exp(-ringDistance * ringDistance * 24.0) * decay;
        float wake = exp(-max(forward, 0.0) * 2.4 - side * 4.5) * decay;
        waveDisplacement += sin(ringDistance * 12.0) * ring + sin(forward * 7.0) * wake;
        waveVisibility += ring + wake * 0.45;
      }
    }

    displaced.z += ripple * envelope * uStrength * (0.035 + uVelocity * 0.035);
    displaced.z += waveDisplacement * 0.12;
    vAlpha = (0.16 + envelope * uStrength * 0.24 + waveVisibility * 0.2)
      * (0.7 + 0.3 * sin(uTime + position.x));

    vec4 viewPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = clamp((1.1 + envelope * uStrength * 1.8) * (120.0 / -viewPosition.z), 1.0, 4.0);
  }
`

const fragmentShader = `
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float circle = 1.0 - smoothstep(0.22, 0.5, length(centered));
    gl_FragColor = vec4(vec3(0.86), circle * vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function createParticleGeometry(count, width, height) {
  const random = (seed) => {
    let value = seed
    return () => {
      value = (value * 16807) % 2147483647
      return (value - 1) / 2147483646
    }
  }
  const next = random(7403)
  const positions = new Float32Array(count * 3)

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (next() - 0.5) * width
    positions[index * 3 + 1] = (next() - 0.5) * height
    positions[index * 3 + 2] = -next() * 3.5
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return geometry
}

function ParticleWave({ count, reducedMotion }) {
  const materialRef = useRef(null)
  const viewport = useThree((state) => state.viewport)
  const geometry = useMemo(
    () => createParticleGeometry(count, viewport.width * 1.2, viewport.height * 1.2),
    [count, viewport.height, viewport.width],
  )
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
    uStrength: { value: 0 },
    uVelocity: { value: 0 },
    uWaves: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector4(0, 0, -10, 0)) },
    uWaveDirections: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector2(1, 0)) },
  }), [])
  const waves = useRef([])
  const lastWavePoint = useRef(null)
  const samplePointer = useCallback((point, event) => {
    if (reducedMotion) return

    const now = performance.now() / 1000
    const x = point.x * viewport.width * 0.5
    const y = point.y * viewport.height * 0.5
    const strength = THREE.MathUtils.clamp(0.3 + point.speed * 0.35, 0.3, 1)

    if (event.type === 'pointerdown') {
      waves.current.push({
        x,
        y,
        time: now,
        strength: point.pointerType === 'touch' ? 0.95 : 0.72,
        directionX: point.directionX,
        directionY: point.directionY,
      })
      if (waves.current.length > WAVE_COUNT) waves.current.shift()
      lastWavePoint.current = { x, y, time: now }
      return
    }

    const previous = lastWavePoint.current
    if (!previous) {
      lastWavePoint.current = { x, y, time: now }
      return
    }

    const elapsed = previous ? now - previous.time : Infinity
    const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : Infinity
    if (previous && point.active && (distance >= 0.14 || elapsed >= 0.075)) {
      waves.current.push({
        x,
        y,
        time: now,
        strength,
        directionX: point.directionX,
        directionY: point.directionY,
      })
      if (waves.current.length > WAVE_COUNT) waves.current.shift()
      lastWavePoint.current = { x, y, time: now }
    } else if (!point.active) {
      lastWavePoint.current = null
    }
  }, [reducedMotion, viewport.height, viewport.width])

  const pointer = usePointerPosition(samplePointer)

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    if (!materialRef.current) return
    const point = pointer.current
    const active = !reducedMotion && point.active && performance.now() - point.updatedAt < 220
    const shaderUniforms = materialRef.current.uniforms

    const time = reducedMotion ? 0 : performance.now() / 1000
    shaderUniforms.uTime.value = time
    shaderUniforms.uPointer.value.set(
      point.x * viewport.width * 0.5,
      point.y * viewport.height * 0.5,
    )
    shaderUniforms.uStrength.value = THREE.MathUtils.damp(
      shaderUniforms.uStrength.value,
      active ? 1 : 0,
      2.4,
      delta,
    )
    shaderUniforms.uVelocity.value = THREE.MathUtils.damp(
      shaderUniforms.uVelocity.value,
      active ? Math.min(point.speed, 1.3) : 0,
      3,
      delta,
    )

    if (!active) {
      lastWavePoint.current = null
    }

    const activeWaves = waves.current
    while (activeWaves[0] && time - activeWaves[0].time >= 1.5) {
      activeWaves.shift()
    }
    waves.current = activeWaves

    for (let index = 0; index < WAVE_COUNT; index += 1) {
      const wave = activeWaves[index]
      const directionX = wave?.directionX ?? 0
      const directionY = wave?.directionY ?? 0
      const directionLength = Math.hypot(directionX, directionY)
      shaderUniforms.uWaves.value[index].set(
        wave?.x ?? 0,
        wave?.y ?? 0,
        wave?.time ?? -10,
        wave?.strength ?? 0,
      )
      shaderUniforms.uWaveDirections.value[index].set(
        directionLength > 0 ? directionX / directionLength : 1,
        directionLength > 0 ? directionY / directionLength : 0,
      )
    }
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </points>
  )
}

export default ParticleWave
