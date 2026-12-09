// "use client";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { Suspense } from "react";
// import * as THREE from "three";

// function DiamondModel() {
//   return (
//     <mesh rotation={[0, 0, 0]}>
//       <octahedronGeometry args={[1, 2]} />
//       <meshPhysicalMaterial
//         color="#ffffff"
//         metalness={0.1}
//         roughness={0}
//         transmission={1} // makes it glass-like
//         thickness={1}
//         ior={2.4} // diamond Index of Refraction!
//         reflectivity={1}
//         clearcoat={1}
//         clearcoatRoughness={0}
//       />
//     </mesh>
//   );
// }

// export default function Diamond() {
//   return (
//     <div className="w-full h-[400px]">
//       <Canvas
//         camera={{ position: [3, 3, 3], fov: 45 }}
//         gl={{ antialias: true }}
//       >
//         <Suspense fallback={null}>
//           {/* Auto-rotate camera */}
//           <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} />

//           {/* Lighting */}
//           <ambientLight intensity={0.6} />
//           <pointLight position={[5, 5, 5]} intensity={1} />
//           <pointLight position={[-5, -5, -5]} intensity={0.8} />

//           <DiamondModel />
//         </Suspense>
//       </Canvas>
//     </div>
//   );
// }
