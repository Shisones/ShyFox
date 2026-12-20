// === Core stylesheet & CSS support ===
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("svg.context-properties.content.enabled", true);
user_pref("layout.css.has-selector.enabled", true);

// === Sidebar & Nova compatibility ===
// ShyFox uses Sidebery on the legacy sidebar; native vertical tabs collapse
// #TabsToolbar (the right-hand toolbar) and add the new sidebar to #browser.
user_pref("sidebar.revamp", false);
user_pref("sidebar.verticalTabs", false);
user_pref("sidebar.visibility", "hide-on-close");

// Keep the old new-tab layout that ShyFox's userContent.css targets
user_pref("browser.newtabpage.activity-stream.nova.enabled", false);

// === ShyFox feature toggles ===
user_pref("shyfox.disable.floating.search", false);
user_pref("shyfox.disable.compact.unified.extensions", false);
user_pref("shyfox.force.native.controls", false);
user_pref("shyfox.enable.context.menu.icons", true);
user_pref("shyfox.enable.ext.mono.context.icons", true);
user_pref("shyfox.enable.ext.mono.toolbar.icons", true);
user_pref("shyfox.larger.context.menu", true);

// Toggle `shyfox.enable.transparency` (bool) and `shyfox.transparency` (int
// 0-100, default 90) in about:config (intentionally not set here so your
// about:config changes persist across restarts). The pref below allows docked
// Sidebery and about:blank to render transparently when transparency is
// enabled on Linux/KWin (on Windows 11, also enable widget.windows.mica = true).
user_pref("browser.tabs.allow_transparent_browser", true);
// user_pref("widget.windows.mica", true);

// === Theme, density & white-flash prevention ===
user_pref("browser.theme.toolbar-theme", 0);
user_pref("browser.uidensity", 0);
user_pref("browser.toolbars.bookmarks.visibility", "always");
user_pref("browser.tabs.inTitlebar", 1);

// Force a dark background in the content viewer itself. This is what paints
// before a page (or the Sidebery sidebar) has loaded its own background, and
// is the official pref for the blank-page colour (matches --shy-first-paint-bg).
user_pref("browser.display.background_color", "#2e3440");
user_pref("browser.display.use_system_colors", false);

// Sidebery ships a light-dark() background based on the content colour scheme.
// Force content to dark so its initial page is dark instead of a white flash.
user_pref("layout.css.prefers-color-scheme.content-override", 0);

// === Extensions ===
// Allow ShyFox extensions (Sidebery, Userchrome Toggle Extended) placed in
// the profile's extensions/ folder to load
user_pref("extensions.autoDisableScopes", 0);
user_pref("extensions.enabledScopes", 15);

// === Tabs & URL bar ===
user_pref("browser.tabs.groups.smart.enabled", false);
user_pref("browser.tabs.groups.smart.userEnabled", false);
user_pref("browser.urlbar.suggest.calculator", true);
user_pref("browser.urlbar.unitConversion.enabled", true);
user_pref("browser.urlbar.trimHttps", true);
user_pref("browser.urlbar.trimURLs", true);
user_pref("browser.urlbar.showSearchSuggestionsFirst", false);
user_pref("browser.urlbar.suggest.searches", false);
user_pref("browser.urlbar.suggest.trending", false);

// === Linux / GTK ===
user_pref("widget.gtk.rounded-bottom-corners.enabled", true);
// Fixes Sidebery tab dragging on Linux
user_pref("widget.gtk.ignore-bogus-leave-notify", 1);
