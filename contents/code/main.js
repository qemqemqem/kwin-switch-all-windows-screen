/*
    KWin script to switch the screen of all windows

    SPDX-FileCopyrightText: 2021 José Millán Soto <jmillan@kde-espana.org>
    SPDX-FileCopyrightText: 2026 Andrew Keenan Richardson - Plasma 6 port

    SPDX-License-Identifier: GPL-2.0-or-later
 */

function getScreenIndex(window, screens) {
    // Use the window's output property to find which screen it's on
    var windowOutput = window.output;
    for (var i = 0; i < screens.length; i++) {
        if (screens[i] === windowOutput) {
            return i;
        }
    }
    return 0; // Default to first screen if not found
}

function switchAllWindowsScreen() {
    var allWindows = workspace.windowList();
    var screens = workspace.screens;

    if (screens.length < 2) {
        return; // Nothing to swap with only one screen
    }

    for (var i = 0; i < allWindows.length; i++) {
        var window = allWindows[i];

        // Skip transient windows (dialogs attached to other windows)
        if (window.transient) {
            continue;
        }

        // Skip special windows that shouldn't be moved
        if (window.desktopWindow || window.dock || window.splash) {
            continue;
        }

        // Move all normal windows, including fullscreen ones
        var screenIndex = getScreenIndex(window, screens);
        var nextScreen = (screenIndex + 1) % screens.length;
        workspace.sendClientToScreen(window, screens[nextScreen]);
    }
}

registerShortcut("switchAllWindowsScreen", "Switch the screen of all windows", "Meta+Shift+P", switchAllWindowsScreen);
