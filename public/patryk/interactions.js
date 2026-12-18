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