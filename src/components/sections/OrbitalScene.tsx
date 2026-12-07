"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** A real CSS 3D scene: nested orbital planes, with scroll and pointer camera motion. */
export default function OrbitalScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [-35, 145]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 70, damping: 22 });
  const rotateY = useSpring(x, { stiffness: 70, damping: 22 });
  return (
    <div ref={ref} className="orbital-stage" aria-hidden="true"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - box.left) / box.width - 0.5) * 28);
        y.set(((event.clientY - box.top) / box.height - 0.5) * -28);
      }} onPointerLeave={() => { x.set(0); y.set(0); }}>
      <div className="orbital-halo" />
      <div className="orbital-grid" />
      <motion.div className="orbital-camera" style={reduce ? {} : { rotateX, rotateY }}>
        <motion.div className="orbital-system" style={reduce ? {} : { rotateZ: scrollRotation }}>
          {[0, 1, 2, 3].map((ring) => <div key={ring} className={`orbital-ring ring-${ring}`}><i /><b /></div>)}
          <div className="orbital-core"><span>Y<span className="core-dot">.</span></span></div>
        </motion.div>
        <div className="orbital-label label-ai"><span className="signal-dot" /> LOCAL-FIRST AI</div>
        <div className="orbital-label label-code"><span>&lt;/&gt;</span> BUILD · AUTOMATE</div>
        <div className="orbital-coordinate">SYSTEM / YF—01<br />IDEAS INTO REALITY</div>
      </motion.div>
    </div>
  );
}
