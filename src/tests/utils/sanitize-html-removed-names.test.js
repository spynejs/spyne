const { expect } = require('chai')
import { SpyneApp } from '../../spyne/spyne'
import sanitizeHTML from '../../spyne/utils/sanitize-html'
import { DomElementTemplate } from '../../spyne/views/dom-element-template'

// DOMPurify removes an id or a name that is also a property of document or of
// a form element, and reports nothing. In debug mode the template sanitizer
// reports each such removal.
describe('sanitizeHTML, an id or a name removed in debug mode', () => {
  let warnings
  let consoleWarn
  let suppressed

  before(() => {
    SpyneApp.init({ debug: true }, true)
  })

  beforeEach(() => {
    warnings = []
    consoleWarn = console.warn
    suppressed = window.SPYNE_SUPPRESS_WARNINGS
    window.SPYNE_SUPPRESS_WARNINGS = false
    console.warn = (...args) => warnings.push(args.join(' '))
  })

  afterEach(() => {
    console.warn = consoleWarn
    window.SPYNE_SUPPRESS_WARNINGS = suppressed
  })

  it('should report a name that a form element has', () => {
    const clean = String(sanitizeHTML('<input id="contact-name" name="name">'))

    expect(clean).to.include('id="contact-name"')
    expect(clean).to.not.include('name="name"')
    expect(warnings.length).to.equal(1)
    expect(warnings[0]).to.include('name="name"')
    expect(warnings[0]).to.include('<input>')
  })

  it('should report an id that document has', () => {
    const clean = String(sanitizeHTML('<label for="title">Title</label><input id="title" name="jobTitle">'))

    expect(clean).to.not.include('id="title"')
    expect(clean).to.include('name="jobTitle"')
    expect(warnings.length).to.equal(1)
    expect(warnings[0]).to.include('id="title"')
  })

  it('should report each one removed', () => {
    sanitizeHTML('<input id="location" name="action">')

    expect(warnings.length).to.equal(2)
  })

  it('should report nothing for an id and a name that are kept', () => {
    const clean = String(sanitizeHTML('<input id="contact-name" name="fullName">'))

    expect(clean).to.include('id="contact-name"')
    expect(clean).to.include('name="fullName"')
    expect(warnings).to.deep.equal([])
  })

  it('should report nothing for another attribute or an element removed', () => {
    sanitizeHTML('<a id="more" onclick="bad()">more</a><script>bad()</script>')

    expect(warnings).to.deep.equal([])
  })

  it('should report a removal from a rendered template', () => {
    const frag = new DomElementTemplate('<input id="{{id}}" name="{{name}}">', { id: 'contact-name', name: 'name' }).renderDocFrag()
    const div = document.createElement('div')

    div.appendChild(frag)

    expect(div.querySelector('input').hasAttribute('name')).to.equal(false)
    expect(warnings.some((warning) => warning.includes('name="name"'))).to.equal(true)
  })
})
