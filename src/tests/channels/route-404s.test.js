// const assert = require('assert');

import { SpyneUtilsChannelRouteUrl } from '../../spyne/utils/spyne-utils-channel-route-url'
import { SpyneUtilsChannelRoute } from '../../spyne/utils/spyne-utils-channel-route'
import { SpyneChannelRoute } from '../../spyne/channels/spyne-channel-route'
import { routes404sConfigs } from '../mocks/route-404s-data'
const R = require('ramda')

const formats = ['slash', 'hash', 'query']

// The route config as SpyneApp.init hands it to the route channel.
const getRouteConfig = (configData, format, add404s) => {
  const routeConfig = {
    type: format === 'query' ? 'query' : 'slash',
    isHash: format === 'hash',
    isHidden: false,
    routes: R.clone(configData.routes)
  }
  if (add404s === true) {
    routeConfig.add404s = true
  }
  return SpyneUtilsChannelRoute.conformRouteObject(R.mergeRight(routeConfig, R.defaultTo({}, configData.extra)))
}

// The address as window.location holds it, the string the route channel
// takes from it, and the route params that string gives.
const getParamsFromAddress = (address, routeConfig) => {
  const { pathname, search, hash } = new URL('http://localhost' + address)
  const str = SpyneUtilsChannelRouteUrl.getLocationStrByType(routeConfig.type, routeConfig.isHash === true, { pathname, search, hash })
  return SpyneChannelRoute.getParamsFromRouteStr(str, routeConfig, routeConfig.type)
}

// A parameter written with no value has an undefined one, which the payload does not carry.
const asPayload = (routeData) => JSON.parse(JSON.stringify(routeData))

const getRouteData = (address, routeConfig) => asPayload(getParamsFromAddress(address, routeConfig).routeData)

describe('Route 404s', () => {
  describe('every address of the table gives its route data, with add404s and without', () => {
    Object.keys(routes404sConfigs).forEach((configName) => {
      const configData = routes404sConfigs[configName]

      describe(`config ${configName}: ${configData.title}`, () => {
        formats.forEach((format) => {
          const routeConfigWith404s = getRouteConfig(configData, format, true)
          const routeConfigWithout404s = getRouteConfig(configData, format, false)

          configData[format].forEach((row) => {
            const [address, routeDataWith404s, routeDataWithout404s, gap] = row
            const titles = {
              gap: 'should give a 404 for an address the config does not define',
              open: 'should keep a level open that takes any value'
            }
            const title = titles[gap] !== undefined ? titles[gap] : 'should give the same route data as before'

            it(`${title}: ${format} ${address} with add404s`, () => {
              expect(getRouteData(address, routeConfigWith404s)).to.deep.equal(routeDataWith404s)
            })

            it(`should give the same route data as before: ${format} ${address} without add404s`, () => {
              expect(getRouteData(address, routeConfigWithout404s)).to.deep.equal(routeDataWithout404s)
            })
          })
        })
      })
    })
  })

  describe('an address the config does not define', () => {
    const configM = routes404sConfigs.M
    const configW = routes404sConfigs.W

    it('every row marked as gap should carry 404 with add404s, and none without', () => {
      const is404 = (routeData) => R.values(routeData).includes('404')
      const gapRows = R.chain((configData) => R.chain((format) => configData[format].filter((row) => row[3] === 'gap'), formats), R.values(routes404sConfigs))
      expect(gapRows.length).to.be.above(0)
      expect(gapRows.filter((row) => is404(row[1])).length).to.equal(gapRows.length)
      expect(gapRows.filter((row) => is404(row[2])).length).to.equal(0)
    })

    it('should give the top level 404 for a value under a page that has no level below it', () => {
      const routeConfig = getRouteConfig(configM, 'slash', true)
      const params = getParamsFromAddress('/about/nope', routeConfig)
      const paramsUnknownPage = getParamsFromAddress('/nope', routeConfig)
      expect(params.routeData).to.deep.equal({ pageId: '404' })
      expect(params.paths).to.deep.equal(['pageId'])
      expect(params.pathInnermost).to.equal('pageId')
      expect(params.routeValue).to.equal('about/nope/')
      expect(params.routeData).to.deep.equal(paramsUnknownPage.routeData)
      expect(params.paths).to.deep.equal(paramsUnknownPage.paths)
    })

    it('should give a value past the deepest level the same route data as an unknown value at that level', () => {
      const routeConfig = getRouteConfig(configM, 'slash', true)
      const paramsPastLevel = getParamsFromAddress('/page-view/card-a/extra', routeConfig)
      const paramsUnknownValue = getParamsFromAddress('/page-view/nope', routeConfig)
      expect(paramsPastLevel.routeData).to.deep.equal({ pageId: 'page-view', topicId: '404' })
      expect(paramsPastLevel.routeData).to.deep.equal(paramsUnknownValue.routeData)
      expect(paramsPastLevel.paths).to.deep.equal(paramsUnknownValue.paths)
      expect(paramsPastLevel.pathInnermost).to.equal(paramsUnknownValue.pathInnermost)
    })

    it('should give a value past the deepest level 404 three levels down', () => {
      const routeConfig = getRouteConfig(configW, 'slash', true)
      const params = getParamsFromAddress('/work/items/contact/extra', routeConfig)
      expect(params.routeData).to.deep.equal({ pageId: 'work', topicId: 'items', itemId: '404' })
      expect(params.paths).to.deep.equal(['pageId', 'topicId', 'itemId'])
    })

    it('should keep nothing that is read after a value past the deepest level', () => {
      const routeConfig = getRouteConfig(configM, 'slash', true)
      const params = getParamsFromAddress('/about/page-view/card-a', routeConfig)
      expect(params.routeData).to.deep.equal({ pageId: '404' })
      expect(params.paths).to.deep.equal(['pageId'])
      expect(params.pathInnermost).to.equal('pageId')
    })

    it('should read the hash format the way it reads the slash format', () => {
      const slashConfig = getRouteConfig(configW, 'slash', true)
      const hashConfig = getRouteConfig(configW, 'hash', true)
      const addresses = ['/work/services/nope', '/work/items/contact/extra', '/about/smith/extra', '/work/items/contact', '/work/nope']
      addresses.forEach((address) => {
        const slashParams = getParamsFromAddress(address, slashConfig)
        const hashParams = getParamsFromAddress('/#' + address.slice(1), hashConfig)
        expect(hashParams).to.deep.equal(slashParams)
      })
    })

    it('should give an unknown query value the route data its slash address gives', () => {
      const slashConfig = getRouteConfig(configM, 'slash', true)
      const queryConfig = getRouteConfig(configM, 'query', true)
      expect(getRouteData('/?pageId=nope', queryConfig)).to.deep.equal(getRouteData('/nope', slashConfig))
      expect(getRouteData('/?pageId=page-view&topicId=nope', queryConfig)).to.deep.equal(getRouteData('/page-view/nope', slashConfig))
    })

    it('should give the deepest level of the branch 404 for a query value past it', () => {
      const routeConfig = getRouteConfig(configW, 'query', true)
      const params = getParamsFromAddress('/?pageId=work&topicId=services&itemId=contact', routeConfig)
      expect(params.routeData).to.deep.equal({ pageId: 'work', topicId: '404', itemId: 'contact' })
      expect(params.paths).to.deep.equal(['pageId', 'topicId', 'itemId'])
    })

    it('should give the top level 404 for a nested query value with no top level value', () => {
      const routeConfig = getRouteConfig(configM, 'query', true)
      const params = getParamsFromAddress('/?topicId=card-a', routeConfig)
      expect(params.routeData).to.deep.equal({ topicId: 'card-a', pageId: '404' })
      expect(params.paths).to.deep.equal(['pageId', 'topicId'])
    })

    it('should give the top level 404 for a nested query value under a top level parameter with no value', () => {
      const routeConfig = getRouteConfig(configM, 'query', true)
      expect(getRouteData('/?pageId&topicId=card-a', routeConfig)).to.deep.equal({ pageId: '404', topicId: 'card-a' })
      expect(getRouteData('/?pageId=&topicId=card-a', routeConfig)).to.deep.equal({ pageId: '404', topicId: 'card-a' })
    })
  })

  describe('an address the config defines', () => {
    const configM = routes404sConfigs.M
    const configP = routes404sConfigs.P
    const configO = routes404sConfigs.O

    it('should leave query parameters that are not route names alone', () => {
      const routeConfig = getRouteConfig(configM, 'query', true)
      const params = getParamsFromAddress('/?utm_source=x&pageId=about&ref=mail', routeConfig)
      expect(params.routeData).to.deep.equal({ utm_source: 'x', pageId: 'about', ref: 'mail' })
      expect(params.paths).to.deep.equal(['utm_source', 'pageId', 'ref'])
    })

    it('should keep a query value that is a key of its level', () => {
      const routeConfig = getRouteConfig(configM, 'query', true)
      expect(getRouteData('/?pageId=home', routeConfig)).to.deep.equal({ pageId: 'home' })
    })

    it('should not throw for a query parameter with no value', () => {
      const routeConfig = getRouteConfig(configM, 'query', true)
      expect(getRouteData('/?pageId', routeConfig)).to.deep.equal({})
      expect(getRouteData('/?pageId&utm_source=x', routeConfig)).to.deep.equal({ utm_source: 'x' })
    })

    it('should keep a level open that a pattern keeps open', () => {
      const slashConfig = getRouteConfig(configO, 'slash', true)
      const queryConfig = getRouteConfig(configO, 'query', true)
      expect(getRouteData('/product/blue-shoe-42', slashConfig)).to.deep.equal({ pageId: 'product', productId: 'blue-shoe-42' })
      expect(getRouteData('/docs/guide/getting-started', slashConfig)).to.deep.equal({ pageId: 'docs', section: 'guide', article: 'getting-started' })
      expect(getRouteData('/?pageId=product&productId=blue-shoe-42', queryConfig)).to.deep.equal({ pageId: 'product', productId: 'blue-shoe-42' })
    })

    it('should keep a query level open that has no options of its own', () => {
      const routeConfig = getRouteConfig(configP, 'query', true)
      expect(getRouteData('/?pageId=page-two&photogNum=7', routeConfig)).to.deep.equal({ pageId: 'page-two', photogNum: '7' })
      expect(getRouteData('/?pageId=page-one-up&imageNum=5&pixels=1024', routeConfig)).to.deep.equal({ pageId: 'page-one-up', imageNum: '5', pixels: '1024' })
    })

    // A level written with only its routeName names no values and no patterns: any value.
    const anyValueRoutes = {
      routes: {
        routePath: {
          routeName: 'pageId',
          home: '',
          about: 'about',
          gallery: { routePath: { routeName: 'photoNum' } },
          library: { routePath: { routeName: 'shelf', poetry: 'poetry', routePath: { routeName: 'author', hemingway: 'hemingway' } } }
        }
      }
    }
    const anyValueAddresses = {
      slash: { gallery: '/gallery/7', other: '/library/2/hemingway', named: '/library/poetry/hemingway', unknownBelow: '/library/2/nope' },
      hash: { gallery: '/#gallery/7', other: '/#library/2/hemingway', named: '/#library/poetry/hemingway', unknownBelow: '/#library/2/nope' },
      query: { gallery: '/?pageId=gallery&photoNum=7', other: '/?pageId=library&shelf=2&author=hemingway', named: '/?pageId=library&shelf=poetry&author=hemingway', unknownBelow: '/?pageId=library&shelf=2&author=nope' }
    }

    it('should not give the 404 option to a level with no options of its own', () => {
      const routeConfig = getRouteConfig(anyValueRoutes, 'slash', true)
      expect(routeConfig.routes.routePath['404']).to.equal('.+')
      expect(routeConfig.routes.routePath.gallery.routePath).to.deep.equal({ routeName: 'photoNum' })
    })

    it('should not give the 404 option to a level with a routePath directly inside it', () => {
      const shelfLevel = getRouteConfig(anyValueRoutes, 'slash', true).routes.routePath.library.routePath
      expect(shelfLevel['404']).to.equal(undefined)
      expect(shelfLevel.routePath['404']).to.equal('.+')
    })

    it('should keep the 404 option a level without options was given by hand', () => {
      const routes = R.assocPath(['routes', 'routePath', 'gallery', 'routePath', '404'], '.+', R.clone(anyValueRoutes))
      const routeConfig = getRouteConfig(routes, 'slash', true)
      expect(getRouteData('/gallery/7', routeConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '404' })
      const queryConfig = getRouteConfig(routes, 'query', true)
      expect(getRouteData('/?pageId=gallery&photoNum=7', queryConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '404' })
    })

    it('should give the same conformed routes when they are conformed a second time', () => {
      const routeConfig = getRouteConfig(anyValueRoutes, 'slash', true)
      const routesOnce = R.clone(routeConfig.routes)
      const routesTwice = SpyneUtilsChannelRoute.conformRouteObject(routeConfig).routes
      expect(routesTwice).to.deep.equal(routesOnce)
    })

    formats.forEach((format) => {
      it(`should keep a level open that has no options of its own: ${format}`, () => {
        const routeConfig = getRouteConfig(anyValueRoutes, format, true)
        expect(getRouteData(anyValueAddresses[format].gallery, routeConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '7' })
      })

      it(`should keep a level open that has a routePath directly inside it: ${format}`, () => {
        const routeConfig = getRouteConfig(anyValueRoutes, format, true)
        expect(getRouteData(anyValueAddresses[format].other, routeConfig)).to.deep.equal({ pageId: 'library', shelf: '2', author: 'hemingway' })
        expect(getRouteData(anyValueAddresses[format].named, routeConfig)).to.deep.equal({ pageId: 'library', shelf: 'poetry', author: 'hemingway' })
      })

      it(`should still give a 404 for an unknown value at the level below an open one: ${format}`, () => {
        const routeConfig = getRouteConfig(anyValueRoutes, format, true)
        expect(getRouteData(anyValueAddresses[format].unknownBelow, routeConfig)).to.deep.equal({ pageId: 'library', shelf: '2', author: '404' })
      })

      it(`should read a level that takes any value the same with add404s and without: ${format}`, () => {
        const with404s = getRouteConfig(anyValueRoutes, format, true)
        const without404s = getRouteConfig(anyValueRoutes, format, false)
        const addresses = [anyValueAddresses[format].gallery, anyValueAddresses[format].other, anyValueAddresses[format].named]
        addresses.forEach((address) => {
          expect(getRouteData(address, with404s), address).to.deep.equal(getRouteData(address, without404s))
        })
      })
    })

    it('should still give a 404 for a value past an open level that has no level below it', () => {
      const slashConfig = getRouteConfig(anyValueRoutes, 'slash', true)
      const hashConfig = getRouteConfig(anyValueRoutes, 'hash', true)
      const queryConfig = getRouteConfig(anyValueRoutes, 'query', true)
      expect(getRouteData('/gallery/7/extra', slashConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '404' })
      expect(getRouteData('/#gallery/7/extra', hashConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '404' })
      expect(getRouteData('/?pageId=gallery&photoNum=7&author=extra', queryConfig)).to.deep.equal({ pageId: 'gallery', photoNum: '404', author: 'extra' })
    })

    it('every row marked as open should carry 404 at no level that takes any value', () => {
      const openRows = R.chain((configData) => R.chain((format) => configData[format].filter((row) => row[3] === 'open'), formats), R.values(routes404sConfigs))
      expect(openRows.length).to.equal(16)
      // with add404s the open level holds the value it holds without it
      const openLevelNames = ['photogNum', 'imageNum', 'menuItem']
      openRows.forEach((row) => {
        openLevelNames.filter((name) => R.has(name, row[1])).forEach((name) => {
          expect(row[1][name], row[0]).to.equal(row[2][name])
        })
      })
    })

    it('should not give a 404 to a value under a key that is read as another key of its level', () => {
      // docs-archive is read as docs, and work-archive as work: their own levels are not reached.
      const slashConfig = getRouteConfig(routes404sConfigs.S, 'slash', true)
      const queryConfig = getRouteConfig(routes404sConfigs.S, 'query', true)
      expect(getRouteData('/docs-archive/2021', slashConfig)).to.deep.equal({ pageId: 'docs-archive' })
      expect(getRouteData('/docs-archive/2020/jan', slashConfig)).to.deep.equal({ pageId: 'docs-archive' })
      expect(getRouteData('/work-archive/2020/jan', slashConfig)).to.deep.equal({ pageId: 'work-archive', topicId: '2020' })
      expect(getRouteData('/?pageId=docs-archive&year=2020&month=jan', queryConfig)).to.deep.equal({ pageId: 'docs-archive', year: '2020', month: 'jan' })
      expect(getRouteData('/?pageId=work-archive&year=2020&month=jan', queryConfig)).to.deep.equal({ pageId: 'work-archive', year: '2020', month: 'jan' })
    })

    it('should keep the level that a pattern key gives to a key of its own', () => {
      // page-special is a key of its own, and page-.* matches it and has a level below.
      const slashConfig = getRouteConfig(routes404sConfigs.S, 'slash', true)
      const queryConfig = getRouteConfig(routes404sConfigs.S, 'query', true)
      expect(getRouteData('/page-special/32', slashConfig)).to.deep.equal({ pageId: 'page-special', randomNum: 'thirty-two' })
      expect(getRouteData('/?pageId=page-special&randomNum=32', queryConfig)).to.deep.equal({ pageId: 'page-special', randomNum: '32' })
    })

    it('should give no generated nav link a 404', () => {
      const is404 = (routeData) => R.values(routeData).includes('404')
      const configNames = ['M', 'W', 'K', 'S']
      configNames.forEach((configName) => {
        formats.forEach((format) => {
          const routeConfig = getRouteConfig(routes404sConfigs[configName], format, true)
          const { routeDatasetsArr } = SpyneUtilsChannelRoute.addRouteDatasets(routeConfig)
          expect(routeDatasetsArr.length).to.be.above(0)
          routeDatasetsArr.forEach((navLink) => {
            const address = format === 'slash' ? navLink.href : '/' + navLink.href
            expect(is404(getRouteData(address, routeConfig)), `${configName} ${format} ${navLink.href}`).to.equal(false)
          })
        })
      })
    })
  })

  describe('add404s is what turns the checks on', () => {
    const configM = routes404sConfigs.M

    it('should not check past a level when only the levels carry a 404 key', () => {
      const routeConfig = getRouteConfig(configM, 'slash', true)
      const queryConfig = getRouteConfig(configM, 'query', true)
      routeConfig.add404s = false
      queryConfig.add404s = false
      expect(routeConfig.routes.routePath['404']).to.equal('.+')
      expect(getRouteData('/nope', routeConfig)).to.deep.equal({ pageId: '404' })
      expect(getRouteData('/about/nope', routeConfig)).to.deep.equal({ pageId: 'about' })
      expect(getRouteData('/page-view/card-a/extra', routeConfig)).to.deep.equal({ pageId: 'page-view', topicId: 'card-a' })
      expect(getRouteData('/?pageId=nope', queryConfig)).to.deep.equal({ pageId: 'nope' })
    })

    it('should not add a 404 key to any level without add404s', () => {
      const routeConfig = getRouteConfig(configM, 'slash', false)
      expect(routeConfig.routes.routePath['404']).to.equal(undefined)
      expect(routeConfig.routes.routePath['page-view'].routePath['404']).to.equal(undefined)
    })
  })
})
