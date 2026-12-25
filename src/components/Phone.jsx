import { Component, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, useGLTF } from "@react-three/drei";
import phoneUrl from "../assets/iphone_15_pro_max_black.opt.glb?url";

function Model() {
  // Meshopt decoding ships with drei, so the model needs no external requests.
  const { scene } = useGLTF(phoneUrl, false);
  return (
    <Float speed={2} rotationIntensity={0.45} floatIntensity={0.7}>
      <primitive
        object={scene}
        scale={19}
        rotation={[0.1, Math.PI - 0.4, -0.22]}
      />
    </Float>
  );
}

// Decorative 3D should never prevent access to the project gallery.
export default class Phone extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return (
      <Canvas camera={{ position: [0, 0, 6], fov: 36 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.6} />
          <directionalLight position={[5, 5, 5]} intensity={3} />
          <directionalLight
            position={[-3, 0, 3]}
            color="#83b9ff"
            intensity={5}
          />
          <Model />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    );
  }
}
