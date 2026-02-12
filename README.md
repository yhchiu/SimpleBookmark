# Simple Bookmarks

A lightweight VS Code extension for managing bookmarks in your code.

## Features

- **Toggle Bookmark**: Add or remove a bookmark at the current line
- **Navigate Bookmarks**: Jump to the next or previous bookmark
- **Clear Bookmarks**: Remove all bookmarks in the current file
- **Select All Bookmarks**: Create multi-cursor selections at all bookmarked lines

## Installation

### From Source

1. Clone or download this repository
2. Open terminal in the extension folder
3. Install dependencies and compile:
   ```bash
   npm install
   npm run compile
   ```
4. Install the extension:
   - Open VS Code
   - Press `Ctrl+Shift+P` and run **Extensions: Install from VSIX...**
   - Or copy the folder to your VS Code extensions folder:
     - Windows: `%USERPROFILE%\.vscode\extensions\simple-bookmarks`
     - macOS: `~/.vscode/extensions/simple-bookmarks`
     - Linux: `~/.vscode/extensions/simple-bookmarks`
5. Restart VS Code

### Development Mode

1. Open this folder in VS Code
2. Press `F5` to launch Extension Development Host
3. Test the extension in the new VS Code window

## Usage

### Default Keyboard Shortcuts

| Command | Shortcut |
|---------|----------|
| Toggle Bookmark | `Ctrl+F2` |
| Next Bookmark | `F2` |
| Previous Bookmark | `Shift+F2` |
| Clear All Bookmarks | `Ctrl+Shift+F2` |
| Select All Bookmarks | `Alt+F2` |

### Commands in Command Palette

Press `Ctrl+Shift+P` and type "Simple Bookmarks" to see all available commands:

- `Simple Bookmarks: Toggle Bookmark`
- `Simple Bookmarks: Next Bookmark`
- `Simple Bookmarks: Previous Bookmark`
- `Simple Bookmarks: Clear All Bookmarks`
- `Simple Bookmarks: Select All Bookmarks`

## Customize Keybindings

You can customize the keyboard shortcuts in VS Code:

1. Press `Ctrl+K Ctrl+S` to open Keyboard Shortcuts
2. Search for "Simple Bookmarks"
3. Click the pencil icon next to any command to change its keybinding

Or edit your `keybindings.json` file:

```json
{
    "key": "ctrl+b",
    "command": "simpleBookmarks.toggle",
    "when": "editorTextFocus"
}
```

## License

This project is licensed under the GNU General Public License v3 (GPL v3).

Copyright (C) Yu-Hsiung Chiu
