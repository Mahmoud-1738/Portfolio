import { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import phoneUrl from "../assets/iphone_15_pro_max_black.opt.glb?url";

// The metal and lenses need reflections even when facing away from the key.
function Studio() {
  return (
    <Environment environmentIntensity={0.55} resolution={128} frames={1}>
      <color attach="background" args={["#aabddb"]} />
      <Lightformer position={[-4, 3, 5]} scale={[5, 9]} intensity={6} />
      <Lightformer
        position={[4, 1, 4]}
        scale={[2, 8]}
        intensity={4}
        color="#c7ddff"
      />
      <Lightformer position={[0, 5, -2]} scale={[9, 3]} intensity={7} />
      <Lightformer
        position={[3, 0, -4]}
        scale={[3, 10]}
        intensity={6}
        color="#8ab6ff"
      />
      <Lightformer position={[-4, -2, -3]} scale={[2, 9]} intensity={4} />
    </Environment>
  );
}

function Model({ onReady }) {
  const { scene } = useGLTF(phoneUrl, false);
  useEffect(() => {
    onReady(true);
  }, [onReady]);
  return (
    <primitive object={scene} scale={20} rotation={[-0.12, -0.46, -0.22]} />
  );
}

function Turntable() {
  const [ready, setReady] = useState(false);
  return (
    <div className={ready ? "turntable ready" : "turntable"}>
      <Canvas
        frameloop="demand"
        camera={{ position: [0, 0, 6], fov: 36 }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Studio />
          <hemisphereLight args={["#f2f7ff", "#a3bfff", 1.3]} />
          <directionalLight position={[-3, 4, 4]} intensity={3} />
          <directionalLight
            position={[4, 2, -3]}
            color="#94c2ff"
            intensity={5}
          />
          <Model onReady={setReady} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  );
}

export default class Phone extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : <Turntable />;
  }
}
