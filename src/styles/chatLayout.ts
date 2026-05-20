/** Injected by entrypoints/content — layout overrides for chat column / tables */
export const CHAT_LAYOUT_CUSTOM_CSS = `
    .gems-list-container {
      display: none !important;
    }
    .side-nav-entry-container {
      display: none !important;
    }
    /* Notebook sidebar list (legacy + current DOM) */
    project-sidenav-list {
      display: none !important;
    }
    /* Top actions: new chat, search, library, Gem (lr26 sidebar) */
    bard-sidenav .top-action-list,
    bard-sidenav mat-nav-list.top-action-list-scrollable {
      display: none !important;
    }
    /* Notebook section (keep「最近」/ Recent chats for End-key navigation) */
    bard-sidenav expandable-section:has(button[aria-label*="ノートブック"]),
    bard-sidenav expandable-section:has(button[aria-label*="Notebook"]) {
      display: none !important;
    }
    mat-drawer-content,
    .mat-drawer-inner-container,
    bard-sidenav-content {
      min-width: 0 !important;
    }
    main.main {
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    chat-window {
      box-sizing: border-box !important;
      width: 100% !important;
      min-width: 0 !important;
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      margin-left: 0 !important;
      margin-right: auto !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    .conversation-container {
      box-sizing: border-box !important;
      min-width: 0 !important;
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      margin-left: 0 !important;
      margin-right: auto !important;
    }
    chat-window .markdown-main-panel,
    .conversation-container .markdown-main-panel,
    chat-window .markdown,
    .conversation-container .markdown {
      min-width: 0 !important;
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    /* Heading hierarchy: font-weight only (size stays Gemini default) */
    chat-window .markdown-main-panel h1,
    .conversation-container .markdown-main-panel h1,
    chat-window .markdown h1,
    .conversation-container .markdown h1 {
      font-weight: 700 !important;
    }
    chat-window .markdown-main-panel h2,
    .conversation-container .markdown-main-panel h2,
    chat-window .markdown h2,
    .conversation-container .markdown h2,
    chat-window .markdown-main-panel h3,
    .conversation-container .markdown-main-panel h3,
    chat-window .markdown h3,
    .conversation-container .markdown h3,
    chat-window .markdown-main-panel h4,
    .conversation-container .markdown-main-panel h4,
    chat-window .markdown h4,
    .conversation-container .markdown h4 {
      font-weight: 600 !important;
    }
    chat-window .markdown-main-panel h5,
    .conversation-container .markdown-main-panel h5,
    chat-window .markdown h5,
    .conversation-container .markdown h5,
    chat-window .markdown-main-panel h6,
    .conversation-container .markdown-main-panel h6,
    chat-window .markdown h6,
    .conversation-container .markdown h6 {
      font-weight: 600 !important;
    }
    .conversation-container .markdown-main-panel table-block,
    .conversation-container .markdown-main-panel .table-block-component,
    .conversation-container .markdown-main-panel .table-block,
    chat-window .markdown-main-panel table-block,
    chat-window .markdown-main-panel .table-block-component,
    chat-window .markdown-main-panel .table-block {
      display: block !important;
      width: 100% !important;
      max-width: none !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel .table-content,
    chat-window .markdown-main-panel .table-content {
      width: 100% !important;
      max-width: none !important;
      overflow-x: visible !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel table[data-path-to-node],
    chat-window .markdown-main-panel table[data-path-to-node] {
      width: 100% !important;
      max-width: none !important;
      table-layout: fixed !important;
      box-sizing: border-box !important;
    }
    .conversation-container .markdown-main-panel table[data-path-to-node] th,
    .conversation-container .markdown-main-panel table[data-path-to-node] td,
    chat-window .markdown-main-panel table[data-path-to-node] th,
    chat-window .markdown-main-panel table[data-path-to-node] td {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    /* Compose bar: match chat column width; do not squeeze the text column */
    fieldset.input-area-container {
      max-width: min(var(--chat-max-width, 900px), 100%) !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    .input-area .text-input-field {
      width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    .text-input-field > .single-line-format {
      min-width: 0 !important;
    }
    .text-input-field-main-area {
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    rich-textarea,
    .text-input-field_textarea,
    .text-input-field_textarea-inner,
    .text-input-field .ql-editor.textarea {
      width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
  `;
