import { useEffect, useRef } from 'react'

const vertex = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'

// Folded fabric: a warped height field, lit from the side.
const fragment = `
precision highp float;
uniform vec2 size; uniform vec2 mouse; uniform float time; uniform float day;
float cloth(vec2 p) {
  for (float i = 1.; i < 5.; i++) {
    p.x += .62 / i * sin(i * 1.25 * p.y + time * .11 + i * 1.7);
    p.y += .46 / i * cos(i * 1.45 * p.x - time * .08 + i * .9);
  }
  return sin(p.x * 1.9 + p.y * 1.3) * .5 + sin(p.x * .8 - p.y * 2.1) * .28;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = (uv - .5) * vec2(size.x / size.y, 1.) * 1.9;
  vec2 m = (mouse - .5) * vec2(size.x / size.y, 1.) * 1.9;
  float near = exp(-dot(p - m, p - m) * 1.6);
  p += normalize(p - m + .001) * near * .16;
  float e = .012;
  float h = cloth(p);
  vec3 n = normalize(vec3((h - cloth(p + vec2(e, 0.))) / e, (h - cloth(p + vec2(0., e))) / e, 1.5));
  vec3 light = normalize(vec3(-.55 + (mouse.x - .5) * .9, .6 + (mouse.y - .5) * .7, .75));
  float d = max(dot(n, light), 0.);
  float s = pow(max(dot(reflect(-light, n), vec3(0., 0., 1.)), 0.), 16.);
  vec3 gold = vec3(.773, .643, .427);
  vec3 night = vec3(.045, .043, .042) + vec3(.10, .092, .082) * d * d + gold * s * (.26 + near * .3);
  vec3 ivory = mix(vec3(.79, .73, .64), vec3(.975, .96, .935), smoothstep(.05, .95, d)) + s * .05;
  gl_FragColor = vec4(mix(night, ivory, day), 1.);
}`

export default function Silk() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return
    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0)
    const at = (name: string) => gl.getUniformLocation(program, name)
    const [size, mouse, time, day] = ['size', 'mouse', 'time', 'day'].map(at)

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    const goal = { x: 0.62, y: 0.6 }
    const now = { ...goal }
    let tone = root.dataset.theme === 'light' ? 1 : 0
    let frame = 0

    const paint = (ms: number) => {
      const light = root.dataset.theme === 'light' ? 1 : 0
      tone = still ? light : tone + (light - tone) * 0.12
      now.x += (goal.x - now.x) * 0.05
      now.y += (goal.y - now.y) * 0.05
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(size, canvas.width, canvas.height)
      gl.uniform2f(mouse, now.x, now.y)
      gl.uniform1f(time, still ? 20 : 20 + ms / 1000)
      gl.uniform1f(day, tone)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (ms: number) => { paint(ms); frame = requestAnimationFrame(loop) }
    const fit = () => {
      const scale = Math.min(1, 1100 / Math.max(canvas.clientWidth, 1))
      canvas.width = Math.max(1, canvas.clientWidth * scale)
      canvas.height = Math.max(1, canvas.clientHeight * scale)
      paint(performance.now())
    }
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      goal.x = (e.clientX - b.x) / b.width
      goal.y = 1 - (e.clientY - b.y) / b.height
    }

    const resize = new ResizeObserver(fit)
    resize.observe(canvas)
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    seen.observe(canvas)
    const mode = new MutationObserver(() => { if (still) paint(0) })
    mode.observe(root, { attributeFilter: ['data-theme'] })
    if (!still) addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      mode.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas className="silk" ref={ref} aria-hidden="true" />
}
