import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Dossier3DBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Honor prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene with exponential depth fog matching dossier background
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0d0f, 0.026);

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 9, 24);
    camera.lookAt(0, 0, 0);

    // High performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0d0f, 0);
    container.appendChild(renderer.domElement);

    // 1. Digital Wireframe Grid Wave (Topological Plane)
    const gridWidth = 72;
    const gridHeight = 72;
    const gridSegments = 40;
    const gridGeometry = new THREE.PlaneGeometry(
      gridWidth,
      gridHeight,
      gridSegments,
      gridSegments
    );
    gridGeometry.rotateX(-Math.PI / 2.25);
    gridGeometry.translate(0, -6.5, -6);

    const posAttribute = gridGeometry.attributes.position;
    const originalPositions = new Float32Array(posAttribute.array.length);
    originalPositions.set(posAttribute.array);

    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x00e588,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    scene.add(gridMesh);

    // 2. Floating Distributed Node Constellation (Point Cloud)
    const particleCount = 130;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 55;
      particlePositions[i * 3 + 1] = Math.random() * 22 - 4;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 55 - 5;

      particleVelocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.012,
      });
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00e588,
      size: 0.45,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 3. Dynamic Connecting Filaments (Network Mesh)
    const maxConnections = 65;
    const linePositions = new Float32Array(maxConnections * 2 * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00e588,
      transparent: true,
      opacity: 0.09,
      blending: THREE.AdditiveBlending,
    });
    const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineMesh);

    // Mouse tracking with lerp dampening
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Visibility change handler (pauses render loop when tab is backgrounded)
    let isVisible = true;
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const time = clock.getElapsedTime();

      // Smooth mouse lerping
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Parallax camera tilt
      camera.position.x = mouseX * 2.8;
      camera.position.y = 9 + mouseY * 1.6;
      camera.lookAt(0, 0, 0);

      if (!prefersReducedMotion) {
        // Topological terrain wave equation
        const positions = gridGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
          const u = originalPositions[i];
          const v = originalPositions[i + 1];
          const wave =
            Math.sin(u * 0.14 + time * 0.75) * Math.cos(v * 0.14 + time * 0.55) * 1.35 +
            Math.sin((u + v) * 0.07 + time * 0.45) * 0.85;
          positions[i + 2] = originalPositions[i + 2] + wave;
        }
        gridGeometry.attributes.position.needsUpdate = true;

        // Floating node constellation
        const pPositions = particleGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          pPositions[i * 3] += particleVelocities[i].x;
          pPositions[i * 3 + 1] += particleVelocities[i].y;
          pPositions[i * 3 + 2] += particleVelocities[i].z;

          // Spatial boundary wrap
          if (Math.abs(pPositions[i * 3]) > 27) particleVelocities[i].x *= -1;
          if (pPositions[i * 3 + 1] > 18 || pPositions[i * 3 + 1] < -4)
            particleVelocities[i].y *= -1;
          if (Math.abs(pPositions[i * 3 + 2]) > 27) particleVelocities[i].z *= -1;
        }
        particleGeometry.attributes.position.needsUpdate = true;

        // Dynamic connecting filaments between nearest nodes
        let lineIdx = 0;
        const connectionDistance = 8.5;
        for (let i = 0; i < particleCount && lineIdx < maxConnections * 6; i++) {
          for (let j = i + 1; j < particleCount && lineIdx < maxConnections * 6; j++) {
            const dx = pPositions[i * 3] - pPositions[j * 3];
            const dy = pPositions[i * 3 + 1] - pPositions[j * 3 + 1];
            const dz = pPositions[i * 3 + 2] - pPositions[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < connectionDistance) {
              linePositions[lineIdx++] = pPositions[i * 3];
              linePositions[lineIdx++] = pPositions[i * 3 + 1];
              linePositions[lineIdx++] = pPositions[i * 3 + 2];
              linePositions[lineIdx++] = pPositions[j * 3];
              linePositions[lineIdx++] = pPositions[j * 3 + 1];
              linePositions[lineIdx++] = pPositions[j * 3 + 2];
            }
          }
        }
        for (let i = lineIdx; i < maxConnections * 6; i++) {
          linePositions[i] = 0;
        }
        lineGeometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    // Comprehensive Resource Disposal
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      gridGeometry.dispose();
      gridMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-75 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
};
