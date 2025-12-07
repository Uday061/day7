import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import HollowCube from './HollowCube';

function Scene({ gridSize, openFaces, onFaceClick, selectedFace }) {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[5, 5, 5]} fov={50} />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[10, -10, 5]} intensity={0.3} color="#ff6b6b" />
      
      <Suspense fallback={null}>
        <HollowCube
          gridSize={gridSize}
          openFaces={openFaces}
          onFaceClick={onFaceClick}
          selectedFace={selectedFace}
        />
      </Suspense>
      
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.8}
        minDistance={3}
        maxDistance={15}
      />
      
      <gridHelper args={[20, 20, '#333', '#222']} position={[0, -3, 0]} />
      <Environment preset="city" />
    </Canvas>
  );
}

export default Scene;