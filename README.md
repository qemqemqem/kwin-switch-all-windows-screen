# Switch Screen of All Windows (Plasma 6)

A KWin script that moves all windows to the next screen with a single keyboard shortcut.

**Default shortcut:** `Meta+Shift+P`

## Plasma 6 Port

This is a Plasma 6 compatible port of the original script by [José Millán Soto](https://store.kde.org/p/1646285).

### Changes from original:
- Updated API calls for KWin 6.x (`windowList()`, `workspace.screens`, `window.output`)
- Handles fullscreen windows correctly
- Skips transient, desktop, dock, and splash windows

## Installation

### From KDE Store
Search for "Switch screen of all windows" in System Settings > Window Management > KWin Scripts > Get New Scripts

### Manual Installation
```bash
kpackagetool6 -t KWin/Script -i switchAllWindowsScreen.tar.gz
```

## Behavior

With 2 monitors: Windows swap between screens.

With 3+ monitors: Windows rotate in a cycle (Screen 0 → 1 → 2 → 0).

## License

GPL-2.0-or-later

## Authors

- José Millán Soto <jmillan@kde-espana.org> (original author)
- Andrew Keenan Richardson <richardson.andrew@gmail.com> (Plasma 6 port)
