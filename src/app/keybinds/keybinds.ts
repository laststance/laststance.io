export type KeybindRow = {
  readonly action: string
  /** Space-separated keys, rendered as one `<KBD>` each, e.g. `'^ CMD Space'`. */
  readonly keys: string
}

export type KeybindSection = {
  /** URL anchor of the section, e.g. `/keybinds#move-cursor`. */
  readonly id: string
  readonly label: string
  readonly rows: readonly KeybindRow[]
}

export type KeybindGroup = KeybindSection & {
  readonly subgroups: readonly KeybindSection[]
}

/** The keybind cheat sheet in display order, rendered by {@link KeybindsClient}. */
export const KEYBIND_GROUPS: readonly KeybindGroup[] = [
  {
    id: 'raycast',
    label: 'Raycast',
    rows: [
      {
        action: 'Toggle Raycast',
        keys: 'CMD Space',
      },
      {
        action: 'Clipboard History',
        keys: '^ D',
      },
      {
        action: 'Search Snippets',
        keys: 'CMD I',
      },
      {
        action: 'Search Quicklinks',
        keys: 'Option Q',
      },
      {
        action: 'Search Emoji & Symbols',
        keys: '^ CMD Space',
      },
      {
        action: 'EN to JP',
        keys: 'CMD J',
      },
      {
        action: 'Confetti with sound',
        keys: 'Option D',
      },
    ],
    subgroups: [],
  },
  {
    id: 'chrome',
    label: 'Chrome',
    rows: [
      {
        action: 'Toggle Devtools',
        keys: '^ Space',
      },
      {
        action: 'Open chrome://extensions/',
        keys: 'CMD E',
      },
      {
        action: 'Open chrome://bookmarks/',
        keys: 'CMD B',
      },
      {
        action: 'Duplicate tab',
        keys: 'CMD D',
      },
      {
        action: 'DevTools: Pause script execution',
        keys: '^ J',
      },
    ],
    subgroups: [],
  },
  {
    id: 'editor',
    label: 'Editor',
    rows: [],
    subgroups: [
      {
        id: 'move-cursor',
        label: 'Move Cursor',
        rows: [
          {
            action: 'Cursor Right',
            keys: '^ F',
          },
          {
            action: 'Cursor Left',
            keys: '^ B',
          },
          {
            action: 'Cursor Up',
            keys: '^ P',
          },
          {
            action: 'Cursor Down',
            keys: '^ N',
          },
          {
            action: 'Cursor Right Word',
            keys: 'Option F',
          },
          {
            action: 'Cursor Left Word',
            keys: 'Option B',
          },
          {
            action: 'Cursor Up Block',
            keys: 'Option P',
          },
          {
            action: 'Cursor Down Block',
            keys: 'Option N',
          },
          {
            action: 'Move Cursor to Line Start',
            keys: '^ A',
          },
          {
            action: 'Move Cursor to Line End',
            keys: '^ E',
          },
        ],
      },
      {
        id: 'selection',
        label: 'Selection',
        rows: [
          {
            action: 'Right with Selection',
            keys: '^ F CMD',
          },
          {
            action: 'Left with Slection',
            keys: '^ B CMD',
          },
          {
            action: 'Up with Section',
            keys: '^ P CMD',
          },
          {
            action: 'Down with Section',
            keys: '^ N CMD',
          },
          {
            action: 'cursorEndSelect',
            keys: '^ E CMD',
          },
          {
            action: 'cursorStartSelect',
            keys: '^ A CMD',
          },
          {
            action: 'cursorRightWordSelect',
            keys: '^ F Option',
          },
          {
            action: 'cursorLeftWordSelect',
            keys: '^ B Option',
          },
          {
            action: 'cursorTopBlockSelect',
            keys: '^ P Option',
          },
          {
            action: 'cursorBottomBlockSelect',
            keys: '^ N Option',
          },
          {
            action: 'Rectangular Selection on Mouse Drag',
            keys: 'Option Click',
          },
          {
            action: 'Select Inner Bracket(Cursor/Zed)',
            keys: '^ CMD M',
          },
          {
            action: 'Toggle Sticky Selection(WebStorm)',
            keys: 'Option A',
          },
          {
            action: 'Select bracket(Cursor/Zed)',
            keys: 'Option A',
          },
        ],
      },
      {
        id: 'scroll',
        label: 'Scroll',
        rows: [
          {
            action: 'cursorPageDown',
            keys: '^ V',
          },
          {
            action: 'cursorPageUp',
            keys: 'Option V',
          },
          {
            action: 'cursorTop',
            keys: '^-x ^-[',
          },
          {
            action: 'cursorBottm',
            keys: '^-x ^-]',
          },
          {
            action: 'Scroll to Center',
            keys: '^-x L',
          },
        ],
      },
      {
        id: 'code-edit',
        label: 'Code Edit',
        rows: [
          {
            action: 'delete single charchtar',
            keys: 'Delete',
          },
          {
            action: 'Copy',
            keys: 'CMD C',
          },
          {
            action: 'Paste',
            keys: 'CMD V',
          },
          {
            action: 'Undo',
            keys: 'CMD Z',
          },
          {
            action: 'Redo',
            keys: 'CMD Shift Z',
          },
          {
            action: 'Duplicate Line',
            keys: 'CMD D',
          },
          {
            action: 'Insert line Above(Cursor/Zed)',
            keys: '^ CMD Enter',
          },
          {
            action: 'Insert line Below(Cursor/Zed)',
            keys: 'CMD Enter',
          },
          {
            action: 'Delete matched bracket or tag',
            keys: '^-x ^-m',
          },
          {
            action: 'Cut All Right',
            keys: '^ K',
          },
          {
            action: 'Rename selected symbol',
            keys: '^ R',
          },
          {
            action: 'Surround With',
            keys: 'Shift CMD T',
          },
          {
            action: 'Surround With Snippet',
            keys: '^ CMD T',
          },
          {
            action: 'Wrapping selected HTML Tag: select children elements ->',
            keys: '^ S',
          },
          {
            action: 'Delete Pararent HTML Tag(preserve children)(WebStorm)',
            keys: '^ CMD S',
          },
        ],
      },
      {
        id: 'find',
        label: 'Find',
        rows: [
          {
            action: 'Find text in current single file',
            keys: 'CMD F',
          },
          {
            action: 'Find in Project or any Folder',
            keys: 'CMD Shift F',
          },
          {
            action: 'Replace text in current single file',
            keys: 'CMD R',
          },
          {
            action: 'Replace text in Folder',
            keys: 'CMD Shift R',
          },
        ],
      },
      {
        id: 'split-editor-window',
        label: 'Split Editor Window',
        rows: [
          {
            action: 'Split Right',
            keys: '^-x ^-f',
          },
          {
            action: 'Split Down',
            keys: '^-x ^-n',
          },
          {
            action: 'Split Up',
            keys: '^-x ^-p',
          },
          {
            action: 'Move Focus Window Right',
            keys: '^-x ^-j',
          },
          {
            action: 'Move Focus Window Left',
            keys: '^-x ^-h',
          },
        ],
      },
      {
        id: 'code-jump',
        label: 'Code Jump',
        rows: [
          {
            action: 'Go to Implementation',
            keys: 'CMD B',
          },
          {
            action: 'Go to Definition',
            keys: 'CMD B',
          },
          {
            action: 'Go to Type declaration',
            keys: 'CMD T',
          },
          {
            action: 'Go to Matching Pair Brace/Bracket',
            keys: '^ M',
          },
          {
            action: 'Go to Matching HTML/JSX Tag(Cursor)',
            keys: '^ CMD M',
          },
          {
            action: 'prev code jump history',
            keys: 'CMD [',
          },
          {
            action: 'next code jump history',
            keys: 'CMD ]',
          },
          {
            action: 'Next HighLight Symbol',
            keys: 'CMD G',
          },
          {
            action: 'Prev HighLight Symbol',
            keys: 'Shift CMD G',
          },
          {
            action: 'Next Problem',
            keys: 'Shift CMD P',
          },
        ],
      },
      {
        id: 'intellisense',
        label: 'IntelliSense',
        rows: [
          {
            action: 'Show type based completion',
            keys: '^ I',
          },
        ],
      },
      {
        id: 'file-explorer',
        label: 'File Explorer',
        rows: [
          {
            action: 'Toggle Explorer',
            keys: 'CMD 1',
          },
          {
            action: 'Focus Editor',
            keys: 'ESC',
          },
          {
            action: 'New File',
            keys: 'CMD N',
          },
          {
            action: 'New Folder',
            keys: 'CMD D',
          },
          {
            action: 'Rename',
            keys: '^ R',
          },
          {
            action: 'Delete',
            keys: 'CMD Delete',
          },
          {
            action: 'Copy Relative File Path',
            keys: 'CMD Shift C',
          },
        ],
      },
      {
        id: 'ide-feature',
        label: 'IDE Feature',
        rows: [
          {
            action: 'Command Palette',
            keys: 'CMD P',
          },
          {
            action: 'Open filename Search',
            keys: 'Cmd O',
          },
          {
            action: 'Open Go to Symbol Search',
            keys: 'CMD Shift O',
          },
          {
            action: 'Open refactor menu selected code',
            keys: '^ T',
          },
          {
            action: 'Show Reference/Usage',
            keys: 'CMD U',
          },
          {
            action: 'Show Context Menu',
            keys: '^-c ^-c',
          },
          {
            action: 'Toggle Terminal',
            keys: 'CMD + 2',
          },
          {
            action: 'Toggle Panel Right/Bottom',
            keys: 'Shift CMD D',
          },
          {
            action: 'Reload Window',
            keys: '^-x ^-r',
          },
          {
            action: 'Open Settings',
            keys: 'CMD ,',
          },
          {
            action: 'Keybind Settings',
            keys: 'Shift CMD ,',
          },
          {
            action: 'Open Cursor Settings',
            keys: 'Shift CMD N',
          },
          {
            action: 'ESLint  —fix',
            keys: '^-x ^-x',
          },
          {
            action: 'Format Document',
            keys: '^ Space',
          },
          {
            action: 'Show Markdown Preview',
            keys: 'CMD E',
          },
          {
            action: 'Switch Project',
            keys: '^ W',
          },
          {
            action: 'Toggle Primary Side Bar',
            keys: '^-x ^-1',
          },
        ],
      },
      {
        id: 'ai',
        label: 'AI',
        rows: [
          {
            action: 'Toggle Chat Tab',
            keys: 'CMD L',
          },
          {
            action: 'New AI Chat',
            keys: 'CMD Shift L',
          },
          {
            action: 'Toggle Cursor/Zed Agent Tab',
            keys: '^-x ^-c',
          },
          {
            action: 'Switch to Agents Window',
            keys: 'CMD Shift J',
          },
        ],
      },
      {
        id: 'multiple-cursor',
        label: 'Multiple Cursor',
        rows: [
          {
            action: 'Rectangular Multiple Cursor Select(WebStorm)',
            keys: 'Option Drag',
          },
          {
            action: 'Rectangular Multiple Cursor Select(Cursor)',
            keys: 'Option Shift Drag',
          },
          {
            action: 'Add or Remove caret',
            keys: 'CMD Click',
          },
          {
            action: 'Clone Cursor Above',
            keys: 'Option CMD ↑',
          },
          {
            action: 'Clone Cursor Bellow',
            keys: 'Option CMD ↓',
          },
          {
            action: 'Vertical cursor fillin(Cursor)',
            keys: 'CMD Shift mouse',
          },
        ],
      },
    ],
  },
]
