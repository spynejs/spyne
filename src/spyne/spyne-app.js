import { ChannelsMap } from './channels/channels-map.js'
import { ViewStream } from './views/view-stream.js'
import { SpyneUtilsChannelRoute } from './utils/spyne-utils-channel-route.js'
import { SpyneAppProperties } from './utils/spyne-app-properties.js'
import { sanitizeHTMLConfigure } from './utils/sanitize-html.js'
import { sanitizeDataConfigure } from './utils/sanitize-data.js'
import { addPluginsToggleWindowEvents } from './utils/spyne-plugins-toggle.js'
import { scheduleConsoleBanner } from './utils/console-banner.js'

const _channels = new ChannelsMap()
const version = '0.28.1'

class SpyneApplication {
  /**
   *
   * SpyneApp creates the global Spyne object, and creates the following items
   * <ul>
   *
   * <li>LINK['ChannelsMap', 'channels-controller'] that directs the flow of data to all Channels</li>
   * <li>LINK['SpyneChannelUI', 'spyne-channel-u-i'], that broadcast all user interaction events</li>
   * <li>LINK['SpyneChannelRoute', 'spyne-channel-route'], that broadcast window location changes and is the only other channel that can be bound to user events</li>
   * <li>LINK['SpyneChannelWindow', 'spyne-channel-window'], that broadcast all requested window and document events, such as scrolling, resizing and media queries</li>
   * <li>LINK['SpyneChannelLifecycle', 'spyne-channel-lifecycle'], that broadcasts rendering and removing of ViewStream elements that have been directed to broadcast their lifecycle events</li>
   * </ul>
   *
   *
   * @module SpyneApp
   * @type core
   *
   * @constructor
   * @param {Object} config
   * @property {Object} config - = {}; This global config object is mainly used to provide configuration details for two SpyneChannels, CHANNEL_ROUTE and CHANNEL_WINDOW.
   */

  constructor() {
    this.version = version
  }

  get channels() {
    return _channels
  }

  init(config = {}, testMode = false) {
    // this.channels = new ChannelsMap();
    /*!
     * Spyne 0.28.1
     * https://spynejs.org
     *
     * @license
     * Copyright 2017-2026, Frank Batista,
     * Relevant Context, LLC. All rights reserved.
     *
     * Licensed under the GNU Lesser General Public License v3.0 (the "License");
     * You may not use this file except in compliance with the License.
     * A copy of the License is located in the project root, or at:
     * https://www.gnu.org/licenses/lgpl-3.0.html
     *
     * This notice may not be removed or altered from any distribution.
     */
    /* eslint-disable */

    if(SpyneAppProperties.initialized === true){
      if (testMode){
        return 'The Spyne Application has already been initialized!';
      } else {
        console.warn('The Spyne Application has already been initialized!');
      }
      return
    }

    //const imgPath = IMG_PATH || undefined;
    const imgPath = (typeof IMG_PATH !== 'undefined') ? IMG_PATH : undefined;
    let defaultConfig = {
      scrollLock: false,
      scrollLockX: 31,
      scrollLockY: 0,
      debug: false,
      strict: false,
      mode: 'app',
      disableSanitize: false,
      iframes: {},
      anchors: {},
      customElements: [],
      baseHref: undefined,
      IMG_PATH: imgPath,
      pluginMethods:{

      },
      plugins:{

      },
      // Turning plugins off, and on again, by a key combination: every plugin but
      // one whose config, or whose class, has allowDisabling: false. Left
      // undefined, it is on in a development build and off in a production
      // build. true: on in production too, for testing. false: off everywhere.
      allowToggling: undefined,
      // The key combination that does it.
      pluginsToggleKeys: 'ctrl+alt+p',
      // A message in the browser's console that says the site is built with
      // SpyneJS. It is off unless an app sets this to true, and then it is printed
      // once for each page load, outside a development build, a test and a browser
      // that a program is driving (utils/console-banner.js).
      consoleBanner: false,
      tmp: {},
      ephemeralProps: {},
      tmpProps: {},
      channels: {
        WINDOW: {
          mediaQueries: {

          },
          events: [],
          customEvents: [],
          listenForResize: true,
          listenForOrientation: true,
          listenForScroll: false,
          listenForMouseWheel: false,
          listenForWheel: false,
          debounceMSTimeForResize: 200,
          debounceMSTimeForScroll: 150
        },

        ROUTE: {
          type: 'slash',
          isHash: false,
          isHidden: false,
          add404s: false,
          routes: {
            'routePath' : {
              'routeName' : 'change'
            }
          }

        }
      }
    };
    if (config !== undefined) {
      const routeUtils = SpyneUtilsChannelRoute;
       config = SpyneAppProperties.initialize(defaultConfig, config, _channels, routeUtils);
       //console.log("SPYNE APP PROPS ",SpyneAppProperties);
      //window.Spyne = this;
      //window.Spyne['config'] = deepMerge(defaultConfig, config)
    }
    // The plugins' toggle hears its keys on the window channel. While the toggle
    // is on in this app (allowToggling, above), the window channel is made to
    // carry them here, before it is started, so that an app does not have to list
    // them.
    addPluginsToggleWindowEvents(SpyneAppProperties.config);
    this.pluginsFn = SpyneAppProperties.getPluginsMethodObj(config['pluginMethods']);
    this.getChannelActions = (str) => _channels.getChannelActions(str);
    this.registerChannel = (val) => _channels.registerStream(val);
    this.registerPlugin = (pluginInstance) => SpyneAppProperties.registerPlugin(pluginInstance);
    this.registerDataChannel = (obs$) => _channels.registerStream(obs$);
    this.listChannels = () => Array.from(_channels.map.keys());
    let nullHolder = new ViewStream({ id:'spyne-null-views' });
    nullHolder.appendToDom(document.body);
    nullHolder.props.el.style.cssText = 'display:none; opacity:0; pointer-events:none;';
    _channels.init();

    if (SpyneAppProperties.config.debug===true){
       window.Spyne = {version};
    }

    sanitizeHTMLConfigure(SpyneAppProperties.config);
    sanitizeDataConfigure(SpyneAppProperties.config);

    scheduleConsoleBanner(SpyneAppProperties.config, { testMode });

  }

  /**
   * This is mostly used for debugging purposes
   *
   * @example
   * TITLE['<h4>Listing the registereed Channels in the browser console</h4>']
   * SpyneApp.listChannels();
   *
   * @returns A list of all registered channels
   */
  static listChannels() {
    return Array.from(_channels.map.keys());
  }

  /**
   * This method is useful to check in the console or in the code what actions are available to be listened to.
   * @param {String} str
   * @returns {Array} An array of Actions that can be listened to
   */
  static getChannelActions(str) {
    return _channels.getChannelActions(str);
  }

  /**
   *
   * This method will add the channel to the registered list so that it can subscribed by all ViewStream and Channel instances.
   * @param {Channel} c
   *
   *
   */
  static registerChannel(c) {
    if (SpyneAppProperties.initialized === false) {
      console.warn('Spyne has not been initialized');
    } else {
      return _channels.registerStream(c);
    }
  }
}


export let SpyneApp = new SpyneApplication();
