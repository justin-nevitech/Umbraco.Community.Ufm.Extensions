import { customElement, html, state } from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import { UMB_BLOCK_ENTRY_CONTEXT, UMB_BLOCK_WORKSPACE_CONTEXT } from '@umbraco-cms/backoffice/block';
import { getContentTypeInfo } from '../helpers/content-type-lookup.js';

const elementName = 'ufm-content-type-alias';

@customElement(elementName)
export class UfmContentTypeAliasElement extends UmbLitElement {
  @state() private _alias = '';

  constructor() {
    super();

    // Block list / grid / RTE / inline: the nearest provider is UMB_BLOCK_ENTRY_CONTEXT.
    this.consumeContext(UMB_BLOCK_ENTRY_CONTEXT, (context) => {
      if (!context) return;

      this.observe(
        context.contentElementTypeKey,
        async (key) => {
          const info = await getContentTypeInfo(this, key);
          this._alias = info.alias;
        },
        'observeContentElementTypeKey'
      );
    });

    // Block workspace edit drawer: no block-entry context; fall back to the
    // workspace's content-type structure manager, which exposes the owner
    // content type's alias directly as an observable.
    this.consumeContext(UMB_BLOCK_WORKSPACE_CONTEXT, (context) => {
      if (!context) return;

      this.observe(
        context.content.structure.ownerContentTypeAlias,
        (alias) => {
          if (alias) this._alias = alias;
        },
        'observeOwnerContentTypeAlias'
      );
    });
  }

  override render() {
    return html`${this._alias}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [elementName]: UfmContentTypeAliasElement;
  }
}

export { UfmContentTypeAliasElement as element };
