{
  const hero = document.querySelector('.hero')
  const face = document.querySelector('.face')
  const motion = matchMedia('(prefers-reduced-motion:no-preference) and (pointer:fine)')
  function move(x) {
    face.style.setProperty('--cut', x + '%')
  }
  hero.addEventListener('pointermove', event => {
    if (!motion.matches) return
    const box = face.getBoundingClientRect()
    move(Math.min(78, Math.max(22, (event.clientX - box.left) * 100 / box.width)))
  })
  hero.addEventListener('pointerleave', () => move(56))
  motion.addEventListener('change', () => move(56))
}