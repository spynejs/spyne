import DOMPurify from 'dompurify'
import { spyneWarn } from './spyne-warn.js'
import { customElementHandling } from './sanitize-data.js'

let _sanitizeHTML
let isConfigured = false

/**
 * DOMPurify's DOM-clobbering guard removes an id or a name whose value is
 * also a property of document or of a form element (name, title, location,
 * action, role), and reports nothing. A label then points at no field, and a
 * field with no name is left out of its form's data. In debug mode each such
 * removal is reported, so the cause can be found.
 */
const warnOfRemovedNames = (removed = []) => {
  const formEl = document.createElement('form')

  removed.forEach(({ attribute, from }) => {
    const isNameAttr = attribute !== undefined && attribute !== null && ['id', 'name'].includes(attribute.name)

    if (isNameAttr && (attribute.value in document || attribute.value in formEl)) {
      const tag = String(from !== undefined && from !== null ? from.nodeName : 'element').toLowerCase()

      spyneWarn(`SPYNE WARNING: ${attribute.name}="${attribute.value}" was removed from a <${tag}> by the sanitizer, because "${attribute.value}" is also a property of document or of a form element. Use a different value.`)
    }
  })
}

/**
 * Configures the template-layer sanitizer.
 *
 * Sanitization is always on. The three-level posture:
 *
 *   mode: 'app' (default)   — DOMPurify with its standard allowlist
 *   mode: 'richtext'        — additionally admits iframe/link (+ sandbox attr)
 *                             so CMS/authoring content survives templates
 *   strict: true            — additionally registers a Trusted Types 'default'
 *                             policy so DOM sinks route through sanitization
 *   disableSanitize: true   — the only full passthrough; logs a security warning
 */
const sanitizeHTMLConfigure = (config = {}) => {
  if (isConfigured) {
    spyneWarn('sanitizeHTML is already configured. Reconfiguration is not allowed.')
    return
  }

  const {
    strict = false,
    mode = 'app',
    disableSanitize = false,
    allowTargetAttr = true,
    debug = false,
    iframes = {},
    anchors = {}
  } = config

  if (disableSanitize === true) {
    console.warn('SPYNE SECURITY WARNING: All HTML sanitization is DISABLED via config.disableSanitize. Do not use this setting in production.')
    _sanitizeHTML = (html) => html
    isConfigured = true
    return
  }

  const isRichtext = ['richtext', 'authoring', 'development'].includes(mode)

  // Iframe admission follows config.iframes.allow when set; otherwise
  // the mode default (richtext yes, app no). The DOMPurify hook added by
  // sanitize-data enforces src origin and sandbox policy on whatever
  // is admitted here.
  const allowIframe = iframes.allow !== undefined ? iframes.allow === true : isRichtext

  // config.anchors.allowTarget wins; the legacy top-level allowTargetAttr
  // key is honored as a fallback. Target values and noopener enforcement
  // are handled by the anchor hook registered in sanitize-data, which
  // applies to this layer's sanitization as well.
  const allowTarget = anchors.allowTarget !== undefined ? anchors.allowTarget === true : allowTargetAttr === true

  const domPurifyConfig = {
    RETURN_TRUSTED_TYPE: false,
    ADD_TAGS: [
      ...(allowIframe ? ['iframe'] : []),
      ...(isRichtext ? ['link'] : [])
    ],
    ADD_ATTR: [
      ...(allowTarget ? ['target', 'rel'] : []),
      ...(allowIframe ? ['sandbox'] : [])
    ],
    // Admits the framework's spyne-* elements (CMS proxy wrappers) and any
    // elements registered via allowCustomElements/config.customElements.
    // The tag check is a closure, so late plugin registration is honored.
    CUSTOM_ELEMENT_HANDLING: customElementHandling,
    ...(allowIframe !== true && isRichtext ? { FORBID_TAGS: ['iframe'] } : {})
  }

  const sanitizeWithPolicy = debug === true
    ? (html) => {
        const clean = DOMPurify.sanitize(html, domPurifyConfig)

        warnOfRemovedNames(DOMPurify.removed)

        return clean
      }
    : (html) => DOMPurify.sanitize(html, domPurifyConfig)

  _sanitizeHTML = sanitizeWithPolicy

  if (strict === true && window.trustedTypes) {
    try {
      const policy = window.trustedTypes.createPolicy('default', {
        createHTML: (toEscape) => sanitizeWithPolicy(toEscape)
      })

      _sanitizeHTML = (html) => policy.createHTML(html)

      if (debug === true) {
        console.log('SPYNE: Trusted Types default policy registered. Note that browser enforcement additionally requires the CSP header: require-trusted-types-for \'script\'.')
      }
    } catch (err) {
      spyneWarn('SPYNE WARNING: A Trusted Types "default" policy already exists on this page. Falling back to direct sanitization.', err)
    }
  }

  isConfigured = true
}

const sanitizeHTML = (html) => {
  if (!isConfigured) {
    throw new Error('sanitizeHTML is not configured. Call sanitizeHTMLConfigure() with appropriate config.')
  }
  return _sanitizeHTML(html)
}

export { sanitizeHTMLConfigure }
export default sanitizeHTML
