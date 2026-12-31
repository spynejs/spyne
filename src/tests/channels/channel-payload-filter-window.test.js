import { ChannelPayloadFilter } from '../../spyne/utils/channel-payload-filter'
import { SpyneApp } from '../../spyne/spyne'
const { expect } = require('chai')

/**
 * A window event's source element is the window itself. The filter compares
 * one object made of the channel payload, its source element, its event and
 * its payload. These tests hold that the window is left out of that object:
 * its properties are not read, they do not match a filter's keys, and they do
 * not write over the channel payload's own fields.
 */
describe('ChannelPayloadFilter on a payload whose source element is the window', () => {
  const probe = '__spyneFilterProbe'
  let resizeEvent
  let reads

  beforeEach(function() {
    SpyneApp.init({ debug: true }, true)
    resizeEvent = new Event('resize')
    reads = 0
    Object.defineProperty(window, probe, {
      get() {
        reads += 1
        return 'from-the-window'
      },
      enumerable: true,
      configurable: true
    })
  })

  afterEach(function() {
    delete window[probe]
  })

  const windowPayload = (overrides = {}) => Object.assign({
    channelName: 'CHANNEL_WINDOW',
    action: 'CHANNEL_WINDOW_RESIZE_EVENT',
    payload: { innerWidth: 800, innerHeight: 600 },
    srcElement: window,
    event: resizeEvent
  }, overrides)

  it('matches on the action', () => {
    const cpFilter = new ChannelPayloadFilter({ action: 'CHANNEL_WINDOW_RESIZE_EVENT' })
    expect(cpFilter(windowPayload())).to.be.true
  })

  it('does not match another action', () => {
    const cpFilter = new ChannelPayloadFilter({ action: 'CHANNEL_WINDOW_SCROLL_EVENT' })
    expect(cpFilter(windowPayload())).to.be.false
  })

  it('matches on a key of the payload', () => {
    const cpFilter = new ChannelPayloadFilter({ innerWidth: (w) => w === 800 })
    expect(cpFilter(windowPayload())).to.be.true
  })

  it('does not read the properties of the window', () => {
    const cpFilter = new ChannelPayloadFilter({ action: 'CHANNEL_WINDOW_RESIZE_EVENT' })
    cpFilter(windowPayload())
    expect(reads).to.equal(0)
  })

  it('does not match a key that only the window has', () => {
    const cpFilter = new ChannelPayloadFilter({ [probe]: 'from-the-window' })
    expect(cpFilter(windowPayload())).to.be.false
  })

  it('matches that key when the payload has it', () => {
    const cpFilter = new ChannelPayloadFilter({ [probe]: 'from-the-payload' })
    const payloadBool = cpFilter(windowPayload({ payload: { [probe]: 'from-the-payload' } }))
    expect(payloadBool).to.be.true
  })

  it('gives the event key the payload\'s own event, not window.event', () => {
    // outside an event's dispatch window.event is undefined, and a resize is
    // delivered after a delay, so the filter runs outside it
    const cpFilter = new ChannelPayloadFilter({ event: (e) => e === resizeEvent })
    expect(window.event).to.equal(undefined)
    expect(cpFilter(windowPayload())).to.be.true
  })

  it('does not throw when an event test reads the event, whatever the order of the keys', () => {
    const eventFirst = new ChannelPayloadFilter({
      event: (e) => e.type === 'resize',
      action: 'CHANNEL_WINDOW_RESIZE_EVENT'
    })
    const actionFirst = new ChannelPayloadFilter({
      action: 'CHANNEL_WINDOW_RESIZE_EVENT',
      event: (e) => e.type === 'resize'
    })
    expect(() => eventFirst(windowPayload())).to.not.throw()
    expect(eventFirst(windowPayload())).to.be.true
    expect(actionFirst(windowPayload())).to.be.true
  })

  it('does not throw when a property of the window cannot be read', () => {
    // as window.localStorage does where storage is not allowed
    const denied = '__spyneFilterDenied'
    Object.defineProperty(window, denied, {
      get() {
        throw new Error('Access is denied for this document.')
      },
      enumerable: true,
      configurable: true
    })
    const cpFilter = new ChannelPayloadFilter({ action: 'CHANNEL_WINDOW_RESIZE_EVENT' })
    let payloadBool
    try {
      expect(() => { payloadBool = cpFilter(windowPayload()) }).to.not.throw()
    } finally {
      delete window[denied]
    }
    expect(payloadBool).to.be.true
  })

  it('leaves the channel payload as it was: the listener still receives the window and the event', () => {
    const channelPayload = windowPayload()
    const cpFilter = new ChannelPayloadFilter({ action: 'CHANNEL_WINDOW_RESIZE_EVENT' })
    cpFilter(channelPayload)
    expect(channelPayload.srcElement).to.equal(window)
    expect(channelPayload.event).to.equal(resizeEvent)
  })

  it('still copies a source element that is a plain object', () => {
    const cpFilter = new ChannelPayloadFilter({ id: 'my-id', vsid: (v) => v === 'vs-1' })
    const payloadBool = cpFilter({
      action: 'CHANNEL_UI_CLICK_EVENT',
      payload: {},
      srcElement: { id: 'my-id', vsid: 'vs-1' }
    })
    expect(payloadBool).to.be.true
  })

  it('still copies the document, the source element of a scroll', () => {
    const cpFilter = new ChannelPayloadFilter({ location: (l) => l === document.location })
    const payloadBool = cpFilter({
      action: 'CHANNEL_WINDOW_SCROLL_EVENT',
      payload: {},
      srcElement: document,
      event: new Event('scroll')
    })
    expect(payloadBool).to.be.true
  })
})
