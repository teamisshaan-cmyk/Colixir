import React, { Suspense, useState } from 'react';
import { createPortal } from 'react-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { X } from 'lucide-react';

function BoxModel({ onClick }) {
  // Three.js face order: right, left, top, bottom, front, back
  const textures = useTexture([
    '/right.jpeg',
    '/left.jpeg',
    '/top.jpeg',
    '/bottom.jpeg',
    '/front.jpeg',
    '/back.jpeg'
  ]);

  // The dimensions are 624 * 492 * 227. 
  // We divide by 100 to make the units manageable in 3D space.
  return (
    <mesh 
      scale={1.15} 
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      <boxGeometry args={[6.24, 4.92, 2.27]} />
      {textures.map((texture, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} map={texture} />
      ))}
    </mesh>
  );
}

export default function Box3D({ onExpand }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExpand = (val) => {
    setIsExpanded(val);
    if (onExpand) onExpand(val);
  };

  return (
    <>
      <div style={{ width: '100%', height: '500px', cursor: 'pointer' }}>
        <Canvas camera={{ position: [8, 5, 8], fov: 45 }}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} />
          <directionalLight position={[-10, -10, -10]} intensity={0.5} />
          <Suspense fallback={null}>
            <BoxModel onClick={() => handleExpand(true)} />
          </Suspense>
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {isExpanded && createPortal(
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex',
          justifyContent: 'center', alignItems: 'center'
        }}>
          <button 
            onClick={() => handleExpand(false)}
            style={{
              position: 'absolute', top: '30px', right: '30px', 
              background: 'white', border: 'none', borderRadius: '50%',
              width: '50px', height: '50px', cursor: 'pointer',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              zIndex: 10000, boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
          >
            <X size={28} color="#0b3d91" />
          </button>
          
          <div style={{ width: '90vw', height: '90vh', cursor: 'grab' }}>
            <Canvas camera={{ position: [10, 6, 10], fov: 45 }}>
              <ambientLight intensity={1.2} />
              <directionalLight position={[10, 10, 10]} intensity={1.5} />
              <directionalLight position={[-10, -10, -10]} intensity={0.5} />
              <Suspense fallback={null}>
                <BoxModel />
              </Suspense>
              <OrbitControls enableZoom={true} />
            </Canvas>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
