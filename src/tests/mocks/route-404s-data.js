// Route configs and addresses for route-404s.test.js.
//
// Each row is one address:
//   [address, routeData with add404s: true, routeData without add404s, 'gap' (only on some rows)]
//
// A row marked 'gap' is an address that the route config does not define and
// that add404s: true did not report before: a value past the deepest level of
// its branch (slash and hash), and any undefined value in the query format.
// A row marked 'open' is an address with a value at a level that takes any
// value: a level with no options of its own, or with a routePath directly
// inside it. add404s: true gave every such value '404' before, in slash and
// hash, and now leaves the level open as the query format does.
// Every other row holds what the address gave before, and must keep giving.
// A row is never 'gap' or 'open' without add404s: nothing changes there.
//
// Configs: M is the route config of the Material template app. W, P and D
// are the routes of this folder's own mocks (routes-data.js
// preProcessedRouteData; utils-data.js SpyneConfigData and
// routeConfigWithRegexOverride). O shows levels kept open by a pattern while
// add404s is on. K and S have keys that match other keys of their level when
// they are read as patterns without anchors (work and work-with-us, docs and
// docs-archive, page-.* and page-special): there the values keep the route
// data they gave before, 404 or not.

const routes404sM = {
  title: 'Material template app (src/index.js)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      'page-view': {
        routePath: {
          routeName: 'topicId',
          'card-a': 'card-a',
          'card-b': 'card-b',
          'card-c': 'card-c',
          blocks: 'blocks',
          components: 'components'
        }
      },
      about: 'about',
      buttons: 'buttons',
      forms: 'forms'
    }
  },
  slash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/about', { pageId: 'about' }, { pageId: 'about' }],
    ['/page-view', { pageId: 'page-view' }, { pageId: 'page-view' }],
    ['/page-view/card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/nope/card-a', { pageId: '404' }, { pageId: 'nope' }],
    ['/page-view/nope', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'nope' }],
    ['/page-view/nope/extra', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'nope' }],
    ['/about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/about/card-a', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/about/page-view/card-a', { pageId: '404' }, { pageId: 'about', topicId: 'card-a' }, 'gap'],
    ['/page-view/card-a/extra', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'card-a' }, 'gap'],
    ['/about/nope/more/deep', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/about?utm_source=x', { pageId: 'about' }, { pageId: 'about' }],
    ['/page-view/card-a?utm_source=x', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/?utm_source=x', { pageId: 'home' }, { pageId: 'home' }],
    ['/about#team', { pageId: 'about' }, { pageId: 'about' }],
    ['/page-view/card-a?x=1#y', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/about/nope?x=1', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/about/', { pageId: 'about' }, { pageId: 'about' }],
    ['/page-view/', { pageId: 'page-view' }, { pageId: 'page-view' }],
    ['/page-view/card-a/', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/About', { pageId: '404' }, { pageId: 'About' }],
    ['/PAGE-VIEW/card-a', { pageId: '404' }, { pageId: 'PAGE-VIEW' }],
    ['/page-view/Card-A', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'Card-A' }],
    ['/about//nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/page-view//card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/404', { pageId: '404' }, { pageId: '404' }],
    ['/index.html', { pageId: '404' }, { pageId: 'index.html' }],
    ['/abou', { pageId: '404' }, { pageId: 'abou' }],
    ['/aboutx', { pageId: '404' }, { pageId: 'about' }],
    ['/page-view/card', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'card' }],
    ['/home', { pageId: '404' }, { pageId: 'home' }],
    ['////about', { pageId: '404' }, { pageId: 'home' }, 'gap'],
    ['/about%2Fnope', { pageId: '404' }, { pageId: 'about' }]
  ],
  hash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#page-view', { pageId: 'page-view' }, { pageId: 'page-view' }],
    ['/#page-view/card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/#nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/#nope/card-a', { pageId: '404' }, { pageId: 'nope' }],
    ['/#page-view/nope', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'nope' }],
    ['/#page-view/nope/extra', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'nope' }],
    ['/#about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#about/card-a', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#about/page-view/card-a', { pageId: '404' }, { pageId: 'about', topicId: 'card-a' }, 'gap'],
    ['/#page-view/card-a/extra', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'card-a' }, 'gap'],
    ['/#about/nope/more/deep', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/?utm_source=x#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#about?utm_source=x', { pageId: '404' }, { pageId: 'about' }],
    ['/?utm_source=x', { pageId: 'home' }, { pageId: 'home' }],
    ['/#about#team', { pageId: '404' }, { pageId: 'about' }],
    ['/?x=1#page-view/card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/?x=1#about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#about/', { pageId: 'about' }, { pageId: 'about' }],
    ['/#page-view/', { pageId: 'page-view' }, { pageId: 'page-view' }],
    ['/#page-view/card-a/', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/#/page-view/card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/sub/dir/#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#About', { pageId: '404' }, { pageId: 'About' }],
    ['/#PAGE-VIEW/card-a', { pageId: '404' }, { pageId: 'PAGE-VIEW' }],
    ['/#page-view/Card-A', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'Card-A' }],
    ['/#about//nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#page-view//card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/#404', { pageId: '404' }, { pageId: '404' }],
    ['/index.html#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#abou', { pageId: '404' }, { pageId: 'abou' }],
    ['/#aboutx', { pageId: '404' }, { pageId: 'about' }],
    ['/#page-view/card', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'card' }],
    ['/#', { pageId: 'home' }, { pageId: 'home' }],
    ['/#home', { pageId: '404' }, { pageId: 'home' }],
    ['/#////about', { pageId: '404' }, { pageId: 'home' }, 'gap'],
    ['/#about%2Fnope', { pageId: '404' }, { pageId: 'about' }]
  ],
  query: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=page-view', { pageId: 'page-view' }, { pageId: 'page-view' }],
    ['/?pageId=page-view&topicId=card-a', { pageId: 'page-view', topicId: 'card-a' }, { pageId: 'page-view', topicId: 'card-a' }],
    ['/?pageId=nope', { pageId: '404' }, { pageId: 'nope' }, 'gap'],
    ['/?pageId=nope&topicId=card-a', { pageId: '404', topicId: 'card-a' }, { pageId: 'nope', topicId: 'card-a' }, 'gap'],
    ['/?pageId=page-view&topicId=nope', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'nope' }, 'gap'],
    ['/?pageId=about&topicId=nope', { pageId: '404', topicId: 'nope' }, { pageId: 'about', topicId: 'nope' }, 'gap'],
    ['/?pageId=about&topicId=card-a', { pageId: '404', topicId: 'card-a' }, { pageId: 'about', topicId: 'card-a' }, 'gap'],
    ['/?pageId=page-view&topicId=card-a&itemId=extra', { pageId: 'page-view', topicId: 'card-a', itemId: 'extra' }, { pageId: 'page-view', topicId: 'card-a', itemId: 'extra' }],
    ['/?topicId=card-a', { topicId: 'card-a', pageId: '404' }, { topicId: 'card-a' }, 'gap'],
    ['/?pageId=about&utm_source=x', { pageId: 'about', utm_source: 'x' }, { pageId: 'about', utm_source: 'x' }],
    ['/?utm_source=x&pageId=about', { utm_source: 'x', pageId: 'about' }, { utm_source: 'x', pageId: 'about' }],
    ['/?utm_source=x', { utm_source: 'x' }, { utm_source: 'x' }],
    ['/?pageId=about#team', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=page-view&topicId=card-a&x=1#y', { pageId: 'page-view', topicId: 'card-a', x: '1' }, { pageId: 'page-view', topicId: 'card-a', x: '1' }],
    ['/?pageId=about&topicId=nope&x=1', { pageId: '404', topicId: 'nope', x: '1' }, { pageId: 'about', topicId: 'nope', x: '1' }, 'gap'],
    ['/?pageId=about&', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=page-view&topicId=', { pageId: 'page-view', topicId: '' }, { pageId: 'page-view', topicId: '' }],
    ['/sub/dir/?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=About', { pageId: '404' }, { pageId: 'About' }, 'gap'],
    ['/?PAGEID=about', { PAGEID: 'about' }, { PAGEID: 'about' }],
    ['/?pageId=page-view&topicId=Card-A', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'Card-A' }, 'gap'],
    ['/?pageId=&topicId=card-a', { pageId: '404', topicId: 'card-a' }, { pageId: '', topicId: 'card-a' }, 'gap'],
    ['/?pageId=404', { pageId: '404' }, { pageId: '404' }],
    ['/index.html?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=abou', { pageId: '404' }, { pageId: 'abou' }, 'gap'],
    ['/?pageId=aboutx', { pageId: '404' }, { pageId: 'aboutx' }, 'gap'],
    ['/?pageId=page-view&topicId=card', { pageId: 'page-view', topicId: '404' }, { pageId: 'page-view', topicId: 'card' }, 'gap'],
    ['/?pageId=', { pageId: '' }, { pageId: '' }],
    ['/?pageId=about&pageId=forms', { pageId: 'forms' }, { pageId: 'forms' }],
    ['/?pageId', {}, {}],
    ['/?pageId&topicId=card-a', { pageId: '404', topicId: 'card-a' }, { topicId: 'card-a' }, 'gap'],
    ['/?pageId=home', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=about%2Fnope', { pageId: '404' }, { pageId: 'about%2Fnope' }, 'gap']
  ]
}

const routes404sW = {
  title: 'Core test mock preProcessedRouteData (routes-data.js)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      work: {
        routePath: {
          routeName: 'topicId',
          services: 'services',
          portfolio: 'portfolio',
          blog: 'blog',
          items: {
            routePath: {
              routeName: 'itemId',
              contact: 'contact',
              base: ''
            }
          }
        }
      },
      about: {
        routePath: {
          404: '.+',
          routeName: 'topicId',
          contact: ['smith', 'jane', 'john']
        }
      }
    }
  },
  slash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/work', { pageId: 'work' }, { pageId: 'work' }],
    ['/about', { pageId: 'about' }, { pageId: 'about' }],
    ['/work/services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/work/items', { pageId: 'work', topicId: 'items', itemId: 'base' }, { pageId: 'work', topicId: 'items', itemId: 'base' }],
    ['/work/items/contact', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/about/smith', { pageId: 'about', topicId: 'contact' }, { pageId: 'about', topicId: 'contact' }],
    ['/about/john', { pageId: 'about', topicId: 'contact' }, { pageId: 'about', topicId: 'contact' }],
    ['/about/contact', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/about/johnny', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/work/nope', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'nope' }],
    ['/about/nope', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/work/items/nope', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'nope' }],
    ['/work/services/nope', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'services' }, 'gap'],
    ['/work/services/contact', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'services' }, 'gap'],
    ['/work/items/contact/extra', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }, 'gap'],
    ['/about/smith/extra', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: 'contact' }, 'gap'],
    ['/work/nope/extra', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'nope' }],
    ['/work/items/contact?x=1#y', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/work/items/', { pageId: 'work', topicId: 'items', itemId: 'base' }, { pageId: 'work', topicId: 'items', itemId: 'base' }],
    ['/work/items/contact/', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/Work/Services', { pageId: '404' }, { pageId: 'Work' }],
    ['/about/Smith', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/work/items//contact', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'base' }, 'gap']
  ],
  hash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/#work', { pageId: 'work' }, { pageId: 'work' }],
    ['/#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#work/services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/#work/items', { pageId: 'work', topicId: 'items', itemId: 'base' }, { pageId: 'work', topicId: 'items', itemId: 'base' }],
    ['/#work/items/contact', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/#about/smith', { pageId: 'about', topicId: 'contact' }, { pageId: 'about', topicId: 'contact' }],
    ['/#about/john', { pageId: 'about', topicId: 'contact' }, { pageId: 'about', topicId: 'contact' }],
    ['/#about/contact', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/#about/johnny', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/#nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/#work/nope', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'nope' }],
    ['/#about/nope', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/#work/items/nope', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'nope' }],
    ['/#work/services/nope', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'services' }, 'gap'],
    ['/#work/services/contact', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'services' }, 'gap'],
    ['/#work/items/contact/extra', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }, 'gap'],
    ['/#about/smith/extra', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: 'contact' }, 'gap'],
    ['/#work/nope/extra', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'nope' }],
    ['/?x=1#work/items/contact', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/#work/items/', { pageId: 'work', topicId: 'items', itemId: 'base' }, { pageId: 'work', topicId: 'items', itemId: 'base' }],
    ['/#work/items/contact/', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/#Work/Services', { pageId: '404' }, { pageId: 'Work' }],
    ['/#about/Smith', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: '404' }],
    ['/#work/items//contact', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'base' }, 'gap']
  ],
  query: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=work', { pageId: 'work' }, { pageId: 'work' }],
    ['/?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=work&topicId=services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/?pageId=work&topicId=items', { pageId: 'work', topicId: 'items' }, { pageId: 'work', topicId: 'items' }],
    ['/?pageId=work&topicId=items&itemId=contact', { pageId: 'work', topicId: 'items', itemId: 'contact' }, { pageId: 'work', topicId: 'items', itemId: 'contact' }],
    ['/?pageId=about&topicId=smith', { pageId: 'about', topicId: 'smith' }, { pageId: 'about', topicId: 'smith' }],
    ['/?pageId=about&topicId=john', { pageId: 'about', topicId: 'john' }, { pageId: 'about', topicId: 'john' }],
    ['/?pageId=about&topicId=contact', { pageId: 'about', topicId: 'contact' }, { pageId: 'about', topicId: 'contact' }],
    ['/?pageId=about&topicId=johnny', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: 'johnny' }, 'gap'],
    ['/?pageId=nope', { pageId: '404' }, { pageId: 'nope' }, 'gap'],
    ['/?pageId=work&topicId=nope', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: 'nope' }, 'gap'],
    ['/?pageId=about&topicId=nope', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: 'nope' }, 'gap'],
    ['/?pageId=work&topicId=items&itemId=nope', { pageId: 'work', topicId: 'items', itemId: '404' }, { pageId: 'work', topicId: 'items', itemId: 'nope' }, 'gap'],
    ['/?pageId=work&topicId=services&itemId=nope', { pageId: 'work', topicId: '404', itemId: 'nope' }, { pageId: 'work', topicId: 'services', itemId: 'nope' }, 'gap'],
    ['/?pageId=work&topicId=services&itemId=contact', { pageId: 'work', topicId: '404', itemId: 'contact' }, { pageId: 'work', topicId: 'services', itemId: 'contact' }, 'gap'],
    ['/?pageId=work&topicId=items&itemId=contact&more=extra', { pageId: 'work', topicId: 'items', itemId: 'contact', more: 'extra' }, { pageId: 'work', topicId: 'items', itemId: 'contact', more: 'extra' }],
    ['/?pageId=about&topicId=smith&itemId=extra', { pageId: 'about', topicId: '404', itemId: 'extra' }, { pageId: 'about', topicId: 'smith', itemId: 'extra' }, 'gap'],
    ['/?pageId=work&topicId=nope&itemId=contact', { pageId: 'work', topicId: '404', itemId: 'contact' }, { pageId: 'work', topicId: 'nope', itemId: 'contact' }, 'gap'],
    ['/?pageId=work&itemId=contact', { pageId: '404', itemId: 'contact' }, { pageId: 'work', itemId: 'contact' }, 'gap'],
    ['/?pageId=work&topicId=items&itemId=contact&x=1#y', { pageId: 'work', topicId: 'items', itemId: 'contact', x: '1' }, { pageId: 'work', topicId: 'items', itemId: 'contact', x: '1' }],
    ['/?pageId=work&topicId=items&itemId=', { pageId: 'work', topicId: 'items', itemId: '' }, { pageId: 'work', topicId: 'items', itemId: '' }],
    ['/?pageId=Work&topicId=Services', { pageId: '404', topicId: 'Services' }, { pageId: 'Work', topicId: 'Services' }, 'gap'],
    ['/?pageId=about&topicId=Smith', { pageId: 'about', topicId: '404' }, { pageId: 'about', topicId: 'Smith' }, 'gap']
  ]
}

const routes404sP = {
  title: 'Core test mock SpyneConfigData (utils-data.js)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      'page-one': {
        routePath: {
          routeName: 'imageNum',
          work: {
            routePath: {
              routeName: 'author',
              hemingway: 'hemingway'
            }
          },
          routePath: {
            routeName: 'author',
            hemingway: 'hemingway'
          }
        }
      },
      'page-one-up': {
        routePath: {
          routeName: 'imageNum',
          routePath: {
            routeName: 'pixels'
          }
        }
      },
      'page-two': {
        routePath: {
          routeName: 'photogNum'
        }
      },
      'page-.*': {
        routePath: {
          routeName: 'randomNum',
          'thirty-two': '32'
        }
      }
    }
  },
  slash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/page-two', { pageId: 'page-two' }, { pageId: 'page-two' }],
    ['/page-two/7', { pageId: 'page-two', photogNum: '7' }, { pageId: 'page-two', photogNum: '7' }, 'open'],
    ['/page-one/2/ubalu', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/page-one/2/hemingway', { pageId: 'page-one', imageNum: '2', author: 'hemingway' }, { pageId: 'page-one', imageNum: '2', author: 'hemingway' }, 'open'],
    ['/page-one/work/hemingway', { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }, { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }],
    ['/page-one-up/5/1024', { pageId: 'page-one-up', imageNum: '5', author: '404' }, { pageId: 'page-one-up', imageNum: '5', author: '1024' }, 'open'],
    ['/page-three', { pageId: 'page-three' }, { pageId: 'page-three' }],
    ['/page-three/32', { pageId: 'page-three', randomNum: 'thirty-two' }, { pageId: 'page-three', randomNum: 'thirty-two' }],
    ['/page-three/2', { pageId: 'page-three', randomNum: '404' }, { pageId: 'page-three', randomNum: '2' }],
    ['/nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/page-two/7/extra', { pageId: 'page-two', photogNum: '404' }, { pageId: 'page-two', photogNum: '7' }],
    ['/page-one/2/ubalu/extra', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/page-three/32/extra', { pageId: 'page-three', randomNum: '404' }, { pageId: 'page-three', randomNum: 'thirty-two' }, 'gap'],
    ['/page-one/2/ubalu?x=1#y', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/page-one/2/', { pageId: 'page-one', imageNum: '2' }, { pageId: 'page-one', imageNum: '2' }, 'open'],
    ['/page-one//ubalu', { pageId: 'page-one', author: '404' }, { pageId: 'page-one', author: 'ubalu' }],
    ['/Page-Two/7', { pageId: '404' }, { pageId: 'Page-Two' }]
  ],
  hash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/#page-two', { pageId: 'page-two' }, { pageId: 'page-two' }],
    ['/#page-two/7', { pageId: 'page-two', photogNum: '7' }, { pageId: 'page-two', photogNum: '7' }, 'open'],
    ['/#page-one/2/ubalu', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/#page-one/2/hemingway', { pageId: 'page-one', imageNum: '2', author: 'hemingway' }, { pageId: 'page-one', imageNum: '2', author: 'hemingway' }, 'open'],
    ['/#page-one/work/hemingway', { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }, { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }],
    ['/#page-one-up/5/1024', { pageId: 'page-one-up', imageNum: '5', author: '404' }, { pageId: 'page-one-up', imageNum: '5', author: '1024' }, 'open'],
    ['/#page-three', { pageId: 'page-three' }, { pageId: 'page-three' }],
    ['/#page-three/32', { pageId: 'page-three', randomNum: 'thirty-two' }, { pageId: 'page-three', randomNum: 'thirty-two' }],
    ['/#page-three/2', { pageId: 'page-three', randomNum: '404' }, { pageId: 'page-three', randomNum: '2' }],
    ['/#nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/#page-two/7/extra', { pageId: 'page-two', photogNum: '404' }, { pageId: 'page-two', photogNum: '7' }],
    ['/#page-one/2/ubalu/extra', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/#page-three/32/extra', { pageId: 'page-three', randomNum: '404' }, { pageId: 'page-three', randomNum: 'thirty-two' }, 'gap'],
    ['/?x=1#page-one/2/ubalu', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'open'],
    ['/#page-one/2/', { pageId: 'page-one', imageNum: '2' }, { pageId: 'page-one', imageNum: '2' }, 'open'],
    ['/#page-one//ubalu', { pageId: 'page-one', author: '404' }, { pageId: 'page-one', author: 'ubalu' }],
    ['/#Page-Two/7', { pageId: '404' }, { pageId: 'Page-Two' }]
  ],
  query: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=page-two', { pageId: 'page-two' }, { pageId: 'page-two' }],
    ['/?pageId=page-two&photogNum=7', { pageId: 'page-two', photogNum: '7' }, { pageId: 'page-two', photogNum: '7' }],
    ['/?pageId=page-one&imageNum=2&author=ubalu', { pageId: 'page-one', imageNum: '2', author: '404' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu' }, 'gap'],
    ['/?pageId=page-one&imageNum=2&author=hemingway', { pageId: 'page-one', imageNum: '2', author: 'hemingway' }, { pageId: 'page-one', imageNum: '2', author: 'hemingway' }],
    ['/?pageId=page-one&imageNum=work&author=hemingway', { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }, { pageId: 'page-one', imageNum: 'work', author: 'hemingway' }],
    ['/?pageId=page-one-up&imageNum=5&pixels=1024', { pageId: 'page-one-up', imageNum: '5', pixels: '1024' }, { pageId: 'page-one-up', imageNum: '5', pixels: '1024' }],
    ['/?pageId=page-three', { pageId: 'page-three' }, { pageId: 'page-three' }],
    ['/?pageId=page-three&randomNum=32', { pageId: 'page-three', randomNum: '32' }, { pageId: 'page-three', randomNum: '32' }],
    ['/?pageId=page-three&randomNum=2', { pageId: 'page-three', randomNum: '404' }, { pageId: 'page-three', randomNum: '2' }, 'gap'],
    ['/?pageId=nope', { pageId: '404' }, { pageId: 'nope' }, 'gap'],
    ['/?pageId=page-two&photogNum=7&author=extra', { pageId: 'page-two', photogNum: '404', author: 'extra' }, { pageId: 'page-two', photogNum: '7', author: 'extra' }, 'gap'],
    ['/?pageId=page-one&imageNum=2&author=ubalu&pixels=extra', { pageId: 'page-one', imageNum: '2', author: '404', pixels: 'extra' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu', pixels: 'extra' }, 'gap'],
    ['/?pageId=page-three&randomNum=32&author=extra', { pageId: 'page-three', randomNum: '404', author: 'extra' }, { pageId: 'page-three', randomNum: '32', author: 'extra' }, 'gap'],
    ['/?pageId=page-one&imageNum=2&author=ubalu&x=1#y', { pageId: 'page-one', imageNum: '2', author: '404', x: '1' }, { pageId: 'page-one', imageNum: '2', author: 'ubalu', x: '1' }, 'gap'],
    ['/?pageId=page-one&imageNum=&author=ubalu', { pageId: 'page-one', imageNum: '', author: '404' }, { pageId: 'page-one', imageNum: '', author: 'ubalu' }, 'gap'],
    ['/?pageId=Page-Two&photogNum=7', { pageId: '404', photogNum: '7' }, { pageId: 'Page-Two', photogNum: '7' }, 'gap']
  ]
}

const routes404sD = {
  title: 'Core test mock routeConfigWithRegexOverride (utils-data.js)',
  extra: { regexTokens: { '^$|index.html': '' } },
  routes: {
    routePath: {
      404: '.*',
      routeName: 'pageId',
      home: '^$|index.html',
      about: 'about',
      guide: {
        routePath: {
          routeName: 'section',
          'overview|reference': {
            routePath: {
              routeName: 'menuItem'
            }
          }
        }
      }
    }
  },
  slash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/index.html', { pageId: 'home' }, { pageId: 'home' }],
    ['/about', { pageId: 'about' }, { pageId: 'about' }],
    ['/guide', { pageId: 'guide' }, { pageId: 'guide' }],
    ['/guide/overview', { pageId: 'guide', section: 'overview' }, { pageId: 'guide', section: 'overview' }],
    ['/guide/reference/channel-route', { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }, { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }, 'open'],
    ['/nope', { pageId: '404' }, { pageId: '404' }],
    ['/guide/nope', { pageId: 'guide', section: '404' }, { pageId: 'guide', section: 'nope' }],
    ['/guide/nope/extra', { pageId: 'guide', section: '404' }, { pageId: 'guide', section: 'nope' }],
    ['/about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/guide/reference/channel-route/extra', { pageId: 'guide', section: 'reference', menuItem: '404' }, { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }],
    ['/guide/reference/', { pageId: 'guide', section: 'reference' }, { pageId: 'guide', section: 'reference' }],
    ['/Guide/Overview', { pageId: '404' }, { pageId: '404' }]
  ],
  hash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/#index.html', { pageId: 'home' }, { pageId: 'home' }],
    ['/#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#guide', { pageId: 'guide' }, { pageId: 'guide' }],
    ['/#guide/overview', { pageId: 'guide', section: 'overview' }, { pageId: 'guide', section: 'overview' }],
    ['/#guide/reference/channel-route', { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }, { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }, 'open'],
    ['/#nope', { pageId: '404' }, { pageId: '404' }],
    ['/#guide/nope', { pageId: 'guide', section: '404' }, { pageId: 'guide', section: 'nope' }],
    ['/#guide/nope/extra', { pageId: 'guide', section: '404' }, { pageId: 'guide', section: 'nope' }],
    ['/#about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#guide/reference/channel-route/extra', { pageId: 'guide', section: 'reference', menuItem: '404' }, { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }],
    ['/#guide/reference/', { pageId: 'guide', section: 'reference' }, { pageId: 'guide', section: 'reference' }],
    ['/#Guide/Overview', { pageId: '404' }, { pageId: '404' }]
  ],
  query: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=index.html', { pageId: 'index.html' }, { pageId: 'index.html' }],
    ['/?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=guide', { pageId: 'guide' }, { pageId: 'guide' }],
    ['/?pageId=guide&section=overview', { pageId: 'guide', section: 'overview' }, { pageId: 'guide', section: 'overview' }],
    ['/?pageId=guide&section=reference&menuItem=channel-route', { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }, { pageId: 'guide', section: 'reference', menuItem: 'channel-route' }],
    ['/?pageId=nope', { pageId: '404' }, { pageId: 'nope' }, 'gap'],
    ['/?pageId=guide&section=nope', { pageId: 'guide', section: '404' }, { pageId: 'guide', section: 'nope' }, 'gap'],
    ['/?pageId=guide&section=nope&menuItem=extra', { pageId: 'guide', section: '404', menuItem: 'extra' }, { pageId: 'guide', section: 'nope', menuItem: 'extra' }, 'gap'],
    ['/?pageId=about&section=nope', { pageId: '404', section: 'nope' }, { pageId: 'about', section: 'nope' }, 'gap'],
    ['/?pageId=Guide&section=Overview', { pageId: '404', section: 'Overview' }, { pageId: 'Guide', section: 'Overview' }, 'gap']
  ]
}

const routes404sO = {
  title: 'Open levels written as patterns (made for this review)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      about: 'about',
      product: {
        routePath: {
          routeName: 'productId',
          '.*': '.*'
        }
      },
      user: {
        routePath: {
          routeName: 'userId',
          numeric: '\\d+'
        }
      },
      docs: {
        routePath: {
          routeName: 'section',
          'guide|reference': {
            routePath: {
              routeName: 'article',
              '[\\w-]+': '[\\w-]+'
            }
          }
        }
      }
    }
  },
  slash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/about', { pageId: 'about' }, { pageId: 'about' }],
    ['/product', { pageId: 'product' }, { pageId: 'product' }],
    ['/product/blue-shoe-42', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }],
    ['/user/1234', { pageId: 'user', userId: 'numeric' }, { pageId: 'user', userId: 'numeric' }],
    ['/user/abc', { pageId: 'user', userId: '404' }, { pageId: 'user', userId: 'abc' }],
    ['/docs/guide/getting-started', { pageId: 'docs', section: 'guide', article: 'getting-started' }, { pageId: 'docs', section: 'guide', article: 'getting-started' }],
    ['/docs/nope', { pageId: 'docs', section: '404' }, { pageId: 'docs', section: 'nope' }],
    ['/product/blue-shoe-42/reviews', { pageId: 'product', productId: '404' }, { pageId: 'product', productId: 'blue-shoe-42' }, 'gap'],
    ['/docs/guide/getting-started/extra', { pageId: 'docs', section: 'guide', article: '404' }, { pageId: 'docs', section: 'guide', article: 'getting-started' }, 'gap'],
    ['/about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/product/blue-shoe-42/', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }],
    ['/product/blue-shoe-42?x=1#y', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }]
  ],
  hash: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/#about', { pageId: 'about' }, { pageId: 'about' }],
    ['/#product', { pageId: 'product' }, { pageId: 'product' }],
    ['/#product/blue-shoe-42', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }],
    ['/#user/1234', { pageId: 'user', userId: 'numeric' }, { pageId: 'user', userId: 'numeric' }],
    ['/#user/abc', { pageId: 'user', userId: '404' }, { pageId: 'user', userId: 'abc' }],
    ['/#docs/guide/getting-started', { pageId: 'docs', section: 'guide', article: 'getting-started' }, { pageId: 'docs', section: 'guide', article: 'getting-started' }],
    ['/#docs/nope', { pageId: 'docs', section: '404' }, { pageId: 'docs', section: 'nope' }],
    ['/#product/blue-shoe-42/reviews', { pageId: 'product', productId: '404' }, { pageId: 'product', productId: 'blue-shoe-42' }, 'gap'],
    ['/#docs/guide/getting-started/extra', { pageId: 'docs', section: 'guide', article: '404' }, { pageId: 'docs', section: 'guide', article: 'getting-started' }, 'gap'],
    ['/#about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap'],
    ['/#nope', { pageId: '404' }, { pageId: 'nope' }],
    ['/#product/blue-shoe-42/', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }],
    ['/?x=1#product/blue-shoe-42', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }]
  ],
  query: [
    ['/', { pageId: 'home' }, { pageId: 'home' }],
    ['/?pageId=about', { pageId: 'about' }, { pageId: 'about' }],
    ['/?pageId=product', { pageId: 'product' }, { pageId: 'product' }],
    ['/?pageId=product&productId=blue-shoe-42', { pageId: 'product', productId: 'blue-shoe-42' }, { pageId: 'product', productId: 'blue-shoe-42' }],
    ['/?pageId=user&userId=1234', { pageId: 'user', userId: '1234' }, { pageId: 'user', userId: '1234' }],
    ['/?pageId=user&userId=abc', { pageId: 'user', userId: '404' }, { pageId: 'user', userId: 'abc' }, 'gap'],
    ['/?pageId=docs&section=guide&article=getting-started', { pageId: 'docs', section: 'guide', article: 'getting-started' }, { pageId: 'docs', section: 'guide', article: 'getting-started' }],
    ['/?pageId=docs&section=nope', { pageId: 'docs', section: '404' }, { pageId: 'docs', section: 'nope' }, 'gap'],
    ['/?pageId=product&productId=blue-shoe-42&article=reviews', { pageId: 'product', productId: '404', article: 'reviews' }, { pageId: 'product', productId: 'blue-shoe-42', article: 'reviews' }, 'gap'],
    ['/?pageId=about&productId=nope', { pageId: '404', productId: 'nope' }, { pageId: 'about', productId: 'nope' }, 'gap'],
    ['/?pageId=nope', { pageId: '404' }, { pageId: 'nope' }, 'gap'],
    ['/?pageId=product&productId=blue-shoe-42&x=1#y', { pageId: 'product', productId: 'blue-shoe-42', x: '1' }, { pageId: 'product', productId: 'blue-shoe-42', x: '1' }]
  ]
}

const routes404sK = {
  title: 'A leaf key that contains a branch key (made for this review)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      work: {
        routePath: {
          routeName: 'topicId',
          services: 'services',
          portfolio: 'portfolio'
        }
      },
      'work-with-us': 'work-with-us',
      about: 'about'
    }
  },
  slash: [
    ['/work-with-us', { pageId: 'work-with-us' }, { pageId: 'work-with-us' }],
    ['/work/services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/work-with-us/services', { pageId: 'work-with-us', topicId: 'services' }, { pageId: 'work-with-us', topicId: 'services' }],
    ['/work-with-us/nope', { pageId: 'work-with-us', topicId: '404' }, { pageId: 'work-with-us', topicId: 'nope' }],
    ['/about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap']
  ],
  hash: [
    ['/#work-with-us', { pageId: 'work-with-us' }, { pageId: 'work-with-us' }],
    ['/#work/services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/#work-with-us/services', { pageId: 'work-with-us', topicId: 'services' }, { pageId: 'work-with-us', topicId: 'services' }],
    ['/#work-with-us/nope', { pageId: 'work-with-us', topicId: '404' }, { pageId: 'work-with-us', topicId: 'nope' }],
    ['/#about/nope', { pageId: '404' }, { pageId: 'about' }, 'gap']
  ],
  query: [
    ['/?pageId=work-with-us', { pageId: 'work-with-us' }, { pageId: 'work-with-us' }],
    ['/?pageId=work&topicId=services', { pageId: 'work', topicId: 'services' }, { pageId: 'work', topicId: 'services' }],
    ['/?pageId=work-with-us&topicId=services', { pageId: 'work-with-us', topicId: 'services' }, { pageId: 'work-with-us', topicId: 'services' }],
    ['/?pageId=work-with-us&topicId=nope', { pageId: 'work-with-us', topicId: '404' }, { pageId: 'work-with-us', topicId: 'nope' }, 'gap'],
    ['/?pageId=about&topicId=nope', { pageId: '404', topicId: 'nope' }, { pageId: 'about', topicId: 'nope' }, 'gap']
  ]
}

const routes404sS = {
  title: 'Keys that match other keys of their level (made for this review)',
  routes: {
    routePath: {
      routeName: 'pageId',
      home: '',
      docs: 'docs',
      'docs-archive': {
        routePath: {
          2020: {
            routePath: {
              routeName: 'month',
              jan: 'jan'
            }
          },
          2021: '2021',
          routeName: 'year'
        }
      },
      work: {
        routePath: {
          2020: '2020',
          routeName: 'topicId'
        }
      },
      'work-archive': {
        routePath: {
          2020: {
            routePath: {
              routeName: 'month',
              jan: 'jan'
            }
          },
          routeName: 'year'
        }
      },
      'page-.*': {
        routePath: {
          routeName: 'randomNum',
          'thirty-two': '32'
        }
      },
      'page-special': 'page-special'
    }
  },
  slash: [
    ['/docs', { pageId: 'docs' }, { pageId: 'docs' }],
    ['/docs/nope', { pageId: '404' }, { pageId: 'docs' }, 'gap'],
    ['/docs-archive', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/docs-archive/2021', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/docs-archive/2020/jan', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/docs-archive/nope', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/work-archive/2020', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/work-archive/2020/jan', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/work-archive/2020/jan/extra', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/work/2020', { pageId: 'work', topicId: '2020' }, { pageId: 'work', topicId: '2020' }],
    ['/work/2020/extra', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: '2020' }, 'gap'],
    ['/page-other/32', { pageId: 'page-other', randomNum: 'thirty-two' }, { pageId: 'page-other', randomNum: 'thirty-two' }],
    ['/page-other/32/extra', { pageId: 'page-other', randomNum: '404' }, { pageId: 'page-other', randomNum: 'thirty-two' }, 'gap'],
    ['/page-special', { pageId: 'page-special' }, { pageId: 'page-special' }],
    ['/page-special/32', { pageId: 'page-special', randomNum: 'thirty-two' }, { pageId: 'page-special', randomNum: 'thirty-two' }],
    ['/page-special/nope', { pageId: 'page-special', randomNum: '404' }, { pageId: 'page-special', randomNum: 'nope' }]
  ],
  hash: [
    ['/#docs', { pageId: 'docs' }, { pageId: 'docs' }],
    ['/#docs/nope', { pageId: '404' }, { pageId: 'docs' }, 'gap'],
    ['/#docs-archive', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/#docs-archive/2021', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/#docs-archive/2020/jan', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/#docs-archive/nope', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/#work-archive/2020', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/#work-archive/2020/jan', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/#work-archive/2020/jan/extra', { pageId: 'work-archive', topicId: '2020' }, { pageId: 'work-archive', topicId: '2020' }],
    ['/#work/2020', { pageId: 'work', topicId: '2020' }, { pageId: 'work', topicId: '2020' }],
    ['/#work/2020/extra', { pageId: 'work', topicId: '404' }, { pageId: 'work', topicId: '2020' }, 'gap'],
    ['/#page-other/32', { pageId: 'page-other', randomNum: 'thirty-two' }, { pageId: 'page-other', randomNum: 'thirty-two' }],
    ['/#page-other/32/extra', { pageId: 'page-other', randomNum: '404' }, { pageId: 'page-other', randomNum: 'thirty-two' }, 'gap'],
    ['/#page-special', { pageId: 'page-special' }, { pageId: 'page-special' }],
    ['/#page-special/32', { pageId: 'page-special', randomNum: 'thirty-two' }, { pageId: 'page-special', randomNum: 'thirty-two' }],
    ['/#page-special/nope', { pageId: 'page-special', randomNum: '404' }, { pageId: 'page-special', randomNum: 'nope' }]
  ],
  query: [
    ['/?pageId=docs', { pageId: 'docs' }, { pageId: 'docs' }],
    ['/?pageId=docs&year=nope', { pageId: '404', year: 'nope' }, { pageId: 'docs', year: 'nope' }, 'gap'],
    ['/?pageId=docs-archive', { pageId: 'docs-archive' }, { pageId: 'docs-archive' }],
    ['/?pageId=docs-archive&year=2021', { pageId: 'docs-archive', year: '2021' }, { pageId: 'docs-archive', year: '2021' }],
    ['/?pageId=docs-archive&year=2020&month=jan', { pageId: 'docs-archive', year: '2020', month: 'jan' }, { pageId: 'docs-archive', year: '2020', month: 'jan' }],
    ['/?pageId=docs-archive&year=nope', { pageId: 'docs-archive', year: '404' }, { pageId: 'docs-archive', year: 'nope' }, 'gap'],
    ['/?pageId=work-archive&year=2020', { pageId: 'work-archive', year: '2020' }, { pageId: 'work-archive', year: '2020' }],
    ['/?pageId=work-archive&year=2020&month=jan', { pageId: 'work-archive', year: '2020', month: 'jan' }, { pageId: 'work-archive', year: '2020', month: 'jan' }],
    ['/?pageId=work&topicId=2020', { pageId: 'work', topicId: '2020' }, { pageId: 'work', topicId: '2020' }],
    ['/?pageId=work&topicId=2020&month=jan', { pageId: 'work', topicId: '404', month: 'jan' }, { pageId: 'work', topicId: '2020', month: 'jan' }, 'gap'],
    ['/?pageId=page-other&randomNum=32', { pageId: 'page-other', randomNum: '32' }, { pageId: 'page-other', randomNum: '32' }],
    ['/?pageId=page-other&randomNum=32&month=jan', { pageId: 'page-other', randomNum: '404', month: 'jan' }, { pageId: 'page-other', randomNum: '32', month: 'jan' }, 'gap'],
    ['/?pageId=page-special', { pageId: 'page-special' }, { pageId: 'page-special' }],
    ['/?pageId=page-special&randomNum=32', { pageId: 'page-special', randomNum: '32' }, { pageId: 'page-special', randomNum: '32' }],
    ['/?pageId=page-special&randomNum=nope', { pageId: 'page-special', randomNum: '404' }, { pageId: 'page-special', randomNum: 'nope' }, 'gap']
  ]
}

const routes404sConfigs = { M: routes404sM, W: routes404sW, P: routes404sP, D: routes404sD, O: routes404sO, K: routes404sK, S: routes404sS }

export { routes404sConfigs }
