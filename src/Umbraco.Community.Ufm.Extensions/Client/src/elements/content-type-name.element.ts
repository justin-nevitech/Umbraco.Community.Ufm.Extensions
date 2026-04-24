import { customElement, html, state } from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import { UMB_BLOCK_ENTRY_CONTEXT, UMB_BLOCK_WORKSPACE_CONTEXT } from '@umbraco-cms/backoffice/block';
import { getContentTypeInfo } from '../helpers/content-type-lookup.js';

const elementName = 'ufm-content-type-name';

@customElement(elementName)
export class UfmContentTypeNameElement extends UmbLitElement {
  @state() private _name = '';

  constructor() {
    super();

    // Block list / grid / RTE / inline: the nearest provider is UMB_BLOCK_ENTRY_CONTEXT.
    this.consumeContext(UMB_BLOCK_ENTRY_CONTEXT, (context) => {
      if (!context) return;

      this.observe(
        context.contentElementTypeKey,
        async (key) => {
          const info = await getContentTypeInfo(this, key);
          this._name = info.name;
        },
        'observeContentElementTypeKey'
      );
    });

    // Block workspace edit drawer: no block-entry context; fall back to the
    // workspace's content-type structure manager, which exposes the owner
    // content type's name directly as an observable.
    this.consumeContext(UMB_BLOCK_WORKSPACE_CONTEXT, (context) => {
      if (!context) return;

      this.observe(
        context.content.structure.ownerContentTypeName,
        (name) => {
          if (name) this._name = name;
        },
        'observeOwnerContentTypeName'
      );
    });
  }

  override render() {
    return html`${this._name}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [elementName]: UfmContentTypeNameElement;
  }
}

export { UfmContentTypeNameElement as element };
