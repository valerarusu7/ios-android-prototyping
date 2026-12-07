// "Tabbed app" example: root of the Home tab. Stock framework7-react components only.
import { BlockTitle, List, ListItem, Navbar, Page } from 'framework7-react'
import type { ReactNode } from 'react'
import { ITEMS } from './items.ts'
import { TABBED_APP } from './paths.ts'

export function Home(): ReactNode {
  return (
    <Page>
      <Navbar title="Home" large />
      <BlockTitle>Featured</BlockTitle>
      <List strong inset dividersIos>
        {ITEMS.map((item) => (
          <ListItem key={item} link={TABBED_APP.url('item')} title={item} />
        ))}
      </List>
    </Page>
  )
}
