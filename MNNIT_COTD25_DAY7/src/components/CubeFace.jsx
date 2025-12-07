import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CubeFace({ 
  name, 
  position, 
  rotation, 
  color, 
  gridSize, 
  cubeSize, 
  isOpen, 
  hinge, 
  onClick, 
  isSelected 
}) {
  const groupRef = useRef();
  const pivotRef = useRef();
  const currentAngle = useRef(0);
  
  const cellSize = cubeSize / gridSize;
  const halfSize = cubeSize / 2;
  const thickness = 0.02;

  // Calculate pivot offset and rotation based on hinge
  // The key fix: offset the face geometry so the hinge edge is at origin
  const { pivotOffset, rotationAxis, openAngle } = useMemo(() => {
    let offset = [0, 0, 0];
    let rotAxis = 'x';
    let angle = Math.PI / 2;

    // For front/back faces (facing Z axis)
    if (name === 'front' || name === 'back') {
      switch (hinge) {
        case 'left':
          offset = [halfSize, 0, 0]; // Move face so left edge is at pivot
          rotAxis = 'y';
          angle = name === 'front' ? -Math.PI / 2 : Math.PI / 2;
          break;
        case 'right':
          offset = [-halfSize, 0, 0]; // Move face so right edge is at pivot
          rotAxis = 'y';
          angle = name === 'front' ? Math.PI / 2 : -Math.PI / 2;
          break;
        case 'top':
          offset = [0, -halfSize, 0]; // Move face so top edge is at pivot
          rotAxis = 'x';
          angle = name === 'front' ?  Math.PI / 2 : -Math.PI / 2;
          break;
        case 'bottom':
          offset = [0, halfSize, 0]; // Move face so bottom edge is at pivot
          rotAxis = 'x';
          angle = name === 'front' ?  -Math.PI / 2 : Math.PI / 2;
          break;
        default:
          break;
      }
    }
    
    // For left/right faces (facing X axis)
    if (name === 'left' || name === 'right') {
      switch (hinge) {
        case 'front':
          offset = [0, 0, -halfSize]; // Move face so front edge is at pivot
          rotAxis = 'y';
          angle = name === 'left' ? Math.PI / 2 : -Math.PI / 2;
          break;
        case 'back':
          offset = [0, 0, halfSize]; // Move face so back edge is at pivot
          rotAxis = 'y';
          angle = name === 'left' ? -Math.PI / 2 : Math.PI / 2;
          break;
        case 'top':
          offset = [0, -halfSize, 0]; // Move face so top edge is at pivot
          rotAxis = 'z';
          angle = name === 'left' ? -Math.PI / 2 : Math.PI / 2;
          break;
        case 'bottom':
          offset = [0, halfSize, 0]; // Move face so bottom edge is at pivot
          rotAxis = 'z';
          angle = name === 'left' ? Math.PI / 2 : -Math.PI / 2;
          break;
        default:
          break;
      }
    }
    
    // For top/bottom faces (facing Y axis)
    if (name === 'top' || name === 'bottom') {
      switch (hinge) {
        case 'front':
          offset = [0, 0, -halfSize]; // Move face so front edge is at pivot
          rotAxis = 'x';
          angle = name === 'top' ? Math.PI / 2 : -Math.PI / 2;
          break;
        case 'back':
          offset = [0, 0, halfSize]; // Move face so back edge is at pivot
          rotAxis = 'x';
          angle = name === 'top' ?  -Math.PI / 2 : Math.PI / 2;
          break;
        case 'left':
          offset = [halfSize, 0, 0]; // Move face so left edge is at pivot
          rotAxis = 'z';
          angle = name === 'top' ? -Math.PI / 2 : Math.PI / 2;
          break;
        case 'right':
          offset = [-halfSize, 0, 0]; // Move face so right edge is at pivot
          rotAxis = 'z';
          angle = name === 'top' ? Math.PI / 2 : -Math.PI / 2;
          break;
        default:
          break;
      }
    }

    return { pivotOffset: offset, rotationAxis: rotAxis, openAngle: angle };
  }, [name, hinge, halfSize]);

  const targetAngle = isOpen ? openAngle : 0;

  useFrame((state, delta) => {
    if (pivotRef.current) {
      // Smooth animation
      currentAngle.current = THREE.MathUtils.lerp(
        currentAngle.current,
        targetAngle,
        delta * 4
      );

      // Reset and apply rotation based on axis
      pivotRef.current.rotation.set(0, 0, 0);
      if (rotationAxis === 'x') {
        pivotRef.current.rotation.x = currentAngle.current;
      } else if (rotationAxis === 'y') {
        pivotRef.current.rotation.y = currentAngle.current;
      } else if (rotationAxis === 'z') {
        pivotRef.current.rotation.z = currentAngle.current;
      }
    }
  });

  // Create grid cells
  const cells = useMemo(() => {
    const cellsArray = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -halfSize + cellSize / 2 + i * cellSize;
        const y = -halfSize + cellSize / 2 + j * cellSize;
        cellsArray.push({ x, y, key: `${i}-${j}` });
      }
    }
    return cellsArray;
  }, [gridSize, cellSize, halfSize]);

  // Create grid lines
  const gridLines = useMemo(() => {
    const lines = [];
    
    // Vertical lines
    for (let i = 0; i <= gridSize; i++) {
      const x = -halfSize + i * cellSize;
      lines.push({
        points: [
          new THREE.Vector3(x, -halfSize, thickness / 2 + 0.001),
          new THREE.Vector3(x, halfSize, thickness / 2 + 0.001)
        ],
        key: `v-${i}`
      });
    }
    
    // Horizontal lines
    for (let j = 0; j <= gridSize; j++) {
      const y = -halfSize + j * cellSize;
      lines.push({
        points: [
          new THREE.Vector3(-halfSize, y, thickness / 2 + 0.001),
          new THREE.Vector3(halfSize, y, thickness / 2 + 0.001)
        ],
        key: `h-${j}`
      });
    }
    
    return lines;
  }, [gridSize, cellSize, halfSize, thickness]);

  // Calculate the pivot world position (where the hinge edge is)
  const pivotWorldPosition = useMemo(() => {
    // This is the edge position in the face's local transformed space
    if (name === 'front' || name === 'back') {
      switch (hinge) {
        case 'left': return [-halfSize, 0, 0];
        case 'right': return [halfSize, 0, 0];
        case 'top': return [0, halfSize, 0];
        case 'bottom': return [0, -halfSize, 0];
        default: return [0, 0, 0];
      }
    }
    if (name === 'left' || name === 'right') {
      switch (hinge) {
        case 'front': return [0, 0, halfSize];
        case 'back': return [0, 0, -halfSize];
        case 'top': return [0, halfSize, 0];
        case 'bottom': return [0, -halfSize, 0];
        default: return [0, 0, 0];
      }
    }
    if (name === 'top' || name === 'bottom') {
      switch (hinge) {
        case 'front': return [0, 0, halfSize];
        case 'back': return [0, 0, -halfSize];
        case 'left': return [-halfSize, 0, 0];
        case 'right': return [halfSize, 0, 0];
        default: return [0, 0, 0];
      }
    }
    return [0, 0, 0];
  }, [name, hinge, halfSize]);

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Pivot group positioned at the hinge edge */}
      <group position={pivotWorldPosition}>
        {/* Rotating group */}
        <group ref={pivotRef}>
          {/* Face content offset so hinge edge aligns with pivot */}
          <group position={pivotOffset}>
            {/* Face background */}
            <mesh onClick={onClick} castShadow receiveShadow>
              <boxGeometry args={[cubeSize - 0.01, cubeSize - 0.01, thickness]} />
              <meshStandardMaterial 
                color={color} 
                transparent 
                opacity={isSelected ? 0.95 : 0.85}
                metalness={0.3}
                roughness={0.4}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Grid cells with slight elevation */}
            {cells.map((cell) => (
              <mesh key={cell.key} position={[cell.x, cell.y, thickness / 2 + 0.002]}>
                <planeGeometry args={[cellSize - 0.02, cellSize - 0.02]} />
                <meshStandardMaterial 
                  color={color}
                  transparent
                  opacity={0.3}
                  metalness={0.5}
                  roughness={0.3}
                  side={THREE.DoubleSide}
                />
              </mesh>
            ))}

            {/* Grid lines */}
            {gridLines.map((line) => (
              <line key={line.key}>
                <bufferGeometry>
                  <bufferAttribute
                    attach="attributes-position"
                    count={2}
                    array={new Float32Array([
                      line.points[0].x, line.points[0].y, line.points[0].z,
                      line.points[1].x, line.points[1].y, line.points[1].z
                    ])}
                    itemSize={3}
                  />
                </bufferGeometry>
                <lineBasicMaterial color="#ffffff" opacity={0.6} transparent />
              </line>
            ))}

            {/* Selection highlight */}
            {isSelected && (
              <mesh position={[0, 0, thickness / 2 + 0.005]}>
                <planeGeometry args={[cubeSize + 0.05, cubeSize + 0.05]} />
                <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} side={THREE.DoubleSide} />
              </mesh>
            )}

            {/* Edge frame */}
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(cubeSize, cubeSize, thickness)]} />
              <lineBasicMaterial color={isSelected ? '#00d4ff' : '#ffffff'} linewidth={2} />
            </lineSegments>
          </group>
        </group>
      </group>
    </group>
  );
}

export default CubeFace;