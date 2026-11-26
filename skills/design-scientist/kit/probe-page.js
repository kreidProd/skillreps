// Design-kit probe, page-level + stylesheet rules. Plain browser script: load AFTER probe-core.js. No imports/exports.
// Not here (need Playwright driving, owned by the Unit 8 driver): focus-ring, reduced-motion, pagination Next-click, h-scroll resizing.
;(function () {
  if (!window.__dsk) throw new Error('design-kit: load probe-core.js before probe-page.js')
  const { rules, util } = window.__dsk
  const { sel } = util

  const viol = (rule, el, prop, value, want) => ({ rule, el: typeof el === 'string' ? el : sel(el), prop, value, want })

  // ---- element rules, ported from e2e/a11y.spec.ts findClickables (same logic, split per rule) ----
  const INTERACTIVE = 'button, a[href], input, select, textarea, summary, label'
  const DEAD = 'a:not([href]), a[href="#"], a[href^="javascript:"]'

  const isHandled = (el) => {
    const k = Object.keys(el).find((x) => x.startsWith('__reactProps$'))
    const props = k ? el[k] ?? {} : {}
    // Native onclick is an addition to the port (React never sets it) so plain-HTML fixtures work.
    return !!(props.onClick || props.onMouseDown || typeof el.onclick === 'function')
  }

  rules.clickable = (el) =>
    isHandled(el) && !el.closest(INTERACTIVE) && !el.closest('[data-click-ok]') ? [viol('clickable', el, 'html', el.outerHTML.slice(0, 120))] : []

  rules['dead-link'] = (el) => (el.matches(DEAD) ? [viol('dead-link', el, 'html', el.outerHTML.slice(0, 120))] : [])

  // ---- page rules ----
  const visible = (el) => {
    if (el.checkVisibility?.() === false) return false
    const r = el.getBoundingClientRect()
    return r.width > 0 || r.height > 0
  }
  const visibleAll = (selector) => [...document.querySelectorAll(selector)].filter(visible)
  const txt = (el) => (el.getAttribute('aria-label') || el.textContent || '').trim()

  const oneH1 = () => {
    const n = visibleAll('h1').length
    return n === 1 ? [] : [viol('one-h1', 'h1', 'count', n, 1)]
  }

  const title = (cfg) => {
    const t = document.title.trim()
    return !t || t === cfg.titleGeneric ? [viol('title', 'title', 'document.title', t, 'non-empty, not ' + cfg.titleGeneric)] : []
  }

  // The "N–M of T" label element (leaf node whose text matches), if any.
  const labelEl = (cfg) => {
    const re = new RegExp(cfg.pagination.label)
    return [...document.body.querySelectorAll('*')].find((e) => !e.children.length && re.test(txt(e)))
  }
  const btns = (scope) => [...scope.querySelectorAll('button, a[href], [role=button]')]
  const hasBtn = (scope, re) => btns(scope).some((b) => re.test(txt(b)))
  const PREV = /^prev(ious)?$/i
  const NEXT = /^next$/i

  const hasPagination = (cfg) => !!labelEl(cfg) || hasBtn(document.body, NEXT) || hasBtn(document.body, PREV)

  const paginationRows = (cfg) => {
    const n = visibleAll(cfg.pagination.rows).length
    return n > cfg.pagination.maxRows && !hasPagination(cfg) ? [viol('pagination-rows', 'body', 'rows', n, '<= ' + cfg.pagination.maxRows + ' or pagination')] : []
  }

  const paginationLabel = (cfg) => {
    const l = labelEl(cfg)
    if (!l) return []
    const scope = l.closest('nav, [role=navigation]') || l.parentElement
    return hasBtn(scope, PREV) && hasBtn(scope, NEXT) ? [] : [viol('pagination-label', l, 'buttons', 'missing', 'Prev/Previous + Next')]
  }

  const hScroll = () => {
    const d = document.documentElement
    return d.scrollWidth > d.clientWidth ? [viol('h-scroll', 'html', 'scrollWidth', d.scrollWidth, '<= ' + d.clientWidth)] : []
  }

  const PAGE_RULES = {
    'one-h1': oneH1,
    title,
    'pagination-rows': paginationRows,
    'pagination-label': paginationLabel,
    'h-scroll': hScroll,
  }

  const page = {
    run(names, cfg) {
      return names.flatMap((n) => {
        if (!PAGE_RULES[n]) throw new Error('design-kit: unknown page rule ' + n)
        return PAGE_RULES[n](cfg)
      })
    },
  }

  // ---- stylesheet scan ----
  const HOVER_MEDIA = /hover:\s*hover/
  const ALL = /(^|[\s,])all([\s,]|$)/

  const ruleViolations = (r, inHover) => {
    const out = []
    if (r.selectorText && r.style) {
      const s = r.style
      if (r.selectorText.includes(':hover') && !inHover) out.push(viol('hover-media', r.selectorText.slice(0, 80), 'selector', r.selectorText, '@media (hover: hover)'))
      const t = s.getPropertyValue('transition-property') || s.getPropertyValue('transition')
      if (ALL.test(t)) out.push(viol('css-transition-all', r.selectorText.slice(0, 80), 'transition', t, 'explicit properties'))
    }
    return out
  }

  const walkRules = (list, inHover) => {
    const out = []
    for (const r of list) {
      const hov = inHover || (r.media ? HOVER_MEDIA.test(r.media.mediaText) : false)
      out.push(...ruleViolations(r, hov))
      if (r.cssRules) out.push(...walkRules(r.cssRules, hov))
    }
    return out
  }

  const css = {
    scan() {
      const out = []
      for (const sheet of document.styleSheets) {
        let list
        try {
          list = sheet.cssRules
        } catch {
          continue // cross-origin
        }
        out.push(...walkRules(list, false))
      }
      return out
    },
  }

  window.__dsk.page = page
  window.__dsk.css = css
})()
