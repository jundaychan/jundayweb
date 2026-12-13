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

type SealColorTag =
  | 'back'
  | 'spot'
  | 'side'
  | 'face'
  | 'belly'
  | 'muzzle'
  | 'flipperTip'
  | 'scarf'
  | 'scarfDark'
  | 'scarfLight'
  | 'blush'
  | 'eye'
  | 'eyeGlint'
  | 'nose'
  | 'mouth'

interface SealVoxel {
  pos: Vec3Tuple
  colorTag: SealColorTag
  scale?: number
}

interface SealPartSpec {
  name: 'body' | 'head' | 'eyeL' | 'eyeR' | 'flipperL' | 'flipperR' | 'tail'
  parent: SealPartSpec['name'] | null
  pivot: Vec3Tuple
  worldPivot: Vec3Tuple
  vox: SealVoxel[]
  worldPivotVec?: ThreeTypes.Vector3
  mesh?: ThreeTypes.InstancedMesh
}

// 日刊暖米纸 (#F9F7F2) & 夜刊深曜石黑 (#0E0F11) 双主题高辨识度珍珠海豹配色
const SEAL_PALETTE: Record<'day' | 'night', Record<SealColorTag, number>> = {
  day: {
    back: 0x8a9cab,       // 高级珍珠海豹银灰蓝（与暖米纸冷暖撞色清晰立体）
    spot: 0x748798,       // 背部淡淡海豹花斑
    side: 0xb1bec8,       // 温润浅银灰侧身
    face: 0xcdd5dd,       // 柔和珍珠灰脸颊
    belly: 0xeff1f3,      // 珠光奶白圆肚皮
    muzzle: 0xf7f8fa,     // 奶白鼓鼓小嘴吻
    flipperTip: 0x738697, // 前鳍与尾鳍层次银灰蓝边缘
    scarf: 0xba4837,      // Junday 赤陶红小围巾
    scarfDark: 0x993526,  // 围巾针织暗纹
    scarfLight: 0xcf5c48, // 围巾暖赤陶亮面
    blush: 0xf3a0ab,      // 娇嫩樱花蜜桃粉小腮红（与赤陶红围巾鲜明区分）
    eye: 0x14171e,        // 水汪汪乌黑大眼睛
    eyeGlint: 0xffffff,   // 眼睛右上角纯净高光白点
    nose: 0x1b1e26,       // 乌黑立体小鼻头
    mouth: 0x949eaa,      // 柔和呆萌小嘴窝
  },
  night: {
    back: 0x9db0c0,       // 夜刊月光珍珠海豹银灰蓝
    spot: 0x8296a8,       // 背部淡斑
    side: 0xc3cfd9,       // 温润亮银灰侧身
    face: 0xd9e1e8,       // 清透浅灰脸颊
    belly: 0xf3f5f7,      // 柔和月光奶白肚皮
    muzzle: 0xfafbfc,     // 亮润奶白小嘴吻
    flipperTip: 0x8397a9, // 鳍尖层次色
    scarf: 0xce5b47,      // 夜刊提亮 Junday 赤陶红小围巾
    scarfDark: 0xa94030,  // 围巾暗纹
    scarfLight: 0xe0705b, // 围巾亮面
    blush: 0xf6acb6,      // 娇嫩蜜桃粉腮红
    eye: 0x101318,        // 深邃乌黑亮眼
    eyeGlint: 0xffffff,   // 灵动高光白点
    nose: 0x171a22,       // 乌黑立体小鼻头
    mouth: 0x9aa4b0,      // 柔和呆萌小嘴窝
  },
}

const FOV = 30
const CAM = 100
const FLIGHT = 0.42
const SEAL_W = 21.8
const SEAL_H = 13.6
const BASE_ROT_X = 0.14
const BASE_ROT_Y = 0.62
const HEAD_REST_Y = -0.26
const HEAD_REST_Z = -0.045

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

// 构建圆润呆萌 3D 像素小海豹（整数体素精雕 + 外表面壳层抽取 + 分部位骨骼关节）
function buildSealModel(): { cell: number; parts: SealPartSpec[]; minY: number } {
  type GridEntry = { x: number; y: number; z: number; colorTag: SealColorTag }
  const keyOf = (x: number, y: number, z: number) => `${x},${y},${z}`
  const setVox = (map: Map<string, GridEntry>, x: number, y: number, z: number, colorTag: SealColorTag) => {
    map.set(keyOf(x, y, z), { x, y, z, colorTag })
  }

  const dirs: Vec3Tuple[] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ]

  function shellize(solidMap: Map<string, GridEntry>): SealVoxel[] {
    const out: SealVoxel[] = []
    for (const v of solidMap.values()) {
      for (const [dx, dy, dz] of dirs) {
        if (!solidMap.has(keyOf(v.x + dx, v.y + dy, v.z + dz))) {
          out.push({ pos: [v.x, v.y, v.z], colorTag: v.colorTag })
          break
        }
      }
    }
    return out
  }

  // 1. 圆滚滚水滴身躯（前胸饱满昂首，后背弧线顺滑收向尾根，底部平稳贴地）
  const bodySolid = new Map<string, GridEntry>()
  for (let z = -9; z <= 5; z++) {
    const t = clamp((4.5 - z) / 13.5, 0, 1)
    const cy = 0.85 - 2.35 * Math.pow(t, 1.12) + 0.95 * Math.pow(Math.max(0, t - 0.62) / 0.38, 2)
    const midSwell = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.55
    const rx = (5.2 + midSwell) * Math.pow(1 - 0.68 * Math.pow(t, 1.45), 0.72)
    const ry = 4.45 * Math.pow(1 - 0.62 * Math.pow(t, 1.32), 0.76)

    for (let x = -6; x <= 6; x++) {
      for (let y = -4; y <= 6; y++) {
        const floorY = z < -5 || z > 3 ? -3 : -4
        if (y < floorY) continue
        let zCap = 0
        if (z > 3.2) zCap = (z - 3.2) / 2.2
        if (z < -7.8) zCap = (-7.8 - z) / 2.0
        const dx = x / Math.max(0.9, rx)
        const dy = (y - cy) / Math.max(0.9, ry)
        if (dx * dx + dy * dy + zCap * zCap <= 1.0) {
          const relY = (y - cy) / Math.max(0.9, ry)
          let tag: SealColorTag = 'back'
          if (relY < -0.22 || (z >= 1 && relY < 0.25 && Math.abs(x) <= 3)) {
            tag = 'belly'
          } else if (relY < 0.24) {
            tag = 'side'
          } else {
            const isSpot =
              (x === -2 && z === -2) ||
              (x === -3 && z === -2) ||
              (x === 2 && z === -4) ||
              (x === 3 && z === -4) ||
              (x === -1 && z === -6) ||
              (x === 1 && z === -1)
            tag = isSpot ? 'spot' : 'back'
          }
          setVox(bodySolid, x, y, z, tag)
        }
      }
    }
  }

  // 后颈圆润承托过渡，保证头背流线顺滑
  for (let x = -4; x <= 4; x++) {
    for (let y = 1; y <= 4; y++) {
      for (let z = -2; z <= 3; z++) {
        const dx = x / 4.4
        const dy = (y - 1.5) / 3.0
        const dz = (z - 1.0) / 3.1
        if (dx * dx + dy * dy + dz * dz <= 1.0) {
          setVox(bodySolid, x, y, z, y >= 2 ? 'back' : 'side')
        }
      }
    }
  }

  // Junday 赤陶红小围巾（斜绕脖颈一圈，位置略低不遮脸颊，右前胸服帖垂下一小截围巾尾）
  for (let x = -5; x <= 5; x++) {
    for (let y = 0; y <= 3; y++) {
      for (let z = -1; z <= 6; z++) {
        const targetY = 1.95 - (z - 2.2) * 0.22
        if (Math.abs(y - targetY) > 0.78) continue
        const dx = x / 4.75
        const dz = (z - 2.4) / 3.95
        const r2 = dx * dx + dz * dz
        if (r2 >= 0.66 && r2 <= 1.18) {
          const mod = (((x + y * 2 + z) % 3) + 3) % 3
          const tex: SealColorTag = mod === 0 ? 'scarfDark' : (x + z) % 2 === 0 ? 'scarf' : 'scarfLight'
          setVox(bodySolid, x, y, z, tex)
        }
      }
    }
  }
  const scarfTail: [number, number, number, SealColorTag][] = [
    [2, 1, 6, 'scarfLight'],
    [3, 1, 5, 'scarf'],
    [2, 0, 6, 'scarf'],
    [3, 0, 6, 'scarfDark'],
    [3, 0, 5, 'scarf'],
    [2, -1, 6, 'scarfDark'],
    [3, -1, 6, 'scarfLight'],
    [2, -1, 5, 'scarf'],
    [2, -2, 5, 'scarf'],
    [3, -2, 5, 'scarfDark'],
    [3, -2, 4, 'scarfLight'],
  ]
  for (const [x, y, z, tag] of scarfTail) setVox(bodySolid, x, y, z, tag)

  // 2. 圆滚滚大萌脑袋（相对 headPivot）
  const headSolid = new Map<string, GridEntry>()
  for (let x = -5; x <= 5; x++) {
    for (let y = -3; y <= 4; y++) {
      for (let z = -4; z <= 4; z++) {
        const dx = x / 5.2
        const dy = (y - 0.35) / 3.95
        const dz = z / 4.2
        if (dx * dx + dy * dy + dz * dz <= 1.0) {
          let tag: SealColorTag = 'back'
          if (y >= 2) tag = 'back'
          else if (z >= 1 && y <= 1 && Math.abs(x) <= 4) tag = 'face'
          else if (y >= -1) tag = 'side'
          else tag = z > 0 ? 'belly' : 'side'
          setVox(headSolid, x, y, z, tag)
        }
      }
    }
  }

  // 鼓鼓奶白色小吻部 + 立体乌黑小鼻头 + 软萌微点小嘴窝
  const muzzleVoxels: [number, number, number, SealColorTag][] = [
    [-2, -2, 4, 'muzzle'],
    [-1, -2, 4, 'muzzle'],
    [0, -2, 4, 'muzzle'],
    [1, -2, 4, 'muzzle'],
    [2, -2, 4, 'muzzle'],
    [-2, -1, 4, 'muzzle'],
    [-1, -1, 4, 'muzzle'],
    [0, -1, 4, 'muzzle'],
    [1, -1, 4, 'muzzle'],
    [2, -1, 4, 'muzzle'],
    [-1, 0, 4, 'muzzle'],
    [0, 0, 4, 'muzzle'],
    [1, 0, 4, 'muzzle'],
    [-2, -1, 5, 'muzzle'],
    [-1, -1, 5, 'muzzle'],
    [0, -1, 5, 'muzzle'],
    [1, -1, 5, 'muzzle'],
    [2, -1, 5, 'muzzle'],
    [-1, -2, 5, 'muzzle'],
    [0, -2, 5, 'muzzle'],
    [1, -2, 5, 'muzzle'],
    [0, 0, 5, 'nose'],
  ]
  for (const [x, y, z, tag] of muzzleVoxels) setVox(headSolid, x, y, z, tag)

  // 两眼外侧下方点缀精致娇嫩的蜜桃粉小腮红（远离围巾，轮廓独立清晰）
  setVox(headSolid, -4, -1, 3, 'blush')
  setVox(headSolid, 4, -1, 3, 'blush')

  // 挖出眼睛表层格，确保独立眨眼关节背后仍有实心脸颊不露缝
  const eyeMask: Vec3Tuple[] = [
    [-3, 0, 4],
    [-2, 0, 4],
    [-3, 1, 4],
    [-2, 1, 4],
    [2, 0, 4],
    [3, 0, 4],
    [2, 1, 4],
    [3, 1, 4],
  ]
  for (const [x, y, z] of eyeMask) headSolid.delete(keyOf(x, y, z))

  // 3. 对称水汪汪大眼睛（完整 2x2 乌黑圆润眼球 + 右上角前表面镶嵌 1 颗精致纯白小高光点！）
  const eyeLocalVox: SealVoxel[] = [
    { pos: [-0.5, -0.5, 0], colorTag: 'eye' },
    { pos: [0.5, -0.5, 0], colorTag: 'eye' },
    { pos: [-0.5, 0.5, 0], colorTag: 'eye' },
    { pos: [0.5, 0.5, 0], colorTag: 'eye' },
    { pos: [0.34, 0.34, 0.44], colorTag: 'eyeGlint', scale: 0.48 },
  ]

  // 4. 一对标志性扁圆小前鳍
  const buildFlipper = (dir: -1 | 1): SealVoxel[] => {
    const map = new Map<string, GridEntry>()
    const cells: [number, number, number, SealColorTag][] = [
      [0, 0, 1, 'side'],
      [0, 0, 0, 'side'],
      [0, 0, -1, 'side'],
      [0, -1, 1, 'belly'],
      [0, -1, 0, 'belly'],
      [0, -1, -1, 'side'],
      [1, 0, 1, 'back'],
      [1, 0, 0, 'back'],
      [1, 0, -1, 'back'],
      [1, -1, 1, 'side'],
      [1, -1, 0, 'side'],
      [1, -1, -1, 'side'],
      [1, -1, -2, 'side'],
      [2, 0, 0, 'back'],
      [2, 0, -1, 'back'],
      [2, -1, 0, 'back'],
      [2, -1, -1, 'back'],
      [2, -1, -2, 'flipperTip'],
      [3, -1, 0, 'flipperTip'],
      [3, -1, -1, 'flipperTip'],
      [3, -1, -2, 'flipperTip'],
      [3, -1, -3, 'flipperTip'],
      [4, -1, -1, 'flipperTip'],
      [4, -1, -2, 'flipperTip'],
    ]
    for (const [dx, dy, dz, tag] of cells) setVox(map, dx * dir, dy, dz, tag)
    return shellize(map)
  }

  // 5. 标志性上翘分叉小尾鳍（对称扇形双叶）
  const tailMap = new Map<string, GridEntry>()
  const tailCells: [number, number, number, SealColorTag][] = [
    [-1, 0, 0, 'back'],
    [0, 0, 0, 'back'],
    [1, 0, 0, 'back'],
    [-1, -1, 0, 'side'],
    [0, -1, 0, 'side'],
    [1, -1, 0, 'side'],
    [-1, 0, -1, 'back'],
    [0, 0, -1, 'back'],
    [1, 0, -1, 'back'],
    [-1, 1, -1, 'back'],
    [0, 1, -1, 'back'],
    [1, 1, -1, 'back'],
    [0, 1, -2, 'back'],
    // 左分叉尾叶
    [-1, 2, -2, 'back'],
    [-2, 2, -2, 'back'],
    [-2, 1, -2, 'side'],
    [-2, 3, -2, 'flipperTip'],
    [-3, 3, -2, 'flipperTip'],
    [-2, 2, -3, 'flipperTip'],
    [-3, 2, -3, 'flipperTip'],
    [-3, 3, -3, 'flipperTip'],
    [-4, 3, -3, 'flipperTip'],
    [-3, 4, -3, 'flipperTip'],
    [-4, 4, -3, 'flipperTip'],
    [-4, 3, -4, 'flipperTip'],
    [-3, 3, -4, 'flipperTip'],
    // 右分叉尾叶
    [1, 2, -2, 'back'],
    [2, 2, -2, 'back'],
    [2, 1, -2, 'side'],
    [2, 3, -2, 'flipperTip'],
    [3, 3, -2, 'flipperTip'],
    [2, 2, -3, 'flipperTip'],
    [3, 2, -3, 'flipperTip'],
    [3, 3, -3, 'flipperTip'],
    [4, 3, -3, 'flipperTip'],
    [3, 4, -3, 'flipperTip'],
    [4, 4, -3, 'flipperTip'],
    [4, 3, -4, 'flipperTip'],
    [3, 3, -4, 'flipperTip'],
  ]
  for (const [x, y, z, tag] of tailCells) setVox(tailMap, x, y, z, tag)

  // 整体居中偏移（让小海豹视觉几何中心精准落在舞台原点）
  const centerOffset: Vec3Tuple = [0, 1.5, -1.6]
  const bodyVox = shellize(bodySolid).map((v) => ({
    pos: [v.pos[0] - centerOffset[0], v.pos[1] - centerOffset[1], v.pos[2] - centerOffset[2]] as Vec3Tuple,
    colorTag: v.colorTag,
  }))
  const headVox = shellize(headSolid)
  // 在奶白吻部正面精致点缀一颗小巧微笑嘴窝 + 两侧俏皮微胡须点
  headVox.push(
    { pos: [0, -1.05, 5.42], colorTag: 'mouth', scale: 0.42 },
    { pos: [-2.15, -1.0, 5.32], colorTag: 'mouth', scale: 0.28 },
    { pos: [2.15, -1.0, 5.32], colorTag: 'mouth', scale: 0.28 }
  )
  const flipLVox = buildFlipper(-1)
  const flipRVox = buildFlipper(1)
  const tailVox = shellize(tailMap)

  const headPivot: Vec3Tuple = [0 - centerOffset[0], 4.2 - centerOffset[1], 3.0 - centerOffset[2]]
  const eyeLPivot: Vec3Tuple = [-2.5, 0.5, 4.08]
  const eyeRPivot: Vec3Tuple = [2.5, 0.5, 4.08]
  const flipLPivot: Vec3Tuple = [-4.6 - centerOffset[0], -2.2 - centerOffset[1], 1.5 - centerOffset[2]]
  const flipRPivot: Vec3Tuple = [4.6 - centerOffset[0], -2.2 - centerOffset[1], 1.5 - centerOffset[2]]
  const tailPivot: Vec3Tuple = [0 - centerOffset[0], -0.8 - centerOffset[1], -7.8 - centerOffset[2]]

  const parts: SealPartSpec[] = [
    { name: 'body', parent: null, pivot: [0, 0, 0], worldPivot: [0, 0, 0], vox: bodyVox },
    { name: 'head', parent: 'body', pivot: headPivot, worldPivot: [...headPivot], vox: headVox },
    {
      name: 'eyeL',
      parent: 'head',
      pivot: eyeLPivot,
      worldPivot: [headPivot[0] + eyeLPivot[0], headPivot[1] + eyeLPivot[1], headPivot[2] + eyeLPivot[2]],
      vox: eyeLocalVox.map((v) => ({ pos: [...v.pos] as Vec3Tuple, colorTag: v.colorTag, scale: v.scale })),
    },
    {
      name: 'eyeR',
      parent: 'head',
      pivot: eyeRPivot,
      worldPivot: [headPivot[0] + eyeRPivot[0], headPivot[1] + eyeRPivot[1], headPivot[2] + eyeRPivot[2]],
      vox: eyeLocalVox.map((v) => ({ pos: [...v.pos] as Vec3Tuple, colorTag: v.colorTag, scale: v.scale })),
    },
    { name: 'flipperL', parent: 'body', pivot: flipLPivot, worldPivot: [...flipLPivot], vox: flipLVox },
    { name: 'flipperR', parent: 'body', pivot: flipRPivot, worldPivot: [...flipRPivot], vox: flipRVox },
    { name: 'tail', parent: 'body', pivot: tailPivot, worldPivot: [...tailPivot], vox: tailVox },
  ]

  let minY = Infinity
  for (const part of parts) {
    for (const v of part.vox) {
      const wy = part.worldPivot[1] + v.pos[1]
      if (wy < minY) minY = wy
    }
  }

  return { cell: 1, parts, minY }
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
  const { cell, parts, minY } = buildSealModel()

  interface TargetInfo {
    part: SealPartSpec
    i: number
    at: Vec3Tuple
    colorTag: SealColorTag
    scale: number
  }

  const targets: TargetInfo[] = []
  for (const part of parts) {
    part.vox.forEach((v, i) => {
      targets.push({
        part,
        i,
        at: [
          part.worldPivot[0] + v.pos[0],
          part.worldPivot[1] + v.pos[1],
          part.worldPivot[2] + v.pos[2],
        ],
        colorTag: v.colorTag,
        scale: v.scale ?? 1,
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

  // 场景、相机与柔和三点潮玩手办布光（主暖光 + 浅冷补光 + 轮廓背光）
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 600)
  camera.position.z = CAM

  const rig = new THREE.Group()
  const seal = new THREE.Group()
  scene.add(rig)
  rig.add(seal)

  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.NeutralToneMapping
  const pmrem = new THREE.PMREMGenerator(renderer)
  const roomEnv = new RoomEnvironment()
  const envRT = pmrem.fromScene(roomEnv, 0.04)
  scene.environment = envRT.texture
  pmrem.dispose()

  const hemiLight = new THREE.HemisphereLight(0xfffcf7, 0xc9d2dc, 1.08)
  scene.add(hemiLight)
  const keyLight = new THREE.DirectionalLight(0xfff9f1, 1.92)
  keyLight.position.set(-7, 11, 13)
  scene.add(keyLight)
  const fillLight = new THREE.DirectionalLight(0xdce9f7, 0.72)
  fillLight.position.set(10, 3, 8)
  scene.add(fillLight)
  const rimLight = new THREE.DirectionalLight(0xfff1e8, 0.56)
  rimLight.position.set(-8, 7, -12)
  scene.add(rimLight)

  // 原码微信绿起点 + 双主题逐体素色板缓存
  const QR_GREEN = new THREE.Color(0x0aa66b)
  const paletteColors = {} as Record<SealColorTag, ThreeTypes.Color>
  const colorTags = Object.keys(SEAL_PALETTE.day) as SealColorTag[]
  for (const tag of colorTags) {
    paletteColors[tag] = new THREE.Color(SEAL_PALETTE[props.isNight ? 'night' : 'day'][tag])
  }

  // 精致倒角体素方块（模拟盲盒潮玩瓷釉手办倒角高光）
  const geo = new RoundedBoxGeometry(1, 1, 1, 3, 0.22)
  const mat = new THREE.MeshPhysicalMaterial({
    roughness: 0.32,
    metalness: 0.02,
    clearcoat: 0.58,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.62,
  })

  const meshes: ThreeTypes.InstancedMesh[] = []
  const joints: Record<SealPartSpec['name'], ThreeTypes.Group> = {} as Record<SealPartSpec['name'], ThreeTypes.Group>

  for (const part of parts) {
    part.worldPivotVec = new THREE.Vector3(...part.worldPivot)
    const joint = new THREE.Group()
    joint.position.set(...part.pivot)
    ;(part.parent ? joints[part.parent] : seal).add(joint)
    joints[part.name] = joint

    part.mesh = new THREE.InstancedMesh(geo, mat, part.vox.length)
    part.mesh.frustumCulled = false
    part.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    part.mesh.visible = false
    joint.add(part.mesh)
    meshes.push(part.mesh)
  }

  // 多余二维码像素方块：飞入小海豹身体中心温和收敛
  const spare = particles.filter((d) => !d.target)
  let spareMesh: ThreeTypes.InstancedMesh | null = null
  if (spare.length) {
    spareMesh = new THREE.InstancedMesh(geo, mat, spare.length)
    spareMesh.frustumCulled = false
    spareMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    spareMesh.visible = false
    seal.add(spareMesh)
    meshes.push(spareMesh)
    spare.forEach((d, i) => {
      d.spare = i
      d.to = [(rand() - 0.5) * 4.5, (rand() - 0.5) * 3.5, (rand() - 0.5) * 5]
    })
  }
  for (const d of particles) {
    d.mesh = d.target ? d.target.part.mesh : spareMesh || undefined
  }

  // 肚皮下方柔和地面接触阴影
  const blob = document.createElement('canvas')
  blob.width = 128
  blob.height = 128
  const bctx = blob.getContext('2d')
  if (bctx) {
    const grad = bctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, 'rgba(18,22,28,1)')
    grad.addColorStop(0.52, 'rgba(18,22,28,0.34)')
    grad.addColorStop(1, 'rgba(18,22,28,0)')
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
  shadow.position.set(0, minY - 0.55, -0.4)
  seal.add(shadow)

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
  let shadowMaxOpacity = 0.22

  applyThemeLighting = (night: boolean) => {
    const pal = SEAL_PALETTE[night ? 'night' : 'day']
    for (const tag of colorTags) {
      paletteColors[tag].setHex(pal[tag])
    }
    if (night) {
      hemiLight.color.setHex(0xf3f7ff)
      hemiLight.groundColor.setHex(0x2d333d)
      hemiLight.intensity = 1.18
      keyLight.color.setHex(0xfff5ec)
      keyLight.intensity = 2.02
      fillLight.color.setHex(0xcbe0f7)
      fillLight.intensity = 0.82
      rimLight.color.setHex(0xd8e8ff)
      rimLight.intensity = 0.92
      mat.envMapIntensity = 0.72
      shadowMaxOpacity = 0.45
    } else {
      hemiLight.color.setHex(0xfffcf7)
      hemiLight.groundColor.setHex(0xc7d1dc)
      hemiLight.intensity = 1.06
      keyLight.color.setHex(0xfff9f1)
      keyLight.intensity = 1.92
      fillLight.color.setHex(0xd8e6f5)
      fillLight.intensity = 0.72
      rimLight.color.setHex(0xfff0e6)
      rimLight.intensity = 0.54
      mat.envMapIntensity = 0.58
      shadowMaxOpacity = 0.22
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
      size = clamp(Math.min(gap * 1.24, W * 0.74), 165, 285)
      MX = W / 2
      MY = textBottom + 16 + gap / 2
    } else {
      const avail = Math.max(260, H - copyBottom - 36)
      P0 = {
        x: W / 2,
        y: Math.min(copyBottom + 32 + cardH / 2, H - 56 - cardH / 2),
      }
      size = clamp(Math.min(avail * 1.05, W * 0.32), 230, 445)
      S1 = clamp((avail * 0.78) / Math.max(1, cardH), 0.72, 0.98)
      MX = W / 2 - Math.min(W * 0.175, 265)
      MY = copyBottom + 14 + avail / 2
      P1 = { x: W / 2 + Math.min(W * 0.18, 275), y: MY - 2 }
    }

    baseY = H / 2 - MY
    seal.position.set(MX - W / 2, baseY, 0)
    seal.scale.setScalar(size / SEAL_W)

    // 对话气泡位置（稳稳落在小海豹圆脑袋右上方，杜绝遮挡与溢出）
    const bubbleW = bubble.offsetWidth || 156
    const bubbleH = bubble.offsetHeight || 64
    const headTop = MY - ((size * SEAL_H) / SEAL_W) / 2
    const bubbleX = mobile
      ? clamp(MX + size * 0.14, 16, Math.max(16, W - bubbleW - 16))
      : clamp(MX + size * 0.18, 16, Math.max(16, W - bubbleW - 24))
    const bubbleY = clamp(headTop - bubbleH - 4, textBottom + 4, H - bubbleH - 16)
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
    const bx = seal.position.x
    const by = seal.position.y
    const u = seal.scale.x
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

      P.sub(seal.position).divideScalar(u)
      const part = d.target?.part
      if (part && part.worldPivotVec) {
        P.sub(part.worldPivotVec)
      }

      Q.setFromAxisAngle(d.axis, d.spin * s)
      const k = part ? cell * 0.96 * (d.target?.scale ?? 1) : 0
      S.set(lerp(tile, k, e), lerp(tile, k, e), lerp(tile * 0.4, k, e))
      M.compose(P, Q, S)

      const at = d.target ? d.target.i : d.spare
      d.mesh.setMatrixAt(at, M)
      const destColor = d.target ? paletteColors[d.target.colorTag] : paletteColors.back
      C.copy(QR_GREEN).lerp(destColor, smooth(0.15, 0.85, e))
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
    const pose = smooth(0.24, 0.88, q)
    const a = smooth(0.84, 0.98, q)
    const t = time
    px += (pointer.x - px) * (1 - Math.exp(-dt * 6))
    py += (pointer.y - py) * (1 - Math.exp(-dt * 6))

    let hop = 0
    let squash = 0
    let stretch = 0
    let flap = 0
    if (jumpAt >= 0) {
      const j = (t - jumpAt) / 0.92
      if (j >= 1) jumpAt = -1
      else if (j < 0.14) squash = Math.sin((Math.PI * j) / 0.14)
      else if (j < 0.66) {
        hop = Math.sin((Math.PI * (j - 0.14)) / 0.52)
        stretch = hop
        flap = Math.sin((Math.PI * 3 * (j - 0.14)) / 0.52)
      } else {
        squash = Math.sin((Math.PI * (j - 0.66)) / 0.34) * 0.65
      }
    }

    // 整体从正对二维码优雅旋入 3/4 黄金手办视角，同时支持鼠标柔顺追视
    seal.position.y = baseY + hop * 2.8 * seal.scale.x * a
    seal.rotation.set(
      BASE_ROT_X * pose - py * 0.11 * a,
      BASE_ROT_Y * pose + px * 0.24 * a,
      0
    )

    // 柔和呼吸起伏与蹦跳 Q 弹挤压拉伸
    const br = Math.sin(t * 2.2) * a
    joints.body.scale.set(
      (1 - 0.012 * br) * (1 + 0.11 * squash - 0.04 * stretch),
      (1 + 0.026 * br) * (1 - 0.16 * squash + 0.08 * stretch),
      (1 - 0.01 * br) * (1 + 0.06 * squash)
    )
    joints.body.position.y = 0.08 * br

    // 圆脑袋微微转回看观众 + 轻歪头卖萌 + 鼠标灵敏追视
    joints.head.rotation.set(
      (-0.04 * Math.sin(t * 1.4) - 0.16 * stretch - py * 0.12) * a,
      HEAD_REST_Y * pose + (0.04 * Math.sin(t * 1.1) + px * 0.2) * a,
      HEAD_REST_Z * pose + 0.03 * Math.sin(t * 1.6) * a
    )

    // 标志性前鳍：呼吸轻摆 + 点击蹦跳欢快拍鳍
    const finWave = Math.sin(t * 2.2 + 0.7) * 0.09 * a
    joints.flipperL.rotation.z = -finWave - 0.42 * flap * a
    joints.flipperL.rotation.y = 0.06 * Math.sin(t * 2.2) * a
    joints.flipperR.rotation.z = finWave + 0.42 * flap * a
    joints.flipperR.rotation.y = -0.06 * Math.sin(t * 2.2) * a

    // 标志性分叉上翘小尾鳍：轻轻欢快摇摆
    joints.tail.rotation.y = Math.sin(t * 3.1) * 0.13 * a + 0.24 * flap * a
    joints.tail.rotation.x = Math.sin(t * 2.2 + 0.4) * 0.07 * a + 0.16 * stretch * a

    // 水汪汪大眼睛自然眨眼（高光白像素随眼睑同频闭合睁开）
    const bp = t % 3.8
    const blink = bp < 0.15 ? 1 - 0.9 * Math.sin((Math.PI * bp) / 0.15) : 1
    joints.eyeL.scale.y = joints.eyeR.scale.y = lerp(1, blink, a)

    // 地面椭圆接触阴影
    shadowMat.opacity = shadowMaxOpacity * a * (1 - 0.68 * hop)
    shadow.scale.set(14.8 * (1 - 0.22 * hop), 19.6 * (1 - 0.22 * hop), 1)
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
    if (Math.abs(dx) < size / 2 && Math.abs(dy) < ((size * SEAL_H) / SEAL_W) / 2 + 28) {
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
            <em>拼成小海豹，二维码回到旁边</em>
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
        <span class="dn"><i></i><b>下滑</b>拼成小海豹，二维码回到旁边</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ============================================================
   Junday Journal · 3D 二维码散开拼成像素小海豹联系区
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
