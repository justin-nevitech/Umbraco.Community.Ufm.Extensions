import { UmbUfmRenderElement } from '@umbraco-cms/backoffice/ufm';
import { UMB_BLOCK_ENTRY_CONTEXT, UMB_BLOCK_WORKSPACE_CONTEXT } from '@umbraco-cms/backoffice/block';
import { UmbContextRequestEventImplementation } from '@umbraco-cms/backoffice/context-api';

// V13 exposed `$contentTypeName` / `$contentTypeAlias` as scope variables to
// the label expression evaluator. V17 UfmJS builds its scope from the value
// passed to <umb-ufm-render>, which the stock block wrappers construct as
// `{ ...content, $settings, $index }` — no content-type metadata. We patch
// the `value` setter on UmbUfmRenderElement once so that whenever a block
// assigns an object value, we synchronously grab content-type info off the
// ancestor chain and spread `$contentTypeName` / `$contentTypeAlias` in
// before the context observable sees it. UfmJS then picks them up naturally.
//
// Two render paths need coverage:
//   1. Block list/grid ref elements — the <umb-ufm-render> sits inside a
//      `UMB_BLOCK_ENTRY_CONTEXT` provider. We pull name/alias from there.
//   2. Block workspace edit drawer — the workspace builds its own label via
//      its own virtual <umb-ufm-render>, which lives under the modal's
//      `UMB_BLOCK_WORKSPACE_CONTEXT` provider but has NO block entry context
//      reachable. We fall back to `content.structure.getOwnerContentType()`
//      on the workspace context.

type ContentTypeInfo = { name: string; alias: string };

type BlockEntryContextLike = {
  getContentElementTypeName?: () => string | undefined;
  getContentElementTypeAlias?: () => string | undefined;
};

type BlockWorkspaceContextLike = {
  content?: {
    structure?: {
      getOwnerContentType?: () => { name?: string; alias?: string } | undefined;
    };
  };
};

type TokenLike = {
  toString: () => string;
  getDiscriminator?: () => ((instance: unknown) => boolean) | undefined;
};

const proto = UmbUfmRenderElement.prototype as object;
const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
const marker = Symbol.for('umbraco-community-ufm-extensions.render-scope-patched');

if (descriptor?.set && !(descriptor as Record<symbol, unknown>)[marker]) {
  const originalSet = descriptor.set;
  Object.defineProperty(proto, 'value', {
    ...descriptor,
    set(this: HTMLElement, value: unknown) {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        const info = resolveContentTypeInfoFrom(this);
        if (info) {
          value = {
            ...(value as object),
            $contentTypeName: info.name,
            $contentTypeAlias: info.alias
          };
        }
      }
      originalSet.call(this, value);
    }
  });
  (descriptor as Record<symbol, unknown>)[marker] = true;
}

function resolveContentTypeInfoFrom(element: HTMLElement): ContentTypeInfo | undefined {
  if (!element.isConnected) return undefined;

  const entry = requestContext<BlockEntryContextLike>(element, UMB_BLOCK_ENTRY_CONTEXT as TokenLike);
  if (entry) {
    const name = entry.getContentElementTypeName?.() ?? '';
    const alias = entry.getContentElementTypeAlias?.() ?? '';
    if (name || alias) return { name, alias };
  }

  const workspace = requestContext<BlockWorkspaceContextLike>(element, UMB_BLOCK_WORKSPACE_CONTEXT as TokenLike);
  if (workspace) {
    const ct = workspace.content?.structure?.getOwnerContentType?.();
    if (ct) return { name: ct.name ?? '', alias: ct.alias ?? '' };
  }

  return undefined;
}

function requestContext<T>(element: HTMLElement, token: TokenLike): T | undefined {
  const [contextAlias, apiAlias = 'default'] = token.toString().split('#');
  const discriminator = token.getDiscriminator?.();
  let instance: T | undefined;
  element.dispatchEvent(
    new UmbContextRequestEventImplementation(
      contextAlias,
      apiAlias,
      (candidate: unknown) => {
        if (discriminator && !discriminator(candidate)) return false;
        instance = candidate as T;
        return true;
      },
      true
    )
  );
  return instance;
}
