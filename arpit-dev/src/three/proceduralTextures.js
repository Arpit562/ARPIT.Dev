import * as THREE from 'three'

const SIZE = 512
let textures

function randomGenerator(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function makeCanvas() {
  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  return canvas
}

function makeHeightMap(canvas) {
  const context = canvas.getContext('2d')
  const { data } = context.getImageData(0, 0, SIZE, SIZE)
  const heights = new Uint8Array(SIZE * SIZE * 4)

  for (let index = 0; index < SIZE * SIZE; index += 1) {
    const luminance = Math.round(
      data[index * 4] * 0.299 +
      data[index * 4 + 1] * 0.587 +
      data[index * 4 + 2] * 0.114,
    )
    const offset = index * 4
    heights[offset] = luminance
    heights[offset + 1] = luminance
    heights[offset + 2] = luminance
    heights[offset + 3] = 255
  }

  const heightMap = new THREE.DataTexture(
    heights,
    SIZE,
    SIZE,
    THREE.RGBAFormat,
    THREE.UnsignedByteType,
  )
  heightMap.wrapS = THREE.RepeatWrapping
  heightMap.wrapT = THREE.RepeatWrapping
  heightMap.colorSpace = THREE.NoColorSpace
  heightMap.needsUpdate = true
  heightMap.anisotropy = 4
  return heightMap
}

function makeTexture(canvas, colorSpace) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = colorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

function createStoneTextures() {
  const canvas = makeCanvas()
  const context = canvas.getContext('2d')
  const random = randomGenerator(841)
  const mortar = '#332d26'
  const blockHeight = 86
  const blockWidth = 128

  context.fillStyle = mortar
  context.fillRect(0, 0, SIZE, SIZE)

  for (let row = 0; row < Math.ceil(SIZE / blockHeight); row += 1) {
    const offset = row % 2 ? blockWidth / 2 : 0
    for (let column = -1; column < Math.ceil(SIZE / blockWidth) + 1; column += 1) {
      const x = column * blockWidth + offset
      const y = row * blockHeight
      const shade = Math.round(78 + random() * 38)
      const red = shade + Math.round(random() * 5)
      const green = shade - Math.round(random() * 2)
      const blue = shade - Math.round(random() * 8)

      context.fillStyle = `rgb(${red} ${green} ${blue})`
      context.fillRect(x + 3, y + 3, blockWidth - 6, blockHeight - 6)

      for (let fleck = 0; fleck < 115; fleck += 1) {
        const px = x + 5 + random() * (blockWidth - 10)
        const py = y + 5 + random() * (blockHeight - 10)
        const size = 0.4 + random() * 2
        const variation = random() > 0.5 ? 18 : -18
        const fleckShade = Math.max(0, Math.min(255, shade + variation))
        context.fillStyle = `rgba(${fleckShade},${fleckShade},${fleckShade},${0.08 + random() * 0.18})`
        context.fillRect(px, py, size, size)
      }

      context.strokeStyle = 'rgba(27,23,19,0.34)'
      context.lineWidth = 1.4
      context.beginPath()
      context.moveTo(x + 8, y + blockHeight - 12)
      context.lineTo(x + 21, y + blockHeight - 14)
      context.lineTo(x + 28, y + blockHeight - 19)
      context.stroke()
    }
  }

  context.strokeStyle = 'rgba(20,18,16,0.55)'
  context.lineWidth = 3
  for (let y = 0; y <= SIZE; y += blockHeight) {
    context.beginPath()
    context.moveTo(0, y)
    context.lineTo(SIZE, y)
    context.stroke()
  }

  return {
    map: makeTexture(canvas, THREE.SRGBColorSpace),
    bumpMap: makeHeightMap(canvas),
  }
}

function createWoodTextures() {
  const canvas = makeCanvas()
  const context = canvas.getContext('2d')
  const random = randomGenerator(1931)
  const plankHeight = 64

  context.fillStyle = '#211810'
  context.fillRect(0, 0, SIZE, SIZE)

  for (let row = 0; row < SIZE / plankHeight; row += 1) {
    const y = row * plankHeight
    let x = row % 2 ? -96 : -32
    while (x < SIZE) {
      const width = 128 + Math.round(random() * 72)
      const shade = Math.round(72 + random() * 28)
      context.fillStyle = `rgb(${shade},${Math.round(shade * 0.72)},${Math.round(shade * 0.49)})`
      context.fillRect(x + 2, y + 2, width - 4, plankHeight - 4)

      for (let grain = 0; grain < 24; grain += 1) {
        const lineY = y + 5 + random() * (plankHeight - 10)
        const startX = x + 6 + random() * 24
        const endX = Math.min(x + width - 6, startX + 30 + random() * 140)
        context.strokeStyle = `rgba(${random() > 0.5 ? 22 : 150},${random() > 0.5 ? 14 : 94},${random() > 0.5 ? 8 : 52},${0.08 + random() * 0.16})`
        context.lineWidth = 0.5 + random() * 1.2
        context.beginPath()
        context.moveTo(startX, lineY)
        context.bezierCurveTo(
          startX + (endX - startX) * 0.35,
          lineY + (random() - 0.5) * 5,
          startX + (endX - startX) * 0.7,
          lineY + (random() - 0.5) * 4,
          endX,
          lineY,
        )
        context.stroke()
      }

      if (random() > 0.78) {
        const knotX = x + 24 + random() * (width - 48)
        const knotY = y + 13 + random() * 38
        context.strokeStyle = 'rgba(27,16,9,0.4)'
        context.lineWidth = 1
        context.beginPath()
        context.ellipse(knotX, knotY, 8, 3, random(), 0, Math.PI * 2)
        context.stroke()
      }

      context.fillStyle = 'rgba(17,12,8,0.55)'
      context.fillRect(x, y, width, 2)
      context.fillRect(x, y, 2, plankHeight)
      x += width
    }
  }

  return {
    map: makeTexture(canvas, THREE.SRGBColorSpace),
    bumpMap: makeHeightMap(canvas),
  }
}

function createCourtyardTexture() {
  const canvas = makeCanvas()
  const context = canvas.getContext('2d')
  const random = randomGenerator(518)
  const sky = context.createLinearGradient(0, 0, 0, SIZE)
  sky.addColorStop(0, '#586064')
  sky.addColorStop(0.58, '#777a72')
  sky.addColorStop(1, '#3e413b')
  context.fillStyle = sky
  context.fillRect(0, 0, SIZE, SIZE)

  context.fillStyle = '#343632'
  context.fillRect(0, 315, SIZE, 197)

  for (let index = 0; index < 8; index += 1) {
    const width = 50 + random() * 52
    const height = 96 + random() * 140
    const x = index * 70 - 10
    const y = 316 - height
    context.fillStyle = `rgb(${Math.round(52 + random() * 12)} ${Math.round(54 + random() * 12)} ${Math.round(50 + random() * 10)})`
    context.fillRect(x, y, width, height)

    for (let windowY = y + 18; windowY < 305; windowY += 24) {
      for (let windowX = x + 10; windowX < x + width - 8; windowX += 19) {
        if (random() > 0.64) {
          context.fillStyle = 'rgba(207,174,123,0.28)'
          context.fillRect(windowX, windowY, 5, 9)
        }
      }
    }
  }

  context.fillStyle = 'rgba(193,174,140,0.12)'
  context.fillRect(0, 298, SIZE, 28)

  return makeTexture(canvas, THREE.SRGBColorSpace)
}

export function getProceduralTextures() {
  if (!textures) {
    textures = {
      stone: createStoneTextures(),
      wood: createWoodTextures(),
      courtyard: createCourtyardTexture(),
    }
  }
  return textures
}
