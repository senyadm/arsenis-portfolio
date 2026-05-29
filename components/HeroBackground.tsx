'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 1800
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.5
      arr[i * 3] = (Math.random() - 0.5) * r * 2
      arr[i * 3 + 1] = (Math.random() - 0.5) * r * 2
      arr[i * 3 + 2] = (Math.random() - 0.5) * r * 2
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.04
      ref.current.rotation.y = clock.getElapsedTime() * 0.06
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#3B82F6"
        size={0.012}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  )
}

function RotatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.08
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.12
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial
        color="#3B82F6"
        wireframe
        transparent
        opacity={0.07}
      />
    </mesh>
  )
}

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 55 }}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        dpr={[1, 1.5]}
      >
        <ParticleField />
        <RotatingSphere />
      </Canvas>
    </div>
  )
}
