// Design-kit probe, layers/motion/brand rules. Plain browser script: load AFTER probe-core.js. No imports/exports.
;(function () {
  if (!window.__dsk) throw new Error('design-kit: load probe-core.js before probe-layers.js')
  const { rules, util } = window.__dsk
  const { sel, px, toRGB, varRGB, within } = util

  const viol = (rule, el, prop, value, want) => ({ rule, el: sel(el), prop, value, want })
  const same = (a, b) => a.every((v, i) => v === b[i])
  const SIDES = ['top', 'right', 'bottom', 'left']
  const RADII = ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius']

  // Border sides that actually paint (width > 0; style none computes to 0px).
  const borderSides = (cs) =>
    SIDES.map((s) => ({ prop: 'border-' + s, w: px(cs.getPropertyValue(`border-${s}-width`)), color: cs.getPropertyValue(`border-${s}-color`) })).filter(
      (b) => b.w > 0,
    )

  rules.divider = (el, cs, cfg) => {
    const d = cfg.divider
    if (d.except && el.matches(d.except)) return []
    const want = d.colorVars.map(varRGB)
    const bad = borderSides(cs).filter((b) => b.w !== d.width || !want.some((w) => same(w, toRGB(b.color))))
    // Sides with identical width+colour came from one declaration: report once as `border`.
    const groups = new Map()
    for (const b of bad) groups.set(`${b.w}px ${b.color}`, [...(groups.get(`${b.w}px ${b.color}`) || []), b])
    return [...groups].map(([value, g]) => viol('divider', el, g.length > 1 ? 'border' : g[0].prop, value, `${d.width}px ${d.colorVars.join('|')}`))
  }

  const isBox = (el) => {
    // Controls and leaf chips are not containers.
    if (el.matches('input,select,textarea,button,kbd,[role=switch]') || !el.querySelector(':scope *:not(svg):not(svg *)')) return false
    const cs = getComputedStyle(el)
    if (borderSides(cs).length === 4 || cs.boxShadow !== 'none') return true
    const p = el.parentElement
    if (!p || toRGB(cs.backgroundColor)[3] === 0) return false
    return cs.backgroundColor !== getComputedStyle(p).backgroundColor && RADII.some((r) => parseFloat(cs.getPropertyValue(r)) > 0)
  }

  // Flags only the element where depth first exceeds max, so a deep chain reports once.
  rules['box-depth'] = (el, cs, cfg) => {
    if (el.matches(cfg.floating) || (cfg.depthOk && el.matches(cfg.depthOk)) || !isBox(el)) return []
    let depth = 1
    for (let a = el.parentElement; a && a !== document.body && !a.matches(cfg.floating); a = a.parentElement) {
      if (isBox(a)) depth++
    }
    return depth === cfg.maxBoxDepth + 1 ? [viol('box-depth', el, 'depth', depth, '<= ' + cfg.maxBoxDepth)] : []
  }

  // Any non-none box-shadow counts, including spread-only rings.
  rules.shadow = (el, cs, cfg) =>
    cs.boxShadow === 'none' || /^(fixed|absolute)$/.test(cs.position) || within(el, cfg.floating) || (cfg.depthOk && within(el, cfg.depthOk))
      ? []
      : [viol('shadow', el, 'box-shadow', cs.boxShadow, 'fixed|absolute|floating')]

  // ponytail: exact RGB match only. A tint, opacity or gradient of the brand color slips through; add a distance threshold if that bites.
  // Also: an undefined brand var resolves to inherited (black) text color, so brand vars must exist.
  const BRAND_PROPS = ['color', 'background-color', 'fill', 'stroke']
  rules.brand = (el, cs, cfg) => {
    if (within(el, cfg.brand.allowedWithin)) return []
    const brand = cfg.brand.vars.map(varRGB)
    const props = BRAND_PROPS.map((p) => ({ prop: p, color: cs.getPropertyValue(p) })).concat(borderSides(cs).map((b) => ({ prop: b.prop + '-color', color: b.color })))
    return props
      .filter(({ color }) => color && color !== 'none' && !color.startsWith('url'))
      .filter(({ color }) => brand.some((b) => same(b, toRGB(color))))
      .map(({ prop, color }) => viol('brand', el, prop, color, cfg.brand.vars.join('|') + ' only within allowedWithin'))
  }

  const ms = (t) => (/ms$/.test(t) ? parseFloat(t) : parseFloat(t) * 1000)
  const list = (v) => v.split(',').map((s) => s.trim())
  const at = (a, i) => a[i % a.length]

  // Active (duration > 0) transitions: [{name, total}] where total = duration + delay in ms.
  const transitions = (cs) => {
    const dur = list(cs.transitionDuration)
    const del = list(cs.transitionDelay)
    return list(cs.transitionProperty)
      .map((name, i) => ({ name, d: ms(at(dur, i)), total: ms(at(dur, i)) + ms(at(del, i)) }))
      .filter((t) => t.d > 0)
  }
  const animations = (cs) => {
    const dur = list(cs.animationDuration)
    const del = list(cs.animationDelay)
    return list(cs.animationName)
      .map((name, i) => ({ name, d: ms(at(dur, i)), total: ms(at(dur, i)) + ms(at(del, i)) }))
      .filter((a) => a.name !== 'none' && a.d > 0)
  }

  rules['transition-props'] = (el, cs, cfg) =>
    transitions(cs).flatMap((t) => {
      if (t.name.startsWith('--tw-')) return [] // Tailwind's gradient/ring helper vars ride along with transition-colors
      if (t.name === 'all') return [viol('transition-all', el, 'transition-property', 'all', cfg.motion.properties.join('|'))]
      return cfg.motion.properties.includes(t.name) ? [] : [viol('transition-props', el, 'transition-property', t.name, cfg.motion.properties.join('|'))]
    })

  rules['motion-duration'] = (el, cs, cfg) => {
    const max = Math.max(0, ...transitions(cs).concat(animations(cs)).map((t) => t.total))
    return max > cfg.motion.maxMs ? [viol('motion-duration', el, 'duration+delay', max + 'ms', '<= ' + cfg.motion.maxMs + 'ms')] : []
  }
})()
