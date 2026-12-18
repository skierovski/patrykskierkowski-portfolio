{
  const progress = document.querySelector('.process progress')
  const steps = document.querySelectorAll('.steps details')
  steps.forEach((step, index) => {
    step.addEventListener('toggle', () => {
      if (step.open) progress.value = index + 1
      else if (!document.querySelector('.steps details[open]')) progress.value = 0
    })
  })

  const button = document.querySelector('#copy')
  const status = button.nextElementSibling
  let reset
  if (navigator.clipboard?.writeText) {
    button.hidden = false
    button.addEventListener('click', async () => {
      const pl = document.documentElement.lang === 'pl'
      try {
        await navigator.clipboard.writeText(document.querySelector('.address').textContent.trim())
        button.classList.add('done')
        status.textContent = pl ? 'Skopiowano' : 'Copied'
      } catch {
        status.textContent = pl ? 'Zaznacz i skopiuj adres ręcznie.' : 'Select the address and copy it manually.'
      }
      clearTimeout(reset)
      reset = setTimeout(() => {
        status.textContent = ''
        button.classList.remove('done')
      }, 3500)
    })
  }
}
document.querySelectorAll('[data-view]').forEach(link => {
  const panel = document.getElementById(link.dataset.view)
  if (!panel?.showModal) return
  const video = panel.querySelector('video')
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    panel.showModal()
    if (video) video.play().catch(() => { /* Keep native controls available. */ })
  })
  panel.addEventListener('close', () => video?.pause())
  panel.addEventListener('click', event => {
    if (event.target === panel) panel.close()
  })
})
