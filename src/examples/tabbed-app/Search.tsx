// "Tabbed app" example: root of the Search tab. Stock framework7-react components only
// (Searchbar filtering a list, as in the official Framework7 searchbar demo).
import { List, ListItem, Navbar, Page, Searchbar, Subnavbar } from 'framework7-react'
import type { ReactNode } from 'react'
import { ITEMS } from './items.ts'
import { TABBED_APP } from './paths.ts'

export function Search(): ReactNode {
  return (
    <Page>
      <Navbar title="Search" large>
        <Subnavbar inner={false}>
          <Searchbar searchContainer=".tabbed-app-results" searchIn=".item-title" />
        </Subnavbar>
      </Navbar>
      <List strong inset dividersIos className="searchbar-not-found">
        <ListItem title="Nothing found" />
      </List>
      <List strong inset dividersIos className="tabbed-app-results searchbar-found">
        {ITEMS.map((item) => (
          <ListItem key={item} link={TABBED_APP.url('item')} title={item} />
        ))}
      </List>
    </Page>
  )
}
