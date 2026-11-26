// Design-kit probe core. Plain browser script: injected via page.addScriptTag({path}). No imports/exports.
// Later probe files (layers, page) register into window.__dsk.rules, so the registry stays open.
;(function () {
  const prev = window.__dsk || {}
  const rules = prev.rules || {}

  const px = (v) => {
    const n = parseFloat(v)
    return /px\s*$/.test(String(v)) || /^-?[\d.]+$/.test(String(v)) ? n : NaN
  }

  const form = (e) => {
    const cls = [...(e.classList || [])].slice(0, 2).map((c) => '.' + c).join('')
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + cls
  }
  const sel = (el) => {
    const p = el.parentElement
    return ((p ? form(p) + '>' : '') + form(el)).slice(0, 80)
  }

  const within = (el, selectors) => {
    const s = Array.isArray(selectors) ? selectors.join(',') : selectors
    return !!s && !!el.closest(s)
  }

  let ctx
  const rgbCache = new Map()
  const toRGB = (color) => {
    if (rgbCache.has(color)) return rgbCache.get(color)
    ctx = ctx || document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    ctx.clearRect(0, 0, 1, 1)
    ctx.fillStyle = '#000'
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    const d = ctx.getImageData(0, 0, 1, 1).data
    const out = [d[0], d[1], d[2], +(d[3] / 255).toFixed(3)]
    rgbCache.set(color, out)
    return out
  }

  const varCache = new Map()
  const varRGB = (name) => {
    if (varCache.has(name)) return varCache.get(name)
    const probe = document.createElement('div')
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;width:0;height:0'
    probe.style.color = `var(${name})`
    document.body.appendChild(probe)
    const c = getComputedStyle(probe).color
    probe.remove()
    const out = toRGB(c)
    varCache.set(name, out)
    return out
  }

  const hidden = (el) => {
    if (el.checkVisibility?.() === false) return true
    const r = el.getBoundingClientRect()
    return r.width === 0 && r.height === 0
  }

  const walk = (cfg) => {
    const els = []
    let capped = false
    for (const el of document.body.querySelectorAll('*')) {
      if (hidden(el) || (cfg.ignore && el.closest(cfg.ignore))) continue
      if (els.length >= cfg.maxElements) {
        capped = true
        break
      }
      els.push(el)
    }
    return { els, capped }
  }

  const viol = (rule, el, prop, value, want) => ({ rule, el: sel(el), prop, value, want })
  const directText = (el) =>
    [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.nodeValue)
      .join('')
      .trim()
  const NUMERIC = /^[\s$€£+\-().,\d%]*\d[\s$€£+\-().,\d%]*$/

  // ponytail: spacing heuristic = every value a multiple of 4 (the grid), 'fine' values only inside fineWithin.
  // Ceiling: ignores the explicit scale list (28px passes); upgrade to scale membership if that bites.
  const GRID = 4
  const onGrid = (v) => Math.abs(v - GRID * Math.round(v / GRID)) < 0.01
  const SPACE_PROPS = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'row-gap', 'column-gap', 'margin-top', 'margin-bottom']

  // One declaration (py-[10px], gap-[10px]) sets both halves of a pair: report it once.
  const PAIRS = [
    ['padding-top', 'padding-bottom', 'padding-block'],
    ['padding-left', 'padding-right', 'padding-inline'],
    ['margin-top', 'margin-bottom', 'margin-block'],
    ['margin-left', 'margin-right', 'margin-inline'],
    ['row-gap', 'column-gap', 'gap'],
  ]
  const collapsePairs = (out) => {
    for (const [a, b, name] of PAIRS) {
      const va = out.find((v) => v.prop === a)
      const vb = out.find((v) => v.prop === b)
      if (!va || !vb || va.value !== vb.value) continue
      va.prop = name
      out.splice(out.indexOf(vb), 1)
    }
    return out
  }

  rules.spacing = (el, cs, cfg) => {
    const props = SPACE_PROPS.slice()
    // Resolved `auto` margins come back as fractional px (83.33px): not authored, so skip them.
    if (cs.marginLeft !== cs.marginRight) props.push(...['margin-left', 'margin-right'].filter((p) => Number.isInteger(px(cs.getPropertyValue(p)))))
    const out = []
    for (const prop of props) {
      const raw = cs.getPropertyValue(prop)
      const v = px(raw)
      if (Number.isNaN(v) || onGrid(v)) continue
      if (cfg.spacing.fine.includes(v) && within(el, cfg.spacing.fineWithin)) continue
      out.push(viol('spacing', el, prop, raw, 'multiple of ' + GRID))
    }
    return collapsePairs(out)
  }

  const CORNERS = ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius']
  const cornerOk = (el, raw, cfg) => {
    const v = px(raw)
    if (cfg.radius.allowed.includes(v)) return true
    const isPill = raw.includes('%') || v >= el.getBoundingClientRect().height / 2
    return isPill && within(el, cfg.radius.pillWithin)
  }
  rules.radius = (el, cs, cfg) => {
    const bad = CORNERS.map((p) => [p, cs.getPropertyValue(p).split(' ')[0]]).filter(([, raw]) => !cornerOk(el, raw, cfg))
    const want = cfg.radius.allowed.join('|')
    // rounded-[7px] sets all four corners: one violation, not four.
    if (bad.length === 4 && bad.every(([, raw]) => raw === bad[0][1])) return [viol('radius', el, 'border-radius', bad[0][1], want)]
    return bad.map(([p, raw]) => viol('radius', el, p, raw, want))
  }

  rules['type-scale'] = (el, cs, cfg) => {
    if (!directText(el)) return []
    const out = []
    const size = px(cs.fontSize)
    if (!cfg.type.sizes.includes(size)) out.push(viol('type-scale', el, 'font-size', cs.fontSize, cfg.type.sizes.join('|')))
    const weight = parseInt(cs.fontWeight, 10)
    if (!cfg.type.weights.includes(weight)) out.push(viol('type-scale', el, 'font-weight', cs.fontWeight, cfg.type.weights.join('|')))
    return out
  }

  rules['tabular-nums'] = (el, cs) => {
    if (!NUMERIC.test(directText(el))) return []
    if (cs.fontVariantNumeric.includes('tabular-nums')) return []
    return [viol('tabular-nums', el, 'font-variant-numeric', cs.fontVariantNumeric, 'tabular-nums')]
  }

  rules['table-num-align'] = (el, cs) => {
    if (!/^(TD|TH)$/.test(el.tagName) || !NUMERIC.test(directText(el))) return []
    if (cs.textAlign === 'right' || cs.textAlign === 'end') return []
    return [viol('table-num-align', el, 'text-align', cs.textAlign, 'right|end')]
  }

  const run = (names, cfg) => {
    const fns = names.map((n) => {
      if (!rules[n]) throw new Error('design-kit: unknown rule ' + n)
      return rules[n]
    })
    const { els, capped } = walk(cfg)
    const violations = []
    for (const el of els) {
      const cs = getComputedStyle(el)
      for (const fn of fns) violations.push(...fn(el, cs, cfg))
    }
    return { violations, capped }
  }

  window.__dsk = { rules, util: { walk, sel, px, toRGB, varRGB, within }, run }
})()
