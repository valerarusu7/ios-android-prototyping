// Example screens (reference only): each is written ONCE and Framework7 renders it as iOS or
// Material. Stock framework7-react components and props only (see CLAUDE.md).
import {
  Block,
  BlockTitle,
  Button,
  f7,
  Link,
  List,
  ListInput,
  ListItem,
  Navbar,
  NavRight,
  Page,
  Segmented,
  Toggle,
  Toolbar,
} from 'framework7-react'
import { type ReactNode, useState } from 'react'

type SettingsTab = 'all' | 'favorites' | 'recent'

const TOAST_DURATION_MS = 1500

export function SettingsScreen(): ReactNode {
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
        <ListItem link title="Profile" footer="Name, email, photo" />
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

export function FormScreen(): ReactNode {
  return (
    <Page>
      <Navbar title="New contact" backLink />
      <List strong inset dividersIos outlineMd>
        <ListInput label="Name" type="text" placeholder="Your name" clearButton />
        <ListInput label="Email" type="email" placeholder="you@example.com" clearButton />
        <ListInput label="Birthday" type="date" />
        <ListInput label="Notes" type="textarea" placeholder="Anything else" resizable />
      </List>
      <Block className="grid grid-cols-2 grid-gap">
        <Button outline round>
          Cancel
        </Button>
        <Button
          fill
          round
          onClick={() => f7.toast.create({ text: 'Saved', closeTimeout: TOAST_DURATION_MS }).open()}
        >
          Save
        </Button>
      </Block>
    </Page>
  )
}
