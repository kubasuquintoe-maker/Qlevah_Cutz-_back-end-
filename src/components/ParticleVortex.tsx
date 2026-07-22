import { useEffect, useRef } from "react";
import * as THREE from "three";

class VortexGeometry extends THREE.BufferGeometry {
  parameters: { count: number; radius: number; height: number };

  constructor() {
    super();
    this.parameters = { count: 12000, radius: 6, height: 20 };
    const positions = new Float32Array(this.parameters.count * 3);

    const getRandomAngle = () => Math.random() * Math.PI * 2;
    const getRandomRadius = () =>
      Math.pow(Math.random(), 1.5) * this.parameters.radius;
    const getRandomHeight = () =>
      (Math.random() - 0.5) * this.parameters.height;

    for (let i = 0; i < this.parameters.count; i++) {
      const i3 = i * 3;
      const rand = Math.random();

      if (rand < 0.7) {
        const angle = getRandomAngle();
        const r = getRandomRadius();
        const h = getRandomHeight();
        const spiralOffset = r * 0.5;
        positions[i3] = Math.cos(angle) * r + Math.cos(angle * 3 + h) * spiralOffset;
        positions[i3 + 1] = h;
        positions[i3 + 2] = Math.sin(angle) * r + Math.sin(angle * 3 + h) * spiralOffset;
      } else if (rand < 0.85) {
        const angle = getRandomAngle();
        const r = Math.sqrt(Math.random()) * (this.parameters.radius * 0.8);
        positions[i3] = Math.cos(angle) * r;
        positions[i3 + 1] = this.parameters.height * 0.5 - Math.random() * 0.5;
        positions[i3 + 2] = Math.sin(angle) * r;
      } else {
        const angle = getRandomAngle();
        const r = Math.sqrt(Math.random()) * (this.parameters.radius * 0.8);
        positions[i3] = Math.cos(angle) * r;
        positions[i3 + 1] = -(this.parameters.height * 0.5) + Math.random() * 0.5;
        positions[i3 + 2] = Math.sin(angle) * r;
      }
    }

    this.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }
}

export default function ParticleVortex() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor("#050505");
    container.appendChild(renderer.domElement);

    const geometry = new VortexGeometry();
    const material = new THREE.PointsMaterial({
      size: 0.05,
      color: "#C8A45C",
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    particles.rotation.order = "YXZ";
    scene.add(particles);

    const damping = 0.05;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      particles.rotation.y -= 0.002;
      particles.rotation.x -= 0.001;

      particles.rotation.y +=
        (mouseRef.current.x * 0.5 - particles.rotation.y) * damping;
      particles.rotation.x +=
        (-mouseRef.current.y * 0.5 - particles.rotation.x) * damping;

      renderer.render(scene, camera);
    };

    animate();

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
