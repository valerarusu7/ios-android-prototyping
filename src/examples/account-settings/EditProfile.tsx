// "Account settings" example, screen 2 of 2. Stock framework7-react components only.
import { Block, Button, f7, List, ListInput, Navbar, Page } from 'framework7-react'
import type { ReactNode } from 'react'

const TOAST_DURATION_MS = 1500

export function EditProfile(): ReactNode {
  return (
    <Page>
      <Navbar title="Edit profile" backLink />
      <List strong inset dividersIos outlineMd>
        <ListInput label="Name" type="text" placeholder="Your name" clearButton />
        <ListInput label="Email" type="email" placeholder="you@example.com" clearButton />
        <ListInput label="Birthday" type="date" />
        <ListInput label="About" type="textarea" placeholder="Anything else" resizable />
      </List>
      <Block className="grid grid-cols-2 grid-gap">
        <Button outline round back>
          Cancel
        </Button>
        <Button
          fill
          round
          back
          onClick={() => f7.toast.create({ text: 'Saved', closeTimeout: TOAST_DURATION_MS }).open()}
        >
          Save
        </Button>
      </Block>
    </Page>
  )
}
