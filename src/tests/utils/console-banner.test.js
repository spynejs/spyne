import { SpyneApp } from '../../spyne/spyne-app'
import { SpyneAppProperties } from '../../spyne/utils/spyne-app-properties'
import {
  consoleBannerArgs,
  consoleBannerIsOn,
  printConsoleBanner,
  scheduleConsoleBanner
} from '../../spyne/utils/console-banner'
const { expect } = require('chai')

// A window, as far as the banner reads one. What it was asked to do is kept: what
// it was given to print, what it was given to run later, and what it was asked to
// listen for. Nothing here prints to the real console.
const createWin = ({ webdriver = false, readyState = 'complete', navigator } = {}) => {
  const logged = []
  const later = []
  const listeners = []

  return {
    logged,
    later,
    listeners,
    navigator: navigator === undefined ? { webdriver } : navigator,
    document: { readyState },
    console: { log: (...args) => logged.push(args) },
    setTimeout: (fn, ms) => later.push({ fn, ms }),
    addEventListener: (type, fn, options) => listeners.push({ type, fn, options })
  }
}

// These tests are not a development build. A test says so where it matters, and
// says the opposite where that is what it tests.
const on = { consoleBanner: true }
const production = (win = createWin()) => ({ win, isDevelopment: false })

describe('console banner', () => {
  describe('whether it is on', () => {
    it('is off in an app that says nothing', () => {
      expect(consoleBannerIsOn({}, production())).to.equal(false)
      expect(consoleBannerIsOn(undefined, production())).to.equal(false)
    })

    it('is off in SpyneApp\'s default config', () => {
      // starts the app if no earlier test has; test mode, so nothing is warned
      SpyneApp.init({}, true)
      expect(SpyneAppProperties.config.consoleBanner).to.equal(false)
    })

    it('is off for false, and for a value that is not true', () => {
      expect(consoleBannerIsOn({ consoleBanner: false }, production())).to.equal(false)
      expect(consoleBannerIsOn({ consoleBanner: 'true' }, production())).to.equal(false)
      expect(consoleBannerIsOn({ consoleBanner: 1 }, production())).to.equal(false)
      expect(consoleBannerIsOn({ consoleBanner: {} }, production())).to.equal(false)
    })

    it('is on where the config has consoleBanner: true', () => {
      expect(consoleBannerIsOn(on, production())).to.equal(true)
    })

    it('is off in a development build', () => {
      expect(consoleBannerIsOn(on, { win: createWin(), isDevelopment: true })).to.equal(false)
    })

    it('is off in test mode', () => {
      expect(consoleBannerIsOn(on, { ...production(), testMode: true })).to.equal(false)
    })

    it('is off in a browser that a program is driving', () => {
      expect(consoleBannerIsOn(on, production(createWin({ webdriver: true })))).to.equal(false)
    })

    it('is on where the browser says nothing of being driven', () => {
      expect(consoleBannerIsOn(on, production(createWin({ navigator: {} })))).to.equal(true)
      expect(consoleBannerIsOn(on, production(createWin({ navigator: null })))).to.equal(true)
    })

    it('reads the build itself when it is not told, and this is not a development build', () => {
      expect(consoleBannerIsOn(on, { win: createWin() })).to.equal(true)
    })
  })

  describe('what is printed', () => {
    const [format, ...styles] = consoleBannerArgs()
    const parts = format.split('%c').slice(1)

    it('has one style for each %c, and nothing before the first', () => {
      expect(format.startsWith('%c')).to.equal(true)
      expect(parts.length).to.equal(styles.length)
      styles.forEach((style) => expect(style).to.be.a('string'))
    })

    it('has no other format character', () => {
      expect(format.replace(/%c/g, '')).to.not.include('%')
    })

    it('reads, under the art, as three lines: what the site is built with, the command that creates an app, and where SpyneJS has its site', () => {
      const lines = format.replace(/%c/g, '').split('\n').slice(6)
      expect(lines).to.deep.equal([
        '',
        'This site is built with SpyneJS.',
        '',
        'Create an app:   npx spyne-cli create-app',
        '',
        'Learn more:   https://spynejs.com'
      ])
    })

    it('says nothing more of SpyneJS than its name', () => {
      const words = format.replace(/%c/g, '').split('\n').slice(6).join(' ')
      expect(words).to.not.match(/framework|behavior|agents|globals|grammar/i)
    })

    it('draws the name in six lines of one width', () => {
      const art = parts[0].replace(/\n+$/, '').split('\n')
      expect(art.length).to.equal(6)
      art.forEach((line) => expect(line.length).to.equal(art[0].length))
    })

    it('ends the command\'s box before the line break after it', () => {
      const command = parts.indexOf('npx spyne-cli create-app')
      expect(command).to.be.greaterThan(-1)
      expect(parts[command + 1]).to.equal('\n\n')
      expect(styles[command + 1]).to.equal('')
      expect(styles[command]).to.include('background')
    })

    it('gives the site\'s address whole and with no style of its own, for the console to draw as a link', () => {
      const address = parts.length - 1
      expect(parts[address]).to.equal('https://spynejs.com')
      expect(styles[address]).to.equal('')
      // nothing follows it that a console could take into the link
      expect(format.endsWith('https://spynejs.com')).to.equal(true)
    })

    it('gives the art no color of its own', () => {
      expect(styles[0]).to.not.include('color')
    })

    it('holds no version, no address of a person, and nothing of the app', () => {
      expect(format).to.not.include(SpyneApp.version)
      expect(format).to.not.match(/\d+\.\d+\.\d+/)
      expect(format).to.not.include('@')
      expect(format).to.not.include('localhost')
    })

    it('is the same each time it is asked for', () => {
      expect(consoleBannerArgs()).to.deep.equal([format, ...styles])
    })
  })

  describe('printing', () => {
    it('gives the console the format and the styles, once', () => {
      const win = createWin()
      printConsoleBanner(win)
      expect(win.logged.length).to.equal(1)
      expect(win.logged[0]).to.deep.equal(consoleBannerArgs())
    })
  })

  describe('when it is printed', () => {
    it('does nothing where it is off', () => {
      const cases = [
        [{}, production()],
        [{ consoleBanner: false }, production()],
        [on, { win: createWin(), isDevelopment: true }],
        [on, { ...production(), testMode: true }],
        [on, production(createWin({ webdriver: true }))]
      ]
      cases.forEach(([config, options]) => {
        expect(scheduleConsoleBanner(config, options)).to.equal(false)
        expect(options.win.logged.length).to.equal(0)
        expect(options.win.later.length).to.equal(0)
        expect(options.win.listeners.length).to.equal(0)
      })
    })

    it('waits a turn where the page has already loaded, and then prints once', () => {
      const win = createWin({ readyState: 'complete' })
      expect(scheduleConsoleBanner(on, production(win))).to.equal(true)
      expect(win.logged.length).to.equal(0)
      expect(win.listeners.length).to.equal(0)
      expect(win.later.length).to.equal(1)
      expect(win.later[0].ms).to.equal(0)
      win.later[0].fn()
      expect(win.logged.length).to.equal(1)
      expect(win.logged[0]).to.deep.equal(consoleBannerArgs())
    })

    it('waits for the page to load where it has not, and listens once', () => {
      ['loading', 'interactive'].forEach((readyState) => {
        const win = createWin({ readyState })
        expect(scheduleConsoleBanner(on, production(win))).to.equal(true)
        expect(win.logged.length).to.equal(0)
        expect(win.later.length).to.equal(0)
        expect(win.listeners.length).to.equal(1)
        expect(win.listeners[0].type).to.equal('load')
        expect(win.listeners[0].options).to.deep.equal({ once: true })
        win.listeners[0].fn()
        expect(win.logged.length).to.equal(1)
        expect(win.logged[0]).to.deep.equal(consoleBannerArgs())
      })
    })
  })
})
