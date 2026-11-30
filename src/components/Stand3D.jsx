import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

// A stylised, fictional exhibition stand rendered live in three.js.
// Mouse position steers the camera; drag to rotate; buttons explode the build and switch lighting.

const HOTSPOTS = [
  { id: 'led', label: 'LED wall', note: '3m video wall — visible from 40m+', pos: [0, 2.05, -2.85] },
  { id: 'reception', label: 'Reception', note: 'Lead capture + welcome', pos: [1.6, 1.2, 1.5] },
  { id: 'pod', label: 'Meeting pod', note: 'Quiet space to close deals', pos: [-1.7, 1.0, 0.6] },
  { id: 'plinths', label: 'Product plinths', note: 'Hands-on demos', pos: [1.9, 1.15, -1.2] },
  { id: 'banner', label: 'Hanging banner', note: 'Brand seen across the hall', pos: [0, 4.15, 0] },
]

function makeTextTexture(text, { w = 1024, h = 256, bg = '#ffffff', fg = '#0d0d0d', font = '600 150px Inter Tight, Inter, Arial', accent } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const g = c.getContext('2d')
  g.fillStyle = bg; g.fillRect(0, 0, w, h)
  if (accent) { g.fillStyle = accent; g.fillRect(0, h - 18, w, 18) }
  g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'
  g.fillText(text, w / 2, h / 2)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}

export default function Stand3D() {
  const mount = useRef(null)
  const labels = useRef({})
  const api = useRef({})
  const [explode, setExplode] = useState(false)
  const [night, setNight] = useState(false)
  const [spin, setSpin] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => { api.current.explode = explode }, [explode])
  useEffect(() => { api.current.night = night }, [night])
  useEffect(() => { api.current.spin = spin }, [spin])
  useEffect(() => { api.current.active = active }, [active])

  useEffect(() => {
    const el = mount.current
    const W = () => el.clientWidth, H = () => el.clientHeight
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(W(), H())
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.35
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const dayFog = new THREE.Color(0xeeebe4), nightFog = new THREE.Color(0x15161a)
    scene.fog = new THREE.Fog(dayFog.clone(), 13, 24)
    const camera = new THREE.PerspectiveCamera(36, W() / H(), 0.1, 100)
    const target = new THREE.Vector3(0, 1.3, 0)

    // Lights
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8d4ca, 1.1); scene.add(hemi)
    const sun = new THREE.DirectionalLight(0xffffff, 1.6)
    sun.position.set(5, 9, 6); sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -8; sun.shadow.camera.right = 8; sun.shadow.camera.top = 8; sun.shadow.camera.bottom = -8
    sun.shadow.bias = -0.0004; sun.shadow.radius = 4
    scene.add(sun)
    const spotL = new THREE.SpotLight(0xffffff, 0, 14, 0.5, 0.6); spotL.position.set(-2, 4.6, 2); spotL.target.position.set(-1.6, 0, 0.5)
    const spotR = new THREE.SpotLight(0xffffff, 0, 14, 0.5, 0.6); spotR.position.set(2, 4.6, 1); spotR.target.position.set(1.8, 0, -1)
    scene.add(spotL, spotL.target, spotR, spotR.target)

    // Materials
    const white = new THREE.MeshStandardMaterial({ color: 0xf7f6f2, roughness: 0.55 })
    const offwhite = new THREE.MeshStandardMaterial({ color: 0xece9e1, roughness: 0.7 })
    const ink = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.4, metalness: 0.2 })
    const lime = new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.55, roughness: 0.4 })
    const wood = new THREE.MeshStandardMaterial({ color: 0xc8a97e, roughness: 0.8 })
    const leaf = new THREE.MeshStandardMaterial({ color: 0x3f5a35, roughness: 0.9 })
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.5, thickness: 0.2 })

    const parts = [] // { obj, base: Vector3, lift: number, id }
    const add = (mesh, lift = 0, id) => { mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh); parts.push({ obj: mesh, base: mesh.position.clone(), lift, id }); return mesh }
    const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    const cyl = (rt, rb, h, m, seg = 40) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m)

    // Venue floor (not part of explode)
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xeeebe4, roughness: 1 })
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), floorMat)
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)

    // Platform
    const platform = box(6.4, 0.14, 6.4, white); platform.position.set(0, 0.07, 0); add(platform, 0)
    const edge = box(6.42, 0.03, 6.42, lime); edge.position.set(0, 0.015, 0); add(edge, 0)

    // L-shaped walls
    const back = box(6.4, 3.4, 0.22, white); back.position.set(0, 1.84, -3.09); add(back, 0.6)
    const side = box(0.22, 3.4, 3.2, offwhite); side.position.set(-3.09, 1.84, -1.6); add(side, 0.6)
    const header = box(6.4, 0.5, 0.26, ink); header.position.set(0, 3.55, -3.07); add(header, 1.2)
    const logoTex = makeTextTexture('denvibes', { bg: '#151515', fg: '#ffffff', font: '600 170px Inter Tight, Inter, Arial' })
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: logoTex })); logo.position.set(0, 3.55, -2.93); add(logo, 1.2)
    const sideTex = makeTextTexture('Get your brand a voice of its own', { w: 2048, h: 256, bg: '#ece9e1', fg: '#151515', font: 'italic 400 110px Georgia, serif' })
    const sideGfx = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.36), new THREE.MeshBasicMaterial({ map: sideTex })); sideGfx.position.set(-2.97, 2.6, -1.6); sideGfx.rotation.y = Math.PI / 2; add(sideGfx, 0.6)

    // LED wall with animated canvas
    const ledCanvas = document.createElement('canvas'); ledCanvas.width = 512; ledCanvas.height = 288
    const ledCtx = ledCanvas.getContext('2d')
    const ledTex = new THREE.CanvasTexture(ledCanvas); ledTex.colorSpace = THREE.SRGBColorSpace
    const ledFrame = box(3.3, 1.95, 0.12, ink); ledFrame.position.set(0, 2.05, -2.93); add(ledFrame, 0.9, 'led')
    const led = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.75), new THREE.MeshBasicMaterial({ map: ledTex, toneMapped: false })); led.position.set(0, 2.05, -2.86); add(led, 0.9, 'led')

    // Reception counter
    const counter = box(1.9, 1.05, 0.75, white); counter.position.set(1.6, 0.66, 1.5); add(counter, 0.4, 'reception')
    const counterTop = box(2.0, 0.06, 0.85, ink); counterTop.position.set(1.6, 1.21, 1.5); add(counterTop, 0.8, 'reception')
    const counterStrip = box(1.92, 0.06, 0.02, lime); counterStrip.position.set(1.6, 0.4, 1.88); add(counterStrip, 0.4, 'reception')
    const screen = box(0.5, 0.32, 0.03, ink); screen.position.set(1.95, 1.42, 1.38); screen.rotation.x = -0.25; add(screen, 1.0, 'reception')

    // Meeting pod
    const rug = cyl(1.15, 1.15, 0.02, offwhite); rug.position.set(-1.7, 0.15, 0.6); add(rug, 0.1, 'pod')
    const table = cyl(0.45, 0.45, 0.05, wood); table.position.set(-1.7, 0.85, 0.6); add(table, 0.9, 'pod')
    const leg = cyl(0.05, 0.08, 0.7, ink); leg.position.set(-1.7, 0.5, 0.6); add(leg, 0.5, 'pod')
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.4
      const seat = cyl(0.22, 0.22, 0.08, ink); seat.position.set(-1.7 + Math.cos(a) * 0.85, 0.62, 0.6 + Math.sin(a) * 0.85); add(seat, 0.6, 'pod')
      const stem = cyl(0.03, 0.03, 0.48, ink); stem.position.set(seat.position.x, 0.38, seat.position.z); add(stem, 0.35, 'pod')
    }

    // Product plinths with glass cases
    ;[[1.2, -1.2], [1.95, -1.2], [2.7, -1.2]].forEach(([x, z], k) => {
      const pl = box(0.5, 0.9 + k * 0.12, 0.5, white); pl.position.set(x, 0.59 + k * 0.06, z); add(pl, 0.3, 'plinths')
      const prod = cyl(0.08, 0.1, 0.26, k === 1 ? lime : ink); prod.position.set(x, 1.17 + k * 0.12, z); add(prod, 1.1, 'plinths')
      const gc = box(0.42, 0.4, 0.42, glass); gc.position.set(x, 1.25 + k * 0.12, z); gc.castShadow = false; add(gc, 1.4, 'plinths')
    })

    // Plants
    ;[[-2.6, -2.5], [2.8, 2.6], [-2.7, 2.7]].forEach(([x, z]) => {
      const pot = cyl(0.22, 0.17, 0.42, ink); pot.position.set(x, 0.35, z); add(pot, 0.2)
      const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), leaf); f.position.set(x, 0.95, z); f.scale.set(1, 1.3, 1); add(f, 0.5)
    })

    // Hanging ring banner
    const ringGroup = new THREE.Group(); ringGroup.position.set(0, 4.15, 0)
    const bannerTex = makeTextTexture('DENVIBES  ·  LET’S VIBE  ·  DENVIBES  ·  LET’S VIBE  ·', { w: 4096, h: 256, bg: '#f7f6f2', fg: '#151515', font: '600 140px Inter Tight, Inter, Arial', accent: '#ccff00' })
    bannerTex.wrapS = THREE.RepeatWrapping
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.55, 80, 1, true), new THREE.MeshStandardMaterial({ map: bannerTex, side: THREE.DoubleSide, roughness: 0.6 }))
    ringGroup.add(ring)
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2
      const wire = cyl(0.008, 0.008, 1.6, ink, 6); wire.position.set(Math.cos(a) * 1.6, 1.07, Math.sin(a) * 1.6); ringGroup.add(wire)
    }
    scene.add(ringGroup); parts.push({ obj: ringGroup, base: ringGroup.position.clone(), lift: 1.6, id: 'banner' })

    // Interaction state
    let px = 0, py = 0, cx = 0, cy = 0, drag = false, dragX = 0, extra = 0, extraT = 0, raf, visible = true, t0 = performance.now()
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      px = ((e.clientX - r.left) / r.width - 0.5) * 2
      py = ((e.clientY - r.top) / r.height - 0.5) * 2
      if (drag) { extraT += (e.clientX - dragX) * 0.01; dragX = e.clientX }
    }
    const onDown = (e) => { drag = true; dragX = e.clientX; el.setPointerCapture?.(e.pointerId) }
    const onUp = () => { drag = false }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)
    const onResize = () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix() }
    window.addEventListener('resize', onResize)

    const tmp = new THREE.Vector3()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const t = (now - t0) / 1000
      const s = api.current

      // camera follows the mouse
      if (s.spin) extraT += 0.004
      extra += (extraT - extra) * 0.08
      cx += (px - cx) * 0.06; cy += (py - cy) * 0.06
      const az = 0.75 + cx * 0.55 + extra
      const el2 = 0.42 - cy * 0.18
      const dist = innerWidth < 700 ? 15 : 12.5
      camera.position.set(Math.sin(az) * Math.cos(el2) * dist, 1.3 + Math.sin(el2) * dist, Math.cos(az) * Math.cos(el2) * dist)
      camera.lookAt(target)

      // explode view
      parts.forEach((p) => {
        // exploded view: lift each layer and push it away from the centre
        const e = s.explode ? 1 : 0
        const len = Math.hypot(p.base.x, p.base.z) || 1
        const out = p.lift * 0.9 * e
        const tx = p.base.x + (p.base.x / len) * out
        const tz = p.base.z + (p.base.z / len) * out
        const ty = p.base.y + p.lift * 2.1 * e
        p.obj.position.x += (tx - p.obj.position.x) * 0.08
        p.obj.position.y += (ty - p.obj.position.y) * 0.08
        p.obj.position.z += (tz - p.obj.position.z) * 0.08
        // gently pop the zone whose hotspot is hovered
        const k = s.active && p.id === s.active ? 1.04 : 1
        p.obj.scale.lerp(tmp.set(k, k, k), 0.15)
      })

      // night mode
      const n = s.night ? 1 : 0
      hemi.intensity += ((s.night ? 0.25 : 1.1) - hemi.intensity) * 0.06
      sun.intensity += ((s.night ? 0.2 : 1.6) - sun.intensity) * 0.06
      spotL.intensity += (n * 60 - spotL.intensity) * 0.06
      spotR.intensity += (n * 60 - spotR.intensity) * 0.06
      lime.emissiveIntensity += ((s.night ? 2.2 : 0.55) - lime.emissiveIntensity) * 0.06
      scene.fog.color.lerp(s.night ? nightFog : dayFog, 0.12)
      floorMat.color.lerp(s.night ? nightFog : dayFog, 0.12)
      renderer.toneMappingExposure += ((s.night ? 1.0 : 1.35) - renderer.toneMappingExposure) * 0.06

      // banner spin + LED animation
      ring.rotation.y = t * 0.25
      const g = ledCtx
      const grd = g.createLinearGradient(0, 0, 512, 288)
      grd.addColorStop(0, '#0d0d0d'); grd.addColorStop(0.5 + Math.sin(t) * 0.3, '#2a2a2a'); grd.addColorStop(1, '#0d0d0d')
      g.fillStyle = grd; g.fillRect(0, 0, 512, 288)
      for (let k = 0; k < 6; k++) {
        g.fillStyle = k % 2 ? 'rgba(204,255,0,.85)' : 'rgba(255,255,255,.12)'
        const x = ((t * 80 + k * 110) % 700) - 100
        g.beginPath(); g.arc(x, 144 + Math.sin(t * 2 + k) * 70, 18 + k * 4, 0, Math.PI * 2); g.fill()
      }
      g.fillStyle = '#fff'; g.font = '600 46px Inter Tight, Inter, Arial'; g.textAlign = 'center'
      g.fillText('LET’S VIBE', 256, 160)
      ledTex.needsUpdate = true

      renderer.render(scene, camera)

      // hotspots follow their 3D points
      HOTSPOTS.forEach((h) => {
        const node = labels.current[h.id]
        if (!node) return
        const part = parts.find((p) => p.id === h.id)
        const dx = part ? part.obj.position.x - part.base.x : 0
        const dy = part ? part.obj.position.y - part.base.y : 0
        const dz = part ? part.obj.position.z - part.base.z : 0
        tmp.set(h.pos[0] + dx, h.pos[1] + dy, h.pos[2] + dz).project(camera)
        node.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * W()}px, ${(-tmp.y * 0.5 + 0.5) * H()}px)`
      })
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', onResize)
      scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach((m) => { m.map?.dispose?.(); m.dispose?.() }) })
      renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className="stand3d">
      <div className={`stand3d__stage glass ${night ? 'is-night' : ''}`} ref={mount} data-cursor="Drag">
        {HOTSPOTS.map((h) => (
          <button
            key={h.id}
            type="button"
            ref={(n) => { labels.current[h.id] = n }}
            className={`hotspot ${active === h.id ? 'is-on' : ''}`}
            onPointerEnter={() => setActive(h.id)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(h.id)}
            onBlur={() => setActive(null)}
            onClick={(e) => { e.stopPropagation(); setActive(active === h.id ? null : h.id) }}
          >
            <span className="hotspot__dot" />
            <span className="hotspot__card"><strong>{h.label}</strong><small>{h.note}</small></span>
          </button>
        ))}
        <span className="stand3d__badge">Concept render · live 3D</span>
      </div>
      <div className="stand3d__controls">
        <button type="button" className={explode ? 'is-active' : ''} onClick={() => setExplode((v) => !v)}>{explode ? 'Assemble' : 'Explode the build'}</button>
        <button type="button" className={night ? 'is-active' : ''} onClick={() => setNight((v) => !v)}>{night ? 'Day lighting' : 'Show-night lighting'}</button>
        <button type="button" className={spin ? 'is-active' : ''} onClick={() => setSpin((v) => !v)}>{spin ? 'Stop rotating' : 'Auto-rotate'}</button>
      </div>
      <p className="demo__hint">Move your mouse to look around · drag to rotate · hover the dots to explore each zone.</p>
    </div>
  )
}
