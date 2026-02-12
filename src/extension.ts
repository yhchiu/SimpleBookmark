import * as vscode from 'vscode';
import { BookmarkManager } from './bookmarkManager';

let bookmarkManager: BookmarkManager;

export function activate(context: vscode.ExtensionContext) {
    console.log('Simple Bookmarks extension is now active');

    // Initialize bookmark manager
    bookmarkManager = new BookmarkManager(context);

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('simpleBookmarks.toggle', () => {
            bookmarkManager.toggle();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('simpleBookmarks.next', () => {
            bookmarkManager.next();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('simpleBookmarks.previous', () => {
            bookmarkManager.previous();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('simpleBookmarks.clear', () => {
            bookmarkManager.clear();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('simpleBookmarks.selectAll', () => {
            bookmarkManager.selectAll();
        })
    );
}

export function deactivate() {
    console.log('Simple Bookmarks extension is now deactivated');
}
