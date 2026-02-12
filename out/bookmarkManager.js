"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookmarkManager = void 0;
const vscode = __importStar(require("vscode"));
/**
 * Manages bookmarks for all files
 */
class BookmarkManager {
    constructor(context) {
        this.bookmarks = new Map();
        // Create decoration type for bookmark gutter icon
        this.decorationType = vscode.window.createTextEditorDecorationType({
            gutterIconPath: context.asAbsolutePath('images/bookmark.svg'),
            gutterIconSize: 'contain'
        });
        // Update decorations when editor changes
        vscode.window.onDidChangeActiveTextEditor(editor => {
            if (editor) {
                this.updateDecorations(editor);
            }
        }, null, context.subscriptions);
        // Update decorations when document changes
        vscode.workspace.onDidChangeTextDocument(event => {
            const editor = vscode.window.activeTextEditor;
            if (editor && event.document === editor.document) {
                this.adjustBookmarksOnEdit(event);
                this.updateDecorations(editor);
            }
        }, null, context.subscriptions);
    }
    /**
     * Toggle bookmark at current cursor position
     */
    toggle() {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const uri = editor.document.uri.toString();
        const line = editor.selection.active.line;
        if (!this.bookmarks.has(uri)) {
            this.bookmarks.set(uri, new Set());
        }
        const fileBookmarks = this.bookmarks.get(uri);
        if (fileBookmarks.has(line)) {
            fileBookmarks.delete(line);
            vscode.window.setStatusBarMessage('Bookmark removed', 2000);
        }
        else {
            fileBookmarks.add(line);
            vscode.window.setStatusBarMessage('Bookmark added', 2000);
        }
        this.updateDecorations(editor);
    }
    /**
     * Navigate to next bookmark
     */
    next() {
        this.navigate('next');
    }
    /**
     * Navigate to previous bookmark
     */
    previous() {
        this.navigate('previous');
    }
    /**
     * Clear all bookmarks in current file
     */
    clear() {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const uri = editor.document.uri.toString();
        const fileBookmarks = this.bookmarks.get(uri);
        if (fileBookmarks && fileBookmarks.size > 0) {
            fileBookmarks.clear();
            this.updateDecorations(editor);
            vscode.window.setStatusBarMessage('All bookmarks cleared', 2000);
        }
        else {
            vscode.window.setStatusBarMessage('No bookmarks to clear', 2000);
        }
    }
    /**
     * Select all bookmarked lines (multi-cursor)
     */
    selectAll() {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const uri = editor.document.uri.toString();
        const fileBookmarks = this.bookmarks.get(uri);
        if (!fileBookmarks || fileBookmarks.size === 0) {
            vscode.window.setStatusBarMessage('No bookmarks to select', 2000);
            return;
        }
        // Sort bookmarks by line number
        const sortedLines = Array.from(fileBookmarks).sort((a, b) => a - b);
        // Create selections for each bookmarked line
        const selections = sortedLines.map(line => {
            const textLine = editor.document.lineAt(line);
            return new vscode.Selection(line, textLine.firstNonWhitespaceCharacterIndex, line, textLine.text.length);
        });
        editor.selections = selections;
        // Reveal the first bookmark
        if (selections.length > 0) {
            editor.revealRange(selections[0], vscode.TextEditorRevealType.InCenter);
        }
        vscode.window.setStatusBarMessage(`Selected ${selections.length} bookmarked lines`, 2000);
    }
    /**
     * Navigate to next or previous bookmark
     */
    navigate(direction) {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const uri = editor.document.uri.toString();
        const fileBookmarks = this.bookmarks.get(uri);
        if (!fileBookmarks || fileBookmarks.size === 0) {
            vscode.window.setStatusBarMessage('No bookmarks found', 2000);
            return;
        }
        const currentLine = editor.selection.active.line;
        const sortedLines = Array.from(fileBookmarks).sort((a, b) => a - b);
        let targetLine;
        if (direction === 'next') {
            // Find next bookmark after current line
            targetLine = sortedLines.find(line => line > currentLine);
            // Wrap around to first bookmark if no bookmark found after current line
            if (targetLine === undefined) {
                targetLine = sortedLines[0];
            }
        }
        else {
            // Find previous bookmark before current line
            for (let i = sortedLines.length - 1; i >= 0; i--) {
                if (sortedLines[i] < currentLine) {
                    targetLine = sortedLines[i];
                    break;
                }
            }
            // Wrap around to last bookmark if no bookmark found before current line
            if (targetLine === undefined) {
                targetLine = sortedLines[sortedLines.length - 1];
            }
        }
        if (targetLine !== undefined) {
            const position = new vscode.Position(targetLine, 0);
            editor.selection = new vscode.Selection(position, position);
            editor.revealRange(new vscode.Range(position, position), vscode.TextEditorRevealType.InCenter);
        }
    }
    /**
     * Adjust bookmark line numbers when document is edited
     */
    adjustBookmarksOnEdit(event) {
        const uri = event.document.uri.toString();
        const fileBookmarks = this.bookmarks.get(uri);
        if (!fileBookmarks || fileBookmarks.size === 0) {
            return;
        }
        for (const change of event.contentChanges) {
            const startLine = change.range.start.line;
            const endLine = change.range.end.line;
            const linesDeleted = endLine - startLine;
            const linesAdded = change.text.split('\n').length - 1;
            const lineDelta = linesAdded - linesDeleted;
            if (lineDelta === 0) {
                continue;
            }
            const newBookmarks = new Set();
            for (const line of fileBookmarks) {
                if (line < startLine) {
                    // Bookmark is before the change, keep it
                    newBookmarks.add(line);
                }
                else if (line > endLine) {
                    // Bookmark is after the change, adjust its position
                    newBookmarks.add(line + lineDelta);
                }
                // Bookmarks within the deleted range are removed
            }
            this.bookmarks.set(uri, newBookmarks);
        }
    }
    /**
     * Update gutter decorations for bookmarks
     */
    updateDecorations(editor) {
        const uri = editor.document.uri.toString();
        const fileBookmarks = this.bookmarks.get(uri);
        if (!fileBookmarks || fileBookmarks.size === 0) {
            editor.setDecorations(this.decorationType, []);
            return;
        }
        const decorations = [];
        for (const line of fileBookmarks) {
            if (line < editor.document.lineCount) {
                const range = new vscode.Range(line, 0, line, 0);
                decorations.push({ range });
            }
        }
        editor.setDecorations(this.decorationType, decorations);
    }
}
exports.BookmarkManager = BookmarkManager;
//# sourceMappingURL=bookmarkManager.js.map