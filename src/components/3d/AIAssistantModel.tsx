import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { Theme } from '../../hooks/useTheme'
import { createConsoleScreenTexture } from './automationTextures'

interface AIAssistantModelProps {
  theme: Theme
  reducedMotion: boolean
  pointerRef: React.RefObject<{ x: number; y: number }>
}

export function AIAssistantModel({
  theme,
  reducedMotion,
  pointerRef,
}: AIAssistantModelProps) {
  const isDark = theme === 'dark'
  const headGroupRef = useRef<THREE.Group>(null)
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const haloRingRef = useRef<THREE.Mesh>(null)
  const screenGroupRef = useRef<THREE.Group>(null)

  const consoleTexture = useMemo(
    () => createConsoleScreenTexture(theme),
    [theme],
  )

  useEffect(() => {
    return () => {
      consoleTexture.dispose()
    }
  }, [consoleTexture])

  // Palette-adapted architectural ceramic & brushed alloy finishes
  const shellColor = isDark ? '#253547' : '#FFFFFF'
  const trimColor = isDark ? '#384D63' : '#CBD5E1'
  const visorColor = isDark ? '#0D1520' : '#182330'
  const deskColor = isDark ? '#1D2B3A' : '#E5E7EB'
  const accentColor = isDark ? '#F2A15A' : '#C4773E'
  const secondaryAccent = isDark ? '#CC7540' : '#A85D2D'

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = reducedMotion ? 0 : state.clock.getElapsedTime()

    // Calm attentive head orientation following pointer slightly
    if (headGroupRef.current) {
      const targetYaw = reducedMotion
        ? -0.14
        : -0.14 + pointerRef.current.x * 0.18 + Math.sin(elapsed * 0.55) * 0.05
      const targetPitch = reducedMotion
        ? 0.05
        : 0.05 - pointerRef.current.y * 0.1 + Math.cos(elapsed * 0.7) * 0.025
      const lerpAlpha = 1 - Math.exp(-dt * 4)

      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        targetYaw,
        lerpAlpha,
      )
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        targetPitch,
        lerpAlpha,
      )
    }

    // Gentle natural blink cycle every ~4.6 seconds
    if (leftEyeRef.current && rightEyeRef.current) {
      if (reducedMotion) {
        leftEyeRef.current.scale.y = 1
        rightEyeRef.current.scale.y = 1
      } else {
        const cycle = elapsed % 4.6
        const blinkAmount =
          cycle > 4.35 ? Math.abs(Math.cos(((cycle - 4.35) / 0.25) * Math.PI)) : 1
        const clampedScale = Math.max(0.12, blinkAmount)
        leftEyeRef.current.scale.y = clampedScale
        rightEyeRef.current.scale.y = clampedScale
      }
    }

    // Smooth non-distracting orchestration gestures over the console
    if (leftArmRef.current && rightArmRef.current) {
      if (!reducedMotion) {
        leftArmRef.current.position.y = -0.05 + Math.sin(elapsed * 1.1) * 0.035
        leftArmRef.current.rotation.x = -0.35 + Math.sin(elapsed * 0.9) * 0.06
        rightArmRef.current.position.y = -0.04 + Math.cos(elapsed * 1.05) * 0.035
        rightArmRef.current.rotation.x = -0.4 + Math.cos(elapsed * 0.95) * 0.07
      }
    }

    if (haloRingRef.current && !reducedMotion) {
      haloRingRef.current.rotation.z += dt * 0.18
    }

    if (screenGroupRef.current && !reducedMotion) {
      screenGroupRef.current.position.y = 0.08 + Math.sin(elapsed * 0.85) * 0.025
    }
  })

  return (
    <group position={[0, -0.35, 0]} rotation={[0.14, -0.26, 0]}>
      {/* Hovering Architectural Pedestal Base */}
      <group position={[0, -1.06, -0.18]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.92, 0.018, 12, 64]} />
          <meshStandardMaterial
            color={trimColor}
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        <mesh ref={haloRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <torusGeometry args={[0.74, 0.01, 10, 64]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[0.68, 0.8, 0.06, 36]} />
          <meshStandardMaterial
            color={deskColor}
            metalness={0.55}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Sophisticated Sculptural AI Assistant Bust */}
      <group position={[0, -0.12, -0.32]}>
        {/* Tapered Torso & Shoulder Mantle */}
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.42, 0.3, 0.68, 32]} />
          <meshStandardMaterial
            color={shellColor}
            metalness={0.28}
            roughness={0.32}
          />
        </mesh>

        {/* Shoulder Collar & Warm Telemetry Accent Strip */}
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.48, 0.42, 0.14, 32]} />
          <meshStandardMaterial
            color={trimColor}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>

        <mesh position={[0, -0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.014, 10, 48]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.65}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>

        {/* Subtle Chest Core Emblem */}
        <mesh position={[0, -0.34, 0.38]}>
          <cylinderGeometry args={[0.075, 0.075, 0.025, 24]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.45}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>

        {/* Neck Articulation */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.13, 0.16, 0.22, 24]} />
          <meshStandardMaterial
            color={trimColor}
            metalness={0.65}
            roughness={0.28}
          />
        </mesh>

        {/* Sculpted Head & Obsidian Visor Assembly */}
        <group ref={headGroupRef} position={[0, 0.44, 0.02]}>
          {/* Outer Ceramic Cranium */}
          <mesh scale={[0.94, 1.0, 0.98]}>
            <sphereGeometry args={[0.36, 32, 28]} />
            <meshStandardMaterial
              color={shellColor}
              metalness={0.25}
              roughness={0.28}
            />
          </mesh>

          {/* Subtle Ear / Audio Sensor Caps */}
          <mesh position={[-0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.085, 0.085, 0.05, 20]} />
            <meshStandardMaterial
              color={trimColor}
              metalness={0.65}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.085, 0.085, 0.05, 20]} />
            <meshStandardMaterial
              color={trimColor}
              metalness={0.65}
              roughness={0.3}
            />
          </mesh>

          {/* Curved Glass Visor Faceplate */}
          <mesh position={[0, 0.01, 0.14]} scale={[0.96, 0.72, 0.78]}>
            <sphereGeometry args={[0.3, 28, 24]} />
            <meshStandardMaterial
              color={visorColor}
              metalness={0.42}
              roughness={0.14}
            />
          </mesh>

          {/* Friendly Minimal Warm Amber Eyes */}
          <mesh ref={leftEyeRef} position={[-0.095, 0.03, 0.365]}>
            <capsuleGeometry args={[0.024, 0.026, 6, 12]} />
            <meshBasicMaterial color={accentColor} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.095, 0.03, 0.365]}>
            <capsuleGeometry args={[0.024, 0.026, 6, 12]} />
            <meshBasicMaterial color={accentColor} />
          </mesh>
        </group>

        {/* Left Detached Articulated Arm & Hand */}
        <group ref={leftArmRef} position={[-0.64, -0.05, 0.14]} rotation={[-0.35, 0.18, 0.2]}>
          <mesh position={[0, -0.14, 0]}>
            <capsuleGeometry args={[0.075, 0.24, 8, 16]} />
            <meshStandardMaterial
              color={shellColor}
              metalness={0.3}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.04, -0.36, 0.16]} rotation={[0.75, 0, -0.18]}>
            <capsuleGeometry args={[0.062, 0.22, 8, 16]} />
            <meshStandardMaterial
              color={trimColor}
              metalness={0.5}
              roughness={0.28}
            />
          </mesh>
          <RoundedBox
            args={[0.13, 0.045, 0.16]}
            position={[0.08, -0.48, 0.32]}
            rotation={[0.3, 0, 0]}
            radius={0.018}
            smoothness={3}
          >
            <meshStandardMaterial
              color={shellColor}
              emissive={accentColor}
              emissiveIntensity={0.14}
              metalness={0.35}
              roughness={0.26}
            />
          </RoundedBox>
        </group>

        {/* Right Detached Articulated Arm & Hand */}
        <group ref={rightArmRef} position={[0.64, -0.04, 0.14]} rotation={[-0.4, -0.18, -0.2]}>
          <mesh position={[0, -0.14, 0]}>
            <capsuleGeometry args={[0.075, 0.24, 8, 16]} />
            <meshStandardMaterial
              color={shellColor}
              metalness={0.3}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[-0.04, -0.36, 0.16]} rotation={[0.75, 0, 0.18]}>
            <capsuleGeometry args={[0.062, 0.22, 8, 16]} />
            <meshStandardMaterial
              color={trimColor}
              metalness={0.5}
              roughness={0.28}
            />
          </mesh>
          <RoundedBox
            args={[0.13, 0.045, 0.16]}
            position={[-0.08, -0.48, 0.32]}
            rotation={[0.3, 0, 0]}
            radius={0.018}
            smoothness={3}
          >
            <meshStandardMaterial
              color={shellColor}
              emissive={accentColor}
              emissiveIntensity={0.14}
              metalness={0.35}
              roughness={0.26}
            />
          </RoundedBox>
        </group>
      </group>

      {/* Floating Business Workstation & Holographic Console */}
      <group position={[0, -0.78, 0.68]} rotation={[-0.14, 0, 0]}>
        {/* Main Floating Desk Deck */}
        <RoundedBox args={[1.95, 0.06, 0.92]} radius={0.025} smoothness={3}>
          <meshStandardMaterial
            color={deskColor}
            metalness={0.45}
            roughness={0.25}
            transparent
            opacity={0.94}
          />
        </RoundedBox>

        {/* Warm Amber Edge Trim on Console */}
        <mesh position={[0, 0.032, 0.43]}>
          <boxGeometry args={[1.4, 0.008, 0.018]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.85} />
        </mesh>

        {/* Tactile Input Pad Details on Desk */}
        <RoundedBox args={[0.64, 0.016, 0.34]} position={[-0.36, 0.036, 0.12]} radius={0.006} smoothness={2}>
          <meshStandardMaterial
            color={trimColor}
            metalness={0.4}
            roughness={0.35}
          />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.016, 0.34]} position={[0.42, 0.036, 0.12]} radius={0.006} smoothness={2}>
          <meshStandardMaterial
            color={secondaryAccent}
            emissive={accentColor}
            emissiveIntensity={0.25}
            metalness={0.35}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Tilted Holographic Operations Console Screen */}
        <group ref={screenGroupRef} position={[0, 0.08, -0.18]} rotation={[-0.42, 0, 0]}>
          <mesh position={[0, 0.42, 0]}>
            <planeGeometry args={[1.64, 1.02]} />
            <meshBasicMaterial
              map={consoleTexture}
              transparent
              opacity={0.96}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>
    </group>
  )
}
