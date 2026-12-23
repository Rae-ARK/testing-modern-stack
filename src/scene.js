import {
  Scene,
  Group,
  OrthographicCamera,
  WebGLRenderer,
  Color,
  Vector3,
  CatmullRomCurve3,
  BoxGeometry,
  EdgesGeometry,
  LineSegments,
  LineBasicMaterial,
  MeshBasicMaterial,
  Mesh,
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  ShaderMaterial,
  AdditiveBlending,
  SphereGeometry,
} from 'three'

// Coordinates stay aligned with the HTML annotations at every viewport size.
export function createScene(canvas, gl, initial, motion) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  const scene = new Scene(),
    rig = new Group()
  const camera = new OrthographicCamera(-6, 6, 3.5, -3.5, 0.1, 50)
  camera.position.z = 15
  scene.add(rig)
  const v = (...xyz) => new Vector3(...xyz)
  const clock = { value: 0 },
    blend = { value: initial ? 1 : 0 }
  let seed = 173
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const lanes = []
  const surfaces = []
  const orange = 0xff8848,
    blue = 0x58caff
  function wafer(x, y, size, count, colour, angle) {
    const group = new Group()
    group.position.set(x, y, 0)
    group.rotation.set(0.38, angle, -0.12)
    rig.add(group)
    const shape = new BoxGeometry(0.065, size, size * 0.83)
    const edges = new EdgesGeometry(shape)
    for (let i = 0; i < count; i++) {
      const plane = new Mesh(
        shape,
        new MeshBasicMaterial({
          color: 0x214267,
          transparent: true,
          opacity: 0.36,
          depthWrite: false,
        }),
      )
      plane.position.x = (i - (count - 1) / 2) * 0.19
      const edge = new LineSegments(
        edges,
        new LineBasicMaterial({ color: colour, transparent: true, opacity: 0.76 }),
      )
      plane.add(edge)
      group.add(plane)
    }
    const coords = []
    for (let i = 0; i < 23; i++)
      for (let j = 0; j < 19; j++) {
        coords.push((count - 1) * 0.095 + 0.04, ((i - 11) * size) / 24, ((j - 9) * size) / 24)
      }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(coords, 3))
    const material = new ShaderMaterial({
      uniforms: { t: clock, c: { value: new Color(colour) }, strength: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      vertexShader: `uniform float t; varying float lum;
        void main(){
          lum=.48+.43*sin(5.*position.y+7.*position.z-2.*t);
          gl_PointSize=2.4;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `uniform float strength;uniform vec3 c;varying float lum;
        void main(){gl_FragColor=vec4(c,lum*strength);}`,
    })
    group.add(new Points(geo, material))
    surfaces.push({ group, material, angle })
    return group
  }
  wafer(-1, 0, 2.52, 7, 0xb9deff, -0.8)
  wafer(4.36, 1.68, 0.94, 4, blue, -0.73)
  wafer(4.36, -1.68, 0.94, 4, orange, -0.73)
  const source = new Mesh(new SphereGeometry(0.11), new MeshBasicMaterial({ color: 0xe3f5ff }))
  source.position.x = -5.12
  rig.add(source)
  // A line bundle gives the paths depth. Particles follow those exact curves on the GPU.
  for (const branch of [0, 1, -1]) {
    const colour = branch === 0 ? 0x93cbff : branch > 0 ? blue : orange
    const points = [],
      phases = [],
      segments = []
    const lineMaterial = new LineBasicMaterial({
      color: colour,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })
    for (let strand = 0; strand < 64; strand++) {
      const a = random() * Math.PI * 2,
        radius = Math.sqrt(random())
      const dy = Math.cos(a) * radius,
        dz = Math.sin(a) * radius
      const curve = new CatmullRomCurve3(
        (branch === 0
          ? [
              [-5.12, 0, 0],
              [-4.12, 0.56 * dy, 0.6 * dz],
              [-2.9, 0.3 * dz, 0.58 * dy],
              [-1, 0.72 * dy, 0.72 * dz],
            ]
          : [
              [-1, 0.72 * dy, 0.72 * dz],
              [0.62, 0.35 * branch + 0.45 * dz, 0.55 * dy],
              [2.5, 1.46 * branch + 0.5 * dy, 0.65 * dz],
              [4.36, branch * 1.68 + 0.2 * dz, 0.22 * dy],
            ]
        ).map((p) => v(...p)),
      )
      const path = curve.getPoints(90)
      for (let i = 1; i < path.length; i++) segments.push(path[i - 1], path[i])
      const offset = random()
      path.forEach((p, i) => {
        points.push(p.x, p.y, p.z)
        phases.push(i / 90, offset)
      })
    }
    rig.add(new LineSegments(new BufferGeometry().setFromPoints(segments), lineMaterial))
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
    geometry.setAttribute('phase', new Float32BufferAttribute(phases, 2))
    const material = new ShaderMaterial({
      uniforms: { t: clock, strength: { value: 1 }, c: { value: new Color(colour) } },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      vertexShader: `attribute vec2 phase; uniform float t; varying float lum;
        void main(){
          lum=pow(fract(phase.x-0.32*t+phase.y),22.);
          gl_PointSize=1.+lum*6.;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `uniform vec3 c;uniform float strength;varying float lum;
        void main(){float d=length(gl_PointCoord-vec2(.5));gl_FragColor=vec4(c,(1.-smoothstep(.0,.5,d))*lum*strength);}`,
    })
    rig.add(new Points(geometry, material))
    lanes.push({ branch, material, lineMaterial })
  }
  let focus = null,
    goal = blend.value,
    frame = 0,
    prev = 0,
    inView = true,
    dead = false,
    tilt = 0
  function draw(now = 0) {
    frame = 0
    if (dead || !inView || document.hidden) return
    const dt = motion && prev ? Math.min(0.05, Math.max(0, (now - prev) / 1000)) : 0
    prev = now
    clock.value += dt
    blend.value = motion ? goal + (blend.value - goal) * Math.exp(-dt * 8) : goal
    for (const { branch, material, lineMaterial } of lanes) {
      const k = branch === 0 ? 1 : branch === 1 ? 1 - blend.value : blend.value
      material.uniforms.strength.value = k * 1.35
      lineMaterial.opacity = 0.016 + 0.115 * k
    }
    source.scale.setScalar(focus === 0 ? 1.85 : 1)
    surfaces.forEach(({ group, angle, material }, i) => {
      group.scale.setScalar(focus === i + 1 ? 1.15 : 1)
      group.rotation.y = angle + tilt + 0.12 * Math.sin(clock.value * 0.75 + i)
      material.uniforms.strength.value =
        i === 0 ? 1 : 0.16 + 0.84 * (i === 1 ? 1 - blend.value : blend.value)
    })
    renderer.render(scene, camera)
    if (motion) frame = requestAnimationFrame(draw)
  }
  function refresh() {
    cancelAnimationFrame(frame)
    prev = 0
    draw()
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    refresh()
  }
  function move(e) {
    if (motion) tilt = e.type === 'pointerleave' ? 0 : (e.offsetX / canvas.clientWidth - 0.5) * 0.62
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  document.addEventListener('visibilitychange', refresh)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerleave', move)
  resize()
  return {
    inspect(value) {
      focus = value
      refresh()
    },
    route(next) {
      goal = next ? 1 : 0
      refresh()
    },
    visible(value) {
      inView = value
      refresh()
    },
    setMotion(value) {
      motion = value
      refresh()
    },
    dispose() {
      dead = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', move)
      const resources = new Set()
      scene.traverse((o) => {
        if (o.geometry) resources.add(o.geometry)
        if (o.material) resources.add(o.material)
      })
      resources.forEach((resource) => resource.dispose())
      renderer.dispose()
    },
  }
}
