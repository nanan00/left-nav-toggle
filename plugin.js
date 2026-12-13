// Local Hermes Desktop extension. Only fold navigation where a restore button is visible.
export default {
  id: 'left-nav-toggle',
  name: 'Left Navigation Toggle',
  register(ctx) {
    const root = document.documentElement
    const nav = '.portal-global-nav[data-slot="global-nav"]'
    const target = 'button[data-slot="portal-side-panel-toggle"]'
    const attr = 'data-local-nav-folded'
    const style = document.createElement('style')
    style.textContent = `
      html[${attr}] { --portal-rail-width:0px!important; --global-nav-width:0px!important; --portal-rail-reserve:0px!important }
      html[${attr}] ${nav} { display:none!important }
      [data-local-nav-toggle] { -webkit-app-region:no-drag; }
      [data-local-nav-toggle] svg { transform:scaleX(-1) }
    `
    document.head.append(style)
    const controls = new Map()
    let folded = ctx.storage.get('folded') === true
    function paint() {
      const visible = [...controls.values()].some(b => b.checkVisibility({visibilityProperty:true}))
      root.toggleAttribute(attr, folded && visible)
      for (const b of controls.values()) {
        b.title = folded ? 'Show left navigation' : 'Hide left navigation'
        b.setAttribute('aria-label', b.title)
        b.setAttribute('aria-expanded', String(!folded))
      }
    }
    const resize = new ResizeObserver(paint)
    function sync() {
      for (const [anchor,b] of controls) {
        if (!anchor.isConnected || !b.isConnected || !document.querySelector(nav)) {
          resize.unobserve(b); b.remove(); controls.delete(anchor)
        }
      }
      if (document.querySelector(nav)) for (const anchor of document.querySelectorAll(target)) {
        if (controls.has(anchor) || !anchor.querySelector('svg')) continue
        const b = document.createElement('button')
        b.type = 'button'
        b.className = anchor.className
        b.dataset.localNavToggle = ''
        b.append(anchor.querySelector('svg').cloneNode(true))
        b.onpointerdown = e => e.stopPropagation()
        b.onclick = e => {
          e.stopPropagation()
          folded = !folded
          paint()
          ctx.storage.set('folded', folded)
        }
        anchor.before(b)
        controls.set(anchor,b)
        resize.observe(b)
      }
      paint()
    }
    const monitor = new MutationObserver(records => {
      for (const record of records) for (const el of [...record.addedNodes,...record.removedNodes]) {
        if (el.nodeType === 1 && (el.matches(`${nav},${target},[data-local-nav-toggle]`) || el.querySelector(`${nav},${target}`))) return sync()
      }
    })
    ctx.onDispose(() => {
      monitor.disconnect(); resize.disconnect(); root.removeAttribute(attr)
      for (const b of controls.values()) b.remove()
      style.remove()
    })
    monitor.observe(document.body,{childList:true,subtree:true})
    sync()
  }
}