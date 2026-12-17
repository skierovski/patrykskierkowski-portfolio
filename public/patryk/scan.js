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
    move(50 + 10 * Math.tanh((event.clientX - box.left - box.width / 2) / (box.width * .45)))
  })
  hero.addEventListener('pointerleave', () => move(50))
  motion.addEventListener('change', () => move(50))
}