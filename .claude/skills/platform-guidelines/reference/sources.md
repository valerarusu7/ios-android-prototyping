# Official sources

- **Apple HIG (Markdown):** `https://developer.apple.com/design/human-interface-guidelines/<slug>.md`.
  The section indexes are `components.md`, `patterns.md`, `foundations.md` and `inputs.md`.
- **Material 3 spec (web):** `https://m3.material.io/<path>`.
- **Material Components Android docs (Markdown, Apache 2.0):**
  `https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/<Doc>.md`
- **Figma kits** (read with the `figma` MCP from the user's own copy):
  - Apple, iOS and iPadOS 27: https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27
    (listed on https://developer.apple.com/design/resources/)
  - Google, Material 3 Design Kit: Figma Community or Figma's built-in UI kits. See
    https://material.io/blog/material-3-figma-design-kit

## Components

| Pattern                          | Framework7 (stock)                                      | HIG slug                                                  | M3 spec path                                                                       | Material Android doc                               |
| -------------------------------- | ------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------- |
| Top-level navigation             | `defineTabbedFlow` (stock tabbed `Views`, one stack per tab) | `tab-bars`                                                | `components/navigation-bar/overview`                                               | `BottomNavigation`                                 |
| Header / back                    | `Navbar`, `Subnavbar`                                   | `toolbars`                                                | `components/app-bars/overview`                                                     | `TopAppBar`                                        |
| Bottom toolbar                   | `Toolbar`                                               | `toolbars`                                                | `components/toolbars/overview`                                                     | `DockedToolbar`, `FloatingToolbar`                 |
| Lists, swipe actions, reordering | `List`, `ListItem` (`swipeout`, `sortable`)             | `lists-and-tables`                                        | `components/lists`                                                                 | `List`                                             |
| Buttons                          | `Button` (`fill`, `tonal`, `outline`, `round`, `large`) | `buttons`                                                 | `components/buttons/overview`                                                      | `CommonButton`, `Button`                           |
| Icon buttons                     | `Link` / `Button` with `Icon`                           | `buttons`                                                 | `components/icon-buttons/overview`                                                 | `IconButton`                                       |
| Primary action (Android)         | `Fab`, `FabButtons`                                     | —                                                         | `components/floating-action-button`, `components/fab-menu/overview`                | `FloatingActionButton`, `FloatingActionButtonMenu` |
| Segmented choice                 | `Segmented`                                             | `segmented-controls`                                      | `components/button-groups/overview`                                                | `ButtonGroup`, `ToggleButtonGroup`                 |
| Content tabs                     | `Tabs`, `Tab`                                           | `segmented-controls`                                      | `components/tabs/overview`                                                         | `Tabs`                                             |
| Switch                           | `Toggle`                                                | `toggles`                                                 | `components/switch/overview`                                                       | `Switch`                                           |
| Checkbox / radio                 | `ListItem checkbox` / `radio`, `Checkbox`, `Radio`      | `toggles`, `lists-and-tables`                             | `components/checkbox/overview`, `components/radio-button/overview`                 | `Checkbox`, `RadioButton`                          |
| Action choices                   | `Actions`                                               | `action-sheets`                                           | `components/bottom-sheets/overview`                                                | `BottomSheet`                                      |
| Alerts / dialogs                 | `f7.dialog`                                             | `alerts`                                                  | `components/dialogs/overview`                                                      | `Dialog`                                           |
| Sheets                           | `Sheet`                                                 | `sheets`                                                  | `components/bottom-sheets/overview`                                                | `BottomSheet`                                      |
| Full-screen modal                | `Popup`                                                 | `modality`                                                | `components/dialogs/overview`                                                      | `Dialog`                                           |
| Menus / popovers                 | `Popover` + `List`                                      | `menus`, `context-menus`, `pull-down-buttons`, `popovers` | `components/menus/overview`                                                        | `Menu`                                             |
| Search                           | `Searchbar`                                             | `search-fields`, `searching`                              | `components/search/overview`                                                       | `Search`                                           |
| Text input                       | `ListInput`                                             | `text-fields`, `entering-data`                            | `components/text-fields/overview`                                                  | `TextField`                                        |
| Select from list                 | `ListItem smartSelect`, `f7.picker`                     | `pickers`, `pull-down-buttons`                            | `components/menus/overview`                                                        | `Menu`                                             |
| Date / time                      | `ListInput type="datepicker"`, `f7.picker`              | `pickers`                                                 | `components/date-pickers/overview`, `components/time-pickers/overview`             | `DatePicker`, `TimePicker`                         |
| Slider                           | `Range`                                                 | `sliders`                                                 | `components/sliders`                                                               | `Slider`                                           |
| Stepper                          | `Stepper`                                               | `steppers`                                                | —                                                                                  | —                                                  |
| Progress / loading               | `Progressbar`, `Preloader`                              | `progress-indicators`, `loading`                          | `components/progress-indicators/overview`, `components/loading-indicator/overview` | `ProgressIndicator`, `LoadingIndicator`            |
| Status messages                  | `f7.toast` (Android)                                    | `feedback`                                                | `components/snackbar/overview`                                                     | `Snackbar`                                         |
| Chips                            | `Chip`                                                  | —                                                         | `components/chips/overview`                                                        | `Chip`                                             |
| Cards                            | `Card`                                                  | —                                                         | `components/cards/overview`                                                        | `Card`                                             |
| Badges                           | `Badge`                                                 | `tab-bars`                                                | `components/badges/overview`                                                       | `BadgeDrawable`                                    |
| Side navigation                  | `Panel`                                                 | — (iPhone has no sidebar)                                 | `components/navigation-rail/overview`                                              | `NavigationDrawer`                                 |
| Carousel / paging                | `Swiper` (Framework7 demos)                             | `page-controls`, `scroll-views`                           | `components/carousel/overview`                                                     | `Carousel`                                         |

## Foundations and patterns

| Topic                          | HIG slug                                      | M3 spec path                                                        |
| ------------------------------ | --------------------------------------------- | ------------------------------------------------------------------- |
| Typography                     | `typography`                                  | `styles/typography/overview`, `styles/typography/type-scale-tokens` |
| Layout                         | `layout`                                      | `foundations/designing/structure`                                   |
| Color, dark mode               | `color`, `dark-mode`                          | `styles/color/overview`                                             |
| Materials (Liquid Glass)       | `materials`                                   | —                                                                   |
| Icons                          | `sf-symbols`, `icons`                         | `styles/icons/overview`                                             |
| Motion                         | `motion`                                      | `styles/motion/overview`                                            |
| Accessibility                  | `accessibility`                               | —                                                                   |
| Writing                        | `writing`                                     | —                                                                   |
| Gestures, keyboards            | `gestures`, `keyboards`                       | —                                                                   |
| Settings, onboarding, accounts | `settings`, `onboarding`, `managing-accounts` | —                                                                   |
| Feedback, loading, modality    | `feedback`, `loading`, `modality`             | —                                                                   |
