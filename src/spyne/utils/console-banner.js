import { isDevelopmentBuild } from './spyne-plugins-toggle.js'

// A message in the browser's console that says the site is built with SpyneJS.
//
// It is off unless the app asks for it, with `consoleBanner: true` in the config
// given to SpyneApp.init. With it on, the message is printed once for each page
// load, after the page has loaded. It is not printed in a development build, when
// SpyneApp.init is called in test mode, or in a browser that a program is driving
// (navigator.webdriver is true there), so that a developer's console, a test run
// and an automated check stay as they were.
//
// The message is the same for every app. It holds no version, and nothing about
// the app it is printed in.

// the name SpyneJS, drawn in characters
const ART = [
  ' ____                             _ ____  ',
  '/ ___| _ __  _   _ _ __   ___    | / ___| ',
  '\\___ \\| \'_ \\| | | | \'_ \\ / _ \\_  | \\___ \\ ',
  ' ___) | |_) | |_| | | | |  __/ |_| |___) |',
  '|____/| .__/ \\__, |_| |_|\\___|\\___/|____/ ',
  '      |_|    |___/                        '
].join('\n')

// The styles. The art takes the console's own text color, so that it reads in a
// light console and in a dark one.
const STYLE_ART = 'font-family: monospace; font-size: 12px; line-height: 1.2;'
const STYLE_HEADING = 'color: #5DCAA5; font-size: 15px; font-weight: 600; font-family: -apple-system, sans-serif;'
const STYLE_COMMAND = 'color: #e8f3ee; background: #2f3a36; font-family: monospace; font-size: 13px; padding: 2px 6px; border-radius: 4px;'
const STYLE_NONE = ''

// The message, as pairs of a style and the text it is given. A style holds until
// the next one, so the empty style after the command ends the command's box
// before the line break; left in the box, a line break is drawn as a box of its
// own. The site's address is a whole address with no style of its own, which a
// browser's console draws as a link.
const PARTS = [
  [STYLE_ART, ART + '\n\n'],
  [STYLE_HEADING, 'This site is built with SpyneJS.\n\n'],
  [STYLE_HEADING, 'Create an app:   '],
  [STYLE_COMMAND, 'npx spyne-cli create-app'],
  [STYLE_NONE, '\n\n'],
  [STYLE_HEADING, 'Learn more:   '],
  [STYLE_NONE, 'https://spynejs.com']
]

/**
 * What console.log is given to print the message: the format, with a %c before
 * each part, and then each part's style.
 *
 * @returns {Array}
 */
export function consoleBannerArgs() {
  const format = PARTS.map(([, text]) => `%c${text}`).join('')
  const styles = PARTS.map(([style]) => style)
  return [format, ...styles]
}

/**
 * Whether the message is to be printed. It is only where the app's config has
 * `consoleBanner: true`, and then not in a development build, not in test mode,
 * and not in a browser that a program is driving.
 *
 * @param {Object} config the app's config
 * @param {Object} [options]
 * @param {Boolean} [options.testMode] SpyneApp.init's testMode
 * @param {Window} [options.win]
 * @param {Boolean} [options.isDevelopment] whether the app was built for development
 * @returns {Boolean}
 */
export function consoleBannerIsOn(config, { testMode = false, win = window, isDevelopment = isDevelopmentBuild() } = {}) {
  if (config?.consoleBanner !== true) {
    return false
  }
  if (testMode === true || isDevelopment === true) {
    return false
  }
  return win?.navigator?.webdriver !== true
}

/**
 * Prints the message.
 *
 * @param {Window} [win]
 */
export function printConsoleBanner(win = window) {
  win.console.log(...consoleBannerArgs())
}

/**
 * Has the message printed once the page has loaded, where it is to be printed at
 * all. SpyneApp.init calls this once, and it starts an app once, so the message
 * is printed once for each page load.
 *
 * @param {Object} config the app's config
 * @param {Object} [options] as for consoleBannerIsOn
 * @returns {Boolean} whether the message will be printed
 */
export function scheduleConsoleBanner(config, { testMode = false, win = window, isDevelopment = isDevelopmentBuild() } = {}) {
  if (consoleBannerIsOn(config, { testMode, win, isDevelopment }) !== true) {
    return false
  }
  const print = () => printConsoleBanner(win)
  if (win.document.readyState === 'complete') {
    win.setTimeout(print, 0)
  } else {
    win.addEventListener('load', print, { once: true })
  }
  return true
}
