"use client";

import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Group, MathUtils } from "three";

type Vec = [number, number, number];
type SceneProps = {
  mode?: "character" | "desk";
  progress?: number;
  reduced?: boolean;
  active?: string;
  onSelect?: (id: string) => void;
};
function Box({
  position = [0, 0, 0],
  size,
  color,
  rotation = [0, 0, 0],
}: {
  position?: Vec;
  size: Vec;
  color: string;
  rotation?: Vec;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  );
}
function Ball({
  position,
  scale = [1, 1, 1],
  color,
}: {
  position: Vec;
  scale?: Vec;
  color: string;
}) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color={color} roughness={0.65} />
    </mesh>
  );
}
function Screen({ position, scale = 1 }: { position: Vec; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <Box size={[2.6, 1.65, 0.12]} color="#20233a" />
      <Box position={[0, 0, 0.07]} size={[2.42, 1.47, 0.015]} color="#0b1425" />
      <Box
        position={[-0.85, 0.53, 0.09]}
        size={[0.38, 0.035, 0.02]}
        color="#6ce5b5"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[-0.2, 0.28 - i * 0.2, 0.09]}>
          <Box
            size={[1.45 - (i % 3) * 0.3, 0.035, 0.02]}
            color={i % 2 ? "#7174be" : "#47b6c8"}
          />
          <Box
            position={[-0.8, 0, 0]}
            size={[0.07, 0.035, 0.02]}
            color="#98a0bd"
          />
        </group>
      ))}
    </group>
  );
}
function Laptop({
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: Vec;
  rotation?: Vec;
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Box size={[2.6, 0.09, 1.7]} color="#8188a2" />
      <Box
        position={[0, 0.052, -0.08]}
        size={[2.2, 0.012, 0.9]}
        color="#242b40"
      />
      {[0, 1, 2, 3].map((i) => (
        <Box
          key={i}
          position={[0, 0.065, -0.4 + i * 0.2]}
          size={[1.95, 0.008, 0.025]}
          color="#727a94"
        />
      ))}
      <Box
        position={[0, 0.052, 0.57]}
        size={[0.75, 0.012, 0.34]}
        color="#a6adc0"
      />
      <group position={[0, 0.78, -0.78]} rotation={[-0.16, 0, 0]}>
        <Screen position={[0, 0, 0]} />
        <Box
          position={[0, 0, -0.08]}
          size={[0.28, 0.28, 0.02]}
          color="#79e2c2"
        />
      </group>
    </group>
  );
}
function Character({ progress = 0, reduced }: SceneProps) {
  const body = useRef<Group>(null);
  const arm = useRef<Group>(null);
  useFrame(({ clock, pointer }, delta) => {
    if (!body.current) return;
    const t = reduced ? 0 : clock.elapsedTime;
    body.current.rotation.y = MathUtils.damp(
      body.current.rotation.y,
      reduced ? -0.12 : -0.15 + pointer.x * 0.16 + progress * 0.65,
      4,
      delta,
    );
    body.current.position.y = reduced ? 0 : Math.sin(t * 1.4) * 0.035;
    if (arm.current)
      arm.current.rotation.z = reduced
        ? -0.4
        : -0.4 + Math.sin(t * 2.2) * 0.12 * (1 - progress);
  });
  return (
    <group ref={body} position={[0, 0, 0]}>
      {/* Original stylized developer, constructed from geometry rather than a personal likeness. */}
      <Ball
        position={[0, 0.03, 0]}
        scale={[0.69, 0.88, 0.43]}
        color="#7167dd"
      />
      <Ball
        position={[0, 0.55, -0.04]}
        scale={[0.56, 0.26, 0.38]}
        color="#9589ef"
      />
      <Ball position={[0, 0.78, 0]} scale={[0.19, 0.3, 0.19]} color="#c88b69" />
      <Ball
        position={[0, 1.42, 0.04]}
        scale={[0.59, 0.69, 0.52]}
        color="#e4ab84"
      />
      <Ball
        position={[-0.58, 1.4, 0.04]}
        scale={[0.11, 0.19, 0.12]}
        color="#d89773"
      />
      <Ball
        position={[0.58, 1.4, 0.04]}
        scale={[0.11, 0.19, 0.12]}
        color="#d89773"
      />
      <Ball
        position={[0, 1.87, -0.06]}
        scale={[0.6, 0.35, 0.5]}
        color="#282234"
      />
      {[-0.36, -0.12, 0.12, 0.35].map((x, i) => (
        <Ball
          key={x}
          position={[x, 1.94 + (i % 2) * 0.07, 0.22]}
          scale={[0.25, 0.24, 0.28]}
          color="#302839"
        />
      ))}
      <Ball
        position={[0, 1.36, 0.55]}
        scale={[0.095, 0.12, 0.11]}
        color="#ce906b"
      />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Ball
            position={[side * 0.23, 1.5, 0.48]}
            scale={[0.13, 0.15, 0.06]}
            color="#fff5e9"
          />
          <Ball
            position={[side * 0.22, 1.5, 0.535]}
            scale={[0.061, 0.082, 0.025]}
            color="#262137"
          />
          <Ball
            position={[side * 0.205, 1.53, 0.56]}
            scale={[0.018, 0.023, 0.009]}
            color="#ffffff"
          />
          <Box
            position={[side * 0.23, 1.72, 0.49]}
            size={[0.24, 0.045, 0.05]}
            color="#302839"
            rotation={[0, 0, side * -0.08]}
          />
          <mesh position={[side * 0.23, 1.5, 0.55]}>
            <torusGeometry args={[0.18, 0.018, 8, 32]} />
            <meshStandardMaterial color="#3d3549" />
          </mesh>
          <Ball
            position={[side * 0.63, 1.43, 0]}
            scale={[0.105, 0.24, 0.22]}
            color="#2b2b48"
          />
          <Ball
            position={[side * 0.68, 1.43, 0.01]}
            scale={[0.035, 0.14, 0.14]}
            color="#70e4bd"
          />
        </group>
      ))}
      <Box
        position={[0, 1.51, 0.57]}
        size={[0.12, 0.025, 0.02]}
        color="#3d3549"
      />
      <mesh position={[0, 1.22, 0.49]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.135, 0.025, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#8a4c46" />
      </mesh>
      <mesh position={[0, 1.5, -0.01]}>
        <torusGeometry args={[0.65, 0.045, 12, 40, Math.PI]} />
        <meshStandardMaterial color="#37314a" />
      </mesh>
      <Ball
        position={[-0.6, -0.02, 0.08]}
        scale={[0.22, 0.6, 0.24]}
        color="#7167dd"
      />
      <Ball
        position={[-0.6, -0.4, 0.44]}
        scale={[0.2, 0.18, 0.34]}
        color="#e4ab84"
      />
      <group ref={arm} position={[0.57, 0.36, 0]} rotation={[0, 0, -0.4]}>
        <Ball
          position={[0.08, -0.34, 0.05]}
          scale={[0.23, 0.5, 0.23]}
          color="#7167dd"
        />
        <Ball
          position={[0.15, -0.62, 0.35]}
          scale={[0.2, 0.19, 0.37]}
          color="#e4ab84"
        />
      </group>
      <Ball
        position={[-0.34, -0.94, 0.05]}
        scale={[0.29, 0.57, 0.3]}
        color="#272a46"
      />
      <Ball
        position={[0.34, -0.94, 0.05]}
        scale={[0.29, 0.57, 0.3]}
        color="#272a46"
      />
      <Ball
        position={[-0.34, -1.42, 0.25]}
        scale={[0.32, 0.19, 0.48]}
        color="#dddff2"
      />
      <Ball
        position={[0.34, -1.42, 0.25]}
        scale={[0.32, 0.19, 0.48]}
        color="#dddff2"
      />
      <Laptop
        position={[0, -0.42, 0.86]}
        rotation={[0, Math.PI, 0]}
        scale={0.65}
      />
      <mesh position={[0, -1.65, 0]} receiveShadow>
        <cylinderGeometry args={[1.6, 1.7, 0.15, 64]} />
        <meshStandardMaterial color="#242243" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, -1.56, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.52, 0.018, 8, 80]} />
        <meshStandardMaterial
          color="#6de7c2"
          emissive="#35ae9e"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}
function Desk({ onSelect, active, reduced }: SceneProps) {
  const desk = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (desk.current)
      desk.current.rotation.y = MathUtils.damp(
        desk.current.rotation.y,
        reduced ? -0.25 : -0.25 + pointer.x * 0.18,
        3,
        delta,
      );
  });
  const select = (id: string) => (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect?.(id);
  };
  return (
    <group ref={desk} position={[0, -0.3, 0]} rotation={[0, -0.25, 0]}>
      <Box position={[0, -0.2, 0]} size={[6.3, 0.22, 3]} color="#8872ac" />
      {[-2.65, 2.65].map((x) => (
        <Box
          key={x}
          position={[x, -1.1, 0]}
          size={[0.18, 1.8, 2.4]}
          color="#292641"
        />
      ))}
      <group onClick={select("ai")} position={[0.65, 1.15, -0.75]}>
        <Screen position={[0, 0, 0]} scale={1.15} />
        <Box
          position={[0, -0.77, -0.05]}
          size={[0.15, 0.7, 0.15]}
          color="#5f6080"
        />
        <Box
          position={[0, -1.2, 0.1]}
          size={[1.1, 0.07, 0.65]}
          color="#5f6080"
        />
        {active === "ai" && (
          <pointLight position={[0, 0, 1]} color="#7fe9cd" intensity={3} />
        )}
      </group>
      <group onClick={select("code")}>
        <Laptop
          position={[-1.55, -0.03, 0.4]}
          rotation={[0, 0.3, 0]}
          scale={0.65}
        />
      </group>
      <group onClick={select("automation")} position={[2.35, 0.37, 0.65]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.27, 0.23, 0.65, 32]} />
          <meshStandardMaterial color="#6de2be" />
        </mesh>
        <mesh position={[0.29, 0, 0]}>
          <torusGeometry args={[0.2, 0.06, 12, 32]} />
          <meshStandardMaterial color="#6de2be" />
        </mesh>
        <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.23, 32]} />
          <meshStandardMaterial color="#332338" />
        </mesh>
      </group>
      <Box
        position={[0.65, -0.055, 0.65]}
        size={[1.55, 0.04, 0.62]}
        color="#25263d"
      />
      <Ball
        position={[1.75, -0.02, 0.7]}
        scale={[0.14, 0.075, 0.23]}
        color="#a7a4be"
      />
      <group position={[-2.55, 0.15, -0.9]}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.18, 0.5, 24]} />
          <meshStandardMaterial color="#d6cedf" />
        </mesh>
        {[-1, 0, 1].map((i) => (
          <Ball
            key={i}
            position={[i * 0.17, 0.55 + (i === 0 ? 0.12 : 0), 0]}
            scale={[0.13, 0.42, 0.08]}
            color="#50aa8a"
          />
        ))}
      </group>
    </group>
  );
}
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function StudioScene(props: SceneProps) {
  const [visible, setVisible] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const fallback = (
    <div className="studio-fallback" aria-hidden="true">
      <span>&lt;/&gt;</span>
      <b>
        YASIN<span>.</span>
      </b>
      <small>BUILDING SOMETHING GOOD</small>
    </div>
  );
  return (
    <div ref={host} className="studio-canvas" aria-hidden="true">
      <SceneBoundary fallback={fallback}>
        <Canvas
          fallback={fallback}
          dpr={[1, 1.5]}
          frameloop={visible ? (props.reduced ? "demand" : "always") : "never"}
          camera={{
            position: props.mode === "desk" ? [5, 4, 8] : [0, 0.6, 8.3],
            fov: 36,
          }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.7} />
          <hemisphereLight args={["#ded5ff", "#17162d", 1.3]} />
          <directionalLight
            position={[3, 5, 5]}
            intensity={2}
            color="#fff2e1"
          />
          <pointLight position={[-3, 2, 2]} intensity={14} color="#8b7bff" />
          <pointLight position={[3, 1, -2]} intensity={18} color="#65ecc2" />
          {props.mode === "desk" ? (
            <Desk {...props} />
          ) : (
            <Character {...props} />
          )}
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
