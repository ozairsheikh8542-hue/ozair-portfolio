import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Theme } from '../../hooks/useTheme'
import { AIAssistantModel } from './AIAssistantModel'
import {
  BUSINESS_PANELS,
  LOGO_PANELS,
  createBusinessPanelGlowTexture,
  createBusinessPanelTexture,
  createLogoPanelTexture,
} from './automationTextures'

export interface AIAutomationSceneProps {
  theme?: Theme
  isCompact?: boolean
  reducedMotion?: boolean
  scrollProgressRef?: React.RefObject<number>
  className?: string
}

interface ErrorBoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl')
    return Boolean(gl)
  } catch {
    return false
  }
}

interface AutomationStageProps {
  theme: Theme
  isCompact: boolean
  reducedMotion: boolean
  pointerRef: React.RefObject<{ x: number; y: number }>
  scrollProgressRef: React.RefObject<number>
}

function AutomationStage({
  theme,
  isCompact,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: AutomationStageProps) {
  const stageGroupRef = useRef<THREE.Group>(null)
  const assistantRigRef = useRef<THREE.Group>(null)
  const businessPanelRefs = useRef<(THREE.Group | null)[]>([])
  const activeGlowRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const logoPanelRefs = useRef<(THREE.Group | null)[]>([])
  const smoothedScrollRef = useRef(0)

  const visibleBusinessPanels = useMemo(
    () =>
      isCompact
        ? BUSINESS_PANELS.filter((panel) => panel.compactVisible)
        : BUSINESS_PANELS,
    [isCompact],
  )

  const visibleLogoPanels = useMemo(
    () =>
      isCompact
        ? LOGO_PANELS.filter((panel) => panel.compactVisible)
        : LOGO_PANELS,
    [isCompact],
  )

  const businessTextures = useMemo(
    () =>
      visibleBusinessPanels.map((panel) =>
        createBusinessPanelTexture(panel, theme, false),
      ),
    [visibleBusinessPanels, theme],
  )

  const glowTexture = useMemo(
    () => createBusinessPanelGlowTexture(theme),
    [theme],
  )

  const logoTextures = useMemo(
    () => visibleLogoPanels.map((panel) => createLogoPanelTexture(panel, theme)),
    [visibleLogoPanels, theme],
  )

  useEffect(() => {
    return () => {
      businessTextures.forEach((tex) => tex.dispose())
    }
  }, [businessTextures])

  useEffect(() => {
    return () => {
      glowTexture.dispose()
    }
  }, [glowTexture])

  useEffect(() => {
    return () => {
      logoTextures.forEach((tex) => tex.dispose())
    }
  }, [logoTextures])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = reducedMotion ? 0 : state.clock.getElapsedTime()
    const lerpAlpha = 1 - Math.exp(-dt * 4.5)

    // Smooth scroll progress read from Motion ref without React re-renders
    const targetScroll = reducedMotion ? 0 : scrollProgressRef.current
    smoothedScrollRef.current = THREE.MathUtils.lerp(
      smoothedScrollRef.current,
      targetScroll,
      lerpAlpha,
    )
    const scrollProgress = smoothedScrollRef.current

    // Gentle cursor & scroll parallax on the overall isometric environment
    if (stageGroupRef.current) {
      const targetRotY = reducedMotion
        ? 0
        : pointerRef.current.x * 0.08 + scrollProgress * 0.14
      const targetRotX = reducedMotion
        ? 0
        : -pointerRef.current.y * 0.045 + scrollProgress * 0.08

      stageGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        stageGroupRef.current.rotation.y,
        targetRotY,
        lerpAlpha,
      )
      stageGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        stageGroupRef.current.rotation.x,
        targetRotX,
        lerpAlpha,
      )
    }

    // Assistant & floating workstation scroll transition
    if (assistantRigRef.current) {
      const baseY = isCompact ? -1.48 : -1.34
      const idleFloatY = reducedMotion ? 0 : Math.sin(elapsed * 0.7) * 0.035
      assistantRigRef.current.position.y =
        baseY + idleFloatY + scrollProgress * 0.42
      assistantRigRef.current.position.z =
        (isCompact ? -0.45 : -0.15) - scrollProgress * 0.65
    }

    // Active business panel cycling cleanly every ~3.8s
    const activePanelIdx = reducedMotion
      ? 0
      : Math.floor(elapsed / 3.8) % visibleBusinessPanels.length

    for (let i = 0; i < visibleBusinessPanels.length; i += 1) {
      const spec = visibleBusinessPanels[i]
      const group = businessPanelRefs.current[i]
      if (group) {
        const baseX = isCompact ? spec.position[0] * 0.48 : spec.position[0]
        const baseY = isCompact
          ? spec.position[1] * 0.85 - 0.15
          : spec.position[1]
        const baseZ = isCompact ? spec.position[2] - 0.5 : spec.position[2]

        const floatY = reducedMotion
          ? 0
          : Math.sin(elapsed * 0.72 + spec.floatPhase) * 0.055
        const scrollShiftY = scrollProgress * spec.parallaxSpeed * 1.15
        const scrollShiftX =
          Math.sign(baseX || 1) * scrollProgress * spec.parallaxSpeed * 0.24

        group.position.set(
          baseX + scrollShiftX,
          baseY + floatY + scrollShiftY,
          baseZ - scrollProgress * 0.3,
        )
      }

      const glowMat = activeGlowRefs.current[i]
      if (glowMat) {
        const targetOpacity = i === activePanelIdx ? 0.55 : 0.0
        glowMat.opacity = THREE.MathUtils.lerp(
          glowMat.opacity,
          targetOpacity,
          lerpAlpha * 0.85,
        )
      }
    }

    // Slow depth-aware movement on translucent technology logo panels
    for (let i = 0; i < visibleLogoPanels.length; i += 1) {
      const spec = visibleLogoPanels[i]
      const group = logoPanelRefs.current[i]
      if (group) {
        const basePos =
          isCompact && spec.compactPosition
            ? spec.compactPosition
            : spec.position
        const floatY = reducedMotion
          ? 0
          : Math.sin(elapsed * 0.55 + spec.floatPhase) * 0.048
        const floatX = reducedMotion
          ? 0
          : Math.cos(elapsed * 0.42 + spec.floatPhase) * 0.03
        const scrollShiftY = scrollProgress * spec.parallaxSpeed * 0.95

        group.position.set(
          basePos[0] + floatX,
          basePos[1] + floatY + scrollShiftY,
          basePos[2] - scrollProgress * 0.25,
        )
      }
    }
  })

  return (
    <group ref={stageGroupRef}>
      {/* Central Sculptural AI Assistant & Floating Workstation */}
      <group
        ref={assistantRigRef}
        position={[0, isCompact ? -1.48 : -1.34, isCompact ? -0.45 : -0.15]}
        scale={isCompact ? 0.65 : 0.82}
      >
        <AIAssistantModel
          theme={theme}
          reducedMotion={reducedMotion}
          pointerRef={pointerRef}
        />
      </group>

      {/* Subtle Floating Business Interface Panels */}
      {visibleBusinessPanels.map((spec, index) => (
        <group
          key={spec.id}
          ref={(el) => {
            businessPanelRefs.current[index] = el
          }}
          position={spec.position}
          rotation={spec.rotation}
          scale={isCompact ? 0.62 : 0.9}
        >
          {/* Miniature Business Software UI Plane */}
          <mesh>
            <planeGeometry args={[2.08, 0.88]} />
            <meshBasicMaterial
              map={businessTextures[index]}
              transparent
              opacity={0.96}
              depthWrite={false}
            />
          </mesh>

          {/* Soft Rounded Active Accent Rim */}
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[2.08, 0.88]} />
            <meshBasicMaterial
              ref={(el) => {
                activeGlowRefs.current[index] = el
              }}
              map={glowTexture}
              transparent
              opacity={index === 0 ? 0.72 : 0}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      {/* Translucent Floating Technology Logo Panels */}
      {visibleLogoPanels.map((spec, index) => {
        const initialPos =
          isCompact && spec.compactPosition
            ? spec.compactPosition
            : spec.position
        const panelScale = (isCompact ? 0.72 : 1) * spec.scale

        return (
          <group
            key={spec.id}
            ref={(el) => {
              logoPanelRefs.current[index] = el
            }}
            position={initialPos}
            rotation={spec.rotation}
            scale={panelScale}
          >
            <mesh>
              <planeGeometry args={[1.08, 0.94]} />
              <meshBasicMaterial
                map={logoTextures[index]}
                transparent
                opacity={spec.opacity}
                depthWrite={false}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export function AIAutomationFallback({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 62%, var(--ambient-warm) 0%, var(--ambient-deep) 44%, transparent 74%)',
        }}
      />
      <svg
        viewBox="0 0 800 500"
        className="h-full w-full max-w-5xl opacity-45"
        fill="none"
      >
        {/* Subtle isometric workstation silhouette & miniature floating cards */}
        <rect
          x="76"
          y="108"
          width="172"
          height="74"
          rx="12"
          fill="var(--bg-card)"
          stroke="var(--border-subtle)"
          strokeWidth="1.25"
        />
        <circle cx="98" cy="130" r="4" fill="var(--accent-primary)" />
        <rect x="112" y="126" width="90" height="8" rx="4" fill="var(--border-strong)" />
        <rect x="96" y="150" width="110" height="14" rx="7" fill="var(--ambient-warm)" />

        <rect
          x="552"
          y="112"
          width="172"
          height="74"
          rx="12"
          fill="var(--bg-card)"
          stroke="var(--border-subtle)"
          strokeWidth="1.25"
        />
        <circle cx="574" cy="134" r="4" fill="var(--accent-primary)" />
        <rect x="588" y="130" width="96" height="8" rx="4" fill="var(--border-strong)" />
        <rect x="572" y="154" width="104" height="14" rx="7" fill="var(--ambient-warm)" />

        {/* Isometric desk & AI concierge outline */}
        <ellipse
          cx="400"
          cy="416"
          rx="145"
          ry="26"
          stroke="var(--accent-primary)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M350 388 C350 340, 450 340, 450 388 Z"
          fill="var(--bg-card)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <circle
          cx="400"
          cy="318"
          r="28"
          fill="var(--bg-card)"
          stroke="var(--accent-primary)"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  )
}

export function AIAutomationScene({
  theme = 'dark',
  isCompact = false,
  reducedMotion = false,
  scrollProgressRef,
  className = '',
}: AIAutomationSceneProps) {
  const [webGLSupported, setWebGLSupported] = useState<boolean>(() =>
    detectWebGLSupport(),
  )
  const [contextLost, setContextLost] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const fallbackScrollRef = useRef(0)
  const effectiveScrollRef = scrollProgressRef ?? fallbackScrollRef

  const isDark = theme === 'dark'
  const fogColor = isDark ? '#162331' : '#F2F0EB'

  useEffect(() => {
    if (reducedMotion) {
      pointerRef.current = { x: 0, y: 0 }
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
      const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1

      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1)
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [reducedMotion])

  const fallbackVisual = <AIAutomationFallback />

  if (!webGLSupported || contextLost) {
    return (
      <div
        ref={containerRef}
        className={`relative h-full w-full ${className}`}
        aria-hidden="true"
      >
        {fallbackVisual}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full touch-pan-y ${className}`}
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={fallbackVisual}>
        <Canvas
          dpr={isCompact ? [1, 1.5] : [1, 2]}
          camera={{
            position: [0.18, 0.34, isCompact ? 10.2 : 9.15],
            fov: 38,
            near: 0.1,
            far: 34,
          }}
          frameloop={reducedMotion ? 'demand' : 'always'}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault()
                setContextLost(true)
              },
              false,
            )
            gl.domElement.addEventListener(
              'webglcontextrestored',
              () => {
                setContextLost(false)
              },
              false,
            )
          }}
          onError={() => setWebGLSupported(false)}
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <fog attach="fog" args={[fogColor, 8.2, 17.5]} />
          <ambientLight
            intensity={isDark ? 0.62 : 1.05}
            color={isDark ? '#D5DCE4' : '#FFFFFF'}
          />
          <directionalLight
            position={[4.5, 6.2, 5]}
            intensity={isDark ? 1.15 : 1.35}
            color={isDark ? '#F4F3EF' : '#FFFFFF'}
          />
          <pointLight
            position={[0.4, 0.8, 2.2]}
            intensity={isDark ? 5.5 : 3.2}
            distance={8.5}
            color={isDark ? '#F2A15A' : '#C4773E'}
          />
          <pointLight
            position={[-3.4, 2.0, -1.5]}
            intensity={isDark ? 3.5 : 2.2}
            distance={10}
            color={isDark ? '#CC7540' : '#A85D2D'}
          />

          <AutomationStage
            theme={theme}
            isCompact={isCompact}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollProgressRef={effectiveScrollRef}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}

export default AIAutomationScene
