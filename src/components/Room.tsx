import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { cubing, job, lifting, nowReading, profile, projects, roles, running, trips } from '../content'
import { useStory, type StoryId } from './storyContext'

/*
 * Paul's room at night: a cut-away corner with the desk under a lamp, a bookshelf, a cork board,
 * framed photos, a globe, a camera, running shoes, dumbbells and a plate of doughnuts. Everything is built in code from
 * rounded shapes and painted canvas textures, lit by the lamps and a soft environment, with ambient
 * occlusion where things meet. Hovering names a thing; clicking it flies the camera in and opens its
 * story, and closing the story flies back out.
 */

type Action = { story: StoryId; focus?: string } | { href: string } | { toggle: 'lamp' }
type Hotspot = { id: string; label: string; hint: string; action: Action; root: THREE.Object3D }

const WALNUT = '#5a3a24'
const BRASS = '#b8925a'
const ALUMINIUM = '#c7cad0'

/* ---------- Small builders ---------- */

const mat = (color: string, options: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...options })

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[]) {
  const m = new THREE.Mesh(geometry, material)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

/* Boxes get softly rounded edges, which is most of the difference between a model and a toy. Multi-material boxes stay square so each face keeps its own texture. */
function box(w: number, h: number, d: number, material: THREE.Material | THREE.Material[], radius?: number) {
  if (Array.isArray(material)) return mesh(new THREE.BoxGeometry(w, h, d), material)
  const r = radius ?? Math.min(0.018, Math.min(w, h, d) * 0.22)
  return mesh(new RoundedBoxGeometry(w, h, d, 3, r), material)
}
const cyl = (rt: number, rb: number, h: number, material: THREE.Material, segments = 40) => mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material)

function place<T extends THREE.Object3D>(object: T, x: number, y: number, z: number, ry = 0): T {
  object.position.set(x, y, z)
  object.rotation.y = ry
  return object
}

/* A rod between two points: lamp arms, dumbbell handles. */
function rod(from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) {
  const length = from.distanceTo(to)
  const m = cyl(radius, radius, length, material, 16)
  m.position.copy(from).add(to).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize())
  return m
}

/* A shape turned on a lathe, from a profile of [radius, height] points. */
const lathe = (points: [number, number][], material: THREE.Material) =>
  mesh(new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 64), material)

function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (ctx) draw(ctx)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/* A small seeded random, so the painted textures come out the same on every load. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/* A photo cropped to fill a frame of the given aspect, like object-fit: cover. */
function photoMaterial(loader: THREE.TextureLoader, src: string, aspect: number, focusY = 0.5) {
  const texture = loader.load(src, (loaded) => {
    const image = loaded.image as { width: number; height: number }
    const imageAspect = image.width / image.height
    if (imageAspect > aspect) {
      loaded.repeat.set(aspect / imageAspect, 1)
      loaded.offset.set((1 - aspect / imageAspect) / 2, 0)
    } else {
      loaded.repeat.set(1, imageAspect / aspect)
      loaded.offset.set(0, (1 - imageAspect / aspect) * (1 - focusY))
    }
    loaded.needsUpdate = true
  })
  texture.colorSpace = THREE.SRGBColorSpace
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.4 })
}

function framedPhoto(material: THREE.Material, w: number, h: number) {
  const group = new THREE.Group()
  group.add(box(w + 0.07, h + 0.07, 0.04, mat('#2a1d15', { roughness: 0.5 }), 0.008))
  group.add(place(box(w + 0.02, h + 0.02, 0.005, mat('#f3efe7')), 0, 0, 0.021))
  const picture = mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), material)
  picture.position.z = 0.025
  group.add(picture)
  return group
}

/* ---------- The hobby objects, modeled closely enough to read at a glance ---------- */

/* A running shoe: a side profile extruded and tapered into an upper, on a thick white foam midsole, with laces and a heel tab. */
function runningShoe(upperColor: string, accent: string) {
  const shoe = new THREE.Group()
  const L = 0.15

  // Sole: the footprint, wider at the forefoot, as foam over a thin rubber outsole.
  const footprint = new THREE.Shape()
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * Math.PI * 2
    const half = Math.cos(a) > 0 ? 0.05 : 0.041
    const x = L * Math.cos(a)
    const y = half * Math.sin(a) * (1 - 0.18 * Math.max(0, Math.cos(a)) ** 6)
    if (i === 0) footprint.moveTo(x, y)
    else footprint.lineTo(x, y)
  }
  const sole = (depth: number, bevel: number) => {
    const g = new THREE.ExtrudeGeometry(footprint, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 32 })
    g.rotateX(-Math.PI / 2)
    return g
  }
  shoe.add(place(mesh(sole(0.004, 0.003), mat('#2b2b2e', { roughness: 0.9 })), 0, 0.003, 0))
  shoe.add(place(mesh(sole(0.022, 0.008), mat('#f4f2ee', { roughness: 0.55 })), 0, 0.012, 0))

  // Upper: heel counter, a dip at the collar, the lace line sloping down to a rounded toe.
  const side = new THREE.Shape()
  side.moveTo(-0.148, 0.036)
  side.lineTo(-0.152, 0.098)
  side.quadraticCurveTo(-0.15, 0.126, -0.118, 0.124)
  side.quadraticCurveTo(-0.075, 0.098, -0.042, 0.108)
  side.lineTo(0.035, 0.086)
  side.quadraticCurveTo(0.118, 0.07, 0.148, 0.047)
  side.quadraticCurveTo(0.158, 0.036, 0.14, 0.036)
  side.lineTo(-0.148, 0.036)
  const width = 0.07
  const upperGeometry = new THREE.ExtrudeGeometry(side, { depth: width, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 4, curveSegments: 24 })
  upperGeometry.translate(0, 0, -width / 2)
  // Taper: narrow heel and toe, and the sides roll in toward the top like a real upper.
  const p = upperGeometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const t = (x + 0.16) / 0.32
    const along = 0.8 + 0.28 * Math.sin(Math.PI * Math.min(1, t * 1.15)) - 0.12 * Math.max(0, t - 0.85) / 0.15
    const up = 1 - 0.42 * Math.min(1, Math.max(0, (y - 0.05) / 0.08))
    p.setZ(i, p.getZ(i) * along * up)
  }
  upperGeometry.computeVertexNormals()
  shoe.add(mesh(upperGeometry, mat(upperColor, { roughness: 0.85 })))

  // The ankle opening, dark inside, is what makes it read as a shoe from across the room.
  const opening = mesh(new THREE.SphereGeometry(1, 24, 12), mat('#1a1a1c', { roughness: 1 }))
  opening.scale.set(0.045, 0.012, 0.027)
  opening.position.set(-0.098, 0.124, 0)
  opening.rotation.z = 0.12
  shoe.add(opening)
  shoe.add(place(box(0.03, 0.012, 0.04, mat(accent, { roughness: 0.7 }), 0.005), -0.04, 0.124, 0).rotateZ(0.3))

  // White laces across the slope, a white stripe down each side, and a heel pull tab.
  const lace = mat('#ffffff', { roughness: 0.55 })
  for (let i = 0; i < 5; i++) {
    const x = -0.022 + i * 0.017
    const y = 0.118 - (x + 0.04) * 0.3
    const strand = box(0.008, 0.007, 0.06, lace, 0.003)
    strand.position.set(x, y, 0)
    strand.rotation.z = -0.3
    shoe.add(strand)
  }
  for (const sideZ of [-1, 1]) {
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.13, 0.062, sideZ * 0.04),
      new THREE.Vector3(-0.07, 0.078, sideZ * 0.05),
      new THREE.Vector3(0.0, 0.076, sideZ * 0.052),
      new THREE.Vector3(0.06, 0.062, sideZ * 0.05),
    ])
    shoe.add(mesh(new THREE.TubeGeometry(path, 32, 0.0045, 8), lace))
  }
  shoe.add(place(box(0.014, 0.034, 0.028, mat(accent, { roughness: 0.6 }), 0.005), -0.162, 0.112, 0))
  return shoe
}

/* A Rubik's cube: 27 rounded black pieces with stickers on the outside, solved, with the top layer mid-turn. */
function rubiksCube(size: number) {
  const cube = new THREE.Group()
  const s = size / 3
  const plastic = new THREE.MeshPhysicalMaterial({ color: '#141414', roughness: 0.5, clearcoat: 0.3 })
  const face = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 })
  const colors = { px: face('#c41e3a'), nx: face('#ff5800'), py: face('#f6f6f1'), ny: face('#ffd500'), pz: face('#009b48'), nz: face('#0046ad') }
  const pieceGeometry = new RoundedBoxGeometry(s * 0.97, s * 0.97, s * 0.97, 3, s * 0.13)
  const stickerGeometry = new RoundedBoxGeometry(s * 0.8, s * 0.8, s * 0.05, 2, s * 0.08)
  const topLayer = new THREE.Group()
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      for (let k = -1; k <= 1; k++) {
        const piece = new THREE.Group()
        piece.add(mesh(pieceGeometry, plastic))
        const stick = (material: THREE.Material, axis: 'x' | 'y' | 'z', sign: number) => {
          const sticker = mesh(stickerGeometry, material)
          sticker.position[axis] = sign * s * 0.49
          if (axis === 'x') sticker.rotation.y = Math.PI / 2
          if (axis === 'y') sticker.rotation.x = Math.PI / 2
          piece.add(sticker)
        }
        if (i === 1) stick(colors.px, 'x', 1)
        if (i === -1) stick(colors.nx, 'x', -1)
        if (j === 1) stick(colors.py, 'y', 1)
        if (j === -1) stick(colors.ny, 'y', -1)
        if (k === 1) stick(colors.pz, 'z', 1)
        if (k === -1) stick(colors.nz, 'z', -1)
        piece.position.set(i * s, j * s, k * s)
        ;(j === 1 ? topLayer : cube).add(piece)
      }
    }
  }
  topLayer.rotation.y = 0.32
  cube.add(topLayer)
  return cube
}

/* A glaze shell: a torus cut off at a wavy line below its equator, so it reads as icing that ran down the sides. */
function glazeGeometry(R: number, r: number, seed: number) {
  const g = new THREE.TorusGeometry(R, r, 24, 64)
  g.rotateX(Math.PI / 2)
  const p = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const z = p.getZ(i)
    const theta = Math.atan2(z, x)
    const cx = R * Math.cos(theta)
    const cz = R * Math.sin(theta)
    const outward = (x - cx) * Math.cos(theta) + (z - cz) * Math.sin(theta)
    const drip = Math.max(0, Math.sin(theta * 5 + seed)) ** 6 + 0.5 * Math.max(0, Math.sin(theta * 11 + seed * 2)) ** 8
    const cutoff = r * (outward >= 0 ? 0.12 - 0.55 * drip : 0.3)
    if (y < cutoff) {
      const phi = Math.asin(Math.max(-1, Math.min(1, cutoff / r)))
      const radial = Math.cos(phi) * r * (outward >= 0 ? 1 : -1)
      p.setXYZ(i, cx + radial * Math.cos(theta), cutoff, cz + radial * Math.sin(theta))
    }
  }
  g.computeVertexNormals()
  return g
}

/* Glazed ring doughnuts, like the tray in the baking photos: pink with sprinkles, chocolate, and classic. */
function doughnut(glazeColor: string, seed: number, sprinkles: boolean) {
  const R = 0.05
  const r = 0.03
  const d = new THREE.Group()
  const body = mesh(new THREE.TorusGeometry(R, r, 24, 64), mat('#c98a4b', { roughness: 0.85 }))
  body.rotation.x = Math.PI / 2
  d.add(body)
  d.add(mesh(glazeGeometry(R, r * 1.06, seed), new THREE.MeshPhysicalMaterial({ color: glazeColor, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.15 })))
  if (sprinkles) {
    const random = seeded(seed * 1000 + 7)
    const count = 46
    const bits = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.0022, 0.009, 2, 6), mat('#ffffff', { roughness: 0.5 }), count)
    const palette = ['#ffffff', '#ffd500', '#3fa9f5', '#ff7aa2', '#7ed957', '#ff8a00'].map((c) => new THREE.Color(c))
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    for (let i = 0; i < count; i++) {
      const theta = random() * Math.PI * 2
      const phi = 0.55 + random() * (Math.PI - 1.1)
      const rr = r * 1.08
      const radial = R + Math.cos(phi) * rr
      q.setFromEuler(new THREE.Euler(random() * Math.PI, random() * Math.PI, random() * Math.PI))
      m.compose(new THREE.Vector3(radial * Math.cos(theta), Math.sin(phi) * rr, radial * Math.sin(theta)), q, new THREE.Vector3(1, 1, 1))
      bits.setMatrixAt(i, m)
      bits.setColorAt(i, palette[i % palette.length] ?? palette[0]!)
    }
    d.add(bits)
  }
  d.scale.y = 0.78
  return d
}

/* A rough world map as land ranges per 7.5-degree band of latitude (columns 0 to 47 run from 180W to 180E). Stylized, for a globe on a shelf. */
const LAND: [number, number][][] = [
  [], [],
  [[2, 15], [17, 21], [30, 46]],
  [[1, 5], [6, 14], [18, 20], [25, 27], [28, 46]],
  [[3, 9], [12, 15], [23, 23], [22, 28], [28, 44]],
  [[4, 15], [23, 29], [29, 42]],
  [[5, 14], [22, 28], [30, 41], [42, 43]],
  [[6, 13], [22, 29], [29, 32], [32, 40]],
  [[7, 11], [21, 30], [29, 32], [33, 35], [35, 39]],
  [[8, 11], [21, 30], [30, 31], [33, 34], [36, 37]],
  [[10, 12], [21, 29], [34, 34], [36, 37], [40, 40]],
  [[13, 17], [24, 29], [37, 42]],
  [[13, 19], [25, 29], [38, 43]],
  [[13, 19], [25, 29]],
  [[14, 19], [25, 28], [30, 30], [40, 44]],
  [[14, 18], [25, 27], [39, 44]],
  [[14, 17], [26, 27], [40, 43]],
  [[14, 16], [46, 46]],
  [[14, 15]],
  [], [],
  [[0, 47]], [[0, 47]], [[0, 47]],
]

/* A desk globe: an antique-map sphere tilted on a brass meridian, on a turned wooden base. */
function globe(radius: number) {
  const map = canvasTexture(1024, 512, (ctx) => {
    ctx.fillStyle = '#3c6e8f'
    ctx.fillRect(0, 0, 1024, 512)
    const cell = 1024 / 48
    ctx.fillStyle = '#e6d6a8'
    LAND.forEach((ranges, row) => {
      for (const [from, to] of ranges) {
        for (let col = from; col <= to; col++) {
          ctx.beginPath()
          ctx.arc((col + 0.5) * cell, (row + 0.5) * cell, cell * 0.78, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    })
    ctx.strokeStyle = 'rgba(255,255,255,.18)'
    ctx.lineWidth = 1.5
    for (let x = 0; x <= 1024; x += 1024 / 12) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke() }
    for (let y = 0; y <= 512; y += 512 / 6) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke() }
  })
  const g = new THREE.Group()
  const brass = mat(BRASS, { metalness: 0.85, roughness: 0.3 })
  g.add(lathe([[0, 0], [radius * 0.7, 0], [radius * 0.7, radius * 0.08], [radius * 0.25, radius * 0.22], [radius * 0.1, radius * 0.3], [0, radius * 0.3]], mat(WALNUT, { roughness: 0.4 })))
  g.add(place(cyl(radius * 0.05, radius * 0.05, radius * 0.4, brass, 12), 0, radius * 0.45, 0))
  const tilted = place(new THREE.Group(), 0, radius * 1.65, 0)
  tilted.rotation.z = 0.41
  const sphere = mesh(new THREE.SphereGeometry(radius, 48, 32), new THREE.MeshPhysicalMaterial({ map, roughness: 0.35, clearcoat: 0.5 }))
  // Turned so Italy faces the room, with a red pin on Siena (placed by the same mapping the sphere uses for its texture).
  sphere.rotation.y = -1.06
  const [lon, lat] = [11.33, 43.32]
  const phi = ((lon + 180) / 360) * Math.PI * 2
  const theta = ((90 - lat) / 180) * Math.PI
  const pinAt = new THREE.Vector3(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta))
  const pin = mesh(new THREE.SphereGeometry(radius * 0.07, 12, 12), mat('#d0233f', { roughness: 0.3, emissive: '#5a0a12' }))
  pin.position.copy(pinAt).multiplyScalar(radius * 1.03)
  sphere.add(pin)
  tilted.add(sphere)
  const meridian = mesh(new THREE.TorusGeometry(radius * 1.08, radius * 0.035, 10, 64, Math.PI * 1.3), brass)
  meridian.rotation.z = -Math.PI * 0.15
  tilted.add(meridian)
  g.add(tilted)
  return g
}

/* A mirrorless camera: body with a leather band, a grip, a viewfinder hump, dials, and a lens whose glass catches the room. */
function camera3d() {
  const g = new THREE.Group()
  const body = mat('#1c1c1e', { roughness: 0.5 })
  const leather = mat('#2b2b2d', { roughness: 0.95 })
  const metal = mat('#c2c5cb', { metalness: 0.9, roughness: 0.28 })
  g.add(place(box(0.15, 0.09, 0.055, body, 0.012), 0, 0.045, 0))
  g.add(place(box(0.152, 0.045, 0.057, leather, 0.006), 0, 0.04, 0))
  g.add(place(box(0.036, 0.086, 0.034, leather, 0.014), 0.058, 0.044, 0.024))
  const hump = cyl(0.024, 0.036, 0.032, body, 4)
  hump.rotation.y = Math.PI / 4
  hump.position.set(-0.01, 0.105, 0)
  g.add(hump)
  for (const [x, r] of [[0.035, 0.013], [-0.05, 0.011]] as const) g.add(place(cyl(r, r, 0.009, metal, 24), x, 0.094, 0))
  g.add(place(cyl(0.006, 0.006, 0.006, metal, 16), 0.06, 0.093, 0.016))
  const lens = place(new THREE.Group(), -0.008, 0.045, 0.027)
  const barrel = cyl(0.033, 0.035, 0.065, body, 40)
  barrel.rotation.x = Math.PI / 2
  barrel.position.z = 0.032
  const ring = cyl(0.036, 0.036, 0.014, leather, 40)
  ring.rotation.x = Math.PI / 2
  ring.position.z = 0.045
  const trim = cyl(0.0355, 0.0355, 0.004, metal, 40)
  trim.rotation.x = Math.PI / 2
  trim.position.z = 0.012
  const glass = mesh(new THREE.CircleGeometry(0.026, 40), new THREE.MeshPhysicalMaterial({ color: '#16243f', roughness: 0.04, metalness: 0.3, clearcoat: 1, iridescence: 0.6 }))
  glass.position.z = 0.0655
  lens.add(barrel, ring, trim, glass)
  g.add(lens)
  return g
}

/* ---------- The room ---------- */

function buildRoom(scene: THREE.Scene, loader: THREE.TextureLoader) {
  const hotspots: Hotspot[] = []
  const spot = (id: string, label: string, hint: string, action: Action, root: THREE.Object3D) => {
    hotspots.push({ id, label, hint, action, root })
    return root
  }

  // Floor: oak boards with grain, staggered joints and a little variation board to board.
  const boards = canvasTexture(1024, 1024, (ctx) => {
    const random = seeded(11)
    const rows = 12
    const h = 1024 / rows
    for (let i = 0; i < rows; i++) {
      let x = -random() * 400
      while (x < 1024) {
        const length = 300 + random() * 380
        const tone = 118 + random() * 26
        ctx.fillStyle = `rgb(${tone + 8}, ${tone - 40}, ${tone - 78})`
        ctx.fillRect(x, i * h, length, h)
        ctx.strokeStyle = 'rgba(60, 30, 10, .18)'
        ctx.lineWidth = 1
        for (let g = 0; g < 7; g++) {
          const gy = i * h + 6 + random() * (h - 12)
          ctx.beginPath()
          ctx.moveTo(x, gy)
          ctx.bezierCurveTo(x + length * 0.3, gy + (random() - 0.5) * 8, x + length * 0.6, gy + (random() - 0.5) * 8, x + length, gy)
          ctx.stroke()
        }
        ctx.fillStyle = 'rgba(30, 14, 4, .55)'
        ctx.fillRect(x, i * h, 2, h)
        x += length
      }
      ctx.fillStyle = 'rgba(30, 14, 4, .6)'
      ctx.fillRect(0, i * h + h - 2, 1024, 2)
    }
  })
  boards.wrapS = boards.wrapT = THREE.RepeatWrapping
  boards.repeat.set(1.6, 1.6)
  scene.add(place(box(6, 0.1, 6, mat('#ffffff', { map: boards, roughness: 0.42 }), 0.01), 0, -0.05, 0))

  // Walls: soft sage plaster over dark painted panelling, with a rail and skirting in cream.
  const plaster = canvasTexture(512, 512, (ctx) => {
    const random = seeded(5)
    ctx.fillStyle = '#7f8b79'
    ctx.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 14000; i++) {
      ctx.fillStyle = random() > 0.5 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.025)'
      const size = 1 + random() * 2.5
      ctx.fillRect(random() * 512, random() * 512, size, size)
    }
  })
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping
  plaster.repeat.set(3, 2)
  const wall = mat('#ffffff', { map: plaster, roughness: 0.92 })
  const panel = mat('#3c4a40', { roughness: 0.6 })
  const trim = mat('#e6dfd1', { roughness: 0.5 })
  scene.add(place(box(6, 3.6, 0.1, wall, 0.004), 0, 1.8, -3.05))
  scene.add(place(box(0.1, 3.6, 6, wall, 0.004), -3.05, 1.8, 0))
  scene.add(place(box(6, 0.95, 0.03, panel, 0.004), 0, 0.475, -2.99))
  scene.add(place(box(0.03, 0.95, 6, panel, 0.004), -2.99, 0.475, 0))
  for (let i = 0; i < 6; i++) {
    scene.add(place(box(0.82, 0.62, 0.012, panel, 0.004), -2.5 + i * 1.0, 0.52, -2.97))
    scene.add(place(box(0.012, 0.62, 0.82, panel, 0.004), -2.97, 0.52, -2.5 + i * 1.0))
  }
  scene.add(place(box(6, 0.05, 0.05, trim), 0, 0.97, -2.97))
  scene.add(place(box(0.05, 0.05, 6, trim), -2.97, 0.97, 0))
  scene.add(place(box(6, 0.12, 0.035, trim), 0, 0.06, -2.97))
  scene.add(place(box(0.035, 0.12, 6, trim), -2.97, 0.06, 0))

  // Rug: a woven runner with a border and a repeating diamond field.
  const rugTexture = canvasTexture(1024, 768, (ctx) => {
    const random = seeded(23)
    ctx.fillStyle = '#7a3428'
    ctx.fillRect(0, 0, 1024, 768)
    ctx.strokeStyle = '#e8d6b8'
    ctx.lineWidth = 14
    ctx.strokeRect(46, 46, 932, 676)
    ctx.strokeStyle = '#2f3b4a'
    ctx.lineWidth = 26
    ctx.strokeRect(86, 86, 852, 596)
    ctx.fillStyle = '#9a4634'
    ctx.fillRect(112, 112, 800, 544)
    ctx.strokeStyle = 'rgba(232, 214, 184, .55)'
    ctx.lineWidth = 6
    for (let x = 160; x < 900; x += 100) {
      for (let y = 160; y < 640; y += 100) {
        ctx.beginPath()
        ctx.moveTo(x, y - 30)
        ctx.lineTo(x + 30, y)
        ctx.lineTo(x, y + 30)
        ctx.lineTo(x - 30, y)
        ctx.closePath()
        ctx.stroke()
      }
    }
    for (let i = 0; i < 30000; i++) {
      ctx.fillStyle = random() > 0.5 ? 'rgba(255,240,220,.05)' : 'rgba(0,0,0,.07)'
      ctx.fillRect(random() * 1024, random() * 768, 2, 1)
    }
  })
  scene.add(place(box(2.7, 0.018, 1.9, mat('#ffffff', { map: rugTexture, roughness: 1 }), 0.008), 0.25, 0.009, 0.45))

  // Window: a night sky, cream frame, sill, and linen curtains.
  const sky = canvasTexture(256, 256, (ctx) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 256)
    gradient.addColorStop(0, '#0c1830')
    gradient.addColorStop(1, '#2b4766')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)
    const random = seeded(3)
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.35 + random() * 0.6})`
      ctx.fillRect(random() * 256, random() * 160, 1.4, 1.4)
    }
    const glow = ctx.createRadialGradient(190, 60, 10, 190, 60, 50)
    glow.addColorStop(0, 'rgba(243,236,214,.35)')
    glow.addColorStop(1, 'rgba(243,236,214,0)')
    ctx.fillStyle = glow
    ctx.fillRect(130, 0, 126, 130)
    ctx.fillStyle = '#f3ecd6'
    ctx.beginPath()
    ctx.arc(190, 60, 14, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0a1220'
    for (let x = 0; x < 256; x += 18) ctx.fillRect(x, 222 - ((x * 37) % 40), 16, 60)
  })
  const win = place(new THREE.Group(), 1.9, 2.05, -2.99)
  win.add(box(1.3, 1.5, 0.06, trim))
  win.add(place(mesh(new THREE.PlaneGeometry(1.16, 1.36), new THREE.MeshBasicMaterial({ map: sky })), 0, 0, 0.032))
  win.add(place(box(0.04, 1.36, 0.07, trim), 0, 0, 0.01))
  win.add(place(box(1.16, 0.04, 0.07, trim), 0, 0, 0.01))
  win.add(place(box(1.44, 0.05, 0.16, trim), 0, -0.77, 0.06))
  const linen = mat('#ddd0b8', { roughness: 0.95, side: THREE.DoubleSide })
  for (const x of [-0.82, 0.82]) {
    const g = new THREE.PlaneGeometry(0.42, 1.95, 40, 1)
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.025 * Math.sin(p.getX(i) * 52))
    g.computeVertexNormals()
    win.add(place(mesh(g, linen), x, -0.12, 0.09))
  }
  win.add(place(cyl(0.012, 0.012, 2.3, mat(BRASS, { metalness: 0.8, roughness: 0.3 }), 12), 0, 0.88, 0.1).rotateZ(Math.PI / 2))
  scene.add(win)

  // Desk: a walnut top on tapered legs, with a drawer unit under the left side.
  const walnut = mat(WALNUT, { roughness: 0.42 })
  scene.add(place(box(2.4, 0.06, 1.0, walnut, 0.012), 0, 1.0, -2.45))
  for (const [x, z] of [[-1.1, -2.03], [1.1, -2.03], [-1.1, -2.87], [1.1, -2.87]] as const) scene.add(place(cyl(0.03, 0.02, 0.97, walnut, 20), x, 0.485, z))
  const drawers = place(new THREE.Group(), -0.72, 0, -2.45)
  drawers.add(place(box(0.5, 0.36, 0.9, walnut, 0.01), 0, 0.79, 0))
  for (const y of [0.88, 0.7]) {
    drawers.add(place(box(0.46, 0.15, 0.02, mat('#62412a', { roughness: 0.4 }), 0.005), 0, y, 0.455))
    drawers.add(place(box(0.12, 0.014, 0.02, mat(BRASS, { metalness: 0.8, roughness: 0.3 }), 0.006), 0, y, 0.475))
  }
  scene.add(drawers)

  // Laptop, opened, its screen showing the projects.
  const screenTexture = canvasTexture(1024, 640, (ctx) => {
    ctx.fillStyle = '#0f1115'
    ctx.fillRect(0, 0, 1024, 640)
    ctx.fillStyle = '#1b1e24'
    ctx.fillRect(0, 0, 1024, 56)
    for (const [i, x] of [24, 52, 80].entries()) {
      ctx.fillStyle = ['#ff5f57', '#febc2e', '#28c840'][i] ?? '#888'
      ctx.beginPath()
      ctx.arc(x, 28, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#8b93a1'
    ctx.font = '26px ui-monospace, Menlo, monospace'
    ctx.fillText('~/projects', 116, 37)
    projects.slice(0, 3).forEach((project, index) => {
      const y = 140 + index * 150
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 38px ui-monospace, Menlo, monospace'
      ctx.fillText(`${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`, 48, y)
      ctx.fillStyle = '#9aa3b2'
      ctx.font = '30px ui-monospace, Menlo, monospace'
      ctx.fillText(`${project.stat.value} ${project.stat.label.toLowerCase()}`, 48, y + 48)
    })
  })
  const aluminium = mat(ALUMINIUM, { metalness: 0.75, roughness: 0.3 })
  const laptop = place(new THREE.Group(), 0.12, 1.03, -2.42, 0.08)
  laptop.add(box(0.62, 0.02, 0.42, aluminium, 0.008))
  laptop.add(place(box(0.54, 0.004, 0.2, mat('#2a2c31')), 0, 0.011, -0.05))
  laptop.add(place(box(0.2, 0.004, 0.12, mat('#b9bcc2', { metalness: 0.4 })), 0, 0.011, 0.12))
  const lid = place(new THREE.Group(), 0, 0.01, -0.21)
  lid.rotation.x = -0.26
  lid.add(place(box(0.62, 0.42, 0.014, aluminium, 0.006), 0, 0.21, 0))
  lid.add(place(mesh(new THREE.PlaneGeometry(0.57, 0.36), new THREE.MeshBasicMaterial({ map: screenTexture })), 0, 0.215, 0.0075))
  laptop.add(lid)
  scene.add(spot('laptop', 'Laptop', 'My projects', { story: 'work' }, laptop))

  // The sticky note on the desk.
  const stickyTexture = canvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = '#ffe14d'
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = '#171717'
    ctx.font = '800 64px Archivo, sans-serif'
    ctx.fillText('Say hi', 24, 110)
    ctx.font = '600 22px Archivo, sans-serif'
    ctx.fillText(profile.email, 24, 170)
  })
  const sticky = place(box(0.11, 0.004, 0.11, [mat('#f5d63e'), mat('#f5d63e'), mat('#ffffff', { map: stickyTexture }), mat('#f5d63e'), mat('#f5d63e'), mat('#f5d63e')]), 0.45, 1.033, -2.12, -0.25)
  scene.add(spot('sticky', 'Sticky note', 'Say hi', { story: 'contact' }, sticky))

  // The résumé, lying on the desk.
  const resumeTexture = canvasTexture(420, 588, (ctx) => {
    ctx.fillStyle = '#f7f6f2'
    ctx.fillRect(0, 0, 420, 588)
    ctx.fillStyle = '#171717'
    ctx.font = '800 64px Archivo, sans-serif'
    ctx.fillText('Paul', 34, 96)
    ctx.fillText('Lee', 34, 158)
    ctx.fillStyle = '#ffe14d'
    ctx.fillRect(34, 192, 250, 14)
    ctx.fillStyle = '#56544f'
    for (let i = 0; i < 12; i++) ctx.fillRect(34, 240 + i * 26, 250 + ((i * 53) % 90), 8)
  })
  const resume = place(box(0.3, 0.003, 0.42, [mat('#eee'), mat('#eee'), mat('#ffffff', { map: resumeTexture, roughness: 0.9 }), mat('#eee'), mat('#eee'), mat('#eee')]), -0.42, 1.032, -2.25, 0.22)
  scene.add(spot('resume', 'Résumé', 'Open the PDF', { href: profile.resume }, resume))

  // Coffee, in a turned ceramic mug.
  const ceramic = new THREE.MeshPhysicalMaterial({ color: '#ece6dc', roughness: 0.25, clearcoat: 0.6 })
  const mug = place(new THREE.Group(), 0.76, 1.03, -2.22)
  mug.add(lathe([[0, 0], [0.046, 0], [0.05, 0.006], [0.054, 0.1], [0.049, 0.1], [0.045, 0.012], [0, 0.012]], ceramic))
  mug.add(place(cyl(0.046, 0.046, 0.003, mat('#2a170c', { roughness: 0.15 })), 0, 0.088, 0))
  const handle = mesh(new THREE.TorusGeometry(0.028, 0.008, 12, 24), ceramic)
  handle.position.set(0.058, 0.052, 0)
  mug.add(handle)
  scene.add(mug)

  // Desk lamp: brass arms, green enamel shade, a warm spotlight onto the desk.
  const brass = mat(BRASS, { metalness: 0.85, roughness: 0.28 })
  const lampRoot = place(new THREE.Group(), -0.88, 1.03, -2.62)
  lampRoot.add(lathe([[0, 0], [0.11, 0], [0.115, 0.01], [0.1, 0.028], [0.02, 0.034], [0, 0.034]], brass))
  const elbow = new THREE.Vector3(0, 0.42, 0.12)
  const head = new THREE.Vector3(0.2, 0.5, 0.36)
  lampRoot.add(rod(new THREE.Vector3(0, 0.03, 0), elbow, 0.011, brass))
  lampRoot.add(place(mesh(new THREE.SphereGeometry(0.02, 16, 16), brass), elbow.x, elbow.y, elbow.z))
  lampRoot.add(rod(elbow, head, 0.011, brass))
  const shade = lathe([[0.03, 0.08], [0.05, 0.06], [0.1, 0.0], [0.122, -0.06], [0.118, -0.062], [0.096, -0.002], [0.046, 0.058], [0.026, 0.078]], new THREE.MeshPhysicalMaterial({ color: '#24453a', metalness: 0.2, roughness: 0.35, clearcoat: 0.8, side: THREE.DoubleSide }))
  shade.position.copy(head).add(new THREE.Vector3(0, -0.02, 0))
  shade.rotation.z = 0.35
  lampRoot.add(shade)
  const bulbMaterial = new THREE.MeshStandardMaterial({ color: '#fff4d6', emissive: '#ffe4b0', emissiveIntensity: 2.5 })
  const bulb = mesh(new THREE.SphereGeometry(0.035, 16, 16), bulbMaterial)
  bulb.castShadow = false
  bulb.position.copy(head).add(new THREE.Vector3(0.01, -0.07, 0))
  lampRoot.add(bulb)
  scene.add(spot('lamp', 'Desk lamp', 'Switch on or off', { toggle: 'lamp' }, lampRoot))

  const lampLight = new THREE.SpotLight('#ffd29a', 22, 6, 0.95, 0.75, 2)
  lampLight.position.copy(lampRoot.position).add(bulb.position)
  lampLight.target.position.set(0.1, 1.0, -2.25)
  lampLight.castShadow = true
  lampLight.shadow.mapSize.set(2048, 2048)
  lampLight.shadow.bias = -0.0003
  lampLight.shadow.radius = 4
  scene.add(lampLight, lampLight.target)

  // Chair: an upholstered seat and back on walnut legs, pulled out a little.
  const fabric = mat('#2f4440', { roughness: 0.95 })
  const chair = place(new THREE.Group(), 0.05, 0, -1.6, 0.12)
  chair.add(place(box(0.5, 0.09, 0.48, fabric, 0.04), 0, 0.49, 0))
  const back = place(box(0.5, 0.48, 0.07, fabric, 0.035), 0, 0.8, 0.23)
  back.rotation.x = 0.1
  chair.add(back)
  for (const [x, z] of [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.2], [0.2, 0.2]] as const) chair.add(place(cyl(0.02, 0.014, 0.45, walnut, 16), x, 0.225, z))
  scene.add(chair)

  // Framed photos above the desk.
  const snowFrame = place(framedPhoto(photoMaterial(loader, profile.heroPhoto.src, 0.5 / 0.62, 0.2), 0.5, 0.62), -0.5, 2.25, -2.99)
  scene.add(spot('snow', 'Photo', 'About me', { story: 'about' }, snowFrame))
  const [, lake, caving] = trips.photos
  if (lake) scene.add(spot('lake', 'Photo', 'Road trips', { story: 'trips' }, place(framedPhoto(photoMaterial(loader, lake.src, 0.46 / 0.34), 0.46, 0.34), 0.2, 2.4, -2.99)))
  if (caving) scene.add(spot('caving', 'Photo', 'Road trips', { story: 'trips' }, place(framedPhoto(photoMaterial(loader, caving.src, 0.36 / 0.46), 0.36, 0.46), 0.8, 2.18, -2.99)))

  // Cork board on the side wall: the internship badge and the bus photo.
  const corkTexture = canvasTexture(512, 360, (ctx) => {
    const random = seeded(9)
    ctx.fillStyle = '#b98a5c'
    ctx.fillRect(0, 0, 512, 360)
    for (let i = 0; i < 9000; i++) {
      ctx.fillStyle = random() > 0.5 ? 'rgba(80,45,20,.25)' : 'rgba(240,200,150,.18)'
      ctx.fillRect(random() * 512, random() * 360, 2, 2)
    }
  })
  const cork = place(new THREE.Group(), -2.99, 1.9, -1.45, Math.PI / 2)
  cork.add(place(box(1.21, 0.84, 0.03, mat('#2a1d15', { roughness: 0.5 }), 0.008), 0, 0, -0.01))
  cork.add(box(1.15, 0.78, 0.04, mat('#ffffff', { map: corkTexture, roughness: 1 }), 0.004))
  scene.add(cork)
  const lead = roles[0]
  const badgeTexture = canvasTexture(300, 440, (ctx) => {
    ctx.fillStyle = '#fcfcfa'
    ctx.fillRect(0, 0, 300, 440)
    ctx.fillStyle = '#2b1b12'
    ctx.fillRect(110, 24, 80, 14)
    ctx.fillStyle = '#171717'
    ctx.font = '800 40px Archivo, sans-serif'
    ;(lead?.company ?? '').split(' ').forEach((word, i) => ctx.fillText(word, 24, 110 + i * 44))
    ctx.font = '600 24px Archivo, sans-serif'
    ctx.fillText('Software Engineer', 24, 230)
    ctx.fillText('Intern', 24, 262)
    ctx.fillStyle = '#56544f'
    ctx.fillText(lead?.period ?? '', 24, 302)
    ctx.fillStyle = '#1f5a41'
    ctx.font = '800 34px Archivo, sans-serif'
    ctx.fillText((lead?.results ?? []).slice(0, 3).map((r) => r.value).join('  '), 24, 390)
  })
  const badge = place(new THREE.Group(), -2.96, 1.86, -1.68, Math.PI / 2)
  badge.add(place(box(0.03, 0.22, 0.004, mat('#232d4b')), 0, 0.24, 0.02))
  badge.add(place(mesh(new THREE.PlaneGeometry(0.21, 0.31), mat('#ffffff', { map: badgeTexture, roughness: 0.35 })), 0, 0, 0.025))
  badge.add(place(mesh(new THREE.SphereGeometry(0.014, 12, 12), mat('#d0233f', { roughness: 0.3 })), 0, 0.35, 0.03))
  scene.add(spot('badge', 'Badge', `${lead?.company ?? 'Internship'} internship`, { story: 'experience', focus: 'results' }, badge))

  const busPrint = place(new THREE.Group(), -2.96, 1.92, -1.18, Math.PI / 2)
  busPrint.rotation.z = 0.05
  busPrint.add(place(box(0.32, 0.36, 0.004, mat('#fcfcfa')), 0, 0, 0.02))
  busPrint.add(place(mesh(new THREE.PlaneGeometry(0.28, 0.28), photoMaterial(loader, job.photo.src, 1, 0.3)), 0, 0.025, 0.024))
  busPrint.add(place(mesh(new THREE.SphereGeometry(0.014, 12, 12), mat('#0b5bc9', { roughness: 0.3 })), 0, 0.16, 0.03))
  scene.add(spot('bus-photo', 'Photo', 'My part-time job: driving the bus', { story: 'bus' }, busPrint))

  // Bookshelf against the side wall.
  const shelf = place(new THREE.Group(), -2.82, 0, 0.75, Math.PI / 2)
  const shelfWood = mat('#6b4a33', { roughness: 0.55 })
  for (const x of [-0.63, 0.63]) shelf.add(place(box(0.04, 2.0, 0.32, shelfWood, 0.006), x, 1.0, 0))
  for (const y of [0.03, 0.5, 0.98, 1.46, 1.97]) shelf.add(place(box(1.3, 0.03, 0.32, shelfWood, 0.006), 0, y, 0))
  shelf.add(place(box(1.3, 2.0, 0.02, mat('#553a28')), 0, 1.0, -0.15))
  const spines = ['#7a2e2e', '#234b6b', '#c9a227', '#2f5d46', '#d9d2c5', '#4a3a6b', '#b5653f', '#1f1f1f', '#8a6d4c', '#3f6f8a']
  for (const [row, y] of [[0, 0.515], [1, 1.475], [2, 0.045]] as const) {
    let x = -0.58
    for (let i = 0; i < 14; i++) {
      const w = 0.035 + ((i * 7 + row * 3) % 5) * 0.008
      const h = 0.22 + ((i * 5 + row) % 4) * 0.03
      if (x + w > [0.15, 0.55, 0.3][row]!) break
      const tilt = i === 9 && row === 1 ? -0.18 : 0
      const b = place(box(w, h, 0.22, mat(spines[(i + row * 4) % spines.length] ?? '#777', { roughness: 0.6 }), 0.004), x + w / 2, y + h / 2, 0)
      b.rotation.z = tilt
      shelf.add(b)
      x += w + 0.004
    }
  }
  scene.add(shelf)

  // Mistborn, face-out on the middle shelf.
  const coverMaterial = photoMaterial(loader, nowReading.cover?.src ?? profile.heroPhoto.src, 0.2 / 0.3)
  const book = place(new THREE.Group(), -2.82 + 0.02, 0.995 + 0.15, 0.75 - 0.28, Math.PI / 2)
  const bookBody = box(0.2, 0.3, 0.03, [mat('#ddd'), mat('#ddd'), mat('#ddd'), mat('#ddd'), coverMaterial, mat('#2a1d15')])
  bookBody.rotation.x = -0.12
  book.add(bookBody)
  scene.add(spot('book', nowReading.title.split(':')[0] ?? 'Book', 'What I’m reading', { story: 'reading' }, book))

  // A Rubik's cube on the desk, by the window.
  const cube = place(rubiksCube(0.15), 0.96, 1.03 + 0.075, -2.6, 0.55)
  scene.add(spot('cube', 'Rubik’s cube', `${cubing.best} s personal best`, { story: 'cubing' }, cube))

  // A model bus on top of the shelf.
  const bus = place(new THREE.Group(), -2.8, 1.985, 0.6, Math.PI / 2 + 0.2)
  bus.add(place(box(0.44, 0.15, 0.15, mat('#f2f2ee', { roughness: 0.35 }), 0.02), 0, 0.105, 0))
  bus.add(place(box(0.446, 0.03, 0.156, mat('#232d4b', { roughness: 0.4 }), 0.008), 0, 0.06, 0))
  bus.add(place(box(0.4, 0.05, 0.153, mat('#1a2633', { roughness: 0.1, metalness: 0.4 }), 0.008), 0.01, 0.145, 0))
  bus.add(place(box(0.006, 0.07, 0.12, mat('#1a2633', { roughness: 0.1, metalness: 0.4 }), 0.003), 0.221, 0.13, 0))
  for (const [x, z] of [[-0.14, 0.07], [0.14, 0.07], [-0.14, -0.07], [0.14, -0.07]] as const) {
    const wheel = cyl(0.032, 0.032, 0.025, mat('#151515'), 24)
    wheel.rotation.x = Math.PI / 2
    wheel.position.set(x, 0.032, z)
    bus.add(wheel)
  }
  scene.add(spot('bus', 'Model bus', 'My part-time job: driving the bus', { story: 'bus' }, bus))

  // A globe on top of the shelf: study abroad, page coming soon.
  const world = place(globe(0.12), -2.8, 1.985, 1.15, 0.3)
  scene.add(spot('globe', 'Globe', 'Study abroad in Siena · coming soon', { story: 'abroad' }, world))

  // A camera on the desk: photography and video, page coming soon.
  const cam = place(camera3d(), -0.84, 1.03, -2.12, 0.75)
  cam.scale.setScalar(1.15)
  scene.add(spot('camera', 'Camera', 'Photography & video · coming soon', { story: 'photo' }, cam))

  // Running shoes, kicked off by the shelf, side-on to the view so their profile shows.
  const shoes = place(new THREE.Group(), -1.95, 0, 1.95, 1.05)
  const left = runningShoe('#ff5a3c', '#1f3a8a')
  left.position.set(0.03, 0, -0.07)
  const right = runningShoe('#ff5a3c', '#1f3a8a')
  right.position.set(-0.04, 0, 0.08)
  right.rotation.y = -0.22
  shoes.add(left, right)
  shoes.scale.setScalar(1.35)
  scene.add(spot('shoes', 'Running shoes', `Training for ${running.race.split(' ')[0]} ${running.year}`, { story: 'running' }, shoes))

  // Hex dumbbells on the rug.
  const rubber = mat('#1e1f21', { roughness: 0.7 })
  const chrome = mat('#c9ccd2', { metalness: 1, roughness: 0.22 })
  const dumbbells = place(new THREE.Group(), 1.05, 0, 1.55, -0.5)
  for (const z of [0, 0.24]) {
    const bell = new THREE.Group()
    bell.add(rod(new THREE.Vector3(-0.1, 0, 0), new THREE.Vector3(0.1, 0, 0), 0.016, chrome))
    for (const x of [-0.14, 0.14]) {
      const head = cyl(0.085, 0.085, 0.09, rubber, 6)
      head.rotation.z = Math.PI / 2
      head.position.x = x
      bell.add(head)
      const cap = cyl(0.03, 0.03, 0.092, chrome, 24)
      cap.rotation.z = Math.PI / 2
      cap.position.x = x
      bell.add(cap)
    }
    bell.position.set(0, 0.074, z)
    dumbbells.add(bell)
  }
  scene.add(spot('dumbbells', 'Dumbbells', `${lifting.lifts.at(-1)?.lb ?? ''} lb deadlift`, { story: 'lifting' }, dumbbells))

  // A round pedestal side table with a plate of doughnuts.
  const tableWood = mat('#a77b55', { roughness: 0.45 })
  const table = place(new THREE.Group(), 2.3, 0, -1.95)
  table.add(place(cyl(0.34, 0.34, 0.035, tableWood, 48), 0, 0.72, 0))
  table.add(place(cyl(0.028, 0.04, 0.7, tableWood, 24), 0, 0.36, 0))
  table.add(lathe([[0, 0], [0.2, 0], [0.2, 0.012], [0.04, 0.04], [0, 0.04]], tableWood))
  scene.add(table)
  const donuts = place(new THREE.Group(), 2.28, 0.738, -1.93, 0.4)
  donuts.add(lathe([[0, 0.002], [0.15, 0.002], [0.19, 0.016], [0.215, 0.026], [0.212, 0.03], [0.186, 0.022], [0.146, 0.008], [0, 0.008]], ceramic))
  const ring = (color: string, seed: number, sprinkles: boolean, x: number, y: number, z: number, tilt = 0) => {
    const d = doughnut(color, seed, sprinkles)
    d.position.set(x, y, z)
    d.rotation.set(tilt, seed, 0)
    donuts.add(d)
  }
  ring('#ff6f9a', 1, true, -0.085, 0.032, -0.05)
  ring('#3b2214', 2, false, 0.085, 0.032, -0.06)
  ring('#f1e4d2', 3, false, 0.0, 0.032, 0.09)
  ring('#ff6f9a', 4, true, 0.005, 0.085, -0.005, 0.12)
  donuts.scale.setScalar(1.15)
  scene.add(spot('donuts', 'Doughnuts', 'Baking', { story: 'baking' }, donuts))

  // A plant in the corner, in a terracotta pot.
  const plant = place(new THREE.Group(), -2.5, 0, -2.5)
  plant.add(lathe([[0, 0], [0.15, 0], [0.2, 0.36], [0.215, 0.38], [0.21, 0.4], [0.185, 0.4], [0.17, 0.37], [0, 0.37]], mat('#b5653f', { roughness: 0.9 })))
  const leafColors = ['#2f6b3c', '#468a4c', '#3a7a44']
  for (let i = 0; i < 11; i++) {
    const leaf = mesh(new THREE.SphereGeometry(1, 20, 14), mat(leafColors[i % 3] ?? '#3a7a44', { roughness: 0.5 }))
    leaf.scale.set(0.09, 0.38, 0.025)
    const angle = (i / 11) * Math.PI * 2
    leaf.position.set(Math.cos(angle) * 0.12, 0.64 + (i % 3) * 0.07, Math.sin(angle) * 0.12)
    leaf.rotation.set(Math.sin(angle) * 0.6, -angle, Math.cos(angle) * 0.6)
    plant.add(leaf)
  }
  scene.add(plant)

  // A floor lamp by the cork board, so the left side of the room has a warm pool of its own.
  const floorLamp = place(new THREE.Group(), -2.45, 0, -0.45)
  floorLamp.add(lathe([[0, 0], [0.16, 0], [0.16, 0.015], [0.03, 0.03], [0, 0.03]], brass))
  floorLamp.add(place(cyl(0.012, 0.012, 1.5, brass, 12), 0, 0.77, 0))
  const drum = mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#f3e6cc', emissive: '#ffcf8a', emissiveIntensity: 0.6, roughness: 1, side: THREE.DoubleSide }))
  drum.castShadow = false
  drum.position.y = 1.55
  floorLamp.add(drum)
  scene.add(floorLamp)
  const floorLight = new THREE.PointLight('#ffc78a', 4.5, 5, 2)
  floorLight.position.set(-2.45, 1.5, -0.45)
  scene.add(floorLight)

  return { hotspots, lampLight, bulbMaterial }
}

/* ---------- Component ---------- */

/* Where the camera rests: a wide three-quarter view, or a closer, lower one on tall phone screens. */
const WIDE = { position: new THREE.Vector3(6.1, 4.4, 6.6), target: new THREE.Vector3(0.05, 1.1, -0.6) }
const TALL = { position: new THREE.Vector3(5.6, 4.6, 6.9), target: new THREE.Vector3(-0.7, 0.75, -0.6) }
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function Room() {
  const mountRef = useRef<HTMLDivElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const { open } = useStory()
  const openRef = useRef(open)
  useEffect(() => { openRef.current = open }, [open])
  const [tip, setTip] = useState<{ label: string; hint: string } | null>(null)
  const [items, setItems] = useState<{ id: string; label: string; hint: string }[]>([])
  const activateRef = useRef<(id: string) => void>(() => {})

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    let disposed = false

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute('aria-hidden', 'true')

    // Render only when something changes: the view moves, a light fades, a texture arrives, the page resizes.
    let dirty = 2
    const invalidate = () => { dirty = 2 }
    const manager = new THREE.LoadingManager()
    manager.onLoad = invalidate
    const loader = new THREE.TextureLoader(manager)

    const scene = new THREE.Scene()
    // The room floats in the same warm dark as the page around it.
    scene.background = canvasTexture(512, 512, (ctx) => {
      const gradient = ctx.createRadialGradient(300, 210, 0, 300, 210, 420)
      gradient.addColorStop(0, '#2a1d14')
      gradient.addColorStop(1, '#120c08')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 512, 512)
    })
    // A soft studio environment gives metal, glaze and varnish something to reflect.
    const pmrem = new THREE.PMREMGenerator(renderer)
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = environment
    scene.environmentIntensity = 0.28
    pmrem.dispose()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const HOME = mount.clientWidth / Math.max(1, mount.clientHeight) < 1 ? TALL : WIDE
    camera.position.copy(HOME.position)

    scene.add(new THREE.HemisphereLight('#c9d6ff', '#3a2a20', 0.3))
    const moon = new THREE.DirectionalLight('#9db4d8', 0.45)
    moon.position.set(3, 5, 2)
    scene.add(moon)
    const fill = new THREE.PointLight('#ffd9a8', 5, 9, 2)
    fill.position.set(0.4, 2.8, 0.4)
    scene.add(fill)

    const { hotspots, lampLight, bulbMaterial } = buildRoom(scene, loader)
    setItems(hotspots.map(({ id, label, hint }) => ({ id, label, hint })))

    // Every mesh knows which hotspot it belongs to; each keeps its own material so it can glow alone.
    const pickable: THREE.Object3D[] = []
    hotspots.forEach((hotspot, index) => {
      hotspot.root.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.userData.hotspot = index
          child.material = Array.isArray(child.material) ? child.material.map((m: THREE.Material) => m.clone()) : (child.material as THREE.Material).clone()
          pickable.push(child)
        }
      })
    })

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.copy(HOME.target)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enablePan = false
    controls.rotateSpeed = 0.5
    const limits = () => {
      const offset = HOME.position.clone().sub(HOME.target)
      const azimuth = Math.atan2(offset.x, offset.z)
      controls.minAzimuthAngle = azimuth - 0.5
      controls.maxAzimuthAngle = azimuth + 0.32
      controls.minPolarAngle = 0.75
      controls.maxPolarAngle = 1.3
      controls.minDistance = 5
      controls.maxDistance = 13
    }
    const unlimit = () => {
      controls.minAzimuthAngle = -Infinity
      controls.maxAzimuthAngle = Infinity
      controls.minPolarAngle = 0
      controls.maxPolarAngle = Math.PI
      controls.minDistance = 0
      controls.maxDistance = Infinity
    }
    limits()
    controls.update()
    controls.addEventListener('change', invalidate)

    // Ambient occlusion darkens the creases where things meet, on screens big enough to afford it.
    const composer = mount.clientWidth >= 700 ? new EffectComposer(renderer) : null
    let ao: GTAOPass | null = null
    if (composer) {
      composer.addPass(new RenderPass(scene, camera))
      ao = new GTAOPass(scene, camera, mount.clientWidth, mount.clientHeight)
      ao.updateGtaoMaterial({ radius: 0.3, distanceFallOff: 1, thickness: 1, scale: 1, samples: 16 })
      ao.blendIntensity = 0.85
      composer.addPass(ao)
      composer.addPass(new OutputPass())
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      if (!w || !h) return
      renderer.setSize(w, h, false)
      composer?.setPixelRatio(renderer.getPixelRatio())
      composer?.setSize(w, h)
      camera.aspect = w / h
      // Narrow screens step back so the whole room still fits.
      camera.fov = w / h < 1 ? 44 : 34
      // On wide screens the intro card sits over the left; slide the room right so nothing hides behind it.
      const card = document.querySelector<HTMLElement>('.intro')
      const overlay = card && getComputedStyle(card).position === 'absolute' ? card.getBoundingClientRect().right : 0
      const shift = overlay ? Math.min(w * 0.22, overlay * 0.5) : 0
      if (shift) camera.setViewOffset(w, h, -shift, 0, w, h)
      else camera.clearViewOffset()
      camera.updateProjectionMatrix()
      invalidate()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()

    // Lamp: lights fade rather than snap.
    let lampOn = true
    let lampLevel = 1
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Hover.
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let hovered = -1
    const glow = (index: number, on: boolean) => {
      hotspots[index]?.root.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return
        for (const m of Array.isArray(child.material) ? child.material : [child.material]) {
          if (m instanceof THREE.MeshStandardMaterial) {
            m.emissive.set(on ? '#ffb35c' : '#000000')
            m.emissiveIntensity = on ? 0.28 : 1
          }
        }
      })
      if (index === hotspots.findIndex((h) => h.id === 'lamp')) bulbMaterial.emissive.set(lampOn ? '#ffe4b0' : '#000000')
      invalidate()
    }
    const pick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObjects(pickable, false)[0]
      return hit ? (hit.object.userData.hotspot as number) : -1
    }

    let flying = false
    const onMove = (event: PointerEvent) => {
      if (flying || event.pointerType === 'touch') return
      const index = pick(event)
      if (index !== hovered) {
        if (hovered >= 0) glow(hovered, false)
        if (index >= 0) glow(index, true)
        hovered = index
        renderer.domElement.style.cursor = index >= 0 ? 'pointer' : 'grab'
        const hotspot = hotspots[index]
        setTip(hotspot ? { label: hotspot.label, hint: hotspot.hint } : null)
      }
      if (tipRef.current) tipRef.current.style.translate = `${event.clientX + 16}px ${event.clientY + 16}px`
    }
    const onLeave = () => {
      if (hovered >= 0) glow(hovered, false)
      hovered = -1
      setTip(null)
    }

    // Camera flights.
    let flight = 0
    const fly = (toPosition: THREE.Vector3, toTarget: THREE.Vector3, ms: number, done: () => void) => {
      cancelAnimationFrame(flight)
      const fromPosition = camera.position.clone()
      const fromTarget = controls.target.clone()
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / ms)
        const k = easeInOut(t)
        camera.position.lerpVectors(fromPosition, toPosition, k)
        controls.target.lerpVectors(fromTarget, toTarget, k)
        camera.lookAt(controls.target)
        invalidate()
        if (t < 1) flight = requestAnimationFrame(step)
        else done()
      }
      flight = requestAnimationFrame(step)
    }

    /* The object's outline on screen, as a fixed element the story can zoom out of. */
    const screenBox = (root: THREE.Object3D) => {
      const bounds = new THREE.Box3().setFromObject(root)
      const rect = renderer.domElement.getBoundingClientRect()
      let minX = Infinity
      let minY = Infinity
      let maxX = -Infinity
      let maxY = -Infinity
      for (let i = 0; i < 8; i++) {
        const corner = new THREE.Vector3(i & 1 ? bounds.max.x : bounds.min.x, i & 2 ? bounds.max.y : bounds.min.y, i & 4 ? bounds.max.z : bounds.min.z).project(camera)
        const x = rect.left + ((corner.x + 1) / 2) * rect.width
        const y = rect.top + ((1 - corner.y) / 2) * rect.height
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
      const el = document.createElement('div')
      Object.assign(el.style, { position: 'fixed', left: `${minX}px`, top: `${minY}px`, width: `${Math.max(24, maxX - minX)}px`, height: `${Math.max(24, maxY - minY)}px`, pointerEvents: 'none' })
      document.body.appendChild(el)
      return el
    }

    const activate = (index: number) => {
      const hotspot = hotspots[index]
      if (!hotspot || flying) return
      const action = hotspot.action
      if ('toggle' in action) {
        lampOn = !lampOn
        bulbMaterial.emissive.set(lampOn ? '#ffe4b0' : '#000000')
        return
      }
      if ('href' in action) {
        window.open(action.href, '_blank', 'noopener')
        return
      }
      onLeave()
      const bounds = new THREE.Box3().setFromObject(hotspot.root)
      const center = bounds.getCenter(new THREE.Vector3())
      const size = bounds.getSize(new THREE.Vector3()).length()
      const direction = camera.position.clone().sub(center).normalize()
      const close = center.clone().add(direction.multiplyScalar(Math.max(1.1, size * 2.6)))
      const openStory = () => {
        const origin = screenBox(hotspot.root)
        openRef.current(action.story, origin, action.focus, () => {
          origin.remove()
          const landed = () => {
            flying = false
            delete document.documentElement.dataset.roomFlight
          }
          if (reduced) return landed()
          fly(HOME.position, HOME.target, 900, () => {
            limits()
            landed()
          })
        })
      }
      flying = true
      document.documentElement.dataset.roomFlight = 'true'
      if (reduced) {
        openStory()
        return
      }
      unlimit()
      fly(close, center, 850, openStory)
    }
    activateRef.current = (id: string) => activate(hotspots.findIndex((h) => h.id === id))

    // A click is a press and release without dragging the view.
    let down: { x: number; y: number } | null = null
    const onDown = (event: PointerEvent) => { down = { x: event.clientX, y: event.clientY } }
    const onUp = (event: PointerEvent) => {
      if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) return
      down = null
      const index = pick(event)
      if (index >= 0) activate(index)
    }
    const canvas = renderer.domElement
    canvas.style.cursor = 'grab'
    canvas.style.touchAction = 'pan-y'
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointerup', onUp)

    renderer.setAnimationLoop(() => {
      if (disposed) return
      const goal = lampOn ? 1 : 0
      if (Math.abs(goal - lampLevel) > 0.001) {
        lampLevel += (goal - lampLevel) * (reduced ? 1 : 0.12)
        lampLight.intensity = 22 * lampLevel
        fill.intensity = 1.5 + 3.5 * lampLevel
        bulbMaterial.emissiveIntensity = 2.5 * lampLevel
        invalidate()
      }
      if (!flying) controls.update()
      if (dirty <= 0) return
      dirty--
      if (composer) composer.render()
      else renderer.render(scene, camera)
    })

    return () => {
      disposed = true
      cancelAnimationFrame(flight)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      renderer.setAnimationLoop(null)
      controls.dispose()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          for (const m of Array.isArray(object.material) ? object.material : [object.material]) {
            if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshBasicMaterial) m.map?.dispose()
            m.dispose()
          }
        }
      })
      composer?.dispose()
      ao?.dispose()
      environment.dispose()
      ;(scene.background as THREE.Texture | null)?.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }, [])

  return (
    <div className="room">
      <div ref={mountRef} className="room-canvas" />
      <div ref={tipRef} className="room-tip" data-visible={tip ? 'true' : 'false'} aria-hidden="true">
        {tip && <><strong>{tip.label}</strong><span>{tip.hint}</span></>}
      </div>
      <p className="room-hint">Drag to look around. Click anything to open it.</p>

      {/* Everything in the room as plain buttons, for keyboards and screen readers. */}
      <nav aria-label="Things in the room" className="room-list">
        <h2 className="sr-only">Things in the room</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => activateRef.current(item.id)}>{item.label}: {item.hint}</button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
