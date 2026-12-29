// Preserve the order of entries within each group and their identity across edits.
export function splitList(items) {
  const pending = [], checked = []
  for (const item of items) (item.checked ? checked : pending).push(item)
  return { pending, checked }
}

export const cleanItem = value => value.replace(/\s+/g, ' ').trim()

export function shoppingText(items) {
  const { pending, checked } = splitList(items)
  return [
    'FreshBite shopping list',
    ...pending.map(item => '[ ] ' + cleanItem(item.name)),
    ...checked.map(item => '[x] ' + cleanItem(item.name)),
    ''
  ].join('\r\n')
}

function download(items) {
  const url = URL.createObjectURL(new Blob([shoppingText(items)], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'FreshBite-shopping-list.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

export function shopping(root, ctx) {
  const { state, icon, esc } = ctx
  root.innerHTML = `<section class="shop-screen">
    <div class="shop-heading">
      <h1>Shopping list</h1>
      <div class="grocery-tools"><button class="btn secondary wa-list" title="Share remaining items on WhatsApp" aria-label="Share remaining items on WhatsApp">${icon('share',18)} <span>WhatsApp</span></button>
      <button class="btn outline shop-export"  aria-label="Download shopping list" title="Download shopping list">
        ${icon('download',18)}<span>Download</span>
      </button></div>
    </div>
    <div class="panel shop-panel">
      <form class="shop-entry">
        <input type="text" aria-label="New shopping item" placeholder="Add an item or quantity" required maxlength="120" autocomplete="off" pattern=".*\\S.*">
        <button class="btn" aria-label="Add item">${icon('plus',18)} <span>Add item</span></button>
      </form>
      <div class="shop-progress" aria-live="polite"></div>
      <div class="shop-lists"></div>
    </div>
  </section>`
  const entry = root.querySelector('.shop-entry')
  const input = entry.querySelector('input')
  const list = root.querySelector('.shop-lists')
  const progress = root.querySelector('.shop-progress')
  const exportButton = root.querySelector('.shop-export')

  function row(item) {
    const name = esc(item.name)
    return `<li class="shop-row" data-key="${esc(String(item.id))}">
      <label><input type="checkbox" ${item.checked ? 'checked' : ''}><span>${name}</span></label>
      <button class="icon-btn" data-edit aria-label="Edit ${name}" title="Edit">${icon('edit',17)}</button>
      <button class="icon-btn" data-remove aria-label="Remove ${name}" title="Remove">${icon('trash',17)}</button>
    </li>`
  }

  const whats=root.querySelector('.wa-list')
  whats.onclick=()=>{
    const todo=state.items.filter(row=>!row.checked)
    const draft=['FreshBite shopping list',...todo.map(row=>'• '+cleanItem(row.name))].join('\n')
    window.open('https://wa.me/?text='+encodeURIComponent(draft),'_blank','noopener,noreferrer')
  }
  function render() {
    whats.disabled=!state.items.some(row=>!row.checked)
    const { pending, checked } = splitList(state.items)
    const total = state.items.length
    exportButton.disabled = !total
    progress.hidden = !total
    progress.innerHTML = total ? `<span>${checked.length} of ${total} in cart</span>
      <progress max="${total}" value="${checked.length}" aria-label="Shopping progress"></progress>` : ''
    list.innerHTML = total ? `
      ${pending.length ? `<h2>To buy</h2><ul>${pending.map(row).join('')}</ul>` : ''}
      ${checked.length ? `<div class="shop-heading"><h2>In cart</h2>
        <button class="shop-clear" data-clear>Clear checked</button></div>
        <ul class="shop-checked">${checked.map(row).join('')}</ul>` : ''}` :
      `<div class="shop-empty">${icon('cart',37)}<h2>Your list is empty</h2>
        <p class="muted">Add an item above or choose ingredients from a recipe.</p>
        <button class="btn secondary" data-go="recipes">Browse recipes</button></div>`
  }

  function commit() {
    ctx.save()
    render()
  }

  function edit(item) {
    const modal = ctx.dialog(`<form class="shop-edit"><h2>Edit item</h2>
      <label>Item and quantity<input autofocus required maxlength="120" pattern=".*\\S.*" value="${esc(item.name)}"></label>
      <button class="btn">Save changes</button></form>`)
    const form = modal.querySelector('form')
    const field = form.querySelector('input')
    field.select()
    form.addEventListener('submit', event => {
      event.preventDefault()
      const name = cleanItem(field.value)
      if (!name) return
      item.name = name
      modal.close()
      commit()
      findRow(item)?.querySelector('[data-edit]')?.focus({ preventScroll:true })
    })
  }

  function findItem(target) {
    const id = target.closest('.shop-row')?.dataset.key
    return state.items.find(item => String(item.id) === id)
  }

  function findRow(item) {
    return [...list.querySelectorAll('.shop-row')].find(el => el.dataset.key === String(item.id))
  }

  entry.addEventListener('submit', event => {
    event.preventDefault()
    const name = cleanItem(input.value)
    if (!name) return
    const id = globalThis.crypto?.randomUUID?.() ?? 'item-' + Date.now() + '-' + Math.random()
    state.items.push({ id, name, checked:false })
    input.value = ''
    commit()
    input.focus()
  })

  list.addEventListener('change', event => {
    if (!event.target.matches('input[type=checkbox]')) return
    const item = findItem(event.target)
    if (!item) return
    const keyboard = event.target.matches(':focus-visible')
    item.checked = event.target.checked
    commit()
    if (keyboard) findRow(item)?.querySelector('input')?.focus()
  })

  list.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button) return
    if (button.hasAttribute('data-clear')) {
      const modal = ctx.dialog(`<div class="shop-edit"><h2>Clear checked items?</h2>
        <p>Only items in your cart will be removed from this list.</p>
        <button class="btn" data-confirm>Clear checked</button></div>`)
      modal.querySelector('[data-confirm]').onclick = () => {
        state.items = splitList(state.items).pending
        modal.close()
        commit()
        input.focus({ preventScroll:true })
        ctx.toast('Checked items cleared')
      }
      return
    }
    const item = findItem(button)
    if (!item) return
    if (button.hasAttribute('data-edit')) return edit(item)
    if (button.hasAttribute('data-remove')) {
      const row = button.closest('.shop-row')
      const next = findItem(row.nextElementSibling || row.previousElementSibling || row)
      state.items.splice(state.items.indexOf(item), 1)
      commit()
      const focus = next && findRow(next)?.querySelector('input')
      ;(focus || input).focus({ preventScroll:true })
      ctx.toast('Item removed')
    }
  })
  exportButton.onclick = () => download(state.items)
  render()
}
