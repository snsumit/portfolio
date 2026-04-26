import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    const W = window.innerWidth
    const H = window.innerHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ─── Particles Field ───────────────────────────────────────
    const particleCount = 2000
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    const colorA = new THREE.Color('#00E5FF')
    const colorB = new THREE.Color('#A855F7')
    const colorC = new THREE.Color('#10B981')

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      const rand = Math.random()
      const c = rand < 0.5 ? colorA : rand < 0.8 ? colorB : colorC
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      sizes[i] = Math.random() * 2.5 + 0.5
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ─── Floating Geometric Shapes ──────────────────────────────
    const shapes = []

    const createShape = (geometry, color, position, wireframe = true) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        wireframe,
        transparent: true,
        opacity: wireframe ? 0.15 : 0.06,
        emissive: color,
        emissiveIntensity: 0.3,
      })
      const mesh = new THREE.Mesh(geometry, mat)
      mesh.position.set(...position)
      mesh.userData = {
        rotSpeed: (Math.random() - 0.5) * 0.005,
        floatSpeed: Math.random() * 0.002 + 0.001,
        floatOffset: Math.random() * Math.PI * 2,
      }
      scene.add(mesh)
      shapes.push(mesh)
      return mesh
    }

    // Icosahedron (hero area)
    createShape(new THREE.IcosahedronGeometry(1.8, 1), 0x00E5FF, [3, 0.5, -3])
    createShape(new THREE.IcosahedronGeometry(1.2, 1), 0xA855F7, [-4, -1, -4])

    // Octahedron
    createShape(new THREE.OctahedronGeometry(1.4), 0x00E5FF, [-3, 2, -2])
    createShape(new THREE.OctahedronGeometry(0.8), 0x10B981, [4, -2, -5])

    // Torus
    const torusGeo = new THREE.TorusGeometry(1.2, 0.04, 16, 100)
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x00E5FF,
      transparent: true,
      opacity: 0.25,
      emissive: 0x00E5FF,
      emissiveIntensity: 0.5,
    })
    const torus = new THREE.Mesh(torusGeo, torusMat)
    torus.position.set(3.5, 1.5, -2)
    torus.userData = { rotSpeed: 0.008, floatSpeed: 0.001, floatOffset: 0 }
    scene.add(torus)
    shapes.push(torus)

    // Torus knot (background accent)
    const knotGeo = new THREE.TorusKnotGeometry(0.8, 0.12, 100, 8)
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xA855F7,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
      emissive: 0xA855F7,
      emissiveIntensity: 0.3,
    })
    const knot = new THREE.Mesh(knotGeo, knotMat)
    knot.position.set(-4, -2.5, -3)
    knot.userData = { rotSpeed: 0.006, floatSpeed: 0.0015, floatOffset: 1 }
    scene.add(knot)
    shapes.push(knot)

    // ─── Grid Plane ─────────────────────────────────────────────
    const gridHelper = new THREE.GridHelper(30, 30, 0x00E5FF, 0x00E5FF)
    gridHelper.position.y = -5
    gridHelper.material.transparent = true
    gridHelper.material.opacity = 0.06
    scene.add(gridHelper)

    // ─── Ambient & Point Lights ─────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambient)

    const cyanLight = new THREE.PointLight(0x00E5FF, 3, 15)
    cyanLight.position.set(3, 3, 3)
    scene.add(cyanLight)

    const violetLight = new THREE.PointLight(0xA855F7, 2, 15)
    violetLight.position.set(-3, -3, 3)
    scene.add(violetLight)

    // ─── Connection Lines Between Particles ─────────────────────
    const linePositions = []
    const lineColors = []
    const maxDist = 3.5
    const lineColorA = new THREE.Color('#00E5FF')

    for (let i = 0; i < 120; i++) {
      const ax = (Math.random() - 0.5) * 18
      const ay = (Math.random() - 0.5) * 18
      const az = (Math.random() - 0.5) * 18
      const bx = ax + (Math.random() - 0.5) * maxDist
      const by = ay + (Math.random() - 0.5) * maxDist
      const bz = az + (Math.random() - 0.5) * maxDist

      linePositions.push(ax, ay, az, bx, by, bz)
      lineColors.push(lineColorA.r, lineColorA.g, lineColorA.b, lineColorA.r, lineColorA.g, lineColorA.b)
    }

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3))
    lineGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(lineColors), 3))

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const linesMesh = new THREE.LineSegments(lineGeo, lineMat)
    scene.add(linesMesh)

    // ─── Mouse Parallax ─────────────────────────────────────────
    let mouseX = 0, mouseY = 0
    let targetX = 0, targetY = 0

    const onMouseMove = (e) => {
      mouseX = (e.clientX / W - 0.5) * 2
      mouseY = (e.clientY / H - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ─── Scroll Parallax ────────────────────────────────────────
    let scrollY = 0
    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll)

    // ─── Animation Loop ──────────────────────────────────────────
    const clock = new THREE.Clock()
    let animId

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.04
      targetY += (mouseY - targetY) * 0.04

      camera.position.x = targetX * 0.8
      camera.position.y = -targetY * 0.6 - scrollY * 0.001
      camera.lookAt(scene.position)

      // Rotate particles slowly
      particles.rotation.y = t * 0.03
      particles.rotation.x = t * 0.015

      // Lines slow rotation
      linesMesh.rotation.y = t * 0.02

      // Animate each shape
      shapes.forEach((shape) => {
        const { rotSpeed, floatSpeed, floatOffset } = shape.userData
        shape.rotation.x += rotSpeed
        shape.rotation.y += rotSpeed * 0.7
        shape.position.y += Math.sin(t * floatSpeed * 60 + floatOffset) * 0.002
      })

      // Animate lights
      cyanLight.position.x = Math.sin(t * 0.5) * 4
      cyanLight.position.y = Math.cos(t * 0.3) * 3
      violetLight.position.x = Math.cos(t * 0.4) * 4
      violetLight.position.y = Math.sin(t * 0.6) * 3

      renderer.render(scene, camera)
    }

    animate()

    // ─── Resize ──────────────────────────────────────────────────
    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      id="three-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}
