import React from 'react';
import CubeFace from './CubeFace';

function HollowCube({ gridSize, openFaces, onFaceClick, selectedFace }) {
  const cubeSize = 2;
  const halfSize = cubeSize / 2;
  
  const faceConfigs = [
    {
      name: 'front',
      position: [0, 0, halfSize],
      rotation: [0, 0, 0],
      color: '#e74c3c',
      hingeOptions: ['left', 'right', 'top', 'bottom']
    },
    {
      name: 'back',
      position: [0, 0, -halfSize],
      rotation: [0, Math.PI, 0],
      color: '#e67e22',
      hingeOptions: ['left', 'right', 'top', 'bottom']
    },
    {
      name: 'left',
      position: [-halfSize, 0, 0],
      rotation: [0, -Math.PI / 2, 0],
      color: '#2ecc71',
      hingeOptions: ['front', 'back', 'top', 'bottom']
    },
    {
      name: 'right',
      position: [halfSize, 0, 0],
      rotation: [0, Math.PI / 2, 0],
      color: '#3498db',
      hingeOptions: ['front', 'back', 'top', 'bottom']
    },
    {
      name: 'top',
      position: [0, halfSize, 0],
      rotation: [-Math.PI / 2, 0, 0],
      color: '#f1c40f',
      hingeOptions: ['front', 'back', 'left', 'right']
    },
    {
      name: 'bottom',
      position: [0, -halfSize, 0],
      rotation: [Math.PI / 2, 0, 0],
      color: '#9b59b6',
      hingeOptions: ['front', 'back', 'left', 'right']
    }
  ];

  return (
    <group>
      {faceConfigs.map((config) => (
        <CubeFace
          key={config. name}
          name={config.name}
          position={config.position}
          rotation={config.rotation}
          color={config.color}
          gridSize={gridSize}
          cubeSize={cubeSize}
          isOpen={openFaces[config.name]. isOpen}
          hinge={openFaces[config. name].hinge}
          hingeOptions={config. hingeOptions}
          onClick={() => onFaceClick(config.name)}
          isSelected={selectedFace === config.name}
        />
      ))}
      
      {/* Wireframe edges for the cube outline */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize)]} />
        <lineBasicMaterial color="#ffffff" opacity={0.3} transparent />
      </lineSegments>
    </group>
  );
}

// Need to import THREE for the edges geometry
import * as THREE from 'three';

export default HollowCube;