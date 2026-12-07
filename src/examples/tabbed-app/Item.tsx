// "Tabbed app" example: detail screen, pushed onto whichever tab's stack opened it.
import { Block, BlockTitle, Button, f7, Navbar, Page } from 'framework7-react'
import type { ReactNode } from 'react'

const TOAST_DURATION_MS = 1500

export function Item(): ReactNode {
  return (
    <Page>
      <Navbar title="Item" backLink />
      <BlockTitle>Details</BlockTitle>
      <Block strong inset>
        Opened from this tab's own stack: Back returns to where you came from, and the other tabs
        keep their own place.
      </Block>
      <Block>
        <Button
          fill
          large
          round
          onClick={() =>
            f7.toast.create({ text: 'Added to cart', closeTimeout: TOAST_DURATION_MS }).open()
          }
        >
          Add to cart
        </Button>
      </Block>
    </Page>
  )
}
