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
  // Cache glyphs once so pointer movement never triggers text layout.
  const glyphs = [0, 1].map(bit => {
    const tile = document.createElement('canvas')
    tile.width = 12
    tile.height = 18
    const pen = tile.getContext('2d')
    pen.font = 'bold 16px "JetBrains Mono", Consolas, monospace'
    pen.textAlign = 'center'
    pen.fillStyle = '#65caff'
    pen.fillText(String(bit), 6, 14)
    return tile
  })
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
    const frame = source.getImageData(0,0,width,height)
    const smooth = v => { const t=clamp(v); return t*t*(3-2*t) }
    const size = 2
    for (let y=0;y<height;y+=size) {
      const shoulder = smooth((y-680)/220)
      const wave = 17*Math.sin(y*.047)+8*Math.sin(y*.119)+5*Math.sin(y*.26)
      const reach = 692 + wave + 85*shoulder + 58*Math.exp(-(((y-357)/46)**2))
      for(let x=528;x<width;x+=size) {
        const i=(y*width+x)*4
        if(!rgba[i+3]) { frame.data[i+7]=frame.data[i+width*4+3]=frame.data[i+width*4+7]=0; continue }
        const tone=smooth((x-528)/235)
        const breakup=smooth((x-reach+96+13*Math.sin(y*.07+x*.05)+6*Math.sin(x*.17-y*.15))/(151+32*shoulder))
        const lifted=noise()<breakup
        const grain=noise()
        for(let v=0;v<size;v++) for(let u=0;u<size;u++) {
          const j=i+(v*width+u)*4
          const l=(rgba[j]*.28+rgba[j+1]*.6+rgba[j+2]*.12)/255
          const tint=tone*(.94-.24*shoulder)
          const light=(.65+grain*.58)*l
          frame.data[j]=rgba[j]*(1-tint)+tint*light*50
          frame.data[j+1]=rgba[j+1]*(1-tint)+tint*light*186
          frame.data[j+2]=rgba[j+2]*(1-tint)+tint*(light*267+23)
          frame.data[j+3]*=lifted?0:1-tone*(.08+grain*.38)
        }
        if(!lifted || noise()<.70+.14*shoulder)continue
        const travel=4+Math.pow(noise(),1.7)*(95+105*breakup+wave*1.7)
        const angle=(noise()-.5)*1.45-.18+.32*Math.sin(y*.035)+.18*Math.sin(y*.081)
        const light=(rgba[i]+rgba[i+1]+rgba[i+2])/765
        const color=noise()>.83?'#73cdff':'#229be7'
        const glyph = noise() < .30 ? glyphs[noise()<.5?0:1] : null
        const scale = .42 + .35*clamp(travel/110) + noise()*.17
        pixels.push({x,y,color,glyph,scale,travel,angle,phase:noise()*6.28,alpha:(.29+.71*light)*(.42+noise()*.58)*clamp(1-travel/240)*clamp((870+shoulder*120-x)/170)})
      }
    }
    source.putImageData(frame,0,0)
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
      const clearance = .48 + .52 * clamp((y-725)/95)
      ctx.globalAlpha = p.alpha * clamp((width-x)/140) * (1-(1-clearance)*clamp((x-745)/75))
      if (p.glyph) {
        ctx.globalAlpha = clamp(ctx.globalAlpha * (.48 + 1.15*clamp(p.travel/100)))
        const s = p.scale
        ctx.drawImage(p.glyph,x-6*s,y-9*s,12*s,18*s)
      } else {
        ctx.fillStyle = p.color
        ctx.fillRect(Math.round(x),Math.round(y),2,2)
      }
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