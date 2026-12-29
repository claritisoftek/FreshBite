import {asset,settings as theme} from './model.js'
const navRow = (ctx, icon, title, route) =>
  `<button class="pf-row" data-go="${route}">${ctx.icon(icon)}${title}${ctx.icon('right',18)}</button>`

function notifications(ctx) {
  return `<button class="pf-row pf-notify" role="switch" aria-checked="${Boolean(ctx.state.notifications)}">
    ${ctx.icon('bell')} In-app notifications <span class="pf-switch"></span></button>`
}

function bindNotifications(root, ctx) {
  const button = root.querySelector('.pf-notify')
  button.onclick = () => {
    ctx.state.notifications = !ctx.state.notifications
    ctx.save()
    button.setAttribute('aria-checked', String(ctx.state.notifications))
    ctx.toast(ctx.state.notifications ? 'Notifications on' : 'Notifications off')
  }
}

function fields(ctx, data = {}) {
  return `<label>Full name<input name="person" maxlength="60" required autocomplete="name" placeholder="Your name" value="${ctx.esc(data.name || '')}"></label>
    <label>Email (optional)<input name="email" type="email" maxlength="150" autocomplete="email" placeholder="you@example.com" value="${ctx.esc(data.email || '')}"></label>`
}

function identityForm(form, onSubmit) {
  const { person, email } = form.elements
  person.oninput = () => person.setCustomValidity('')
  form.onsubmit = event => {
    event.preventDefault()
    if (!person.value.trim()) {
      person.setCustomValidity('Enter your name.')
      person.reportValidity()
      return
    }
    onSubmit(person.value.trim(), email.value.trim())
  }
}

function saveIdentity(ctx, name, email) {
  Object.assign(ctx.state.profile, { name, email, isDemo: false })
  ctx.save()
  ctx.toast('Profile saved')
}

export function profile(root, ctx) {
  const { state, icon, esc } = ctx
  const { name, email, isDemo } = state.profile
  const count = Object.values(state.plan).reduce((n, meals) => n + meals.length, 0)
  const stats = [['recipes', ctx.recipes.length, 'Recipes'], ['planner', count, 'Planned meals'], ['favorites', state.favorites.length, 'Favorites']]
  const initials = name.trim().split(/\s+/).slice(0,2).map(word => Array.from(word)[0]).join('').toUpperCase()
  root.innerHTML = `<div class="pf-page">
    <section class="panel pf-main">
      <div class="pf-avatar">
        ${isDemo ? `<img src="${ctx.profileImage}" alt="">` : esc(initials)}
        <button aria-label="Edit profile details" class="icon-btn pf-edit">${icon('edit',17)}</button>
      </div>
      <h1>${esc(name)}</h1>
      <p class="muted">${isDemo ? 'Demo profile' : esc(email || 'Local profile')}</p>
      <div class="pf-stats">${stats.map(([route, value, title]) =>
        `<button data-go="${route}"><strong>${value}</strong>${title}</button>`).join('')}</div>
    </section>
    <section class="panel pf-links" aria-label="Preferences">
      <button class="pf-row pf-edit">${icon('user')}Edit profile${icon('right',18)}</button>
      ${notifications(ctx)}
      ${navRow(ctx, 'chart', 'Nutrition', 'nutrition')}
      ${navRow(ctx, 'settings', 'Settings', 'settings')}
      ${navRow(ctx, 'leaf', 'Welcome tour', 'welcome')}
    </section>
  </div>`
  bindNotifications(root, ctx)
  root.querySelectorAll('.pf-edit').forEach(button => {
    button.onclick = () => {
      const dialog = ctx.dialog(`<form class="pf-form"><h2>Edit profile</h2>${fields(ctx, state.profile)}
        <p class="muted">Your details stay in this browser.</p>
        <button type="submit" class="btn">Save changes</button></form>`)
      dialog.querySelector('input').focus()
      identityForm(dialog.querySelector('form'), (person, address) => {
        saveIdentity(ctx, person, address)
        dialog.close()
        const previous = button.classList.contains('icon-btn') ? '.pf-avatar .pf-edit' : '.pf-row.pf-edit'
        profile(root, ctx)
        root.querySelector(previous).focus({preventScroll: true})
      })
    }
  })
}

export function settings(root, ctx) {
  root.innerHTML = `<div class="pf-settings">
    <h1>Settings</h1>
    <section class="panel pf-links">
      ${navRow(ctx, 'user', 'My profile', 'profile')}
      ${notifications(ctx)}
      ${navRow(ctx, 'leaf', 'Welcome tour', 'welcome')}
    </section>
    <form class="panel pf-form">
      <h2>Nutrition</h2>
      <label>Daily calorie goal (kcal)<input name="goal" required type="number" min="1" max="99999" value="${Number(ctx.state.profile.goal)}"></label>
      <button class="btn" type="submit">Save goal</button>
    </form>
    ${document.documentElement.hasAttribute('data-live')?'<a class="btn secondary" href="./admin">Recipe manager</a>':globalThis.freshFiles?'':'<a class="btn secondary" href="./admin/">Recipe manager preview</a>'}
    <p class="muted">FreshBite saves your preferences, meal plans and logs in this browser.</p>
    <p class="muted">Costs are sample PKR estimates for ingredients. Ratings and the initial nutrition goal are illustrative. Nutrition estimates vary with portions and ingredients.</p>
  </div>`
  bindNotifications(root, ctx)
  root.querySelector('form').onsubmit = event => {
    event.preventDefault()
    ctx.state.profile.goal = event.currentTarget.elements.goal.valueAsNumber
    ctx.save()
    ctx.toast('Daily goal updated')
  }
}

const screens = ['welcome', 'intro', 'signup']
function tour(ctx, index, dish, contents) {
  return `<div class="pf-tour"><section class="pf-spread panel">
    <img class="pf-dish" src="${ctx.image(dish)}" alt="${ctx.esc(ctx.recipe(dish).name)}">
    <div class="pf-body">
      <div class="pf-top"><span><img width="36" height="36" src="${asset('assets/logo.svg')}" alt="">${ctx.esc(theme.brand)}</span>
        <button data-go="discover">${index === 2 ? 'Skip for now' : 'Skip'}</button>
      </div>
      <div class="pf-message">${contents}</div>
      <nav class="pf-dots" aria-label="Welcome tour">
        ${screens.map((route,i) => `<button data-go="${route}" aria-label="Step ${i+1} of 3" ${i===index?'aria-current="step"':''}></button>`).join('')}
      </nav>
      ${index === 2 ? '' : `<button class="btn" data-go="${screens[index+1]}">${index ? 'Next' : 'Get started'}</button>`}
    </div>
  </section></div>`
}

export function welcome(root, ctx) {
  root.innerHTML = tour(ctx, 0, 'salad', `<h1>Healthy recipes</h1>
    <p>Find a fresh idea for breakfast, lunch, dinner or dessert. Save the recipes you want to cook again.</p>`)
}

export function intro(root, ctx) {
  root.innerHTML = tour(ctx, 1, 'yogurt', `<h1>Easy, healthy meals</h1>
    <p>Plan your week, turn recipes into a shopping list and cook one step at a time.</p>`)
}

export function signup(root, ctx) {
  const existing = ctx.state.profile.isDemo === false
  root.innerHTML = tour(ctx, 2, 'quinoa', `<h1>${existing ? 'Edit profile' : 'Create profile'}</h1>
    <p>This profile stays in this browser. ${existing ? '' : 'Creating it replaces the demo profile and clears its saved meals, lists and favorites.'}</p>
    <form class="pf-form">${fields(ctx, existing ? ctx.state.profile : {})}
      <button class="btn" type="submit">${existing ? 'Save changes' : 'Create profile'}</button>
    </form>`)
  identityForm(root.querySelector('form'), (person, address) => {
    if (existing) saveIdentity(ctx, person, address)
    else {
      ctx.newProfile(person, address)
      ctx.save()
      ctx.toast('Profile created')
    }
    ctx.go('discover')
  })
}
