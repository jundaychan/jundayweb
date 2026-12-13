<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import type * as ThreeTypes from 'three'

const props = withDefaults(
  defineProps<{
    isNight?: boolean
    qrSrc?: string
  }>(),
  {
    isNight: false,
    qrSrc: '/wechat-qr.png',
  }
)

// 与 /wechat-qr.png（720x720，45 格，每格 16px）100% 精确对应的 37×37 模块矩阵 + 4 格静区
const QR_MATRIX = {
  n: 37,
  quiet: 4,
  rows: [
    '1111111011110110010111110101101111111',
    '1000001010001101110101011100101000001',
    '1011101011011101101101110101101011101',
    '1011101001101111010000010110001011101',
    '1011101010111110100111010110101011101',
    '1000001000001011000000111110001000001',
    '1111111010101010101010101010101111111',
    '0000000000011011011110111010000000000',
    '1001111110010111000101100111110010111',
    '0111110010011000101001001110001101010',
    '0001001100001101101110110100001000101',
    '0011100101100100111110111001001111111',
    '0100011101010101110001010000111000001',
    '0011100000011000000000001111100011010',
    '1100001010010011111111101101101011101',
    '1000100111101011111111101000111101111',
    '0010111101100011111111101010111110111',
    '1000110000101011111111100010101000100',
    '1000001101011011111111101011000010001',
    '1111000011111011111111100100000110001',
    '0101101110110011111111101011111110000',
    '0100010110100011111111100111010010101',
    '1010101101111011111111100101100101001',
    '0101000111001000000000000101110111101',
    '1111101010111000010011100101100110010',
    '1110000101011010011101101010101001100',
    '1111011110110011010000100010111110111',
    '1000010100011100101100101001010100101',
    '1011011001010101000110011100111110111',
    '0000000010110000010011010000100010101',
    '1111111010001001011110010110101010001',
    '1000001010000010000011010101100010001',
    '1011101010001001101111011101111110000',
    '1011101010111100000010100101111000110',
    '1011101001100110010000101000010010111',
    '1000001001111111010000100011111010111',
    '1111111011001110000101001011101101101',
  ],
} as const

type Vec3Tuple = [number, number, number]

interface ShapeSpec {
  name: string
  parent: string | null
  pivot: Vec3Tuple
  tilt: number
  c: Vec3Tuple
  h: Vec3Tuple
  r: number
  isEye?: boolean
  thin?: boolean
}

// 标志性 3D 像素方块小人结构（圆角体素化）
const SHAPES: ShapeSpec[] = [
  { name: 'body', parent: null, pivot: [0, 0, 0], tilt: 0, c: [0, 0, 0], h: [4.6, 3.1, 1.9], r: 1.5 },
  { name: 'eyeL', parent: 'body', pivot: [-1.55, 0.75, 0], tilt: 0, c: [0, 0, 0], h: [0.42, 0.78, 0], r: 0.09, isEye: true, thin: true },
  { name: 'eyeR', parent: 'body', pivot: [1.55, 0.75, 0], tilt: 0, c: [0, 0, 0], h: [0.42, 0.78, 0], r: 0.09, isEye: true, thin: true },
  { name: 'armL', parent: null, pivot: [-4.9, 1.0, 0], tilt: -0.32, c: [0, -1.05, 0], h: [0.95, 1.5, 1.1], r: 0.85 },
  { name: 'armR', parent: null, pivot: [4.9, 1.0, 0], tilt: 0.32, c: [0, -1.05, 0], h: [0.95, 1.5, 1.1], r: 0.85 },
  { name: 'footL', parent: null, pivot: [-2.0, -2.75, 0], tilt: 0, c: [0, -0.55, 0], h: [1.25, 0.6, 1.25], r: 0.55 },
  { name: 'footR', parent: null, pivot: [2.0, -2.75, 0], tilt: 0, c: [0, -0.55, 0], h: [1.25, 0.6, 1.25], r: 0.55 },
]

const FOV = 30
const CAM = 100
const FLIGHT = 0.42
const BOT_W = 13.4
const BOT_H = 7.0

const sectionRef = ref<HTMLElement | null>(null)
const pinRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const copyRef = ref<HTMLElement | null>(null)
const headingRef = ref<HTMLElement | null>(null)
const subRef = ref<HTMLElement | null>(null)
const cardRef = ref<HTMLElement | null>(null)
const imgRef = ref<HTMLImageElement | null>(null)
const tipsRef = ref<HTMLElement | null>(null)
const bubbleRef = ref<HTMLElement | null>(null)
const hintRef = ref<HTMLElement | null>(null)
const barRef = ref<HTMLElement | null>(null)

const is3dReady = ref(false)

let cleanupFn: (() => void) | null = null
let applyThemeLighting: ((night: boolean) => void) | null = null
let lazyIo: IntersectionObserver | null = null
let startedInit = false
let unmounted = false

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// 固定种子伪随机：每次加载飞行轨迹都稳定优雅
function mulberry32(a: number) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function waitImage(img: HTMLImageElement): Promise<void> {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve()
  return new Promise((resolve) => {
    const done = () => resolve()
    img.addEventListener('load', done, { once: true })
    img.addEventListener('error', done, { once: true })
  })
}

// 圆角方块有符号距离函数（SDF）
function boxDist(p: Vec3Tuple, c: Vec3Tuple, h: Vec3Tuple, r: number): number {
  const qx = Math.abs(p[0] - c[0]) - (h[0] - r)
  const qy = Math.abs(p[1] - c[1]) - (h[1] - r)
  const qz = Math.abs(p[2] - c[2]) - (h[2] - r)
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) +
    Math.min(Math.max(qx, qy, qz), 0) -
    r
  )
}

function voxelize(c: Vec3Tuple, h: Vec3Tuple, r: number, thin: boolean | undefined, cell: number): Vec3Tuple[] {
  const out: Vec3Tuple[] = []
  const [cx, cy, cz] = c
  const [hx, hy, hz] = h
  for (let i = Math.floor((cx - hx) / cell); i < Math.ceil((cx + hx) / cell); i++) {
    for (let j = Math.floor((cy - hy) / cell); j < Math.ceil((cy + hy) / cell); j++) {
      for (let k = Math.floor((cz - hz) / cell); k < Math.ceil((cz + hz) / cell); k++) {
        const p: Vec3Tuple = [(i + 0.5) * cell, (j + 0.5) * cell, (k + 0.5) * cell]
        const d = boxDist(p, c, h, r)
        if (d <= (thin ? 0 : cell * 0.3) && d > -cell * 1.05) out.push(p)
      }
    }
  }
  return out
}

interface VoxelPart extends ShapeSpec {
  vox: Vec3Tuple[]
  cos: number
  sin: number
  pivotVec?: ThreeTypes.Vector3
  colorObj?: ThreeTypes.Color
  mesh?: ThreeTypes.InstancedMesh
}

function buildModel(cell: number): { cell: number; parts: VoxelPart[] } {
  const parts: VoxelPart[] = SHAPES.map((s) => {
    const c: Vec3Tuple = [s.c[0], s.c[1], s.c[2]]
    const h: Vec3Tuple = [s.h[0], s.h[1], s.h[2]]
    let r = s.r
    if (s.thin) {
      h[2] = cell * 0.5 - 0.01
      c[2] = (Math.floor(1.9 / cell) + 0.5) * cell
      r = Math.min(r, h[0], h[1], h[2])
    }
    return {
      ...s,
      c,
      h,
      r,
      vox: voxelize(c, h, r, s.thin, cell),
      cos: Math.cos(s.tilt),
      sin: Math.sin(s.tilt),
    }
  })
  return { cell, parts }
}

function chooseModel(count: number) {
  let coarse = buildModel(1.2)
  for (let i = 8; i <= 24; i++) {
    const model = buildModel(i / 20)
    if (model.parts.reduce((sum, p) => sum + p.vox.length, 0) <= count) return model
    coarse = model
  }
  return coarse
}

async function initVoxelStage() {
  if (startedInit || unmounted) return
  startedInit = true

  const section = sectionRef.value
  const pin = pinRef.value
  const canvas = canvasRef.value
  const copy = copyRef.value
  const h2 = headingRef.value
  const sub = subRef.value
  const card = cardRef.value
  const img = imgRef.value
  const tips = tipsRef.value
  const bubble = bubbleRef.value
  const hint = hintRef.value
  const bar = barRef.value

  if (!section || !pin || !canvas || !copy || !h2 || !sub || !card || !img || !tips || !bubble || !hint || !bar) {
    return
  }

  let THREE: typeof ThreeTypes
  let RoundedBoxGeometry: typeof import('three/addons/geometries/RoundedBoxGeometry.js').RoundedBoxGeometry
  let RoomEnvironment: typeof import('three/addons/environments/RoomEnvironment.js').RoomEnvironment

  try {
    const [threeMod, boxMod, envMod] = await Promise.all([
      import('three'),
      import('three/addons/geometries/RoundedBoxGeometry.js'),
      import('three/addons/environments/RoomEnvironment.js'),
      waitImage(img),
    ])
    THREE = threeMod
    RoundedBoxGeometry = boxMod.RoundedBoxGeometry
    RoomEnvironment = envMod.RoomEnvironment
  } catch {
    return
  }

  if (unmounted) return

  let renderer: ThreeTypes.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
  } catch {
    return
  }

  // 解析真实微信二维码深色像素点
  const side = QR_MATRIX.n + QR_MATRIX.quiet * 2
  const cells: [number, number][] = []
  QR_MATRIX.rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '1') cells.push([c, r])
    }
  })
  if (!cells.length) {
    renderer.dispose()
    return
  }

  const rand = mulberry32(20261127)
  const { cell, parts } = chooseModel(cells.length)

  interface TargetInfo {
    part: VoxelPart
    i: number
    at: Vec3Tuple
  }

  const targets: TargetInfo[] = []
  for (const part of parts) {
    const cs = part.cos
    const sn = part.sin
    part.vox.forEach((v, i) => {
      targets.push({
        part,
        i,
        at: [
          part.pivot[0] + v[0] * cs - v[1] * sn,
          part.pivot[1] + v[0] * sn + v[1] * cs,
          part.pivot[2] + v[2],
        ],
      })
    })
  }
  targets.sort((a, b) => b.at[1] - a.at[1] || a.at[0] - b.at[0])
  cells.sort((a, b) => a[1] - b[1] || a[0] - b[0])

  const top = cells[0][1]
  const span = Math.max(1, cells[cells.length - 1][1] - top)

  interface Particle {
    col: number
    row: number
    target: TargetInfo | undefined
    delay: number
    lift: number
    sway: number
    arc: number
    axis: ThreeTypes.Vector3
    spin: number
    spare: number
    to: Vec3Tuple
    mesh?: ThreeTypes.InstancedMesh
  }

  const particles: Particle[] = cells.map(([c, r], i) => {
    const target = targets[i]
    return {
      col: c + QR_MATRIX.quiet + 0.5,
      row: r + QR_MATRIX.quiet + 0.5,
      target,
      delay: target ? 0.5 * (1 - (r - top) / span) + rand() * 0.12 : 0.5 + rand() * 0.08,
      lift: 14 + rand() * 60,
      sway: (rand() - 0.5) * 220,
      arc: 30 + rand() * 170,
      axis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
      spin: (1.5 + rand() * 4) * (rand() < 0.5 ? -1 : 1),
      spare: -1,
      to: [0, 0, 0],
    }
  })

  // 场景、相机与柔和商业杂志布光
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 600)
  camera.position.z = CAM

  const rig = new THREE.Group()
  const bot = new THREE.Group()
  scene.add(rig)
  rig.add(bot)

  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.NeutralToneMapping
  const pmrem = new THREE.PMREMGenerator(renderer)
  const roomEnv = new RoomEnvironment()
  const envRT = pmrem.fromScene(roomEnv, 0.04)
  scene.environment = envRT.texture
  pmrem.dispose()

  const hemiLight = new THREE.HemisphereLight(0xfffdf9, 0xd4c9bc, 1.12)
  scene.add(hemiLight)
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.02)
  keyLight.position.set(-5, 8, 10)
  scene.add(keyLight)
  const rimLight = new THREE.DirectionalLight(0xffe1d4, 0.35)
  rimLight.position.set(7, -4, -6)
  scene.add(rimLight)

  // Junday 品牌赤陶珊瑚色 + 深墨黑方块眼睛 + 原码微信绿起点
  const QR_GREEN = new THREE.Color(0x0aa66b)
  const DAY_CORAL = new THREE.Color(0xe26e50)
  const NIGHT_CORAL = new THREE.Color(0xeb7d5e)
  const DAY_EYE = new THREE.Color(0x1f1a17)
  const NIGHT_EYE = new THREE.Color(0x151210)
  const activeCoral = new THREE.Color().copy(props.isNight ? NIGHT_CORAL : DAY_CORAL)
  const activeEye = new THREE.Color().copy(props.isNight ? NIGHT_EYE : DAY_EYE)

  const geo = new RoundedBoxGeometry(1, 1, 1, 3, 0.16)
  const mat = new THREE.MeshPhysicalMaterial({
    roughness: 0.36,
    clearcoat: 0.52,
    clearcoatRoughness: 0.24,
    envMapIntensity: 0.55,
  })

  const meshes: ThreeTypes.InstancedMesh[] = []
  const joints: Record<string, ThreeTypes.Group> = {}

  for (const part of parts) {
    part.pivotVec = new THREE.Vector3(...part.pivot)
    part.colorObj = new THREE.Color().copy(part.isEye ? activeEye : activeCoral)
    const joint = new THREE.Group()
    joint.position.copy(part.pivotVec)
    joint.rotation.z = part.tilt
    joint.userData.tilt = part.tilt
    ;(part.parent ? joints[part.parent] : bot).add(joint)
    joints[part.name] = joint

    part.mesh = new THREE.InstancedMesh(geo, mat, part.vox.length)
    part.mesh.frustumCulled = false
    part.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    part.mesh.visible = false
    joint.add(part.mesh)
    meshes.push(part.mesh)
  }

  // 多余二维码像素方块：飞入小人身体中心温和收敛
  const spare = particles.filter((d) => !d.target)
  let spareMesh: ThreeTypes.InstancedMesh | null = null
  if (spare.length) {
    spareMesh = new THREE.InstancedMesh(geo, mat, spare.length)
    spareMesh.frustumCulled = false
    spareMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    spareMesh.visible = false
    bot.add(spareMesh)
    meshes.push(spareMesh)
    spare.forEach((d, i) => {
      d.spare = i
      d.to = [(rand() - 0.5) * 5, (rand() - 0.3) * 4, 0]
    })
  }
  for (const d of particles) {
    d.mesh = d.target ? d.target.part.mesh : spareMesh || undefined
  }

  // 脚下柔和接地影子
  const blob = document.createElement('canvas')
  blob.width = 128
  blob.height = 128
  const bctx = blob.getContext('2d')
  if (bctx) {
    const grad = bctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, 'rgba(0,0,0,1)')
    grad.addColorStop(0.5, 'rgba(0,0,0,0.36)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    bctx.fillStyle = grad
    bctx.fillRect(0, 0, 128, 128)
  }
  const shadowTex = new THREE.CanvasTexture(blob)
  const shadowGeo = new THREE.PlaneGeometry(1, 1)
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0,
    toneMapped: false,
  })
  const shadow = new THREE.Mesh(shadowGeo, shadowMat)
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -3.95
  bot.add(shadow)

  let W = 0
  let H = 0
  let mobile = false
  let cardW = 0
  let cardH = 0
  let imgOff: [number, number] = [0, 0]
  let P0 = { x: 0, y: 0 }
  let P1 = { x: 0, y: 0 }
  let S1 = 1
  let size = 0
  let MX = 0
  let MY = 0
  let baseY = 0
  let tipsOn = false
  let dirty = true
  let shadowMaxOpacity = 0.24

  applyThemeLighting = (night: boolean) => {
    activeCoral.copy(night ? NIGHT_CORAL : DAY_CORAL)
    activeEye.copy(night ? NIGHT_EYE : DAY_EYE)
    for (const part of parts) {
      part.colorObj?.copy(part.isEye ? activeEye : activeCoral)
    }
    if (night) {
      hemiLight.color.setHex(0xfff5ec)
      hemiLight.groundColor.setHex(0x3a322e)
      hemiLight.intensity = 1.24
      keyLight.color.setHex(0xfff6ef)
      keyLight.intensity = 2.15
      rimLight.intensity = 0.62
      mat.envMapIntensity = 0.68
      shadowMaxOpacity = 0.42
    } else {
      hemiLight.color.setHex(0xfffdf9)
      hemiLight.groundColor.setHex(0xd4c9bc)
      hemiLight.intensity = 1.12
      keyLight.color.setHex(0xffffff)
      keyLight.intensity = 2.02
      rimLight.intensity = 0.35
      mat.envMapIntensity = 0.55
      shadowMaxOpacity = 0.24
    }
    dirty = true
  }
  applyThemeLighting(props.isNight)

  function layout() {
    mobile = W <= 860
    cardW = card.offsetWidth
    cardH = card.offsetHeight
    imgOff = [
      img.offsetLeft + img.offsetWidth / 2 - cardW / 2,
      img.offsetTop + img.offsetHeight / 2 - cardH / 2,
    ]

    const copyBottom = copy.offsetTop + copy.offsetHeight
    const textBottom = copy.offsetTop + h2.offsetTop + h2.offsetHeight

    if (mobile) {
      P0 = {
        x: W / 2,
        y: Math.min(copyBottom + 24 + cardH / 2, H - 46 - cardH / 2),
      }
      S1 = clamp(((H - textBottom - 40) * 0.46) / Math.max(1, cardH), 0.68, 0.88)
      P1 = { x: W / 2, y: H - 22 - (cardH * S1) / 2 }
      const gap = P1.y - (cardH * S1) / 2 - textBottom - 20
      size = clamp(Math.min(gap * 1.12, W * 0.66), 140, 260)
      MX = W / 2
      MY = textBottom + 14 + gap / 2
    } else {
      const avail = Math.max(260, H - copyBottom - 36)
      P0 = {
        x: W / 2,
        y: Math.min(copyBottom + 32 + cardH / 2, H - 56 - cardH / 2),
      }
      size = clamp(Math.min(avail * 0.96, W * 0.285), 210, 410)
      S1 = clamp((avail * 0.78) / Math.max(1, cardH), 0.72, 0.98)
      MX = W / 2 - Math.min(W * 0.165, 250)
      MY = copyBottom + 10 + avail / 2
      P1 = { x: W / 2 + Math.min(W * 0.175, 270), y: MY - 2 }
    }

    baseY = H / 2 - MY
    bot.position.set(MX - W / 2, baseY, 0)
    bot.scale.setScalar(size / BOT_W)

    // 对话气泡位置（安全钳制在舞台内，杜绝溢出）
    const bubbleW = bubble.offsetWidth || 156
    const bubbleH = bubble.offsetHeight || 64
    const headTop = MY - ((size * BOT_H) / BOT_W) / 2
    const bubbleX = mobile
      ? clamp(MX + size * 0.12, 16, Math.max(16, W - bubbleW - 16))
      : clamp(MX + size * 0.14, 16, Math.max(16, W - bubbleW - 24))
    const bubbleY = clamp(headTop - bubbleH - 12, textBottom + 4, H - bubbleH - 16)
    bubble.style.transform = `translate3d(${Math.round(bubbleX)}px,${Math.round(bubbleY)}px,0)`

    // 桌面端右侧滚屏指引空间
    const room = W - (P1.x + (cardW * S1) / 2) - 42 - 36
    tipsOn = !mobile && room >= 150
    tips.style.width = `${clamp(room, 150, 248).toFixed(0)}px`
    dirty = true
  }

  function resize() {
    W = pin.clientWidth
    H = pin.clientHeight
    if (!W || !H) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
    rig.scale.setScalar((2 * CAM * Math.tan((FOV * Math.PI) / 360)) / H)
    layout()
  }

  const M = new THREE.Matrix4()
  const P = new THREE.Vector3()
  const Q = new THREE.Quaternion()
  const S = new THREE.Vector3()
  const C = new THREE.Color()

  function place(qVal: number, imgCx: number, imgCy: number, ms: number) {
    const bx = bot.position.x
    const by = bot.position.y
    const u = bot.scale.x
    if (u <= 0) return

    const offX = imgCx - W / 2
    const offY = H / 2 - imgCy
    const half = (ms * side) / 2
    const tile = (ms * 0.9) / u

    for (const d of particles) {
      if (!d.mesh) continue
      const t = clamp((qVal - d.delay) / FLIGHT, 0, 1)
      const e = ease(t)
      const s = Math.sin(Math.PI * e)
      const to = d.target ? d.target.at : d.to

      P.set(
        lerp(d.col * ms - half + offX, bx + u * to[0], e) + d.sway * s,
        lerp(half - d.row * ms + offY, by + u * to[1], e) + d.lift * s,
        d.arc * s + u * to[2] * e
      )

      P.sub(bot.position).divideScalar(u)
      const part = d.target?.part
      if (part && part.pivotVec) {
        P.sub(part.pivotVec)
        if (part.tilt) {
          const x = P.x * part.cos + P.y * part.sin
          const y = P.y * part.cos - P.x * part.sin
          P.x = x
          P.y = y
        }
      }

      Q.setFromAxisAngle(d.axis, d.spin * s)
      const k = part ? cell * 0.96 : 0
      S.set(lerp(tile, k, e), lerp(tile, k, e), lerp(tile * 0.4, k, e))
      M.compose(P, Q, S)

      const at = d.target ? d.target.i : d.spare
      d.mesh.setMatrixAt(at, M)
      C.copy(QR_GREEN).lerp(part?.colorObj ?? activeCoral, smooth(0.15, 0.85, e))
      d.mesh.setColorAt(at, C)
    }

    for (const m of meshes) {
      m.instanceMatrix.needsUpdate = true
      if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
  }

  let q = 0
  let tq = 0
  let shown = -1
  let time = 0
  let last = 0
  let raf = 0
  let inView = false
  let jumpAt = -1
  let px = 0
  let py = 0
  const pointer = { x: 0, y: 0 }

  const forcedParam = parseFloat(new URLSearchParams(window.location.search).get('q') ?? '')
  const fixed = Number.isFinite(forcedParam)

  const measure = () => {
    const r = section.getBoundingClientRect()
    tq = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1)
  }

  function idle(dt: number) {
    const a = smooth(0.84, 0.98, q)
    const t = time
    px += (pointer.x - px) * (1 - Math.exp(-dt * 6))
    py += (pointer.y - py) * (1 - Math.exp(-dt * 6))

    let hop = 0
    let squash = 0
    let stretch = 0
    let armUp = 0
    if (jumpAt >= 0) {
      const j = (t - jumpAt) / 0.95
      if (j >= 1) jumpAt = -1
      else if (j < 0.14) squash = Math.sin((Math.PI * j) / 0.14)
      else if (j < 0.66) {
        hop = Math.sin((Math.PI * (j - 0.14)) / 0.52)
        stretch = armUp = hop
      } else {
        squash = Math.sin((Math.PI * (j - 0.66)) / 0.34) * 0.7
      }
    }

    bot.position.y = baseY + hop * 2.6 * bot.scale.x * a
    bot.rotation.set(-py * 0.14 * a, px * 0.3 * a, 0)

    const br = Math.sin(t * 2.1) * a
    joints.body.scale.set(
      (1 - 0.012 * br) * (1 + 0.14 * squash - 0.04 * stretch),
      (1 + 0.03 * br) * (1 - 0.2 * squash + 0.1 * stretch),
      1 - 0.012 * br
    )
    joints.body.position.y = 0.06 * br
    joints.armL.rotation.z =
      joints.armL.userData.tilt - 0.07 * Math.sin(t * 2.1 + 0.6) * a - 1.3 * armUp
    joints.armR.rotation.z =
      joints.armR.userData.tilt + 0.07 * Math.sin(t * 2.1 + 0.6) * a + 1.3 * armUp

    const bp = t % 3.6
    const blink = bp < 0.16 ? 1 - 0.9 * Math.sin((Math.PI * bp) / 0.16) : 1
    joints.eyeL.scale.y = joints.eyeR.scale.y = lerp(1, blink, a)

    shadowMat.opacity = shadowMaxOpacity * a * (1 - 0.7 * hop)
    shadow.scale.set(BOT_W * 1.1 * (1 - 0.25 * hop), BOT_H * 0.5 * (1 - 0.25 * hop), 1)
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000 || 0)
    last = now
    time += dt

    const goal = fixed ? clamp(forcedParam, 0, 1) : tq
    q += (goal - q) * (1 - Math.exp(-dt * 15))
    if (Math.abs(goal - q) < 5e-4) q = goal

    // 卡片从中心滑入右侧（移动端滑至底部），并带轻盈 3D 透视角度
    const m = smooth(0, 0.52, q)
    const s = lerp(1, S1, m)
    const cx = lerp(P0.x, P1.x, m)
    const cy = lerp(P0.y, P1.y, m)

    card.style.transform =
      `translate3d(${(cx - cardW / 2).toFixed(1)}px,${(cy - cardH / 2).toFixed(1)}px,0)` +
      (mobile
        ? ''
        : ` perspective(920px) rotateY(${(-9 * m).toFixed(2)}deg) rotateZ(${(2.0 * m).toFixed(2)}deg)`) +
      ` scale(${s.toFixed(4)})`

    // 关键保障：初态（q<=0.004）与拼合完成态（q>=0.86）真实二维码 100% 清晰可见可扫，无空白延迟
    const qrImgOpacity = Math.max(1 - smooth(0.004, 0.015, q), smooth(0.74, 0.86, q))
    img.style.opacity = qrImgOpacity.toFixed(3)

    hint.style.opacity = (1 - smooth(0, 0.08, q)).toFixed(3)
    bubble.style.opacity = smooth(0.86, 0.94, q).toFixed(3)

    const flying = smooth(0.015, 0.06, q) * (1 - smooth(0.74, 0.84, q))
    tips.style.opacity = tipsOn ? flying.toFixed(3) : '0'
    bar.style.opacity = flying.toFixed(3)
    bar.style.visibility = flying > 0.01 ? 'visible' : 'hidden'
    bar.style.transform = `translate3d(-50%,${((flying - 1) * 10).toFixed(1)}px,0)`

    if (mobile) {
      sub.style.opacity = (1 - smooth(0.06, 0.34, q)).toFixed(3)
    } else {
      sub.style.opacity = '1'
    }

    const show = q > 0.002
    if (show !== meshes[0].visible) {
      for (const mesh of meshes) mesh.visible = show
    }
    if (dirty || Math.abs(q - shown) > 1e-5) {
      place(q, cx + imgOff[0] * s, cy + imgOff[1] * s, (img.offsetWidth * s) / side)
      shown = q
      dirty = false
    }

    idle(dt)
    renderer.render(scene, camera)
  }

  const run = (on: boolean) => {
    if (on && !raf) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    } else if (!on && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }

  const io = new IntersectionObserver((entries) => {
    inView = entries.some((e) => e.isIntersecting)
    run(inView && !document.hidden)
  })
  io.observe(section)

  const onVisibility = () => run(inView && !document.hidden)
  const onResize = () => {
    measure()
    dirty = true
  }
  const ro = new ResizeObserver(() => {
    resize()
    measure()
  })
  ro.observe(pin)

  const onPointerMove = (e: PointerEvent) => {
    const r = pin.getBoundingClientRect()
    pointer.x = clamp((e.clientX - r.left - MX) / Math.max(1, W * 0.5), -1.2, 1.2)
    pointer.y = clamp((e.clientY - r.top - MY) / Math.max(1, H * 0.5), -1.2, 1.2)
  }

  const onPinClick = (e: MouseEvent) => {
    if (q < 0.86 || jumpAt >= 0) return
    const r = pin.getBoundingClientRect()
    const dx = e.clientX - r.left - MX
    const dy = e.clientY - r.top - MY
    if (Math.abs(dx) < size / 2 && Math.abs(dy) < ((size * BOT_H) / BOT_W) / 2 + 28) {
      jumpAt = time
    }
  }

  const onContextLost = (e: Event) => {
    e.preventDefault()
    run(false)
    is3dReady.value = false
  }

  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('scroll', measure, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  pin.addEventListener('click', onPinClick)
  canvas.addEventListener('webglcontextlost', onContextLost)

  // 切换到 3D 滚动固定舞台，并立即测量与首帧渲染
  is3dReady.value = true
  await new Promise<void>((r) => requestAnimationFrame(() => r()))
  if (unmounted) {
    io.disconnect()
    ro.disconnect()
    renderer.dispose()
    return
  }

  measure()
  q = fixed ? clamp(forcedParam, 0, 1) : tq
  resize()
  requestAnimationFrame(() => {
    if (unmounted) return
    resize()
    measure()
    run(true)
  })

  cleanupFn = () => {
    run(false)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('scroll', measure)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pointermove', onPointerMove)
    pin.removeEventListener('click', onPinClick)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    applyThemeLighting = null

    geo.dispose()
    mat.dispose()
    shadowGeo.dispose()
    shadowMat.dispose()
    shadowTex.dispose()
    envRT.dispose()
    roomEnv.dispose()
    for (const m of meshes) m.dispose()
    renderer.dispose()
  }
}

watch(
  () => props.isNight,
  (night) => {
    applyThemeLighting?.(night)
  }
)

onMounted(() => {
  if (typeof window === 'undefined') return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('WebGL2RenderingContext' in window)) return

  const section = sectionRef.value
  if (!section) return

  if ('IntersectionObserver' in window) {
    lazyIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          lazyIo?.disconnect()
          lazyIo = null
          initVoxelStage()
        }
      },
      { rootMargin: '120% 0px 120% 0px' }
    )
    lazyIo.observe(section)
  } else {
    initVoxelStage()
  }
})

onUnmounted(() => {
  unmounted = true
  lazyIo?.disconnect()
  lazyIo = null
  cleanupFn?.()
  cleanupFn = null
})
</script>

<template>
  <section
    ref="sectionRef"
    class="voxel-contact"
    :class="{ 'is-3d': is3dReady, 'is-night': isNight }"
    aria-label="微信联系 Junday"
  >
    <div ref="pinRef" class="ct-pin">
      <canvas ref="canvasRef" class="ct-canvas" aria-hidden="true"></canvas>

      <div ref="copyRef" class="ct-copy">
        <p class="ct-eyebrow">ACT 05 · LET'S CONNECT</p>
        <h2 ref="headingRef" class="ct-title" data-cursor="giant">
          <span class="nb">先聊聊，</span><span class="nb">看看能一起做出什么。</span>
        </h2>
        <p ref="subRef" class="ct-sub">
          扫码加 <strong>Junday</strong> 微信——无论聊 AI Agent 实战落地、内容营销增长体系，还是个人与商业品牌共建，直接发我你的想法。
        </p>
      </div>

      <div ref="cardRef" class="qr-card">
        <div class="qr-frame">
          <img
            ref="imgRef"
            :src="qrSrc"
            width="300"
            height="300"
            alt="微信二维码：扫码加 Junday 好友"
            decoding="async"
          />
        </div>
        <b class="qr-caption">微信扫码，加 Junday 好友</b>
        <span class="qr-hint-sub">手机上长按二维码识别</span>

        <div ref="tipsRef" class="qr-tips" aria-hidden="true">
          <p class="up">
            <i></i>
            <strong>往上滑</strong>
            <em>二维码恢复原样</em>
          </p>
          <p class="dn">
            <i></i>
            <strong>继续往下滑</strong>
            <em>拼成小人，二维码回到旁边</em>
          </p>
        </div>
      </div>

      <div ref="bubbleRef" class="ct-bubble" aria-hidden="true">
        扫码加我，<br />我们先聊聊。
      </div>

      <div ref="hintRef" class="ct-hint" aria-hidden="true">
        <span>继续往下滑 · 触发 3D 变身</span>
        <i></i>
      </div>

      <div ref="barRef" class="ct-tips" aria-hidden="true">
        <span class="up"><i></i><b>上滑</b>恢复二维码</span>
        <span class="dn"><i></i><b>下滑</b>拼成小人，二维码回到旁边</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ============================================================
   Junday Journal · 3D 二维码散开拼成方块小人联系区
   支持日刊暖米纸（#F9F7F2）与夜刊深曜石黑（#0E0F11）双主题
   ============================================================ */
.voxel-contact {
  position: relative;
  padding: clamp(88px, 10vw, 136px) 24px clamp(76px, 9vw, 118px);
  text-align: center;
  border-top: 1px solid var(--rule, rgba(23, 22, 20, 0.1));
  background:
    radial-gradient(920px 440px at 50% 100%, rgba(184, 74, 57, 0.055), rgba(184, 74, 57, 0) 70%),
    var(--paper, #F9F7F2);
  color: var(--ink, #171614);
  scroll-margin-top: 0;
  transition: background-color 0.4s ease, color 0.4s ease;
}

.voxel-contact.is-night {
  background:
    radial-gradient(920px 440px at 50% 100%, rgba(217, 98, 79, 0.09), rgba(217, 98, 79, 0) 70%),
    var(--paper, #0E0F11);
}

.ct-pin {
  position: relative;
  width: 100%;
}

.ct-canvas,
.ct-bubble,
.ct-hint,
.qr-tips,
.ct-tips {
  display: none;
}

.ct-copy {
  max-width: 780px;
  margin: 0 auto;
}

.ct-eyebrow {
  margin: 0 0 14px;
  font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent, #B84A39);
}

.ct-title {
  margin: 0;
  font-family: var(--font-serif, 'Instrument Serif', 'Noto Serif SC', Georgia, serif);
  font-size: clamp(32px, 4.6vw, 62px);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: var(--ink, #171614);
}

.ct-title .nb {
  display: inline-block;
  white-space: nowrap;
}

.ct-sub {
  margin: 16px auto 0;
  max-width: 600px;
  font-size: clamp(14px, 1.25vw, 16px);
  line-height: 1.72;
  color: var(--ink-secondary, #5E5A53);
}

.ct-sub strong {
  color: var(--ink, #171614);
  font-weight: 600;
}

/* 精致微信二维码卡片（双主题均保留纯净亮白内框以保证 100% 扫码率） */
.qr-card {
  width: 320px;
  margin: 40px auto 0;
  padding: 16px 16px 18px;
  border-radius: 26px;
  background: #FFFFFF;
  color: #171614;
  border: 1px solid rgba(23, 22, 20, 0.08);
  box-shadow:
    0 34px 80px -30px rgba(23, 22, 20, 0.24),
    0 10px 26px -12px rgba(23, 22, 20, 0.10);
}

.voxel-contact.is-night .qr-card {
  background: #FAF8F4;
  color: #171614;
  border-color: rgba(217, 98, 79, 0.28);
  box-shadow:
    0 36px 88px -28px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(249, 247, 242, 0.08),
    0 12px 32px -16px rgba(217, 98, 79, 0.24);
}

.qr-frame {
  position: relative;
  border-radius: 12px;
  background: #FFFFFF;
  overflow: hidden;
}

.qr-card img {
  display: block;
  width: 288px;
  height: 288px;
  border-radius: 10px;
  -webkit-touch-callout: default;
  user-select: none;
}

.qr-caption {
  display: block;
  margin-top: 13px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #171614;
}

.qr-hint-sub {
  display: block;
  margin-top: 3px;
  font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: #6B655D;
}

/* ============================================================
   3D 滚动变身就绪态（.is-3d）：sticky 固定舞台 + 260svh 滚动驱动
   ============================================================ */
.voxel-contact.is-3d {
  padding: 0;
  height: 260svh;
}

.voxel-contact.is-3d .ct-pin {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
}

.voxel-contact.is-3d .ct-canvas {
  display: block;
  position: absolute;
  inset: 0;
  z-index: 4;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.voxel-contact.is-3d .ct-copy {
  position: absolute;
  left: 0;
  right: 0;
  top: clamp(78px, 9.5vh, 108px);
  z-index: 2;
  padding: 0 24px;
  pointer-events: none;
}

.voxel-contact.is-3d .qr-card {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  margin: 0;
  will-change: transform;
}

.voxel-contact.is-3d .ct-hint {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: absolute;
  left: 50%;
  bottom: 18px;
  z-index: 2;
  transform: translateX(-50%);
  font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--ink-muted, #8A847A);
  pointer-events: none;
  white-space: nowrap;
}

.ct-hint i {
  width: 1px;
  height: 24px;
  background: linear-gradient(var(--accent, #B84A39), transparent);
  transform-origin: top;
  animation: jundayHintDrop 1.7s ease-in-out infinite;
}

@keyframes jundayHintDrop {
  0% {
    transform: scaleY(0);
    opacity: 0;
  }
  40% {
    transform: scaleY(1);
    opacity: 1;
  }
  100% {
    transform: scaleY(1) translateY(10px);
    opacity: 0;
  }
}

.voxel-contact.is-3d .ct-bubble {
  display: block;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 5;
  padding: 12px 18px;
  border-radius: 18px 18px 4px 18px;
  background: #171614;
  color: #F9F7F2;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.48;
  white-space: nowrap;
  text-align: left;
  box-shadow: 0 18px 40px -16px rgba(23, 22, 20, 0.45);
  pointer-events: none;
  opacity: 0;
}

.voxel-contact.is-night.is-3d .ct-bubble {
  background: #F3EFE6;
  color: #171614;
  box-shadow: 0 20px 44px -14px rgba(0, 0, 0, 0.7);
}

/* 桌面端散开飞行期间：右侧双方向滚动提示 */
@media (min-width: 861px) {
  .voxel-contact.is-3d .qr-tips {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 22px;
    position: absolute;
    left: calc(100% + 28px);
    top: 22px;
    height: 232px;
    opacity: 0;
    pointer-events: none;
    text-align: left;
  }
}

.qr-tips p {
  margin: 0;
  display: grid;
  grid-template-columns: 38px 1fr;
  column-gap: 13px;
  align-items: center;
}

.qr-tips strong {
  grid-column: 2;
  white-space: nowrap;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ink, #171614);
}

.qr-tips em {
  grid-column: 2;
  font-style: normal;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-secondary, #5E5A53);
}

.qr-tips i {
  grid-row: 1 / span 2;
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--paper-elevated, #FFFFFF);
  color: var(--ink, #171614);
  box-shadow: inset 0 0 0 1px var(--rule-strong, rgba(23, 22, 20, 0.2));
}

.qr-tips i::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 9px;
  height: 9px;
  margin: -5px 0 0 -5px;
  border-left: 1.8px solid currentColor;
  border-top: 1.8px solid currentColor;
  transform: rotate(45deg);
  animation: jundayTipUp 1.4s ease-in-out infinite;
}

.qr-tips .dn i {
  background: var(--accent, #B84A39);
  color: #FAF8F4;
  box-shadow: 0 12px 24px -10px rgba(184, 74, 57, 0.58);
}

.qr-tips .dn i::before {
  margin-top: -3px;
  transform: rotate(225deg);
  animation-name: jundayTipDn;
}

@keyframes jundayTipUp {
  50% {
    transform: translateY(-3px) rotate(45deg);
  }
}

@keyframes jundayTipDn {
  50% {
    transform: translateY(3px) rotate(225deg);
  }
}

/* 移动端散开期间：顶部轻盈双胶囊提示 */
@media (max-width: 860px) {
  .voxel-contact {
    padding: 80px 18px 72px;
  }

  .voxel-contact.is-3d .ct-copy {
    top: 76px;
    padding: 0 18px;
  }

  .ct-eyebrow {
    margin-bottom: 10px;
    font-size: 10px;
  }

  .ct-title {
    font-size: clamp(26px, 7.2vw, 38px);
  }

  .ct-sub {
    margin-top: 10px;
    font-size: 13.5px;
    line-height: 1.6;
  }

  .qr-card {
    width: 248px;
    padding: 13px 13px 14px;
    border-radius: 22px;
  }

  .qr-card img {
    width: 222px;
    height: 222px;
    border-radius: 9px;
  }

  .qr-caption {
    margin-top: 10px;
    font-size: 14px;
  }

  .voxel-contact.is-3d .ct-bubble {
    padding: 9px 14px;
    font-size: 13px;
    border-radius: 15px 15px 4px 15px;
  }

  .voxel-contact.is-3d .ct-tips {
    display: flex;
    gap: 6px;
    position: absolute;
    left: 50%;
    top: 66px;
    z-index: 8;
    opacity: 0;
    visibility: hidden;
    transform: translate3d(-50%, -10px, 0);
    pointer-events: none;
    white-space: nowrap;
    max-width: calc(100% - 20px);
  }

  .ct-tips span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 10px;
    border-radius: 999px;
    font-size: 11px;
    color: var(--ink-secondary, #5E5A53);
    background: var(--pill-bg, rgba(249, 247, 242, 0.92));
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow:
      inset 0 0 0 1px var(--rule-strong, rgba(23, 22, 20, 0.16)),
      0 10px 24px -12px rgba(23, 22, 20, 0.28);
  }

  .ct-tips b {
    font-weight: 600;
    color: var(--ink, #171614);
  }

  .ct-tips .dn {
    background: var(--accent, #B84A39);
    color: rgba(249, 247, 242, 0.92);
    box-shadow: 0 10px 24px -12px rgba(184, 74, 57, 0.55);
  }

  .ct-tips .dn b {
    color: #FFFFFF;
  }

  .ct-tips i {
    width: 7px;
    height: 7px;
    border-left: 1.5px solid currentColor;
    border-top: 1.5px solid currentColor;
  }

  .ct-tips .up i {
    transform: translateY(2px) rotate(45deg);
  }

  .ct-tips .dn i {
    transform: translateY(-2px) rotate(225deg);
    color: #FFFFFF;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ct-hint i,
  .qr-tips i::before {
    animation: none !important;
  }
}
</style>
