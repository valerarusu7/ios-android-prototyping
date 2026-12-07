// One Framework7 app = one theme per document (Framework7 sets `html.ios`/`html.md` and keeps a
// global `f7` singleton), so the viewer loads this twice, once per phone iframe.
import Framework7 from 'framework7/lite-bundle'
import type { View as F7View } from 'framework7/types'
import Framework7React, { App, f7ready, Link, Panel, Toolbar, View, Views } from 'framework7-react'
import { type ReactNode, useEffect } from 'react'
import 'framework7/css/bundle'
import 'framework7-icons/css/framework7-icons.css'
import 'material-icons/iconfont/material-icons.css'
import type { FlowTab } from '../flows/define-flow.ts'
import type { Platform } from '../platform.ts'
import { brandColors } from '../tokens/f7-theme.ts'
import { syncApp, syncView } from './navigation-sync.ts'
import type { PhoneConfig } from './phone-config.ts'
import { routes } from './routes.ts'
import { store } from './store.ts'

Framework7.use(Framework7React)

interface PhoneAppProps {
  readonly config: PhoneConfig
}

interface StackLayoutProps {
  readonly platform: Platform
  readonly startUrl: string
}

interface TabsLayoutProps {
  readonly platform: Platform
  readonly tabs: readonly FlowTab[]
}

/** Catalog, examples and single-stack flows: one main View (plus the panels the demos use). */
function StackLayout({ platform, startUrl }: StackLayoutProps): ReactNode {
  return (
    <>
      <Panel left cover>
        <View url="/panel-left/" linksView=".view-main" />
      </Panel>
      <Panel right reveal>
        <View url="/panel-right/" />
      </Panel>
      <View
        main
        url="/"
        onViewInit={(view?: F7View.View) => {
          if (view === undefined) {
            return
          }
          syncView(view, platform)
          if (startUrl !== '/') {
            view.router.navigate(startUrl, { animate: false })
          }
        }}
      />
    </>
  )
}

/** Tabbed flow: Framework7's tabbed Views, one View (navigation stack) per tab. */
function TabsLayout({ platform, tabs }: TabsLayoutProps): ReactNode {
  return (
    <Views tabs>
      <Toolbar tabbar icons bottom>
        {tabs.map((tab, index) => (
          <Link
            key={tab.id}
            tabLink={`#${tab.id}`}
            tabLinkActive={index === 0}
            text={tab.label}
            iconIos={tab.iconIos}
            iconMd={tab.iconMd}
          />
        ))}
      </Toolbar>
      {tabs.map((tab, index) => (
        <View
          key={tab.id}
          id={tab.id}
          main={index === 0}
          tab
          tabActive={index === 0}
          url={tab.url}
          onViewInit={(view?: F7View.View) => {
            if (view !== undefined) {
              syncView(view, platform)
            }
          }}
        />
      ))}
    </Views>
  )
}

export function PhoneApp({ config }: PhoneAppProps): ReactNode {
  // The token CSS itself is injected once in main.tsx; the brand primary goes through `colors`.
  const colors = config.tokens ? brandColors() : undefined
  const { platform, layout } = config

  useEffect(() => {
    f7ready((app) => syncApp(app, platform))
  }, [platform])

  return (
    <App
      theme={platform}
      darkMode={config.dark}
      routes={routes}
      store={store}
      name="Prototype"
      {...(colors === undefined ? {} : { colors })}
    >
      {layout.kind === 'tabs' ? (
        <TabsLayout platform={platform} tabs={layout.tabs} />
      ) : (
        <StackLayout platform={platform} startUrl={layout.startUrl} />
      )}
    </App>
  )
}
