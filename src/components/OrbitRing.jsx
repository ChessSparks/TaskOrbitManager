export default function OrbitRing({ radius, tilt = 0, urgent = false }) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <ringGeometry args={[radius - 0.012, radius + 0.012, 128]} />
      <meshBasicMaterial
        color={urgent ? '#ff5d5d' : '#8fb4ff'}
        transparent
        opacity={urgent ? 0.28 : 0.14}
        side={2}
      />
    </mesh>
  )
}
