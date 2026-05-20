const TOOLBAR_ID = 'gemini-improve-ui-input-toolbar';

/** Row above the compose field — quick prompts / deep-dive selectors (not trailing-actions). */
export function getOrCreateExtensionInputToolbar(): HTMLElement | null {
  const existing = document.getElementById(TOOLBAR_ID);
  if (existing) return existing;

  const textInputField = document.querySelector<HTMLElement>(
    '.input-area .text-input-field, input-area-v2 .text-input-field'
  );
  if (!textInputField?.parentElement) return null;

  const toolbar = document.createElement('div');
  toolbar.id = TOOLBAR_ID;
  toolbar.className = 'gemini-improve-ui-input-toolbar';
  textInputField.parentElement.insertBefore(toolbar, textInputField);
  return toolbar;
}

export function mountInExtensionInputToolbar(
  element: HTMLElement,
  options?: { afterElementId?: string }
): boolean {
  const toolbar = getOrCreateExtensionInputToolbar();
  if (!toolbar) return false;

  const afterId = options?.afterElementId;
  if (afterId) {
    const after = document.getElementById(afterId);
    if (after?.parentElement === toolbar) {
      toolbar.insertBefore(element, after.nextSibling);
      return true;
    }
  }

  toolbar.appendChild(element);
  return true;
}
