// "Tabbed app" example: root of the Profile tab. Stock framework7-react components only.
import { BlockTitle, List, ListItem, Navbar, Page } from 'framework7-react'
import type { ReactNode } from 'react'

export function Profile(): ReactNode {
  return (
    <Page>
      <Navbar title="Profile" large />
      <BlockTitle>Account</BlockTitle>
      <List strong inset dividersIos>
        <ListItem title="Name" after="Alex Doe" />
        <ListItem title="Email" after="alex@example.com" />
        <ListItem title="Orders" badge="2" />
      </List>
    </Page>
  )
}
