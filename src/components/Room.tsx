import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { job, nowReading, photos, profile, projects, roles } from '../content'
import { useStory, type StoryId } from './storyContext'

/*
 * Paul's room, built from simple shapes: a cut-away corner with the desk under a lamp, a bookshelf,
 * a cork board, framed photos, running shoes, dumbbells and a plate of donuts. Hovering names a thing;
 * clicking it flies the camera in and opens its story, and closing the story flies back out.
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
const box = (w: number, h: number, d: number, material: THREE.Material | THREE.Material[]) => mesh(new THREE.BoxGeometry(w, h, d), material)
const cyl = (rt: number, rb: number, h: number, material: THREE.Material, segments = 32) => mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material)

function place<T extends THREE.Object3D>(object: T, x: number, y: number, z: number, ry = 0): T {
  object.position.set(x, y, z)
  object.rotation.y = ry
  return object
}

/* A rod between two points: lamp arms, dumbbell bars. */
function rod(from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) {
  const length = from.distanceTo(to)
  const m = cyl(radius, radius, length, material, 16)
  m.position.copy(from).add(to).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize())
  return m
}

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
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.55 })
}

function framedPhoto(material: THREE.Material, w: number, h: number) {
  const group = new THREE.Group()
  group.add(box(w + 0.07, h + 0.07, 0.04, mat('#2a1d15')))
  group.add(place(box(w + 0.02, h + 0.02, 0.005, mat('#f3efe7')), 0, 0, 0.021))
  const picture = mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), material)
  picture.position.z = 0.025
  group.add(picture)
  return group
}

/* ---------- The room ---------- */

function buildRoom(scene: THREE.Scene) {
  const loader = new THREE.TextureLoader()
  const hotspots: Hotspot[] = []
  const spot = (id: string, label: string, hint: string, action: Action, root: THREE.Object3D) => {
    hotspots.push({ id, label, hint, action, root })
    return root
  }

  // Floor: oak boards.
  const boards = canvasTexture(512, 512, (ctx) => {
    ctx.fillStyle = '#8a5a38'
    ctx.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? '#93603c' : '#845534'
      ctx.fillRect(0, i * 64, 512, 62)
      ctx.fillStyle = 'rgba(40,20,8,.35)'
      ctx.fillRect(0, i * 64 + 62, 512, 2)
      ctx.fillRect(((i * 197) % 400) + 60, i * 64, 2, 62)
    }
  })
  boards.wrapS = boards.wrapT = THREE.RepeatWrapping
  boards.repeat.set(2, 2)
  scene.add(place(box(6, 0.1, 6, mat('#ffffff', { map: boards, roughness: 0.7 })), 0, -0.05, 0))

  // Walls, baseboards, rug.
  scene.add(place(box(6, 3.6, 0.1, mat('#3f4f5f')), 0, 1.8, -3.05))
  scene.add(place(box(0.1, 3.6, 6, mat('#4a5b6b')), -3.05, 1.8, 0))
  scene.add(place(box(6, 0.12, 0.03, mat('#d9d2c5')), 0, 0.06, -2.99))
  scene.add(place(box(0.03, 0.12, 6, mat('#d9d2c5')), -2.99, 0.06, 0))
  scene.add(place(box(2.8, 0.012, 2, mat('#6e342a')), 0.2, 0.006, 0.4))
  scene.add(place(box(2.5, 0.014, 1.7, mat('#8f4936')), 0.2, 0.007, 0.4))

  // Window: a night sky.
  const sky = canvasTexture(256, 256, (ctx) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 256)
    gradient.addColorStop(0, '#0d1a2e')
    gradient.addColorStop(1, '#1f3a52')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = 'rgba(255,255,255,.8)'
    for (let i = 0; i < 40; i++) ctx.fillRect((i * 97) % 256, (i * 53) % 170, 1.5, 1.5)
    ctx.fillStyle = '#f3ecd6'
    ctx.beginPath()
    ctx.arc(190, 60, 16, 0, Math.PI * 2)
    ctx.fill()
  })
  const win = place(new THREE.Group(), 1.9, 2.05, -2.99)
  win.add(box(1.3, 1.5, 0.06, mat('#e8e2d6')))
  win.add(place(mesh(new THREE.PlaneGeometry(1.16, 1.36), new THREE.MeshBasicMaterial({ map: sky })), 0, 0, 0.032))
  win.add(place(box(0.04, 1.36, 0.07, mat('#e8e2d6')), 0, 0, 0.01))
  win.add(place(box(1.16, 0.04, 0.07, mat('#e8e2d6')), 0, 0, 0.01))
  win.add(place(box(1.4, 0.05, 0.14, mat('#e8e2d6')), 0, -0.77, 0.05))
  scene.add(win)

  // Desk.
  const walnut = mat(WALNUT, { roughness: 0.55 })
  scene.add(place(box(2.4, 0.07, 1.0, walnut), 0, 1.0, -2.45))
  for (const [x, z] of [[-1.12, -2.04], [1.12, -2.04], [-1.12, -2.86], [1.12, -2.86]] as const) scene.add(place(box(0.07, 1.0, 0.07, walnut), x, 0.5, z))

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
  const aluminium = mat(ALUMINIUM, { metalness: 0.6, roughness: 0.35 })
  const laptop = place(new THREE.Group(), 0.12, 1.035, -2.42, 0.08)
  laptop.add(box(0.62, 0.025, 0.42, aluminium))
  laptop.add(place(box(0.54, 0.004, 0.2, mat('#2a2c31')), 0, 0.014, -0.05))
  laptop.add(place(box(0.2, 0.004, 0.12, mat('#b9bcc2', { metalness: 0.4 })), 0, 0.014, 0.12))
  const lid = place(new THREE.Group(), 0, 0.012, -0.21)
  lid.rotation.x = -0.26
  lid.add(place(box(0.62, 0.42, 0.018, aluminium), 0, 0.21, 0))
  lid.add(place(mesh(new THREE.PlaneGeometry(0.56, 0.35), new THREE.MeshBasicMaterial({ map: screenTexture })), 0, 0.215, 0.0105))
  laptop.add(lid)
  scene.add(spot('laptop', 'Laptop', 'My projects', { story: 'work' }, laptop))

  // The sticky note on the palm rest.
  const stickyTexture = canvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = '#ffe14d'
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = '#171717'
    ctx.font = '800 64px Archivo, sans-serif'
    ctx.fillText('Say hi', 24, 110)
    ctx.font = '600 22px Archivo, sans-serif'
    ctx.fillText(profile.email, 24, 170)
  })
  const sticky = place(box(0.11, 0.004, 0.11, [mat('#f5d63e'), mat('#f5d63e'), mat('#ffffff', { map: stickyTexture }), mat('#f5d63e'), mat('#f5d63e'), mat('#f5d63e')]), 0.43, 1.04, -2.17, -0.25)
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
  const resume = place(box(0.3, 0.004, 0.42, [mat('#eee'), mat('#eee'), mat('#ffffff', { map: resumeTexture }), mat('#eee'), mat('#eee'), mat('#eee')]), -0.5, 1.037, -2.3, 0.22)
  scene.add(spot('resume', 'Résumé', 'Open the PDF', { href: profile.resume }, resume))

  // Coffee.
  const mug = place(new THREE.Group(), 0.74, 1.035, -2.2)
  mug.add(place(cyl(0.055, 0.05, 0.11, mat('#e9e4dc', { roughness: 0.4 })), 0, 0.055, 0))
  mug.add(place(cyl(0.048, 0.048, 0.004, mat('#3a2214', { roughness: 0.2 })), 0, 0.106, 0))
  const handle = mesh(new THREE.TorusGeometry(0.032, 0.009, 12, 24), mat('#e9e4dc', { roughness: 0.4 }))
  handle.position.set(0.06, 0.055, 0)
  mug.add(handle)
  scene.add(mug)

  // Desk lamp: brass arms, green enamel shade, a warm spotlight onto the desk.
  const brass = mat(BRASS, { metalness: 0.7, roughness: 0.35 })
  const lampRoot = place(new THREE.Group(), -0.88, 1.035, -2.62)
  lampRoot.add(place(cyl(0.11, 0.12, 0.03, brass), 0, 0.015, 0))
  const elbow = new THREE.Vector3(0, 0.42, 0.12)
  const head = new THREE.Vector3(0.2, 0.5, 0.36)
  lampRoot.add(rod(new THREE.Vector3(0, 0.03, 0), elbow, 0.012, brass))
  lampRoot.add(rod(elbow, head, 0.012, brass))
  const shade = mesh(new THREE.ConeGeometry(0.12, 0.16, 32, 1, true), mat('#24453a', { metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide }))
  shade.position.copy(head).add(new THREE.Vector3(0, -0.02, 0))
  shade.rotation.z = 0.35
  lampRoot.add(shade)
  const bulbMaterial = new THREE.MeshStandardMaterial({ color: '#fff4d6', emissive: '#ffe4b0', emissiveIntensity: 2.5 })
  const bulb = mesh(new THREE.SphereGeometry(0.04, 16, 16), bulbMaterial)
  bulb.castShadow = false
  bulb.position.copy(head).add(new THREE.Vector3(0.01, -0.07, 0))
  lampRoot.add(bulb)
  scene.add(spot('lamp', 'Desk lamp', 'Switch on or off', { toggle: 'lamp' }, lampRoot))

  const lampLight = new THREE.SpotLight('#ffd29a', 22, 6, 0.95, 0.7, 2)
  lampLight.position.copy(lampRoot.position).add(bulb.position)
  lampLight.target.position.set(0.1, 1.0, -2.25)
  lampLight.castShadow = true
  lampLight.shadow.mapSize.set(1024, 1024)
  lampLight.shadow.bias = -0.0004
  scene.add(lampLight, lampLight.target)

  // Chair, pushed under the desk.
  const fabric = mat('#2d3a3a')
  const chair = place(new THREE.Group(), 0.05, 0, -1.55, 0.12)
  chair.add(place(box(0.48, 0.06, 0.46, fabric), 0, 0.48, 0))
  chair.add(place(box(0.48, 0.5, 0.05, fabric), 0, 0.78, 0.22))
  for (const [x, z] of [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]] as const) chair.add(place(cyl(0.018, 0.018, 0.46, mat('#1d1d1d')), x, 0.23, z))
  scene.add(chair)

  // Framed photos above the desk.
  const snowFrame = place(framedPhoto(photoMaterial(loader, profile.heroPhoto.src, 0.5 / 0.62, 0.2), 0.5, 0.62), -0.5, 2.25, -2.99)
  scene.add(spot('snow', 'Photo', 'About me', { story: 'about' }, snowFrame))
  const [baking, lake, caving] = photos
  if (lake) scene.add(spot('lake', 'Photo', 'Outdoors', { story: 'life', focus: 'photos' }, place(framedPhoto(photoMaterial(loader, lake.src, 0.46 / 0.34), 0.46, 0.34), 0.2, 2.4, -2.99)))
  if (caving) scene.add(spot('caving', 'Photo', 'Exploring', { story: 'life', focus: 'photos' }, place(framedPhoto(photoMaterial(loader, caving.src, 0.36 / 0.46), 0.36, 0.46), 0.8, 2.18, -2.99)))

  // Cork board on the side wall: the internship badge and the bus photo.
  const cork = place(new THREE.Group(), -2.99, 1.9, -1.45, Math.PI / 2)
  cork.add(box(1.15, 0.78, 0.04, mat('#b98a5c', { roughness: 0.95 })))
  cork.add(place(box(1.21, 0.84, 0.03, mat('#2a1d15')), 0, 0, -0.01))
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
  badge.add(place(mesh(new THREE.PlaneGeometry(0.21, 0.31), mat('#ffffff', { map: badgeTexture, roughness: 0.4 })), 0, 0, 0.025))
  badge.add(place(mesh(new THREE.SphereGeometry(0.014, 12, 12), mat('#d0233f')), 0, 0.35, 0.03))
  scene.add(spot('badge', 'Badge', `${lead?.company ?? 'Internship'} internship`, { story: 'experience', focus: 'results' }, badge))

  const busPrint = place(new THREE.Group(), -2.96, 1.92, -1.18, Math.PI / 2)
  busPrint.rotation.z = 0.05
  busPrint.add(place(box(0.32, 0.36, 0.004, mat('#fcfcfa')), 0, 0, 0.02))
  busPrint.add(place(mesh(new THREE.PlaneGeometry(0.28, 0.28), photoMaterial(loader, job.photo.src, 1, 0.3)), 0, 0.025, 0.024))
  busPrint.add(place(mesh(new THREE.SphereGeometry(0.014, 12, 12), mat('#0b5bc9')), 0, 0.16, 0.03))
  scene.add(spot('bus-photo', 'Photo', 'My part-time job: driving the bus', { story: 'life', focus: 'bus' }, busPrint))

  // Bookshelf against the side wall.
  const shelf = place(new THREE.Group(), -2.82, 0, 0.75, Math.PI / 2)
  const shelfWood = mat('#6b4a33', { roughness: 0.7 })
  for (const x of [-0.63, 0.63]) shelf.add(place(box(0.04, 2.0, 0.32, shelfWood), x, 1.0, 0))
  for (const y of [0.03, 0.5, 0.98, 1.46, 1.97]) shelf.add(place(box(1.3, 0.03, 0.32, shelfWood), 0, y, 0))
  shelf.add(place(box(1.3, 2.0, 0.02, mat('#553a28')), 0, 1.0, -0.15))
  const spines = ['#7a2e2e', '#234b6b', '#c9a227', '#2f5d46', '#d9d2c5', '#4a3a6b', '#b5653f', '#1f1f1f', '#8a6d4c', '#3f6f8a']
  for (const [row, y] of [[0, 0.515], [1, 1.475]] as const) {
    let x = -0.58
    for (let i = 0; i < 11; i++) {
      const w = 0.035 + ((i * 7 + row * 3) % 5) * 0.008
      const h = 0.22 + ((i * 5 + row) % 4) * 0.03
      if (x + w > (row === 0 ? 0.15 : 0.55)) break
      shelf.add(place(box(w, h, 0.22, mat(spines[(i + row * 4) % spines.length] ?? '#777')), x + w / 2, y + h / 2, 0))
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
  scene.add(spot('book', nowReading.title.split(':')[0] ?? 'Book', 'What I’m reading', { story: 'life', focus: 'reading' }, book))

  // A Rubik's cube on the lower shelf.
  const stickers = ['#f2f2ee', '#ffd500', '#0b5bc9', '#ff5f14', '#00a865', '#d0233f']
  const faceMaterials = stickers.map((_, face) =>
    mat('#ffffff', {
      roughness: 0.35,
      map: canvasTexture(96, 96, (ctx) => {
        ctx.fillStyle = '#111'
        ctx.fillRect(0, 0, 96, 96)
        for (let i = 0; i < 9; i++) {
          ctx.fillStyle = stickers[(face + i * 2 + (i % 3)) % stickers.length] ?? '#fff'
          ctx.fillRect(4 + (i % 3) * 30.5, 4 + Math.floor(i / 3) * 30.5, 27, 27)
        }
      }),
    }),
  )
  const cube = place(box(0.11, 0.11, 0.11, faceMaterials), -2.82, 0.515 + 0.055, 0.75 + 0.38, 0.5)
  scene.add(spot('cube', 'Rubik’s cube', 'Hobbies', { story: 'life', focus: 'rubik' }, cube))

  // A model bus on top of the shelf.
  const bus = place(new THREE.Group(), -2.8, 1.985, 0.6, Math.PI / 2 + 0.2)
  bus.add(place(box(0.44, 0.15, 0.15, mat('#f2f2ee', { roughness: 0.5 })), 0, 0.105, 0))
  bus.add(place(box(0.445, 0.03, 0.155, mat('#232d4b')), 0, 0.06, 0))
  bus.add(place(box(0.4, 0.055, 0.152, mat('#1a2633', { roughness: 0.2, metalness: 0.3 })), 0.01, 0.145, 0))
  for (const [x, z] of [[-0.14, 0.07], [0.14, 0.07], [-0.14, -0.07], [0.14, -0.07]] as const) {
    const wheel = cyl(0.032, 0.032, 0.025, mat('#151515'), 20)
    wheel.rotation.x = Math.PI / 2
    wheel.position.set(x, 0.032, z)
    bus.add(wheel)
  }
  scene.add(spot('bus', 'Model bus', 'My part-time job: driving the bus', { story: 'life', focus: 'bus' }, bus))

  // Running shoes by the wall.
  const shoes = place(new THREE.Group(), -2.15, 0, 2.05, 0.4)
  for (const [i, x] of [-0.08, 0.08].entries()) {
    const shoe = place(new THREE.Group(), x, 0, i ? 0.04 : -0.03, i ? 0.12 : -0.06)
    shoe.add(place(box(0.11, 0.035, 0.3, mat('#f2f2ee', { roughness: 0.6 })), 0, 0.0175, 0))
    const upper = mesh(new THREE.CapsuleGeometry(0.045, 0.17, 8, 16), mat('#ff5a3c', { roughness: 0.6 }))
    upper.rotation.x = Math.PI / 2
    upper.scale.set(1.05, 1, 0.85)
    upper.position.set(0, 0.07, 0.01)
    shoe.add(upper)
    shoe.add(place(box(0.07, 0.02, 0.08, mat('#1f1f1f')), 0, 0.105, 0.07))
    shoes.add(shoe)
  }
  scene.add(spot('shoes', 'Running shoes', 'Running', { story: 'life', focus: 'running' }, shoes))

  // Dumbbells on the rug.
  const iron = mat('#2b2b2b', { metalness: 0.5, roughness: 0.45 })
  const dumbbells = place(new THREE.Group(), 1.05, 0.075, 1.55, -0.5)
  for (const z of [0, 0.22]) {
    dumbbells.add(rod(new THREE.Vector3(-0.17, 0, z), new THREE.Vector3(0.17, 0, z), 0.014, mat('#9a9a9a', { metalness: 0.8, roughness: 0.3 })))
    for (const x of [-0.13, 0.13]) {
      const plate = cyl(0.075, 0.075, 0.05, iron)
      plate.rotation.z = Math.PI / 2
      plate.position.set(x, 0, z)
      dumbbells.add(plate)
    }
  }
  scene.add(spot('dumbbells', 'Dumbbells', 'Lifting', { story: 'life', focus: 'lifting' }, dumbbells))

  // A side table with a plate of chocolate-glazed donuts.
  const tableWood = mat('#c9a27c', { roughness: 0.6 })
  const table = place(new THREE.Group(), 2.3, 0, -1.9)
  table.add(place(box(0.8, 0.04, 0.55, tableWood), 0, 0.76, 0))
  for (const [x, z] of [[-0.36, -0.24], [0.36, -0.24], [-0.36, 0.24], [0.36, 0.24]] as const) table.add(place(box(0.04, 0.76, 0.04, tableWood), x, 0.38, z))
  scene.add(table)
  const donuts = place(new THREE.Group(), 2.25, 0.78, -1.88)
  donuts.add(place(cyl(0.2, 0.17, 0.018, mat('#f4f1ea', { roughness: 0.3 })), 0, 0.009, 0))
  const dough = mat('#c98b4e', { roughness: 0.7 })
  const glaze = mat('#3b2214', { roughness: 0.25 })
  for (const [x, y, z] of [[-0.08, 0.04, -0.06], [0.08, 0.04, -0.05], [0, 0.04, 0.08], [0.01, 0.085, -0.01]] as const) {
    const ring = mesh(new THREE.TorusGeometry(0.05, 0.026, 12, 28), dough)
    ring.rotation.x = Math.PI / 2
    ring.position.set(x, y, z)
    const top = mesh(new THREE.TorusGeometry(0.05, 0.022, 12, 28), glaze)
    top.rotation.x = Math.PI / 2
    top.scale.z = 0.6
    top.position.set(x, y + 0.012, z)
    donuts.add(ring, top)
  }
  scene.add(spot('donuts', 'Donuts', baking?.caption ?? 'Baking', { story: 'life', focus: 'baking' }, donuts))

  // A plant in the corner.
  const plant = place(new THREE.Group(), -2.5, 0, -2.5)
  plant.add(place(cyl(0.2, 0.15, 0.38, mat('#b5653f', { roughness: 0.9 })), 0, 0.19, 0))
  const leafColors = ['#2f6b3c', '#468a4c', '#3a7a44']
  for (let i = 0; i < 9; i++) {
    const leaf = mesh(new THREE.SphereGeometry(1, 16, 12), mat(leafColors[i % 3] ?? '#3a7a44', { roughness: 0.6 }))
    leaf.scale.set(0.09, 0.36, 0.03)
    const angle = (i / 9) * Math.PI * 2
    leaf.position.set(Math.cos(angle) * 0.12, 0.62 + (i % 3) * 0.06, Math.sin(angle) * 0.12)
    leaf.rotation.set(Math.sin(angle) * 0.6, -angle, Math.cos(angle) * 0.6)
    plant.add(leaf)
  }
  scene.add(plant)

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

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const HOME = mount.clientWidth / Math.max(1, mount.clientHeight) < 1 ? TALL : WIDE
    camera.position.copy(HOME.position)

    scene.add(new THREE.HemisphereLight('#c9d6ff', '#3a2a20', 0.55))
    const moon = new THREE.DirectionalLight('#9db4d8', 0.7)
    moon.position.set(3, 5, 2)
    scene.add(moon)
    const fill = new THREE.PointLight('#ffd9a8', 6, 9, 2)
    fill.position.set(0, 2.7, 0.2)
    scene.add(fill)

    const { hotspots, lampLight, bulbMaterial } = buildRoom(scene)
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

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      if (!w || !h) return
      renderer.setSize(w, h, false)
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
      lampLevel += ((lampOn ? 1 : 0) - lampLevel) * (reduced ? 1 : 0.12)
      lampLight.intensity = 22 * lampLevel
      fill.intensity = 1.5 + 4.5 * lampLevel
      bulbMaterial.emissiveIntensity = 2.5 * lampLevel
      if (!flying) controls.update()
      renderer.render(scene, camera)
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
