# iOS vs Android decisions

Summaries in our own words, each with the official page it comes from. **Read the linked page
before you build.** The URL patterns are in [sources.md](sources.md):
`HIG:<slug>` means `https://developer.apple.com/design/human-interface-guidelines/<slug>.md`, and
`M3:<Doc>` means the Material Components Android doc `<Doc>.md`.

## Navigation

- **Top-level sections.** iOS uses a tab bar. It is for navigation only, never actions. Keep it
  visible, label every tab (SF Symbols-style icons), and avoid an overflow "More" tab (`HIG:tab-bars`).
  Android uses a navigation bar with 3–5 destinations, each with an icon and a label
  (`M3:BottomNavigation`). Framework7: make the prototype a tabbed flow with `defineTabbedFlow`
  (`src/flows/define-flow.ts`, example `src/examples/tabbed-app/`): it renders the stock tab bar with
  one navigation stack per tab. Never hand-build a tab bar (`Toolbar tabbar` + `tabLink`) on a page.
- **Page header and back.** iOS uses the navigation bar, which the HIG now documents under Toolbars.
  Use the standard Back button and a short title. Keep items few and put the overflow in a More menu.
  Keep bar backgrounds and tinted controls to a minimum (`HIG:toolbars`). Android uses the app bar (M3 Expressive renamed it
  from "top app bar") with a back arrow, title, actions and an overflow menu. Medium and large app
  bars are deprecated in favour of the flexible variants (`M3:TopAppBar`). Framework7: `Navbar` with
  `backLink`; `large` gives the iOS large title.
- **Primary action of a screen.** Android: one floating action button (`M3:FloatingActionButton`).
  The HIG has no floating action button, so on iOS put the action in the navigation bar or toolbar,
  or use a prominent button in the content (`HIG:toolbars`, `HIG:buttons`). Framework7: `Fab` for
  Android only (`theme.md`); on iOS, a `Navbar` link or a `Button fill`.
- **Search.** iOS: a search field with placeholder text that says what can be searched. Start
  searching as people type. Place it at the bottom if there's room, or at the top when bottom content
  must stay uncovered or there's no bottom toolbar (`HIG:search-fields`, `HIG:searching`). Android: a search bar that opens a search view; M3
  Expressive adds a search app bar (`M3:Search`, `M3:TopAppBar`). Framework7: `Searchbar`.

## Presentation

- **Choices that follow a deliberate action** (e.g. discard a draft). iOS: an action sheet, not an
  alert and not a menu. It should have at most 4 buttons including Cancel, make destructive choices
  prominent, and avoid scrolling (`HIG:action-sheets`). Android has no action sheet: use a modal bottom
  sheet with the actions, or a menu (`M3:BottomSheet`, `M3:Menu`). Framework7: `Actions`, which
  adapts to each theme.
- **Critical information or confirmation.** Use alerts sparingly. Don't use them for information
  only, or for common actions that can be undone. Buttons are one or two verbs; the likeliest choice
  goes on the trailing side; a destructive action gets the destructive style and a "Cancel" button
  (`HIG:alerts`). Android: a dialog (`M3:Dialog`). Framework7: `f7.dialog.alert`, `f7.dialog.confirm`.
- **Sheets.** iOS: one sheet at a time. Use the medium detent for progressive disclosure, show a
  grabber if it can be resized, support swipe to dismiss, and avoid sheets for long flows
  (`HIG:sheets`). Android: a modal bottom sheet (over a scrim) or a standard bottom sheet that lives
  alongside the content (`M3:BottomSheet`). Framework7: `Sheet` (`swipeToClose`, `swipeToStep`).
- **Modal tasks.** Present modally only when there's a clear benefit. Always give an obvious way to
  dismiss, and confirm before data would be lost (`HIG:modality`). Framework7: `Popup` for a
  full-screen modal task.
- **Popovers.** Avoid them on iPhone (compact width) (`HIG:popovers`); use a sheet or action sheet
  instead. Android shows small choice lists as menus (`M3:Menu`).
- **Brief status messages.** Android: a snackbar at the bottom that auto-dismisses and can offer one
  action such as Undo or Retry (`M3:Snackbar`). iOS has no snackbar component: show status near the
  content it describes, and use alerts only for critical information (`HIG:feedback`). Framework7:
  `f7.toast` for Android; prefer inline status on iOS.
- **Menus.** iOS: pull-down buttons and context menus. Keep them short, mark destructive items, and
  make every context-menu action also available elsewhere in the UI (`HIG:menus`,
  `HIG:context-menus`, `HIG:pull-down-buttons`). Android: a dropdown or exposed dropdown menu
  (`M3:Menu`). Framework7: `Popover` containing a `List`, or `Actions`.

## Selection and input

- **On/off setting.** iOS: a switch, and only inside a list row. Outside lists, use a button that
  toggles (`HIG:toggles`). Android: a switch turns a single setting on or off; checkboxes select one or
  more items from a list (`M3:Switch`, `M3:Checkbox`). Framework7: `Toggle` in `ListItem` `slot="after"`.
- **Checkboxes and radio buttons.** The HIG documents these under macOS only. On iPhone, make
  selections with list rows (`HIG:toggles`, `HIG:lists-and-tables`). Android uses checkboxes and
  radio buttons (`M3:Checkbox`, `M3:RadioButton`). Framework7: `ListItem checkbox` or `radio`; check
  how the iOS theme renders them.
- **One choice from a few options.** iOS: a segmented control whose segments are all selections or
  all actions, never mixed (`HIG:segmented-controls`). Android: M3 Expressive deprecates segmented
  buttons in favour of connected button groups. Use tabs to switch between views of content
  (`M3:ToggleButtonGroup`, `M3:ButtonGroup`, `M3:Tabs`). Framework7: `Segmented`; `Tabs` for
  switching content.
- **Choose from a longer list.** iOS: a picker for medium-to-long lists of predictable, ordered values;
  a pull-down button for short lists (`HIG:pickers`, `HIG:pull-down-buttons`). Android: an exposed
  dropdown menu (`M3:Menu`). Framework7: `ListItem smartSelect`, or `f7.picker`.
- **Dates and times.** iOS date picker styles: compact (a row that opens a calendar), inline, and
  wheels (`HIG:pickers`). Android: docked date picker, modal date picker or modal date input; time
  picker as a dial or input (`M3:DatePicker`, `M3:TimePicker`). Framework7: `ListInput type="datepicker"`
  (Calendar) and `f7.picker` for times. **Framework7 has no Material time-picker dial**: if it's
  needed, tell the user.
- **Text entry.** See `HIG:text-fields` and `HIG:entering-data`. Android: filled or outlined text
  fields (`M3:TextField`). Framework7: `ListInput`; `outlineMd` on the list gives the outlined style.

## Layout, type and accessibility

- **Touch targets.** iOS: at least 44×44 pt (`HIG:buttons`). Android: at least 48×48 dp (Material
  component docs). Framework7's defaults meet both, so don't shrink controls.
- **Type.** iOS body text defaults to 17 pt (minimum 11 pt). Use the system text styles so Dynamic
  Type works (`HIG:typography`). Android uses the M3 type scale (see sources.md). Framework7 sets
  both. A design-token type scale may lack iOS sizes: see CLAUDE.md.
- **Bars and Liquid Glass.** Avoid custom bar and toolbar backgrounds and tints: they interfere
  with the system material (`HIG:toolbars`, `HIG:materials`).
- **Dark mode and accessibility.** Check both themes in light and dark mode (`HIG:dark-mode`,
  `HIG:accessibility`).
