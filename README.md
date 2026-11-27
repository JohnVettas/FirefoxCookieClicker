# Firefox Cookie Clicker

![A screenshot of Firefox Cookie Clicker](images/screenshot-01.png)

[Firefox Cookie Clicker][] is a [Chrome][] extension which helps you play
[Cookie Clicker][]. Currently supported features are:

- Auto-click the big cookie at given interval
- Auto-pop Wrinklers
- Auto-click a golden cookie when it appears (avoiding red cookies if you want)
- Notify you when a golden cookie appears
- Auto-buy upgrades and buildings
- Notify you when upgrades become available
- Speed up the game
- Auto-click and notify when a season popup appears

This extension also works on the [beta version of Cookie Clicker][].

## Supported versions

The following [versions of Cookie Clicker](https://cookieclicker.fandom.com/wiki/Version_History) are supported:

- 2.048 or above
- 2.047 (beta) or above

[Firefox Cookie Clicker]: https://chrome.google.com/webstore/detail/uncanny-cookie-clicker/mmmdenlpgbgmeofmdkhimecmkcgabgno
    "Firefox Cookie Clicker"

[Chrome]: https://www.google.com/chrome
    "Chrome Browser"

[Cookie Clicker]: http://orteil.dashnet.org/cookieclicker/
    "Cookie Clicker"

## Firefox

The extension also runs in Firefox 128 or later. The same `src` directory
works in both browsers: Chrome uses the `background.service_worker` entry,
and Firefox uses `background.scripts` and `browser_specific_settings`.

To try it without signing:

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...** and select `src/manifest.json`.
3. Open [Cookie Clicker][] and click the toolbar icon.

Temporary add-ons are removed when Firefox restarts. To install it for good,
package it with Mozilla's [web-ext](https://github.com/mozilla/web-ext)
tool (`npx web-ext build -s src`) and submit the zip to
[addons.mozilla.org](https://addons.mozilla.org/developers/) for signing.
Replace the add-on ID in `browser_specific_settings.gecko.id` in
`src/manifest.json` with your own before you publish.

If the extension does nothing on the game page, open the Cookie Clicker tab,
click the Extensions button (the puzzle piece) in the toolbar, and make sure
Firefox Cookie Clicker is allowed to run on the site.

## Publishing

Extensions must be compressed into a zip file to publish to the
[Chrome Web Store][].
`pack.sh` is a helper script for compressing extensions used as below.

``` bash
$ cd /path/to/repo
$ ./pack.sh src
```

[Chrome Web Store]: https://chrome.google.com/webstore/

## Implementation note

- Directory structure and messaging module for communication between
  background part and content script are inspired by [chrome-skeleton][].
- Bi-directional messaging between scripts dynamically injected in a page
  and background part is implemented.

[chrome-skeleton]: https://github.com/salsita/chrome-skeleton
    "salsita/chrome-skeleton"

## External libraries

- [Bootstrap](http://getbootstrap.com/) (v3.0.0)
- [jQuery](http://jquery.com/) (v1.10.2)
- [Underscore](https://github.com/amdjs/underscore/) (v1.4.1, AMD compatible fork)
- [Watch.JS](https://github.com/melanke/Watch.JS) (v1.3.0)

## Authors

- [Naoto Yokoyama](https://github.com/builtinnya) - the original author
- [Gray-Wind](https://github.com/Gray-Wind) - support season popups
- [Petrie Wong](https://github.com/petriewong) - update auto click golden cookies for v2.002
- [mendel3](https://github.com/mendel3) - Add HTTPS support

## License

Copyright (c) 2013-2023 Naoto Yokoyama.
Distributed under the MIT License.
See the file LICENSE.
