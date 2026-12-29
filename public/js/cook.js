// Retain milliseconds across pauses. A late browser tick must not extend a step.
export function countdown(seconds, paint, clock = globalThis) {
  const initial = seconds * 1000
  let remaining = initial
  let deadline = 0
  let handle = null
  const now = () => clock.Date.now()
  function stop() {
    if (handle !== null) clock.clearInterval(handle)
    handle = null
  }
  function draw() {
    if (handle !== null) remaining = Math.max(0, deadline - now())
    if (!remaining) stop()
    paint(Math.ceil(remaining / 1000), handle !== null)
  }
  return {
    toggle() {
      if (handle !== null) {
        remaining = Math.max(0, deadline - now())
        stop()
      } else {
        if (!remaining) remaining = initial
        deadline = now() + remaining
        handle = clock.setInterval(draw, 250)
      }
      draw()
    },
    reset() {
      stop()
      remaining = initial
      draw()
    },
    stop
  }
}

export function displayTime(seconds) {
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60]
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600))
  return parts.map(part => String(part).padStart(2, '0')).join(':')
}

export function cook(root, ctx) {
  const recipe = ctx.recipe(ctx.id)
  if (!recipe?.steps?.length) {
    root.innerHTML = '<h1>Recipe unavailable</h1><button class="btn" data-go="recipes">Browse recipes</button>'
    return
  }
  const { id, name, steps, ingredients } = recipe
  const { esc, icon } = ctx
  const servings = ctx.servings || 1
  let step = 0
  let timer
  let logged = false
  root.innerHTML = `
    <section class="cook-screen">
      <header class="cook-header">
        <button class="icon-btn" data-cook="exit" aria-label="Exit cooking" title="Exit cooking">${icon('close')}</button>
        <h1>${esc(name)}</h1>
        <button class="icon-btn" data-cook="ingredients" aria-label="View ingredients" title="View ingredients">${icon('list')}</button>
      </header>
      <div class="panel cook-stage">
        <img class="cook-picture" src="${ctx.image(id)}" alt="${esc(name)}">
        <div class="cook-current"></div>
      </div>
    </section>`
  const current = root.querySelector('.cook-current')
  function showStep() {
    timer?.stop()
    timer = null
    const { text, seconds } = steps[step]
    current.innerHTML = `
      <div class="cook-step">
        <h2 class="cook-subtitle" tabindex="-1">Step ${step + 1} of ${steps.length}</h2>
        <progress max="${steps.length}" value="${step + 1}" aria-label="Cooking progress"></progress>
      </div>
      <p class="cook-instruction">${esc(text)}</p>
      ${seconds ? `
        <div class="cook-ring">
          <span role="timer" aria-label="Time remaining" class="cook-time"></span>
          <span role="status" class="cook-label"></span>
        </div>
        <div class="cook-timer-controls">
          <button class="btn" data-cook="toggle"></button>
          <button class="btn outline" data-cook="reset">${icon('restart', 17)} Reset</button>
        </div>` : ''}
      <div class="cook-navigation">
        <button class="btn outline" data-cook="previous" ${step === 0 ? 'disabled' : ''}>Previous</button>
        <button class="btn" data-cook="next">${step === steps.length - 1 ? 'Finish' : 'Next step'}</button>
      </div>`
    if (!seconds) return
    const ring = current.querySelector('.cook-ring')
    const label = current.querySelector('.cook-label')
    const time = current.querySelector('.cook-time')
    const toggle = current.querySelector('[data-cook="toggle"]')
    let previousStatus
    timer = countdown(seconds, (left, playing) => {
      const status = !left ? 'Time’s up' : playing ? 'Remaining' : left === seconds ? 'Ready' : 'Paused'
      time.textContent = displayTime(left)
      ring.style.setProperty('--remaining', (left / seconds) * 100 + '%')
      if (previousStatus === status) return
      previousStatus = status
      label.textContent = status
      const action = playing ? 'Pause' : !left ? 'Restart' : left === seconds ? 'Start' : 'Resume'
      toggle.innerHTML = icon(playing ? 'pause' : 'play', 17) + ' ' + action
      toggle.setAttribute('aria-label', action + ' timer')
    })
    timer.reset()
  }
  function finish() {
    timer?.stop()
    timer = null
    current.innerHTML = `
      <div class="cook-success">${icon('check', 38)}</div>
      <h2 class="cook-subtitle" tabindex="-1">Ready to serve!</h2>
      <p class="cook-summary">${esc(name)}<br>${servings} serving${servings === 1 ? '' : 's'} · ${recipe.kcal * servings} kcal</p>
      <button class="btn" data-cook="log">${icon('chart')} Log meal</button>
      <button class="btn outline" data-cook="exit">Back to recipe</button>`
  }
  function showIngredients() {
    ctx.dialog(`
      <h2>Ingredients</h2>
      <p class="muted">For ${servings} serving${servings === 1 ? '' : 's'}</p>
      <ul class="cook-ingredients">${ingredients.map(item => `
        <li><span>${esc(item.name)}</span><strong>${esc(ctx.format(item.qty * servings, item.unit))}</strong></li>`).join('')}
      </ul>`)
  }
  function onClick(event) {
    const action = event.target.closest('[data-cook]')?.dataset.cook
    switch (action) {
      case 'toggle': return timer?.toggle()
      case 'reset': return timer?.reset()
      case 'ingredients': return showIngredients()
      case 'previous':
        if (step <= 0) return
        step--
        showStep()
        break
      case 'next':
        if (step + 1 === steps.length) finish()
        else { step++; showStep() }
        break
      case 'log':
        if (logged) return
        logged = true
        ctx.log(id, servings)
        ctx.go('nutrition')
        return
      case 'exit':
        timer?.stop()
        ctx.go('detail', id)
        return
      default: return
    }
    current.querySelector('.cook-subtitle').focus()
  }
  showStep()
  root.addEventListener('click', onClick)
  return () => {
    timer?.stop()
    root.removeEventListener('click', onClick)
  }
}
