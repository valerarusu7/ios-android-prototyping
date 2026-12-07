// "Account settings" example, screen 1 of 2. Stock framework7-react components only.
import {
  Block,
  BlockTitle,
  Button,
  f7,
  Link,
  List,
  ListItem,
  Navbar,
  NavRight,
  Page,
  Segmented,
  Toggle,
  Toolbar,
} from 'framework7-react'
import { type ReactNode, useState } from 'react'
import { ACCOUNT_SETTINGS } from './paths.ts'

type SettingsTab = 'all' | 'favorites' | 'recent'

export function Settings(): ReactNode {
  const [wifi, setWifi] = useState<boolean>(true)
  const [tab, setTab] = useState<SettingsTab>('all')
  return (
    <Page>
      <Navbar title="Settings" large backLink>
        <NavRight>
          <Link>Edit</Link>
        </NavRight>
      </Navbar>
      <Block>
        <Segmented strong round>
          <Button active={tab === 'all'} onClick={() => setTab('all')}>
            All
          </Button>
          <Button active={tab === 'favorites'} onClick={() => setTab('favorites')}>
            Favorites
          </Button>
          <Button active={tab === 'recent'} onClick={() => setTab('recent')}>
            Recent
          </Button>
        </Segmented>
      </Block>
      <BlockTitle>Connectivity</BlockTitle>
      <List strong inset dividers>
        <ListItem title="Wi‑Fi">
          <Toggle slot="after" checked={wifi} onToggleChange={() => setWifi(!wifi)} />
        </ListItem>
        <ListItem link title="Bluetooth" after="On" />
        <ListItem link title="Mobile data" />
      </List>
      <BlockTitle>Account</BlockTitle>
      <List strong inset dividers>
        <ListItem
          link={ACCOUNT_SETTINGS.url('edit-profile')}
          title="Profile"
          footer="Name, email, photo"
        />
        <ListItem link title="Notifications" badge="3" badgeColor="red" />
      </List>
      <Block>
        <Button
          fill
          large
          round
          onClick={() => f7.dialog.confirm('Sign out of this device?', 'Sign out')}
        >
          Sign out
        </Button>
      </Block>
      <Toolbar bottom tabbar icons>
        <Link tabLink tabLinkActive text="Home" iconIos="f7:house_fill" iconMd="material:home" />
        <Link tabLink text="Search" iconIos="f7:search" iconMd="material:search" />
        <Link tabLink text="Settings" iconIos="f7:gear_alt_fill" iconMd="material:settings" />
      </Toolbar>
    </Page>
  )
}
