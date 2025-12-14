import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

interface ModelProps {
    url: string;
    format: 'glb' | 'obj';
}

function OBJModel({ url }: { url: string }) {
    const [model, setModel] = useState<THREE.Group | null>(null);

    useEffect(() => {
        const loader = new OBJLoader();
        loader.load(
            url,
            (object) => {
                // Center and scale the model
                const box = new THREE.Box3().setFromObject(object);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());

                // Center the model
                object.position.sub(center);

                // Rotate 180 degrees on Y-axis
                object.rotation.y = Math.PI;

                // Scale to fit in view
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 2 / maxDim;
                object.scale.setScalar(scale);

                // Add basic material if none exists
                object.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        if (!child.material) {
                            child.material = new THREE.MeshStandardMaterial({
                                color: 0xcccccc,
                                roughness: 0.5,
                                metalness: 0.3,
                            });
                        }
                    }
                });

                setModel(object);
            },
            (xhr) => {
                console.log((xhr.loaded / xhr.total * 100) + '% loaded');
            },
            (error) => {
                console.error('Error loading OBJ:', error);
            }
        );
    }, [url]);

    if (!model) return null;
    return <primitive object={model} />;
}

function Model({ url, format }: ModelProps) {
    if (format === 'obj') {
        return <OBJModel url={url} />;
    }
    return null; // GLB support can be added later
}

interface ThreeDPreviewProps {
    modelUrl?: string;
    modelFormat?: 'glb' | 'obj';
}

export default function ThreeDPreview({
    modelUrl = '/models/model.obj',
    modelFormat = 'obj'
}: ThreeDPreviewProps) {
    const [loading, setLoading] = useState(true);

    const handleLoad = () => {
        // Give a small delay to ensure model is loaded
        setTimeout(() => setLoading(false), 1000);
    };

    return (
        <div style={{
            width: '100%',
            height: '500px',
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}>
            {loading && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    fontSize: '18px',
                    zIndex: 10
                }}>
                    Loading 3D Model...
                </div>
            )}

            <Canvas
                shadows
                onCreated={() => handleLoad()}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 0.05]} />

                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[10, 10, 5]}
                    intensity={1}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                />
                <pointLight position={[-10, -10, -5]} intensity={0.5} />

                {/* Environment for reflections */}
                <Environment preset="sunset" />

                {/* Model */}
                <Model url={modelUrl} format={modelFormat} />

                {/* Controls */}
                <OrbitControls
                    enableDamping
                    dampingFactor={0.05}
                    maxDistance={10}
                />
            </Canvas>

            <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '50%',
                transform: 'translateX(-50%)',
                color: 'white',
                fontSize: '12px',
                background: 'rgba(0,0,0,0.5)',
                padding: '8px 16px',
                borderRadius: '20px',
                pointerEvents: 'none'
            }}>
                Drag to rotate • Scroll to zoom
            </div>
        </div>
    );
}
