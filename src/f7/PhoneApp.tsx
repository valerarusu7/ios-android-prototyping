// One Framework7 app = one theme per document (Framework7 sets `html.ios`/`html.md` and keeps a
// global `f7` singleton), so the viewer loads this twice, once per phone iframe.
import Framework7 from 'framework7/lite-bundle'
import Framework7React, { App, Panel, View } from 'framework7-react'
import type { ReactNode } from 'react'
import 'framework7/css/bundle'
import 'framework7-icons/css/framework7-icons.css'
import 'material-icons/iconfont/material-icons.css'
import { brandColors } from '../tokens/f7-theme.ts'
import { syncNavigation } from './navigation-sync.ts'
import type { PhoneConfig } from './phone-config.ts'
import { routes } from './routes.ts'
import { store } from './store.ts'

Framework7.use(Framework7React)

interface PhoneAppProps {
  readonly config: PhoneConfig
}

export function PhoneApp({ config }: PhoneAppProps): ReactNode {
  // The token CSS itself is injected once in main.tsx; the brand primary goes through `colors`.
  const colors = config.tokens ? brandColors() : undefined

  return (
    <App
      theme={config.platform}
      darkMode={config.dark}
      routes={routes}
      store={store}
      name="Prototype"
      {...(colors === undefined ? {} : { colors })}
    >
      <Panel left cover>
        <View url="/panel-left/" linksView=".view-main" />
      </Panel>
      <Panel right reveal>
        <View url="/panel-right/" />
      </Panel>
      <View
        main
        url="/"
        onViewInit={(view) => {
          if (view !== undefined) {
            syncNavigation(view, config.platform, config.startUrl)
          }
        }}
      />
    </App>
  )
}
