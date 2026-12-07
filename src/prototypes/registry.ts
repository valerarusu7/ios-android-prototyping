// Working prototypes, listed on the phone's "Working prototypes" page and in the viewer picker.
// Each prototype lives in its own folder here and is built only from stock framework7-react
// components. Register it with a lazy loader so the viewer never bundles Framework7:
//
//   { slug: 'checkout', name: 'Checkout', load: () => import('./checkout/Checkout.tsx').then((m) => m.Checkout) }
//
// It is then served at /prototypes/<slug>/.

interface PrototypeEntry {
  readonly slug: string
  readonly name: string
  /** Resolves to the prototype's page component (a named export, not a default export). */
  readonly load: () => Promise<unknown>
}

export const PROTOTYPES: readonly PrototypeEntry[] = []
