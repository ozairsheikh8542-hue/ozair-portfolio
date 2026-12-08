import * as THREE from 'three'
import type { Theme } from '../../hooks/useTheme'
import gohighlevelSvg from '../../assets/logos/gohighlevel.svg?raw'
import makeSvg from '../../assets/logos/make.svg?raw'
import n8nSvg from '../../assets/logos/n8n.svg?raw'
import openaiSvg from '../../assets/logos/openai.svg?raw'
import pineconeSvg from '../../assets/logos/pinecone.svg?raw'
import vapiSvg from '../../assets/logos/vapi.svg?raw'

export interface BusinessPanelSpec {
  id: string
  moduleLabel: string
  title: string
  status: string
  position: [number, number, number]
  rotation: [number, number, number]
  parallaxSpeed: number
  floatPhase: number
  compactVisible?: boolean
}

export interface LogoPanelSpec {
  id: string
  name: string
  svgRaw: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  opacity: number
  parallaxSpeed: number
  floatPhase: number
  needsLightEmblemWellInDark?: boolean
  needsSubtleWellBorderInDark?: boolean
  compactPosition?: [number, number, number]
  compactVisible?: boolean
}

export const BUSINESS_PANELS: readonly BusinessPanelSpec[] = [
  {
    id: 'lead-captured',
    moduleLabel: 'LEAD PIPELINE',
    title: 'New Lead Captured',
    status: 'Status: Qualified',
    position: [-3.74, 0.86, -0.45],
    rotation: [0.05, 0.22, -0.015],
    parallaxSpeed: 0.72,
    floatPhase: 0.0,
    compactVisible: true,
  },
  {
    id: 'appointment-booked',
    moduleLabel: 'SCHEDULING',
    title: 'Appointment Booked',
    status: 'Status: Confirmed',
    position: [3.74, 0.86, -0.45],
    rotation: [0.05, -0.22, 0.015],
    parallaxSpeed: 0.88,
    floatPhase: 1.3,
    compactVisible: true,
  },
  {
    id: 'crm-updated',
    moduleLabel: 'CRM SYNC',
    title: 'CRM Updated',
    status: 'Status: Synced',
    position: [-3.58, -0.34, -0.1],
    rotation: [-0.03, 0.22, 0.01],
    parallaxSpeed: 1.12,
    floatPhase: 2.5,
    compactVisible: true,
  },
  {
    id: 'customer-query',
    moduleLabel: 'AI SUPPORT',
    title: 'Customer Query',
    status: 'Status: Resolved',
    position: [3.58, -0.34, -0.1],
    rotation: [-0.03, -0.22, -0.01],
    parallaxSpeed: 1.05,
    floatPhase: 3.7,
    compactVisible: false,
  },
  {
    id: 'automation-workflow',
    moduleLabel: 'ORCHESTRATOR',
    title: 'Automation Workflow',
    status: 'Status: Completed',
    position: [-3.05, -1.52, 0.15],
    rotation: [-0.05, 0.16, 0],
    parallaxSpeed: 1.3,
    floatPhase: 4.9,
    compactVisible: false,
  },
]

export const LOGO_PANELS: readonly LogoPanelSpec[] = [
  {
    id: 'n8n',
    name: 'n8n',
    svgRaw: n8nSvg,
    position: [-4.18, 2.22, -0.75],
    rotation: [0.05, 0.18, 0],
    scale: 0.88,
    opacity: 0.94,
    parallaxSpeed: 0.52,
    floatPhase: 0.4,
    compactPosition: [-1.8, -1.98, -0.25],
    compactVisible: true,
  },
  {
    id: 'openai',
    name: 'OpenAI',
    svgRaw: openaiSvg,
    position: [4.18, 2.22, -0.75],
    rotation: [0.05, -0.18, 0],
    scale: 0.88,
    opacity: 0.94,
    parallaxSpeed: 0.56,
    floatPhase: 1.7,
    compactPosition: [1.8, -1.98, -0.25],
    compactVisible: true,
  },
  {
    id: 'make',
    name: 'Make.com',
    svgRaw: makeSvg,
    position: [-3.42, 2.54, -0.82],
    rotation: [0.06, 0.12, 0],
    scale: 0.8,
    opacity: 0.88,
    parallaxSpeed: 0.42,
    floatPhase: 2.9,
    needsLightEmblemWellInDark: true,
    compactPosition: [-1.62, 2.05, -1.1],
    compactVisible: true,
  },
  {
    id: 'gohighlevel',
    name: 'GoHighLevel',
    svgRaw: gohighlevelSvg,
    position: [3.42, 2.54, -0.82],
    rotation: [0.06, -0.12, 0],
    scale: 0.82,
    opacity: 0.88,
    parallaxSpeed: 0.45,
    floatPhase: 4.1,
    compactPosition: [1.62, 2.05, -1.1],
    compactVisible: true,
  },
  {
    id: 'vapi',
    name: 'Vapi',
    svgRaw: vapiSvg,
    position: [2.52, -1.5, 0.15],
    rotation: [-0.05, -0.16, 0],
    scale: 0.78,
    opacity: 0.86,
    parallaxSpeed: 1.22,
    floatPhase: 5.2,
    needsSubtleWellBorderInDark: true,
    compactPosition: [0.0, -2.22, -0.2],
    compactVisible: false,
  },
  {
    id: 'pinecone',
    name: 'Pinecone',
    svgRaw: pineconeSvg,
    position: [3.85, -1.44, -0.9],
    rotation: [-0.04, -0.2, 0],
    scale: 0.66,
    opacity: 0.72,
    parallaxSpeed: 0.36,
    floatPhase: 3.3,
    compactVisible: false,
  },
]

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

export function createBusinessPanelTexture(
  spec: BusinessPanelSpec,
  theme: Theme,
  isActive: boolean,
): THREE.CanvasTexture {
  const width = 540
  const height = 228
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (ctx) {
    const isDark = theme === 'dark'
    const cardBg = isDark
      ? isActive
        ? 'rgba(31, 46, 62, 0.94)'
        : 'rgba(29, 43, 58, 0.90)'
      : isActive
        ? 'rgba(255, 255, 255, 0.98)'
        : 'rgba(255, 255, 255, 0.93)'
    const borderColor = isActive
      ? isDark
        ? 'rgba(242, 161, 90, 0.75)'
        : 'rgba(196, 119, 62, 0.75)'
      : isDark
        ? 'rgba(244, 243, 239, 0.16)'
        : 'rgba(27, 40, 53, 0.14)'
    const titleColor = isDark ? '#F4F3EF' : '#1B2835'
    const mutedColor = isDark ? '#B9C1CA' : '#52606D'
    const accentColor = isDark ? '#F2A15A' : '#C4773E'
    const accentTextColor = isDark ? '#F2A15A' : '#9E5526'
    const dividerColor = isDark
      ? 'rgba(244, 243, 239, 0.10)'
      : 'rgba(27, 40, 53, 0.09)'
    const pillBg = isDark
      ? 'rgba(242, 161, 90, 0.14)'
      : 'rgba(196, 119, 62, 0.12)'

    ctx.clearRect(0, 0, width, height)

    // Main translucent card body
    drawRoundedRectPath(ctx, 8, 8, width - 16, height - 16, 24)
    ctx.fillStyle = cardBg
    ctx.fill()
    ctx.lineWidth = isActive ? 2.5 : 1.75
    ctx.strokeStyle = borderColor
    ctx.stroke()

    // Header module strip
    ctx.fillStyle = accentColor
    ctx.beginPath()
    ctx.arc(38, 42, 5.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = mutedColor
    ctx.font = '600 17px Inter, system-ui, sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText(spec.moduleLabel, 54, 43)

    // Subtle right window dots
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = isDark
        ? 'rgba(244, 243, 239, 0.18)'
        : 'rgba(27, 40, 53, 0.15)'
      ctx.beginPath()
      ctx.arc(width - 42 - i * 16, 42, 3.2, 0, Math.PI * 2)
      ctx.fill()
    }

    // Hairline divider
    ctx.fillStyle = dividerColor
    ctx.fillRect(28, 68, width - 56, 1.5)

    // Primary Title
    ctx.fillStyle = titleColor
    ctx.font = '600 30px "Space Grotesk", Inter, system-ui, sans-serif'
    ctx.fillText(spec.title, 28, 114)

    // Status Pill
    ctx.font = '600 20px Inter, system-ui, sans-serif'
    const textWidth = ctx.measureText(spec.status).width
    const pillW = textWidth + 44
    const pillH = 40
    const pillX = 28
    const pillY = 148

    drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 20)
    ctx.fillStyle = pillBg
    ctx.fill()

    ctx.fillStyle = accentColor
    ctx.beginPath()
    ctx.arc(pillX + 18, pillY + pillH / 2, 4.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = accentTextColor
    ctx.fillText(spec.status, pillX + 30, pillY + pillH / 2 + 1)

    // Subtle UI activity track on bottom right
    const trackX = width - 118
    const trackY = 164
    ctx.fillStyle = dividerColor
    drawRoundedRectPath(ctx, trackX, trackY, 90, 8, 4)
    ctx.fill()
    ctx.fillStyle = accentColor
    drawRoundedRectPath(ctx, trackX, trackY, isActive ? 74 : 52, 8, 4)
    ctx.fill()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

export function createBusinessPanelGlowTexture(
  theme: Theme,
): THREE.CanvasTexture {
  const width = 540
  const height = 228
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (ctx) {
    const strokeColor = theme === 'dark' ? '#F2A15A' : '#C4773E'
    ctx.clearRect(0, 0, width, height)
    drawRoundedRectPath(ctx, 8, 8, width - 16, height - 16, 24)
    ctx.lineWidth = 4
    ctx.strokeStyle = strokeColor
    ctx.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

export function createConsoleScreenTexture(theme: Theme): THREE.CanvasTexture {
  const width = 640
  const height = 400
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (ctx) {
    const isDark = theme === 'dark'
    const bg = isDark ? '#182635' : '#FFFFFF'
    const panelBg = isDark ? '#203144' : '#F4F2ED'
    const border = isDark ? 'rgba(244,243,239,0.14)' : 'rgba(27,40,53,0.12)'
    const text = isDark ? '#F4F3EF' : '#1B2835'
    const muted = isDark ? '#B9C1CA' : '#52606D'
    const accent = isDark ? '#F2A15A' : '#C4773E'
    const accentSoft = isDark
      ? 'rgba(242, 161, 90, 0.16)'
      : 'rgba(196, 119, 62, 0.14)'

    ctx.fillStyle = bg
    drawRoundedRectPath(ctx, 4, 4, width - 8, height - 8, 22)
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = border
    ctx.stroke()

    // Header
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(34, 38, 6, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = text
    ctx.font = '600 18px "Space Grotesk", Inter, sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText('AI WORKFLOW CONSOLE', 50, 39)

    drawRoundedRectPath(ctx, width - 118, 22, 90, 32, 16)
    ctx.fillStyle = accentSoft
    ctx.fill()
    ctx.fillStyle = isDark ? '#F2A15A' : '#9E5526'
    ctx.font = '600 14px Inter, sans-serif'
    ctx.fillText('ACTIVE', width - 98, 39)

    ctx.fillStyle = border
    ctx.fillRect(24, 68, width - 48, 1.5)

    // Left Workflow Pipeline Flow
    drawRoundedRectPath(ctx, 24, 88, 286, 284, 16)
    ctx.fillStyle = panelBg
    ctx.fill()

    ctx.fillStyle = muted
    ctx.font = '600 14px Inter, sans-serif'
    ctx.fillText('ORCHESTRATION STEPS', 42, 114)

    const steps = ['Inbound Trigger', 'AI Qualification', 'Calendar Booking', 'CRM Dispatch']
    steps.forEach((step, idx) => {
      const y = 148 + idx * 54
      drawRoundedRectPath(ctx, 42, y, 250, 40, 10)
      ctx.fillStyle = isDark ? 'rgba(22, 35, 49, 0.78)' : '#FFFFFF'
      ctx.fill()
      ctx.strokeStyle = idx === 1 ? accent : border
      ctx.lineWidth = idx === 1 ? 1.5 : 1
      ctx.stroke()

      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(62, y + 20, 4.5, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = text
      ctx.font = '500 16px Inter, sans-serif'
      ctx.fillText(step, 78, y + 21)
    })

    // Right Operations Blocks
    drawRoundedRectPath(ctx, 328, 88, 288, 284, 16)
    ctx.fillStyle = panelBg
    ctx.fill()

    ctx.fillStyle = muted
    ctx.font = '600 14px Inter, sans-serif'
    ctx.fillText('SYSTEM STATUS', 348, 114)

    const rows = [
      { label: 'Lead Capture', state: 'Qualified', bar: 0.82 },
      { label: 'Appointment Sync', state: 'Confirmed', bar: 0.9 },
      { label: 'Query Routing', state: 'Resolved', bar: 0.76 },
    ]
    rows.forEach((row, idx) => {
      const y = 148 + idx * 72
      ctx.fillStyle = text
      ctx.font = '600 16px Inter, sans-serif'
      ctx.fillText(row.label, 348, y + 10)

      ctx.fillStyle = isDark ? '#F2A15A' : '#9E5526'
      ctx.font = '500 14px Inter, sans-serif'
      ctx.fillText(row.state, 514, y + 10)

      drawRoundedRectPath(ctx, 348, y + 28, 248, 10, 5)
      ctx.fillStyle = isDark ? 'rgba(244,243,239,0.10)' : 'rgba(27,40,53,0.10)'
      ctx.fill()

      drawRoundedRectPath(ctx, 348, y + 28, 248 * row.bar, 10, 5)
      ctx.fillStyle = accent
      ctx.fill()
    })
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

function resolveThemedSvg(spec: LogoPanelSpec, theme: Theme): string {
  const monoColor = theme === 'dark' ? '#F4F3EF' : '#1B2835'
  return spec.svgRaw.replace(/currentColor/g, monoColor)
}

export function createLogoPanelTexture(
  spec: LogoPanelSpec,
  theme: Theme,
): THREE.CanvasTexture {
  const width = 256
  const height = 224
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const drawPanelBase = () => {
    if (!ctx) return
    const isDark = theme === 'dark'
    const cardBg = isDark
      ? 'rgba(29, 43, 58, 0.86)'
      : 'rgba(255, 255, 255, 0.90)'
    const border = isDark
      ? 'rgba(244, 243, 239, 0.16)'
      : 'rgba(27, 40, 53, 0.13)'
    const labelColor = isDark ? '#B9C1CA' : '#52606D'

    ctx.clearRect(0, 0, width, height)
    drawRoundedRectPath(ctx, 8, 8, width - 16, height - 16, 26)
    ctx.fillStyle = cardBg
    ctx.fill()
    ctx.lineWidth = 1.75
    ctx.strokeStyle = border
    ctx.stroke()

    if (isDark && spec.needsLightEmblemWellInDark) {
      drawRoundedRectPath(ctx, 64, 30, 128, 108, 22)
      ctx.fillStyle = 'rgba(244, 243, 239, 0.94)'
      ctx.fill()
    } else if (isDark && spec.needsSubtleWellBorderInDark) {
      drawRoundedRectPath(ctx, 72, 34, 112, 100, 22)
      ctx.strokeStyle = 'rgba(244, 243, 239, 0.2)'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }

    ctx.fillStyle = labelColor
    ctx.font = '600 22px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(spec.name, width / 2, height - 42)
    ctx.textAlign = 'left'
  }

  drawPanelBase()
  texture.needsUpdate = true

  if (typeof window !== 'undefined' && ctx) {
    const svgString = resolveThemedSvg(spec, theme)
    const img = new Image()
    img.onload = () => {
      drawPanelBase()
      const slotW = 104
      const slotH = 82
      const natW = img.naturalWidth || 100
      const natH = img.naturalHeight || 100
      const fitScale = Math.min(slotW / natW, slotH / natH)
      const drawW = natW * fitScale
      const drawH = natH * fitScale
      const drawX = (width - drawW) / 2
      const drawY = 36 + (slotH - drawH) / 2
      ctx.drawImage(img, drawX, drawY, drawW, drawH)
      texture.needsUpdate = true
    }
    img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`
  }

  return texture
}
