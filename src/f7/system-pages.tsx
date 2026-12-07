// Navigation pages of the phone app: Home, Examples, Working prototypes, Not found.
// Stock framework7-react components only.
import { Block, BlockTitle, Button, List, ListItem, Navbar, Page } from 'framework7-react'
import type { ReactNode } from 'react'
import { type CatalogEntry, DEMOS, EXAMPLE_SCREENS, PROTOTYPE_SCREENS } from './catalog.ts'
import { openInViewer } from './open-flow.ts'

interface EntryListProps {
  readonly entries: readonly CatalogEntry[]
}

function EntryList({ entries }: EntryListProps): ReactNode {
  return (
    <List strong inset dividersIos>
      {entries.map((entry) =>
        entry.opensTabbedApp === true ? (
          <ListItem
            key={entry.slug}
            link="#"
            title={entry.name}
            onClick={() => openInViewer(entry.slug)}
          />
        ) : (
          <ListItem key={entry.slug} link={`/${entry.slug}/`} title={entry.name} />
        ),
      )}
    </List>
  )
}

export function HomePage(): ReactNode {
  return (
    <Page>
      <Navbar title="Prototyping" large />
      <Block className="grid grid-gap">
        <Button fill large round href="/prototypes/">
          Working prototypes
        </Button>
        <Button tonal large round href="/examples/">
          Examples
        </Button>
      </Block>
    </Page>
  )
}

export function PrototypesPage(): ReactNode {
  return (
    <Page>
      <Navbar title="Working prototypes" backLink />
      {PROTOTYPE_SCREENS.length > 0 ? (
        <EntryList entries={PROTOTYPE_SCREENS} />
      ) : (
        <Block strong inset>
          No working prototypes yet.
        </Block>
      )}
    </Page>
  )
}

export function ExamplesPage(): ReactNode {
  return (
    <Page>
      <Navbar title="Examples" backLink />
      <BlockTitle>Example flows</BlockTitle>
      <EntryList entries={EXAMPLE_SCREENS} />
      <BlockTitle>Framework7 components</BlockTitle>
      <EntryList entries={DEMOS} />
    </Page>
  )
}

export function NotFoundPage(): ReactNode {
  return (
    <Page>
      <Navbar title="Not found" backLink />
      <Block strong inset>
        This page doesn't exist.
      </Block>
    </Page>
  )
}
