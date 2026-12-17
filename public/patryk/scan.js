{
  const face = document.querySelector('.face')
  const photo = face.querySelector('img')
  const hero = face.closest('.hero')
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')
  const base = document.createElement('canvas')
  const source = base.getContext('2d', {willReadFrequently:true})
  const width = 1120, height = 1078
  const pixels = []
  let pointer = 0, target = 0, id = 0, last = 0, visible = false
  const clamp = x => Math.max(0, Math.min(1, x))

  function prepare() {
    canvas.width = base.width = width
    canvas.height = base.height = height
    source.drawImage(photo, 0, 0, width, height)
    const rgba = source.getImageData(0, 0, width, height).data
    // Stable noise keeps the portrait still between frames.
    let seed = 193
    const noise = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
    const size = 5
    for (let y = 0; y < height; y += size) {
      for (let x = 535; x < width; x += size) {
        const i = 4 * (y * width + x)
        if (rgba[i + 3] < 60) continue
        // Ease the transition around the eye, then break up the outer silhouette.
        const eye = Math.exp(-(((x-641)/65)**2 + ((y-360)/42)**2))
        const strength = clamp((x-535)/260) * (1-.52*eye)
        if (noise() > strength ** 1.48) continue
        source.clearRect(x,y,size,size)
        const light = (rgba[i]+rgba[i+1]+rgba[i+2])/765
        const value = clamp(.15 + light*.63 + noise()*.35)
        const color = 'rgb('+Math.round(104*value)+','+Math.round(73+171*value)+','+Math.round(156+99*value)+')'
        if (noise() > strength*.93) {
          source.fillStyle = color
          source.fillRect(x,y,size,size)
          continue
        }
        const travel = strength**2 * (6 + noise()**2 * 200)
        const angle = (noise()-.5)*3.9
        pixels.push({x,y,color,travel,angle,phase:noise()*6.28,alpha:.45+noise()*.55})
      }
    }
    face.append(canvas)
    paint(0)
    face.classList.add('ready')
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }).observe(face)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange',sync)
    hero.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch' || !motion.matches) return
      const box = face.getBoundingClientRect()
      target = clamp((e.clientX-box.left)/box.width)*2-1
    })
    hero.addEventListener('pointerleave', () => { target = 0 })
  }

  function paint(time) {
    ctx.clearRect(0,0,width,height)
    ctx.globalAlpha = 1
    ctx.drawImage(base,0,0)
    for (const p of pixels) {
      const sway = Math.sin(time + p.phase) - Math.sin(p.phase)
      const length = p.travel*(1 + .09*sway + .24*pointer)
      const angle = p.angle + .045*sway + .12*pointer
      const x = p.x + Math.cos(angle)*length
      const y = p.y + Math.sin(angle)*length
      const clearance = .22 + .78 * clamp((y-725)/95)
      ctx.globalAlpha = p.alpha * clamp((width-x)/140) * (1-(1-clearance)*clamp((x-745)/75))
      ctx.fillStyle = p.color
      ctx.fillRect(Math.round(x),Math.round(y),4,4)
    }
  }

  function tick(now) {
    if (now-last >= 1000/30) {
      pointer += (target-pointer)*.12
      paint(now*.0008)
      last = now
    }
    id = requestAnimationFrame(tick)
  }

  function sync() {
    cancelAnimationFrame(id)
    if (!motion.matches) {
      pointer = target = 0
      paint(0)
    } else if (visible && !document.hidden) id = requestAnimationFrame(tick)
  }

  if (ctx && source && 'IntersectionObserver' in window) {
    photo.decode().then(prepare).catch(() => face.classList.remove('ready'))
  }
}