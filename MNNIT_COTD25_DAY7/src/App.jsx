// import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
// import { Canvas } from '@react-three/fiber';
// import { TrackballControls, Center } from '@react-three/drei';
// import * as THREE from 'three';
// import logo from './assets/CC LOGO png-01.png'; 

// // --- Configuration ---
// // Mapping Face IDs to colors, neighbors, and axis.
// const FACE_CONFIGS = [
//   { id: 5, name: 'Right',  color: '#C0392B', neighbors: { t: 4, r: 6, b: 3, l: 1 }, axis: new THREE.Vector3(1, 0, 0) }, // Muted Red
//   { id: 2, name: 'Left',   color: '#F7DC6F', neighbors: { t: 4, r: 1, b: 3, l: 6 }, axis: new THREE.Vector3(-1, 0, 0) }, // Muted Yellow
//   { id: 4, name: 'Top',    color: '#27AE60', neighbors: { t: 6, r: 5, b: 1, l: 2 }, axis: new THREE.Vector3(0, 1, 0) }, // Muted Green
//   { id: 3, name: 'Bottom', color: '#D35400', neighbors: { t: 1, r: 5, b: 6, l: 2 }, axis: new THREE.Vector3(0, -1, 0) }, // Muted Orange
//   { id: 1, name: 'Front',  color: '#8E44AD', neighbors: { t: 4, r: 5, b: 3, l: 2 }, axis: new THREE.Vector3(0, 0, 1) }, // Muted Purple
//   { id: 6, name: 'Back',   color: '#2980B9', neighbors: { t: 4, r: 2, b: 3, l: 5 }, axis: new THREE.Vector3(0, 0, -1) }, // Muted Blue
// ];

// // --- Helper: Generate the Texture Canvas ---
// function createFaceTexture(config, gridSize) {
//   const size = 1024;
//   const canvas = document.createElement('canvas');
//   canvas.width = size;
//   canvas.height = size;
//   const ctx = canvas.getContext('2d');

//   // Background
//   ctx.fillStyle = config.color;
//   ctx.fillRect(0, 0, size, size);

//   // Grid Lines
//   ctx.strokeStyle = 'rgba(0,0,0,0.2)';
//   ctx.lineWidth = 3;
//   const step = size / gridSize;
//   for (let i = 0; i <= gridSize; i++) {
//     ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, size); ctx.stroke();
//     ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(size, i * step); ctx.stroke();
//   }

//   // Center Number
//   ctx.fillStyle = 'rgba(0,0,0,0.7)';
//   ctx.font = 'bold 300px "Helvetica Neue", Arial, sans-serif';
//   ctx.textAlign = 'center';
//   ctx.textBaseline = 'middle';
//   ctx.fillText(config.id, size / 2, size / 2);

//   // Neighbor Numbers
//   ctx.font = 'bold 80px "Helvetica Neue", Arial, sans-serif';
//   ctx.fillText(config.neighbors.t, size / 2, 60);
//   ctx.fillText(config.neighbors.b, size / 2, size - 60);
//   ctx.fillText(config.neighbors.l, 60, size / 2);
//   ctx.fillText(config.neighbors.r, size - 60, size / 2);

//   // Grid Coordinates
//   ctx.font = 'bold 30px "Helvetica Neue", Arial, sans-serif';
//   ctx.fillStyle = 'rgba(0,0,0,0.8)';
//   ctx.fillText("1,1", step / 2, step / 2);
//   ctx.fillText(`1,${gridSize}`, size - (step / 2), step / 2);
//   ctx.fillText(`${gridSize},1`, step / 2, size - (step / 2));
//   ctx.fillText(`${gridSize},${gridSize}`, size - (step / 2), size - (step / 2));

//   // Axes
//   const originX = size * 0.25;
//   const originY = size * 0.25;
//   const axisLen = size * 0.5;
//   ctx.lineWidth = 12;
//   ctx.strokeStyle = 'rgba(0,0,0,0.8)';
//   ctx.lineCap = 'round';
//   ctx.lineJoin = 'round';

//   ctx.beginPath();
//   ctx.moveTo(originX, originY + axisLen);
//   ctx.lineTo(originX, originY);
//   ctx.lineTo(originX + axisLen, originY);
//   ctx.stroke();

//   // Arrows
//   ctx.beginPath();
//   ctx.moveTo(originX, originY + axisLen); ctx.lineTo(originX - 20, originY + axisLen - 20);
//   ctx.moveTo(originX, originY + axisLen); ctx.lineTo(originX + 20, originY + axisLen - 20);
//   ctx.moveTo(originX + axisLen, originY); ctx.lineTo(originX + axisLen - 20, originY - 20);
//   ctx.moveTo(originX + axisLen, originY); ctx.lineTo(originX + axisLen - 20, originY + 20);
//   ctx.stroke();

//   ctx.font = 'bold 60px "Helvetica Neue", Arial, sans-serif';
//   ctx.fillText("X", originX + 40, originY + axisLen - 20);
//   ctx.fillText("Y", originX + axisLen - 20, originY + 60);

//   return canvas;
// }

// // --- The Cube Component ---
// const GridCube = forwardRef(({ gridSize, selectedFaceIndex, onSelectFace }, ref) => {
//   const meshRef = useRef();
//   const [textures, setTextures] = useState([]);

//   useImperativeHandle(ref, () => ({
//     rotateSolidCube: (direction) => {
//       if (selectedFaceIndex === null || !meshRef.current) return;
//       const config = FACE_CONFIGS[selectedFaceIndex];
//       meshRef.current.rotateOnAxis(config.axis, -direction * (Math.PI / 2));
//     }
//   }));

//   useEffect(() => {
//     const generated = FACE_CONFIGS.map((config) => {
//       const canvas = createFaceTexture(config, gridSize);
//       const texture = new THREE.CanvasTexture(canvas);
//       texture.colorSpace = THREE.SRGBColorSpace;
//       texture.anisotropy = 16;
//       return texture;
//     });
//     setTextures(generated);
//   }, [gridSize]);

//   const handleClick = (e) => {
//     e.stopPropagation();
//     const materialIndex = Math.floor(e.faceIndex / 2);
//     onSelectFace(materialIndex);
//   };

//   if (textures.length === 0) return null;

//   return (
//     <mesh ref={meshRef} onClick={handleClick}>
//       <boxGeometry args={[4, 4, 4]} />
//       {textures.map((tex, i) => (
//         <meshStandardMaterial
//           key={i}
//           map={tex}
//           attach={`material-${i}`}
//           emissive={selectedFaceIndex === i ? '#ffffff' : '#000000'}
//           emissiveIntensity={selectedFaceIndex === i ? 0.15 : 0}
//           roughness={0.8}
//           metalness={0.1}
//         />
//       ))}
//     </mesh>
//   );
// });

// // --- Main App Component ---
// export default function App() {
//   const [gridSize, setGridSize] = useState(5);
//   const [selectedFace, setSelectedFace] = useState(null);
//   const cubeRef = useRef();

//   const handleRotateBtnClick = (direction) => {
//     if (cubeRef.current) {
//       cubeRef.current.rotateSolidCube(direction);
//     }
//   };

//   // Accent color for UI elements
//   const accentColor = '#0056b3';

//   return (
//     <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#fafafa', overflow: 'hidden', fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>

//       {/* --- UI Sidebar --- */}
//       <div style={{
//         position: 'absolute', top: 20, left: 20, zIndex: 10,
//         background: '#ffffff',
//         padding: '30px',          
//         borderRadius: '12px',     
//         boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//         color: '#333333',
//         width: '380px',           
//         border: '1px solid #eaeaea'
//       }}>
        
//         {/* Logo and Title Container */}
//         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
//           <img 
//             src={logo} 
//             alt="CC Club Logo" 
//             style={{ 
//               width: '80px',      
//               height: 'auto', 
//               marginRight: '20px' 
//             }} 
//           />
//           <div>
//              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#222', lineHeight: '1.2' }}>CC Club MNNIT</h2>
//              <span style={{ fontSize: '1rem', color: '#666', fontWeight: 500 }}>3D Visualization</span>
//           </div>
//         </div>

//         {/* Grid Size Control */}
//         <div style={{ marginBottom: '30px' }}>
//           <label style={{ display: 'block', marginBottom: '10px', fontSize: '1rem', fontWeight: 600, color: '#444' }}>
//             Grid Density: <span style={{ color: accentColor }}>{gridSize} x {gridSize}</span>
//           </label>
//           <input
//             type="range" min="1" max="10" step="1"
//             value={gridSize}
//             onChange={(e) => setGridSize(parseInt(e.target.value))}
//             style={{ width: '100%', cursor: 'pointer', accentColor: accentColor, height: '6px' }}
//           />
//         </div>

//         {/* Rotation Controls */}
//         <div style={{ marginBottom: '20px' }}>
//           <label style={{ display: 'block', marginBottom: '12px', fontSize: '1rem', fontWeight: 600, color: '#444' }}>
//             Rotation Axis:
//           </label>

//           {selectedFace !== null ? (
//             <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>
//               <div style={{ marginBottom: '12px', fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center' }}>
//                 <span style={{ display:'inline-block', width:'14px', height:'14px', borderRadius:'50%', backgroundColor: FACE_CONFIGS[selectedFace].color, marginRight:'10px'}}></span>
//                 {FACE_CONFIGS[selectedFace].name} Face
//               </div>
//               <div style={{ display: 'flex', gap: '15px' }}>
//                 <button
//                   onClick={() => handleRotateBtnClick(-1)}
//                   style={{
//                     flex: 1, padding: '12px', cursor: 'pointer', borderRadius: '6px',
//                     border: `1px solid ${accentColor}`, background: '#fff', color: accentColor, fontSize: '1.3rem',
//                     transition: 'all 0.2s', display:'flex', justifyContent:'center', alignItems:'center', fontWeight: 'bold'
//                   }}
//                   onMouseOver={(e) => {e.currentTarget.style.background = accentColor; e.currentTarget.style.color = '#fff'}}
//                   onMouseOut={(e) => {e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = accentColor}}
//                   title="Rotate 90° CCW"
//                 >
//                   ⟲
//                 </button>
//                 <button
//                   onClick={() => handleRotateBtnClick(1)}
//                   style={{
//                     flex: 1, padding: '12px', cursor: 'pointer', borderRadius: '6px',
//                     border: `1px solid ${accentColor}`, background: '#fff', color: accentColor, fontSize: '1.3rem',
//                     transition: 'all 0.2s', display:'flex', justifyContent:'center', alignItems:'center', fontWeight: 'bold'
//                   }}
//                   onMouseOver={(e) => {e.currentTarget.style.background = accentColor; e.currentTarget.style.color = '#fff'}}
//                   onMouseOut={(e) => {e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = accentColor}}
//                   title="Rotate 90° CW"
//                 >
//                   ⟳
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#999', padding: '15px', background: '#f8f9fa', borderRadius: '8px', textAlign:'center' }}>
//               Click a face on the cube to select an axis.
//             </div>
//           )}
//         </div>

//         {/* Instructions */}
//         <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '25px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
//           <strong>Controls:</strong> Left Drag (Tumble), Right Drag (Pan), Scroll (Zoom).
//         </div>
//       </div>

//       {/* 3D Canvas Scene */}
//       <Canvas camera={{ position: [0, 0, 9], fov: 45 }}>
//         <color attach="background" args={['#fafafa']} />

//         <ambientLight intensity={0.6} />
//         <pointLight position={[15, 15, 15]} intensity={0.8} castShadow />
//         <pointLight position={[-15, -10, -10]} intensity={0.4} color="#ffffff" />

//         <Center>
//           <GridCube
//             ref={cubeRef}
//             gridSize={gridSize}
//             selectedFaceIndex={selectedFace}
//             onSelectFace={setSelectedFace}
//           />
//         </Center>

//         {/* TrackballControls Configured for Smoothness:
//           - rotateSpeed: 4.0 (responsive rotation)
//           - zoomSpeed: 3.0 (faster zooming as requested)
//           - staticMoving: false (enables damping/inertia for "smooth" feel)
//           - dynamicDampingFactor: 0.1 (controls the friction/smoothness)
//         */}
//         <TrackballControls 
//           rotateSpeed={4.0} 
//           zoomSpeed={3.0} 
//           panSpeed={1.0}
//           noZoom={false} 
//           noPan={false} 
//           staticMoving={false} 
//           dynamicDampingFactor={0.1}
//         />
//       </Canvas>
//     </div>
//   );
// }



import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Canvas } from '@react-three/fiber';
import { TrackballControls, Center } from '@react-three/drei';
import * as THREE from 'three';
import logo from './assets/CC LOGO png-01.png'; 

// --- Configuration ---
// Mapping Face IDs to colors, neighbors, and axis.
const FACE_CONFIGS = [
  { id: 5, name: 'Right',  color: '#FFA500', neighbors: { t: 4, r: 6, b: 3, l: 1 }, axis: new THREE.Vector3(1, 0, 0) }, // Muted Red
  { id: 2, name: 'Left',   color: '#F7DC6F', neighbors: { t: 4, r: 1, b: 3, l: 6 }, axis: new THREE.Vector3(-1, 0, 0) }, // Muted Yellow
  { id: 4, name: 'Top',    color: '#27AE60', neighbors: { t: 6, r: 5, b: 1, l: 2 }, axis: new THREE.Vector3(0, 1, 0) }, // Muted Green
  { id: 3, name: 'Bottom', color: '#e90ad2be', neighbors: { t: 1, r: 5, b: 6, l: 2 }, axis: new THREE.Vector3(0, -1, 0) }, // Muted Orange
  { id: 1, name: 'Front',  color: '#FF0000', neighbors: { t: 4, r: 5, b: 3, l: 2 }, axis: new THREE.Vector3(0, 0, 1) }, // Muted Purple
  { id: 6, name: 'Back',   color: '#2980B9', neighbors: { t: 4, r: 2, b: 3, l: 5 }, axis: new THREE.Vector3(0, 0, -1) }, // Muted Blue
];

// --- Helper: Generate the Texture Canvas ---
function createFaceTexture(config, gridSize) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = config.color;
  ctx.fillRect(0, 0, size, size);

  // Grid Lines
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 3;
  const step = size / gridSize;
  for (let i = 0; i <= gridSize; i++) {
    ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(size, i * step); ctx.stroke();
  }

  // Center Number
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.font = 'bold 300px "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(config.id, size / 2, size / 2);

  // Neighbor Numbers
  ctx.font = 'bold 80px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText(config.neighbors.t, size / 2, 60);
  ctx.fillText(config.neighbors.b, size / 2, size - 60);
  ctx.fillText(config.neighbors.l, 60, size / 2);
  ctx.fillText(config.neighbors.r, size - 60, size / 2);

  // Grid Coordinates
  ctx.font = 'bold 30px "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = 'rgba(0,0,0,0.8)';
  ctx.fillText("1,1", step / 2, step / 2);
  ctx.fillText(`1,${gridSize}`, size - (step / 2), step / 2);
  ctx.fillText(`${gridSize},1`, step / 2, size - (step / 2));
  ctx.fillText(`${gridSize},${gridSize}`, size - (step / 2), size - (step / 2));

  // Axes
  const originX = size * 0.25;
  const originY = size * 0.25;
  const axisLen = size * 0.5;
  ctx.lineWidth = 12;
  ctx.strokeStyle = 'rgba(0,0,0,0.8)';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(originX, originY + axisLen);
  ctx.lineTo(originX, originY);
  ctx.lineTo(originX + axisLen, originY);
  ctx.stroke();

  // Arrows
  ctx.beginPath();
  ctx.moveTo(originX, originY + axisLen); ctx.lineTo(originX - 20, originY + axisLen - 20);
  ctx.moveTo(originX, originY + axisLen); ctx.lineTo(originX + 20, originY + axisLen - 20);
  ctx.moveTo(originX + axisLen, originY); ctx.lineTo(originX + axisLen - 20, originY - 20);
  ctx.moveTo(originX + axisLen, originY); ctx.lineTo(originX + axisLen - 20, originY + 20);
  ctx.stroke();

  ctx.font = 'bold 60px "Helvetica Neue", Arial, sans-serif';
  ctx.fillText("X", originX + 40, originY + axisLen - 20);
  ctx.fillText("Y", originX + axisLen - 20, originY + 60);

  return canvas;
}

// --- The Cube Component ---
const GridCube = forwardRef(({ gridSize, selectedFaceIndex, onSelectFace }, ref) => {
  const meshRef = useRef();
  const [textures, setTextures] = useState([]);

  useImperativeHandle(ref, () => ({
    rotateSolidCube: (direction) => {
      if (selectedFaceIndex === null || !meshRef.current) return;
      const config = FACE_CONFIGS[selectedFaceIndex];
      meshRef.current.rotateOnAxis(config.axis, -direction * (Math.PI / 2));
    }
  }));

  useEffect(() => {
    const generated = FACE_CONFIGS.map((config) => {
      const canvas = createFaceTexture(config, gridSize);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 16;
      return texture;
    });
    setTextures(generated);
  }, [gridSize]);

  // UPDATED: Logic to Toggle Selection
  const handleClick = (e) => {
    e.stopPropagation();
    const materialIndex = Math.floor(e.faceIndex / 2);
    
    // If the clicked face is ALREADY selected, deselect it (pass null).
    // Otherwise, select the new face.
    if (selectedFaceIndex === materialIndex) {
      onSelectFace(null);
    } else {
      onSelectFace(materialIndex);
    }
  };

  if (textures.length === 0) return null;

  return (
    <mesh ref={meshRef} onClick={handleClick}>
      <boxGeometry args={[4, 4, 4]} />
      {textures.map((tex, i) => (
        <meshStandardMaterial
          key={i}
          map={tex}
          attach={`material-${i}`}
          emissive={selectedFaceIndex === i ? '#ffffff' : '#000000'}
          emissiveIntensity={selectedFaceIndex === i ? 0.15 : 0}
          roughness={0.8}
          metalness={0.1}
        />
      ))}
    </mesh>
  );
});

// --- Main App Component ---
export default function App() {
  const [gridSize, setGridSize] = useState(5);
  const [selectedFace, setSelectedFace] = useState(null);
  const cubeRef = useRef();

  const handleRotateBtnClick = (direction) => {
    if (cubeRef.current) {
      cubeRef.current.rotateSolidCube(direction);
    }
  };

  // Accent color for UI elements
  const accentColor = '#0056b3';

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#fafafa', overflow: 'hidden', fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>

      {/* --- UI Sidebar --- */}
      <div style={{
        position: 'absolute', top: 20, left: 20, zIndex: 10,
        background: '#ffffff',
        padding: '30px',          
        borderRadius: '12px',     
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        color: '#333333',
        width: '380px',           
        border: '1px solid #eaeaea'
      }}>
        
        {/* Logo and Title Container */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
          <img 
            src={logo} 
            alt="CC Club Logo" 
            style={{ 
              width: '80px',      
              height: 'auto', 
              marginRight: '20px' 
            }} 
          />
          <div>
             <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#222', lineHeight: '1.2' }}>CC Club MNNIT</h2>
             <span style={{ fontSize: '1rem', color: '#666', fontWeight: 500 }}>3D Visualization</span>
          </div>
        </div>

        {/* Grid Size Control */}
        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontSize: '1rem', fontWeight: 600, color: '#444' }}>
            Grid Density: <span style={{ color: accentColor }}>{gridSize} x {gridSize}</span>
          </label>
          <input
            type="range" min="1" max="10" step="1"
            value={gridSize}
            onChange={(e) => setGridSize(parseInt(e.target.value))}
            style={{ width: '100%', cursor: 'pointer', accentColor: accentColor, height: '6px' }}
          />
        </div>

        {/* Rotation Controls */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '12px', fontSize: '1rem', fontWeight: 600, color: '#444' }}>
            Rotation Axis:
          </label>

          {selectedFace !== null ? (
            <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>
              <div style={{ marginBottom: '12px', fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                <span style={{ display:'inline-block', width:'14px', height:'14px', borderRadius:'50%', backgroundColor: FACE_CONFIGS[selectedFace].color, marginRight:'10px'}}></span>
                {FACE_CONFIGS[selectedFace].name} Face
              </div>
              <div style={{ display: 'flex', gap: '15px' }}>
                <button
                  onClick={() => handleRotateBtnClick(-1)}
                  style={{
                    flex: 1, padding: '12px', cursor: 'pointer', borderRadius: '6px',
                    border: `1px solid ${accentColor}`, background: '#fff', color: accentColor, fontSize: '1.3rem',
                    transition: 'all 0.2s', display:'flex', justifyContent:'center', alignItems:'center', fontWeight: 'bold'
                  }}
                  onMouseOver={(e) => {e.currentTarget.style.background = accentColor; e.currentTarget.style.color = '#fff'}}
                  onMouseOut={(e) => {e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = accentColor}}
                  title="Rotate 90° CCW"
                >
                  ⟲
                </button>
                <button
                  onClick={() => handleRotateBtnClick(1)}
                  style={{
                    flex: 1, padding: '12px', cursor: 'pointer', borderRadius: '6px',
                    border: `1px solid ${accentColor}`, background: '#fff', color: accentColor, fontSize: '1.3rem',
                    transition: 'all 0.2s', display:'flex', justifyContent:'center', alignItems:'center', fontWeight: 'bold'
                  }}
                  onMouseOver={(e) => {e.currentTarget.style.background = accentColor; e.currentTarget.style.color = '#fff'}}
                  onMouseOut={(e) => {e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = accentColor}}
                  title="Rotate 90° CW"
                >
                  ⟳
                </button>
              </div>
            </div>
          ) : (
            <div style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#999', padding: '15px', background: '#f8f9fa', borderRadius: '8px', textAlign:'center' }}>
              Click a face on the cube to select an axis.
            </div>
          )}
        </div>

        {/* Instructions */}
        <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '25px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <strong>Controls:</strong> Left Drag (Tumble), Right Drag (Pan), Scroll (Zoom). <br/>
          Click selected face again or background to deselect.
        </div>
      </div>

      {/* 3D Canvas Scene */}
      {/* UPDATED: onPointerMissed event added to deselect when clicking background */}
      <Canvas 
        camera={{ position: [0, 0, 9], fov: 45 }}
        onPointerMissed={() => setSelectedFace(null)}
      >
        <color attach="background" args={['#fafafa']} />

        <ambientLight intensity={0.6} />
        <pointLight position={[15, 15, 15]} intensity={0.8} castShadow />
        <pointLight position={[-15, -10, -10]} intensity={0.4} color="#ffffff" />

        <Center>
          <GridCube
            ref={cubeRef}
            gridSize={gridSize}
            selectedFaceIndex={selectedFace}
            onSelectFace={setSelectedFace}
          />
        </Center>

        <TrackballControls 
          rotateSpeed={4.0} 
          zoomSpeed={3.0} 
          panSpeed={1.0}
          noZoom={false} 
          noPan={false} 
          staticMoving={false} 
          dynamicDampingFactor={0.1}
        />
      </Canvas>
    </div>
  );
}