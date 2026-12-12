import { css, customElement, html } from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import { UMB_BLOCK_ENTRY_CONTEXT } from '@umbraco-cms/backoffice/block';

const elementName = 'ufm-debug-dump';

@customElement(elementName)
export class UfmDebugDumpElement extends UmbLitElement {
  #alias?: string;
  #contentKey?: string;

  constructor() {
    super();

    this.consumeContext(UMB_BLOCK_ENTRY_CONTEXT, async (context) => {
      if (!context) return;

      this.observe(context.contentElementTypeAlias, (alias) => (this.#alias = alias), 'observeDebugAlias');
      this.observe(context.contentKey, (key) => (this.#contentKey = key), 'observeDebugContentKey');

      // The raw arrays come from the public getContent()/getSettings(), so they show every stored
      // value even when the alias-keyed object is incomplete (e.g. properties on compositions).
      console.log(this.#prefix('raw content'), context.getContent()?.values);
      console.log(this.#prefix('raw settings'), context.getSettings()?.values);

      const content = await context.contentValues();
      this.observe(
        content,
        (values) => console.log(this.#prefix('content'), values, 'raw:', context.getContent()?.values),
        'observeDebugContentValues'
      );

      const settings = await context.settingsValues();
      this.observe(
        settings,
        (values) => console.log(this.#prefix('settings'), values, 'raw:', context.getSettings()?.values),
        'observeDebugSettingsValues'
      );
    });
  }

  #prefix(kind: string) {
    return `[ufm debug] ${this.#alias ?? '?'} (${this.#contentKey ?? '?'}) ${kind}:`;
  }

  override render() {
    return html`<span class="badge">[debug: see console]</span>`;
  }

  static override styles = css`
    .badge {
      color: var(--uui-color-warning-contrast, #000);
      background: var(--uui-color-warning, #fbd142);
      border-radius: var(--uui-border-radius, 6px);
      display: inline-block;
      padding: var(--uui-size-space-1, 3px) var(--uui-size-space-2, 6px);
      font-size: inherit;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    [elementName]: UfmDebugDumpElement;
  }
}

export { UfmDebugDumpElement as element };
