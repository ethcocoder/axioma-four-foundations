import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { domains, type DomainId } from './domains'

interface UniverseSceneProps {
  activeId: DomainId
  onSelect: (id: DomainId) => void
}

const domainPositions: Record<DomainId, [number, number]> = {
  physics: [-2.25, 1.4],
  biology: [2.25, 1.4],
  chemistry: [-2.25, -1.55],
  mathematics: [2.25, -1.55],
}

function material(color: number, options: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.16,
    metalness: 0.42,
    roughness: 0.3,
    ...options,
  })
}

function makeSphere(radius: number, color: number, detail = 2, options: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.Mesh(new THREE.IcosahedronGeometry(radius, detail), material(color, options))
}

function makeLink(from: THREE.Vector3, to: THREE.Vector3, radius: number, color: number) {
  const direction = to.clone().sub(from)
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, direction.length(), 10, 1),
    material(color, { metalness: 0.52, roughness: 0.28 }),
  )
  mesh.position.copy(from).add(to).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize())
  return mesh
}

function addPhysicsForm(group: THREE.Group, color: number) {
  const core = makeSphere(0.6, color, 3, { metalness: 0.68, roughness: 0.2, emissiveIntensity: 0.3 })
  group.add(core)

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.87, 2),
    new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.3 }),
  )
  group.add(shell)

  const orbitSpecs = [
    { radius: 1.22, x: 0.18, y: 0.2, z: 0.1, speed: 0.18 },
    { radius: 1.08, x: 1.07, y: 0.48, z: -0.55, speed: -0.13 },
    { radius: 1.42, x: 0.78, y: -0.8, z: 0.3, speed: 0.1 },
  ]
  orbitSpecs.forEach((spec, index) => {
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(spec.radius, 0.012, 8, 128),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: index === 0 ? 0.72 : 0.34 }),
    )
    orbit.rotation.set(spec.x, spec.y, spec.z)
    orbit.userData.spin = spec.speed
    group.add(orbit)

    const marker = makeSphere(0.075, color, 1, { emissiveIntensity: 1.35, roughness: 0.18 })
    const angle = index * 2.2
    marker.position.set(Math.cos(angle) * spec.radius, Math.sin(angle) * spec.radius, 0)
    orbit.add(marker)
  })

  const axis = new THREE.Mesh(
    new THREE.TorusGeometry(1.67, 0.007, 6, 180),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.17 }),
  )
  axis.rotation.x = Math.PI / 2
  group.add(axis)
}

function addBiologyForm(group: THREE.Group, color: number) {
  const membrane = new THREE.IcosahedronGeometry(0.69, 4)
  const positions = membrane.attributes.position
  for (let index = 0; index < positions.count; index += 1) {
    const point = new THREE.Vector3().fromBufferAttribute(positions, index)
    const direction = point.clone().normalize()
    const ripple = 0.09 * Math.sin(point.x * 5.2 + point.z * 2.4) * Math.cos(point.y * 4.1)
    point.copy(direction.multiplyScalar(0.76 + ripple))
    positions.setXYZ(index, point.x, point.y, point.z)
  }
  membrane.computeVertexNormals()
  const body = new THREE.Mesh(
    membrane,
    material(color, { metalness: 0.25, roughness: 0.32, transparent: true, opacity: 0.88, emissiveIntensity: 0.26 }),
  )
  group.add(body)
  group.add(makeSphere(0.23, 0xf3ffdd, 2, { emissiveIntensity: 0.78, roughness: 0.24 }))

  const branchPoints = [
    new THREE.Vector3(0.05, 0.38, 0.35),
    new THREE.Vector3(0.61, 0.24, 0.13),
    new THREE.Vector3(0.38, -0.42, 0.08),
    new THREE.Vector3(-0.52, -0.18, 0.22),
    new THREE.Vector3(-0.22, 0.56, -0.12),
    new THREE.Vector3(-0.1, -0.48, -0.4),
  ]
  branchPoints.forEach((point, index) => {
    const node = makeSphere(index % 2 === 0 ? 0.09 : 0.065, color, 2, { emissiveIntensity: 0.68 })
    node.position.copy(point)
    group.add(node)
    group.add(makeLink(new THREE.Vector3(0, 0, 0), point, 0.022, color))
  })

  const cellRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.014, 8, 144),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4 }),
  )
  cellRing.rotation.set(1.02, 0.4, 0.18)
  group.add(cellRing)
}

function addChemistryForm(group: THREE.Group, color: number) {
  const atoms: Array<{ at: [number, number, number]; radius: number; color: number }> = [
    { at: [0, 0, 0], radius: 0.23, color },
    { at: [0.74, 0.17, 0.03], radius: 0.16, color: 0xffd3a5 },
    { at: [-0.72, 0.24, 0.12], radius: 0.18, color: 0xff9a7a },
    { at: [-0.3, -0.7, 0.05], radius: 0.19, color: 0xffc1a1 },
    { at: [0.38, -0.57, -0.18], radius: 0.15, color: 0xffe0b1 },
    { at: [0.12, 0.38, 0.73], radius: 0.17, color: 0xffa486 },
    { at: [-0.62, -0.28, -0.55], radius: 0.14, color: 0xffd4a8 },
  ]
  const connections: Array<[number, number]> = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [2, 6], [3, 6]]
  connections.forEach(([a, b], index) => {
    group.add(makeLink(new THREE.Vector3(...atoms[a].at), new THREE.Vector3(...atoms[b].at), 0.038, index % 2 === 0 ? color : 0xffd3a5))
  })
  atoms.forEach((atom) => {
    const node = makeSphere(atom.radius, atom.color, 2, { metalness: 0.38, roughness: 0.24, emissiveIntensity: 0.35 })
    node.position.set(...atom.at)
    group.add(node)
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(atom.radius * 1.38, 20, 20),
      new THREE.MeshBasicMaterial({ color: atom.color, transparent: true, opacity: 0.11 }),
    )
    halo.position.copy(node.position)
    group.add(halo)
  })

  const reactionRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.14, 0.012, 8, 150),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.31 }),
  )
  reactionRing.rotation.set(0.62, -0.8, 0.36)
  group.add(reactionRing)
}

function addMathematicsForm(group: THREE.Group, color: number) {
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.58, 0.075, 180, 18, 2, 5),
    material(color, { metalness: 0.68, roughness: 0.2, emissiveIntensity: 0.36 }),
  )
  knot.rotation.set(0.35, -0.45, 0.1)
  group.add(knot)

  const polyhedron = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.99, 1),
    new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.36 }),
  )
  polyhedron.rotation.set(0.28, 0.72, 0.32)
  group.add(polyhedron)

  const rings = [0.78, 1.2, 1.48]
  rings.forEach((radius, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, index === 1 ? 0.009 : 0.006, 8, 150),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: index === 1 ? 0.46 : 0.2 }),
    )
    ring.rotation.set(0.8 + index * 0.3, 0.3 + index * 0.4, 0.7)
    ring.userData.spin = index % 2 === 0 ? 0.1 : -0.08
    group.add(ring)
  })

  const center = makeSphere(0.14, 0xf3eeff, 2, { emissiveIntensity: 0.85, roughness: 0.15 })
  group.add(center)
}

function createCharacter(id: DomainId, color: number) {
  const group = new THREE.Group()
  group.userData.domainId = id
  group.userData.userRotationX = 0
  group.userData.angularVelocityX = 0
  group.userData.angularVelocityY = 0
  switch (id) {
    case 'physics':
      addPhysicsForm(group, color)
      break
    case 'biology':
      addBiologyForm(group, color)
      break
    case 'chemistry':
      addChemistryForm(group, color)
      break
    case 'mathematics':
      addMathematicsForm(group, color)
      break
  }
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.domainId = id
    }
  })
  group.add(new THREE.PointLight(color, 5.5, 5.5, 2))
  group.add(new THREE.PointLight(0xffffff, 0.6, 2.3, 2))
  return group
}

function addStarfield(scene: THREE.Scene) {
  const count = 1250
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const palette = [new THREE.Color('#9bc7ef'), new THREE.Color('#fff1d8'), new THREE.Color('#b5aaff')]
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 28
    positions[index * 3 + 1] = (Math.random() - 0.5) * 16
    positions[index * 3 + 2] = -7 + Math.random() * 12
    const color = palette[Math.floor(Math.random() * palette.length)].clone().multiplyScalar(0.28 + Math.random() * 0.72)
    colors[index * 3] = color.r
    colors[index * 3 + 1] = color.g
    colors[index * 3 + 2] = color.b
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const stars = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true, opacity: 0.9, sizeAttenuation: true }),
  )
  scene.add(stars)
  return stars
}

function addOrbitTrace(scene: THREE.Scene) {
  const points: THREE.Vector3[] = []
  for (let index = 0; index <= 240; index += 1) {
    const angle = (index / 240) * Math.PI * 2
    points.push(new THREE.Vector3(0.72 + Math.cos(angle) * 4.15, Math.sin(angle) * 2.2, -1.25))
  }
  const trace = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: '#8798b0', transparent: true, opacity: 0.17 }),
  )
  trace.rotation.z = -0.18
  scene.add(trace)
  return trace
}

export default function UniverseScene({ activeId, onSelect }: UniverseSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef(activeId)
  const selectRef = useRef(onSelect)
  activeRef.current = activeId
  selectRef.current = onSelect

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let disposed = false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 80)
    camera.position.set(0.75, 0, 11.3)
    camera.lookAt(0.75, 0, 0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.setClearColor('#07090d', 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight('#cad7ee', 1.25))
    const keyLight = new THREE.PointLight('#e6dfff', 32, 22, 1.5)
    keyLight.position.set(1.2, 4.2, 5.2)
    scene.add(keyLight)
    const coolRim = new THREE.PointLight('#7ccfff', 24, 18, 1.8)
    coolRim.position.set(-5, -2, 1)
    scene.add(coolRim)

    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 34),
      new THREE.MeshBasicMaterial({
        color: '#b5c7e4',
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    backdrop.position.set(0.5, 0, -18)
    scene.add(backdrop)
    const textureLoader = new THREE.TextureLoader()
    textureLoader.load(
      '/images/rho-ophiuchi.png',
      (texture) => {
        if (disposed) {
          texture.dispose()
          return
        }
        texture.colorSpace = THREE.SRGBColorSpace
        const backgroundMaterial = backdrop.material as THREE.MeshBasicMaterial
        backgroundMaterial.map = texture
        backgroundMaterial.needsUpdate = true
      },
      undefined,
      () => {
        backdrop.visible = false
      },
    )

    const stars = addStarfield(scene)
    const orbitTrace = addOrbitTrace(scene)
    const centerMark = new THREE.Group()
    const centerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.075, 1),
      new THREE.MeshBasicMaterial({ color: '#fff0d4', transparent: true, opacity: 0.86 }),
    )
    const centerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.005, 6, 80),
      new THREE.MeshBasicMaterial({ color: '#fff0d4', transparent: true, opacity: 0.45 }),
    )
    centerHalo.rotation.x = 1.1
    centerMark.add(centerCore, centerHalo)
    centerMark.position.set(0.72, 0, -0.35)
    scene.add(centerMark)

    const characters = domains.map((domain, index) => {
      const group = createCharacter(domain.id, domain.tint)
      const [x, y] = domainPositions[domain.id]
      group.position.set(x + 0.72, y, index % 2 === 0 ? 0.2 : -0.18)
      group.userData.phase = index * 1.52
      scene.add(group)
      return group
    })

    const raycaster = new THREE.Raycaster()
    raycaster.params.Points!.threshold = 0.1
    const pointer = new THREE.Vector2()
    let dragState: {
      pointerId: number
      startX: number
      startY: number
      lastX: number
      lastY: number
      domainId: DomainId
      moved: boolean
    } | null = null

    const domainAtPointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      raycaster.setFromCamera(pointer, camera)
      const intersections = raycaster.intersectObjects(characters, true)
      const hit = intersections.find((entry) => entry.object.userData.domainId)
      return hit?.object.userData.domainId as DomainId | undefined
    }
    const pointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const domainId = domainAtPointer(event)
      if (!domainId) return
      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        domainId,
        moved: false,
      }
      renderer.domElement.setPointerCapture(event.pointerId)
      renderer.domElement.style.cursor = domainId === activeRef.current ? 'grab' : 'pointer'
    }
    const pointerMove = (event: PointerEvent) => {
      if (dragState?.pointerId === event.pointerId && dragState.domainId === activeRef.current) {
        const distance = Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY)
        if (distance > 5) dragState.moved = true
        if (dragState.moved) {
          const group = characters.find((character) => character.userData.domainId === dragState?.domainId)
          if (group) {
            const deltaX = event.clientX - dragState.lastX
            const deltaY = event.clientY - dragState.lastY
            group.rotation.y += deltaX * 0.008
            group.userData.userRotationX = THREE.MathUtils.clamp(
              (group.userData.userRotationX as number) + deltaY * 0.008,
              -1.15,
              1.15,
            )
            group.userData.angularVelocityY = deltaX * 0.002
            group.userData.angularVelocityX = deltaY * 0.001
            renderer.render(scene, camera)
          }
          dragState.lastX = event.clientX
          dragState.lastY = event.clientY
          renderer.domElement.style.cursor = 'grabbing'
          return
        }
      }
      if (!dragState) {
        const domainId = domainAtPointer(event)
        renderer.domElement.style.cursor = domainId ? (domainId === activeRef.current ? 'grab' : 'pointer') : 'default'
      }
    }
    const pointerUp = (event: PointerEvent) => {
      if (dragState?.pointerId !== event.pointerId) return
      const completed = dragState
      dragState = null
      if (!completed.moved) selectRef.current(completed.domainId)
      renderer.domElement.style.cursor = 'default'
    }
    const pointerCancel = (event: PointerEvent) => {
      if (dragState?.pointerId === event.pointerId) dragState = null
      renderer.domElement.style.cursor = 'default'
    }
    renderer.domElement.addEventListener('pointerdown', pointerDown)
    renderer.domElement.addEventListener('pointermove', pointerMove)
    renderer.domElement.addEventListener('pointerup', pointerUp)
    renderer.domElement.addEventListener('pointercancel', pointerCancel)

    const resize = () => {
      const width = host.clientWidth || window.innerWidth
      const height = host.clientHeight || window.innerHeight
      const compact = width < 720
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.position.set(compact ? 0.72 : 0.72, 0, compact ? 13.5 : 11.3)
      camera.fov = compact ? 37 : 39
      camera.lookAt(0.72, 0, 0)
      camera.updateProjectionMatrix()
      const compactPositions: Record<DomainId, [number, number]> = {
        physics: [-1.28, 1.0],
        biology: [1.28, 1.0],
        chemistry: [-1.28, -1.0],
        mathematics: [1.28, -1.0],
      }
      characters.forEach((group) => {
        const [x, y] = (compact ? compactPositions : domainPositions)[group.userData.domainId as DomainId]
        group.position.x = x + 0.72
        group.position.y = y
        group.scale.setScalar(compact ? 0.79 : 1)
      })
      orbitTrace.visible = !compact
      renderer.render(scene, camera)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    resize()

    const clock = new THREE.Clock()
    const cameraFocus = new THREE.Vector2(0.72, 0)
    const animate = () => {
      if (disposed) return
      if (!reducedMotion) {
        const time = clock.getElapsedTime()
        stars.rotation.y = Math.sin(time * 0.025) * 0.012
        centerMark.rotation.z = time * 0.08
        characters.forEach((group) => {
          const phase = group.userData.phase as number
          const selected = activeRef.current === group.userData.domainId
          const [, baseY] = (window.innerWidth < 720 ? {
            physics: [-1.28, 1.0], biology: [1.28, 1.0], chemistry: [-1.28, -1.0], mathematics: [1.28, -1.0],
          } : domainPositions)[group.userData.domainId as DomainId]
          group.position.y = baseY + Math.sin(time * 0.55 + phase) * (selected ? 0.11 : 0.07)
          const isBeingDragged = dragState?.domainId === group.userData.domainId && Boolean(dragState?.moved)
          if (!isBeingDragged) {
            group.userData.angularVelocityX *= 0.92
            group.userData.angularVelocityY *= 0.92
          }
          group.rotation.y += 0.0016 * (selected ? 1 : -0.55) + (group.userData.angularVelocityY as number)
          const idleTilt = Math.sin(time * 0.25 + phase) * 0.045
          const targetTilt = idleTilt + (group.userData.userRotationX as number) + (group.userData.angularVelocityX as number)
          group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetTilt, 0.12)
          const targetScale = (window.innerWidth < 720 ? 0.79 : 1) * (selected ? 1.1 : 0.82)
          const currentScale = group.scale.x
          const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.035)
          group.scale.setScalar(nextScale)
          group.children.forEach((child) => {
            const spin = child.userData.spin as number | undefined
            if (spin) child.rotation.z += spin * 0.004
          })
        })
        const selectedCharacter = characters.find((group) => group.userData.domainId === activeRef.current)
        const focus = selectedCharacter?.position ?? new THREE.Vector3(0.72, 0, 0)
        const compact = window.innerWidth < 720
        const targetX = selectedCharacter ? focus.x - (compact ? 0 : 1.5) : 0.72
        const targetY = selectedCharacter ? focus.y - (compact ? 0.9 : 0) : 0
        cameraFocus.x = THREE.MathUtils.lerp(cameraFocus.x, targetX, 0.035)
        cameraFocus.y = THREE.MathUtils.lerp(cameraFocus.y, targetY, 0.035)
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, cameraFocus.x, 0.035)
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, cameraFocus.y, 0.035)
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, compact ? 10.9 : 8.7, 0.018)
        camera.lookAt(cameraFocus.x, cameraFocus.y, 0)
        orbitTrace.material.opacity = 0.13 + Math.sin(time * 0.3) * 0.03
        renderer.render(scene, camera)
      }
      requestAnimationFrame(animate)
    }
    const frame = requestAnimationFrame(animate)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      renderer.domElement.removeEventListener('pointerdown', pointerDown)
      renderer.domElement.removeEventListener('pointermove', pointerMove)
      renderer.domElement.removeEventListener('pointerup', pointerUp)
      renderer.domElement.removeEventListener('pointercancel', pointerCancel)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((entry) => entry.dispose())
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="universe-scene" ref={hostRef} aria-hidden="true" />
}
