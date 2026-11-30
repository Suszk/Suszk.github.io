import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// The minimal concept bottle rendered live. Mouse turns it, drag spins it,
// "Press" pushes the button and releases one dose. Finishes swap glass, liquid and cap.

const FINISHES = {
  frost: { name: 'Frosted white', glass: 0xd2cdc5, rough: 0.5, trans: 0.18, liquid: 0xf5efe2, cap: 0x9c948a, ink: '#0d0d0d' },
  sand: { name: 'Sand', glass: 0xc4ad8b, rough: 0.5, trans: 0.15, liquid: 0xe9d3a8, cap: 0x6f665c, ink: '#0d0d0d' },
  clear: { name: 'Clear + lime', glass: 0xffffff, rough: 0.03, trans: 0.95, liquid: 0xccff00, cap: 0x141414, ink: '#0d0d0d' },
}

// Small vertical wordmark printed near the base, like the concept render
function markTexture(ink) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024
  const g = c.getContext('2d')
  g.clearRect(0, 0, 256, 1024)
  g.translate(128, 900); g.rotate(-Math.PI / 2)
  g.fillStyle = ink; g.font = '400 92px Inter, Helvetica, Arial'; g.textBaseline = 'middle'
  g.fillText('botanica', 0, 0)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

export default function Bottle3D() {
  const mount = useRef(null)
  const api = useRef({ finish: 'frost', squeeze: 0 })
  const [finish, setFinish] = useState('frost')
  useEffect(() => { api.current.finish = finish; api.current.apply?.(finish) }, [finish])

  useEffect(() => {
    const el = mount.current
    const W = () => el.clientWidth, H = () => el.clientHeight
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(W(), H())
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.82
    renderer.shadowMap.enabled = true
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.7
    const camera = new THREE.PerspectiveCamera(32, W() / H(), 0.1, 50)
    camera.position.set(0, 4.6, 7.6)

    const key = new THREE.DirectionalLight(0xfff4e6, 2.2); key.position.set(-4, 5, 3); key.castShadow = true
    key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6
    scene.add(key, new THREE.AmbientLight(0xffffff, 0.35))

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.16 }))
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground)

    const bottle = new THREE.Group(); scene.add(bottle)

    // Minimal bottle: heavy clear base + frosted straight cylinder + flush cap with a push button
    const R = 0.56
    const baseMat = new THREE.MeshPhysicalMaterial({ color: 0xdfe6e4, transmission: 0.85, thickness: 2, roughness: 0.04, ior: 1.5, clearcoat: 1, attenuationColor: new THREE.Color(0xbfd0cc), attenuationDistance: 0.8 })
    const baseGeo = new THREE.LatheGeometry([[0, 0], [R - 0.05, 0], [R, 0.05], [R, 0.36], [0, 0.36]].map(([x, y]) => new THREE.Vector2(x, y)), 96)
    const base = new THREE.Mesh(baseGeo, baseMat); base.castShadow = true; bottle.add(base)
    const glass = new THREE.MeshPhysicalMaterial({ transmission: 0.55, thickness: 0.5, roughness: 0.55, ior: 1.5, clearcoat: 0.3, clearcoatRoughness: 0.4, side: THREE.DoubleSide })
    const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 2.24, 96, 1, true), glass); body.position.y = 0.36 + 1.12; body.castShadow = true; bottle.add(body)

    const liquidMat = new THREE.MeshPhysicalMaterial({ transmission: 0.4, roughness: 0.3, thickness: 1, ior: 1.33 })
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.04, R - 0.04, 1.5, 64), liquidMat); liquid.position.y = 0.36 + 0.75; bottle.add(liquid)
    const pipette = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 2.0, 24), new THREE.MeshPhysicalMaterial({ transmission: 1, roughness: 0.05, thickness: 0.1 }))
    pipette.position.y = 1.6; bottle.add(pipette)

    // vertical wordmark decal
    const labelMat = new THREE.MeshBasicMaterial({ map: markTexture('#0d0d0d'), transparent: true, depthWrite: false })
    const label = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 1.1, 32, 1, true, Math.PI * 0.42, Math.PI * 0.14), labelMat)
    label.position.y = 0.95; bottle.add(label)

    // cap sleeve (flush with the body) + push button
    const capMat = new THREE.MeshStandardMaterial({ color: 0x9c948a, roughness: 0.8, metalness: 0 })
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.78, 96), capMat); cap.position.y = 2.6 + 0.39; cap.castShadow = true; bottle.add(cap)
    const seam = new THREE.Mesh(new THREE.TorusGeometry(R, 0.006, 8, 96), new THREE.MeshStandardMaterial({ color: 0x3a3631, roughness: 0.9 })); seam.rotation.x = Math.PI / 2; seam.position.y = 2.6; bottle.add(seam)
    const btnMat = new THREE.MeshStandardMaterial({ color: 0x8a8278, roughness: 0.7 })
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 64), btnMat); bulb.position.y = 3.43; bulb.castShadow = true; bottle.add(bulb)
    const collarMat = capMat

    // Drop + splash ring
    const dropMat = new THREE.MeshPhysicalMaterial({ transmission: 0.6, roughness: 0.05, thickness: 0.3, color: 0xf5efe2 })
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), dropMat); drop.visible = false; scene.add(drop)
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.08, 48), new THREE.MeshBasicMaterial({ color: 0xe0a33a, transparent: true, opacity: 0 }))
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; scene.add(ring)

    const apply = (id) => {
      const f = FINISHES[id]
      glass.color.set(f.glass); glass.roughness = f.rough; glass.transmission = f.trans
      liquidMat.color.set(f.liquid); dropMat.color.set(f.liquid); ring.material.color.set(f.liquid)
      capMat.color.set(f.cap); btnMat.color.set(f.cap).multiplyScalar(0.85)
      labelMat.map?.dispose(); labelMat.map = markTexture(f.ink); labelMat.needsUpdate = true
    }
    api.current.apply = apply
    apply(api.current.finish)

    let px = 0, py = 0, cx = 0, cy = 0, spin = 0, spinT = 0, drag = null, raf, visible = true, squeezeT = -1, dropY = 0, dropV = 0, ringT = -1, last = performance.now()
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      px = ((e.clientX - r.left) / r.width - 0.5) * 2
      py = ((e.clientY - r.top) / r.height - 0.5) * 2
      if (drag !== null) { spinT += (e.clientX - drag) * 0.012; drag = e.clientX }
    }
    const onDown = (e) => { drag = e.clientX }
    const onUp = () => { drag = null }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp)
    api.current.squeeze = () => { if (squeezeT < 0) squeezeT = 0 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(el)
    const onResize = () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix() }
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize); ro.observe(el)

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!visible) return
      cx += (px - cx) * 0.08; cy += (py - cy) * 0.08
      spinT += dt * 0.25
      spin += (spinT - spin) * 0.1
      bottle.rotation.y = spin + cx * 0.9
      bottle.rotation.x = cy * 0.12
      bottle.position.y = Math.sin(now / 900) * 0.04
      camera.position.x = cx * 0.5
      camera.lookAt(0, 1.6, 0)

      // squeeze animation → drop
      if (squeezeT >= 0) {
        squeezeT += dt
        const k = squeezeT < 0.25 ? squeezeT / 0.25 : Math.max(0, 1 - (squeezeT - 0.25) / 0.35)
        bulb.position.y = 3.43 - k * 0.07
        if (squeezeT > 0.25 && !drop.visible) {
          drop.visible = true; dropV = 0
          drop.position.set(0.95, 2.2, 0.3); dropY = 2.2
        }
        if (squeezeT > 0.6) squeezeT = -1
      }
      if (drop.visible) {
        dropV += 9.8 * dt; dropY -= dropV * dt
        drop.position.y = dropY; drop.scale.set(1, 1 + Math.min(0.6, dropV * 0.05), 1)
        if (dropY <= 0.06) { drop.visible = false; ring.position.x = drop.position.x; ring.position.z = drop.position.z; ringT = 0 }
      }
      if (ringT >= 0) {
        ringT += dt
        ring.scale.setScalar(1 + ringT * 8); ring.material.opacity = Math.max(0, 0.7 - ringT * 1.4)
        if (ringT > 0.6) ringT = -1
      }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp); window.removeEventListener('resize', onResize); ro.disconnect()
      scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach((m) => { m.map?.dispose?.(); m.dispose?.() }) })
      pmrem.dispose(); renderer.dispose(); el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className="bottle3d">
      <div className="bottle3d__stage" ref={mount} data-cursor="Spin">
        <span className="stand3d__badge">Concept render · live 3D</span>
      </div>
      <div className="stand3d__controls">
        {Object.entries(FINISHES).map(([id, f]) => (
          <button key={id} type="button" className={finish === id ? 'is-active' : ''} onClick={() => setFinish(id)}>
            <i className="swatch" style={{ background: `#${f.glass.toString(16).padStart(6, '0')}` }} /> {f.name}
          </button>
        ))}
        <button type="button" className="squeeze" onClick={() => api.current.squeeze?.()}>Press for one dose</button>
      </div>
    </div>
  )
}
