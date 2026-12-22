# ShyFox on Firefox 160–161 / Nova — change log

`chrome/` is the live working copy of the theme, `user.js` holds the matching
non-sensitive prefs, `sidebery-settings.json` is the Sidebery 5.7.0 import, and
`firefox-color-theme.json` exports the Nord Polar Night palette. The notes
below document the Firefox 156–161 / Nova compatibility and polish work applied
on top of upstream ShyFox 3.8.1.

Everything below is already applied in `chrome/`. Re-apply these changes if you
ever replace `chrome/` with a fresh upstream ShyFox download.

## Firefox 156–161 / Nova compatibility

1. **`chromehidden` was removed in Firefox 156.**
   ShyFox used `[chromehidden=""]` to mean "a normal window". Once the
   attribute was gone the test inverted and `#navigator-toolbox` was hidden,
   removing the entire UI. All occurrences are now:

   - `[chromehidden=""]` → `:not([popup-window], [chromehidden~="toolbar"])`
   - `:not([chromehidden=""])` → `[popup-window], [chromehidden~="toolbar"]`

2. **Boolean XUL attributes are empty, not `"true"`.**
   Replaced `[collapsed="true"]`, `[disabled="true"]`, `[inactive="true"]`,
   `[hidden="true"]`, `[inFullscreen="true"]`, and `[progress="true"]` with
   presence selectors (`[collapsed]`, `[disabled]`, `[inactive]`, `[hidden]`,
   `[inFullscreen]`, `[progress]`).

3. **Nova renamed theme variables.** Added fallbacks in `shy-variables.css`
   and `shy-global.css`:

   - `--toolbar-bgcolor` → `--toolbar-background-color`
   - `--arrowpanel-background` → `--panel-background-color`
   - `--toolbarbutton-hover-background` → `--toolbarbutton-background-color-hover`
   - `--toolbar-color` → `--toolbar-text-color`
   - `--toolbar-start-end-padding` → `--toolbar-padding-inline`
   - `--arrowpanel-menuitem-border-radius` → `--panel-menuitem-border-radius`

4. **Nova URL bar is a `<moz-urlbar>` custom element.**
   Ids became classes: `#urlbar-background` → `.urlbar-background`,
   `#urlbar-input` → `.urlbar-input`, `#urlbar-input-container` →
   `.urlbar-input-container`. The old `[breakout][breakout-extend]` state no
   longer exists; floating search (`shy-floating-search.css`) now uses
   `:is([focused], [open])`, disables `contain` so Nova's anchored results
   popover resolves against the viewport, and floats the whole `<moz-urlbar>`
   centered on the content area (64vw × 50px at `20vh`, 28px icons, no page
   dimming, opaque `--tb-solid` backing, results synced with `--shy-nav-fade`).

5. **Non-floating search fallback (`shyfox.disable.floating.search = true`).**
   `shy-nova.css` removes Nova's `8px` top overhang clipping and aligns
   `.urlbarView` flush below `.urlbar-background` (fixes upstream `#190`).

6. **First-press `Ctrl+L` / `Alt+D` in hidden navbar & clean mode.**
   Replaced `#urlbar { visibility: collapse }` with `opacity: 0; pointer-events: none`
   in `shy-navbar.css` so Gecko keeps `#urlbar` focusable at rest (fixes
   upstream `#213`, `#226`, `#233`).

7. **`#appcontent` was removed.** Content backgrounds now use
   `.browserStack` / `.browserContainer`; fullscreen borders use
   `#tabbrowser-tabpanels browser`.

8. **Native vertical tabs / sidebar revamp.**
   `user.js` sets `sidebar.verticalTabs=false` and `sidebar.revamp=false`.
   `shy-nova.css` additionally hides `#sidebar-container`,
   `#sidebar-launcher-splitter`, and `#vertical-tabs`, and keeps `#TabsToolbar`
   visible if Firefox collapses it.

9. **Sidebar position detection.**
   Replaced `[style*="order: 2/4"]` with the `[sidebar-positionend]` attribute
   Firefox sets natively.

10. **Doubled content border & rounded corner mask.**
    Nova draws a 1px top/left border on `.browserContainer`, doubling the
    content border on top/left. `shy-nova.css` strips `.browserContainer` /
    `.browserSidebarContainer` borders, and `shy-global.css` draws the 1px
    rounded border above the page on `#tabbrowser-tabpanels::after` (using
    `var(--outline)` so private windows keep `--private-col`).

11. **Firefox 161 Split View (`shy-nova.css`).**
    While a Split View is actively displayed (`:has(> .split-view-panel.split-view-panel-active)`),
    the outer `#tabbrowser-tabbox` border and `#tabbrowser-tabpanels::after`
    are hidden so there are never double borders; switching to any regular tab
    immediately restores the normal outer border even while a Split View stays
    open in the background. Active panes get a `1px solid var(--shy-color)`
    border, inactive panes get `var(--outline)`, both sit flush with
    `margin: 0` and `--big-rounding`, `split-view-footer` is themed with
    `--tb-solid`, and `#split-view-menu` gets themed colors + icons.

12. **`browser.newtabpage.activity-stream.nova.enabled=false`** in `user.js`
    keeps the classic new-tab DOM that `shy-new-tab.css` targets.

## First-paint, color consistency, transparency & opaque overlays

- **Unified `#2e3440` cold-start first paint (`--shy-first-paint-bg`):**
  Removed hardcoded `#2b2a33` backgrounds from `webext-panels.xhtml`,
  `about:blank`, `shy-sidebery.css`, and `user.js`. Before dynamic themes
  (Firefox Color / Sidebery) finish loading (`:is(:not([lwtheme]), [lwtheme-image])`),
  the chrome frame, `about:blank`, `browser.display.background_color`, and
  Sidebery's initial mount all paint `--shy-first-paint-bg` (`#2e3440`), then
  hand off cleanly to Firefox Color once loaded.
- **Optional background transparency & frosted flyout blur (`shyfox.enable.transparency` + `shyfox.transparency`):**
  When `shyfox.enable.transparency` is `true`, `:root` stays transparent
  (preserving Linux/KWin GTK CSD rounded corners and Windows Mica compositing),
  `body` paints the single `--shy-window-bg`
  (`color-mix(in srgb, var(--bg-col) var(--shy-bg-opacity), transparent)`)
  layer whose level is controlled live via integer `shyfox.transparency`
  (`0`–`100`, `0` = fully transparent, `100` = opaque, default `90`), inner
  chrome containers and docked `#sidebar-box` stay transparent (preventing
  stacked alpha), and the content frame & Split View panes use an integer `1px`
  padding ring with a single `11px` inner `overflow: clip` and a single
  unclipped `1px` `12px` border on `::after` (clearing Firefox 161's native
  `2px` Split View focus outline) for smooth, zero-bleed corners. In-window
  flyouts (hidden `#nav-bar` via `::after` so `position: fixed` right-toolbar
  buttons stay anchored to the viewport, `#TabsToolbar`, `#PersonalToolbar`,
  hidden `#sidebar-box`, `findbar`, `#statuspanel-label`, active
  `#toolbar-menubar`, `.dialogBox`, `notification-message`, `split-view-footer`)
  paint single-layer `--shy-flyout-bg` with `backdrop-filter: blur(40px)`
  (`--shy-flyout-blur`). With `browser.tabs.allow_transparent_browser = true`,
  Sidebery's canvas (`#root.root`, `.NavigationBar`, `.PinnedTabsBar`,
  `.ProcessingTabs`, `.SubListTitle`, `.new-tab-btns::after`), regular/active
  tabs, and pinned tab tiles render transparently over `body` when docked
  (pinned tabs use a transparent resting border and follow Firefox's `tab_line`
  via `--s-act-el-border` when active), while `#tabbrowser-tabpanels
  browser[type="content"]` keeps a white backing so unstyled webpages stay
  readable (`about:blank` stays `#2e3440`, dark `color-scheme` meta pages keep
  dark `Canvas`). Floating `#urlbar`/`.urlbarView`, OS popups/menus, and all
  non-pinned buttons/icons/text remain 100% opaque.
- **Opaque floating overlays (`--tb-solid`):** Defined
  `--tb-solid: linear-gradient(var(--tb-col), var(--tb-col)), var(--bg-col)` in
  `shy-variables.css` so floating overlays (findbar, floating search, hovered
  navbar/toolbar/bookmarks, statuspanel, menubar, dialogs, notifications,
  `split-view-footer`) stay fully opaque even on translucent-toolbar themes.
- **Sidebery panel edges:** `#sidebar-box` padding is `0`, its hidden resting
  state stays transparent (restoring `--tb-solid`, `--outline`, `--shadow` on
  hover), and the sidebar-wide window drag strip is dropped when shown so
  Sidebery tabs stay clickable on every platform (including Windows, `#149`).
- **Hidden sidebar alignment:** Opens with `left` measured from
  `--left-margin`, and the bookmarks toolbar sits behind the hidden sidebar
  indicator line.

## Layout, controls & upstream bug fixes

- **Findbar (`Ctrl+F`, `shy-findbar.css`):** Centered on the content area
  between Sidebery and the right toolbar, opaque `--tb-solid` backing, and
  normalized previous/next/close buttons to aligned `28×28` boxes with uniform
  `4px` gaps (hiding empty `.toolbarbutton-text` so prev/next chevrons center
  cleanly).
- **URL bar loading progress (`shy-navbar.css`):** Fitted the `--shy-color`
  progress highlight strictly to `.urlbar-background` (mixed over
  `--toolbar-field-background-color`) in both shown and hidden-hover navbar
  states, kept `#nav-bar::before` line progress when parked, and removed
  `#nav-bar::after` full-panel spill.
- **Hidden navbar indicator line:** Stays above the bar with
  `pointer-events: none` so it never steals hover.
- **Right-hand toolbar (`shy-toolbar.css`):** Equalized item hit boxes
  (`45×40`) and icon highlight boxes (`32×32`) with aligned hidden-toolbar
  insets.
- **Status panel & menubar:** Both use `--margin / 2` spacing; menubar is
  `width: fit-content` and expands while active.
- **Scrollbars & Windows controls (`userChrome.css` / `userContent.css`):**
  Restored native overlay scrollbars (dropped `scrollbar-width: none`) and
  Windows Segoe Fluent Icons on `.titlebar-button`.
- **Upstream `Naezr/ShyFox` fixes:**
  - `#194` / `#206`: fixed `.dialogTemplate :before` → `&::before` modal backdrop.
  - `#196`: removed `color: initial` on inactive `#navigator-toolbox` and
    synced `.titlebar-buttonbox-container` opacity with `--dyn-opct`.
  - `#198`: scoped `#browser` z-index/background, `#browser::before`/`::after`
    drag strips, global control rounding, and `*` border reset with
    `:root:not([windowtype="Toolkit:PictureInPicture"])`.
  - `#202`: preserved Firefox RFP letterboxing via
    `#tabbrowser-tabpanels:not(.letterboxing)`.
  - `#209`: replaced hardcoded `main` `margin-top: 15%; height: 50%` on New Tab
    with `margin-block: auto; height: auto`.

## Firefox 161 menu alignment & icons

- **Context menu `[needsgutter]` alignment (`shy-icons.css`):**
  Firefox 161 gives every row inside `menupopup[needsgutter]` (popups with a
  checkbox, radio, or iconic item) a `16px` `.menu-icon` gutter. Aligned all
  direct menu-row `.menu-icon` slots (`margin-inline-start: -5px;
  margin-inline-end: 9px`) to ShyFox's `5px` icon column without touching
  `#context-navigation`, and removed the redundant `21px` label indent inside
  `menupopup[needsgutter]` on Linux/Windows so checkboxes, radios, icons, and
  plain labels all align on the exact same `5px` / `31px` grid.
- **WebExtension monochrome icons:** Replaced legacy `.menu-iconic-icon` with
  `.menu-iconic-icon, .menu-icon` so native colored icons no longer paint over
  ShyFox monochrome SVGs. Added 16×16 `context-fill` SVGs for FoxyProxy
  (`foxyproxy.svg`), Torii Image Translator (`torii.svg`), and Plasma
  Integration (`plasma-integration.svg`), and broadened the uBlock Origin
  context menu selector.
- **Complete Firefox 161 menu icon coverage:** Fixed removed
  `chrome://browser/skin/sidebars.svg` (`sidebar-collapsed.svg`) and filled all
  missing items across `#contentAreaContextMenu` (Copy Link to Highlight /
  Clean Link / Remove Highlight, Move Section to Mini Window, Open Link in
  Split View, Preview Link, Open Link in New AI Window, PDF.js items, This
  Frame submenu, Copy Text from Image, Visual Search, Add Search Engine, Ask
  Chat / AI Tab), `#toolbar-context-menu` (Turn on Vertical Tabs, Customize
  Sidebar, Exit Full Screen, tab-bar actions), `#placesContext`,
  `#split-view-menu`, `.textbox-contextmenu` (URL bar / search bar / findbar
  right-click menus), and AppMenu (Tab groups, Profiles, Classic/AI Window,
  Chats History).
- **Themed popups (`shy-global.css`):** Added `.textbox-contextmenu`,
  `#BMB_bookmarksPopup`, `#PlacesToolbar menupopup`, `#split-view-menu`, and
  `#tabContextMenu` to ShyFox's themed menu color/hover rules.

## Manual steps after a restart

These are extension settings, not CSS:

1. Restart Firefox fully (`userChrome.css`, `userContent.css`, and `user.js`
   are only read at startup).
2. Userchrome Toggle Extended → enable Styles 1–3 (sidebar/toolbar/navbar
   hidden) and leave Style 4 (clean mode) off. Enable
   “Allow multiple styles to be active together”.
3. Sidebery → Settings → Import → `sidebery-settings.json`.
4. Firefox Color (optional) → import `firefox-color-theme.json` for the Nord
   Polar Night palette.

If a startup flash ever comes back, check these three in order:
- `webext-panels.xhtml` (`background-color: transparent` in `userChrome.css`),
- `#sidebar-box` padding (must be `0`),
- `about:blank` background in `userContent.css`.
