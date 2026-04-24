# Umbraco.Community.Ufm.Extensions

[![Downloads](https://img.shields.io/nuget/dt/Umbraco.Community.Ufm.Extensions?color=cc9900)](https://www.nuget.org/packages/Umbraco.Community.Ufm.Extensions/)
[![NuGet](https://img.shields.io/nuget/vpre/Umbraco.Community.Ufm.Extensions?color=0273B3)](https://www.nuget.org/packages/Umbraco.Community.Ufm.Extensions)
[![GitHub license](https://img.shields.io/github/license/justin-nevitech/Umbraco.Community.Ufm.Extensions?color=8AB803)](../LICENSE)

An Umbraco package that extends [Umbraco Flavoured Markdown (Ufm)](https://docs.umbraco.com/umbraco-cms/fundamentals/backoffice/property-editors/built-in-umbraco-property-editors/block-list-editor#umbraco-flavoured-markdown) with the block's content type information. It adds two components (`{contentTypeName:}` / `{contentTypeAlias:}`) for rendering the content type name and alias as standalone tokens, and injects `$contentTypeName` / `$contentTypeAlias` scope variables into UfmJS expressions — restoring the V13-style `${ title || $contentTypeName }` fallback pattern in Umbraco v16 and v17+ block labels.

![Content type name and alias being used in a Block List label](../docs/screenshot-showing-the-content-type-name-and-alias-being-used-on-a-block-list.png)

## How It Works

1. The package registers two `ufmComponent` extensions — `contentTypeName` and `contentTypeAlias` — that render `<ufm-content-type-name>` / `<ufm-content-type-alias>` custom elements. Each consumes `UMB_BLOCK_ENTRY_CONTEXT` and resolves the content type via `UmbDocumentTypeDetailRepository`, cached per-key in a shared module-level map.
2. On bundle load, a one-time patch of `UmbUfmRenderElement.prototype` intercepts every `.value =` assignment. If the value is an object (the standard block label value), it dispatches a synchronous `umb:context-request` and spreads `$contentTypeName` / `$contentTypeAlias` from either `UMB_BLOCK_ENTRY_CONTEXT` (list/grid path) or `UMB_BLOCK_WORKSPACE_CONTEXT` (edit drawer path) before the Ufm render context sees the value. UfmJS picks them up as normal scope variables.

Both the components and the scope variables are resolved **synchronously** from the block's entry context (list/grid/RTE) or the workspace context (edit drawer) — no async flicker on first paint.

## Supported Umbraco Versions

| Umbraco | .NET | Status |
|---|---|---|
| 17.x | .NET 10 | Supported |
| 16.x | .NET 9  | Supported |

Older versions of Umbraco already expose `$contentTypeName` natively via the legacy Handlebars evaluator; this package fills the gap for v16+.

## Installation

Add the package to an existing Umbraco website from NuGet:

```bash
dotnet add package Umbraco.Community.Ufm.Extensions
```

No configuration required. The components and scope variables register automatically on first load of the backoffice.

## Usage

Open the **Block appearance → Label** field on any block type (Block List, Block Grid, or RTE blocks) and set it to a Ufm expression that uses the tokens or scope variables.

![Block List block type label configured with content type name and alias](../docs/screenshot-showing-the-block-list-configuration-with-the-label-using-content-type-name-and-alias.png)

### Ufm components

Use as standalone tokens anywhere a block label is rendered (block list, block grid, RTE blocks, and the edit drawer header):

```
{contentTypeName:}
{contentTypeAlias:}
```

Each renders the name or alias of the current block's element type. The trailing colon is required by the Ufm tokenizer.

### UfmJS scope variables

Available inside any `${ ... }` expression in a block label alongside the block's own property aliases:

```
${ truncate(stripHtml(content), 60) || $contentTypeName } ${ $settings.hide == '1' ? '[HIDDEN]' : '' }
```

```
{contentTypeName:} — ${ stripHtml(summary) || 'No summary' }
```

Any property alias on the block (`content`, `summary`, `title`, etc.) is already in UfmJS scope via the standard block label wiring; `$contentTypeName` and `$contentTypeAlias` are added on top.

## Acknowledgments

Built on top of the excellent Ufm infrastructure in [Umbraco CMS](https://github.com/umbraco/Umbraco-CMS).

[Markdown icons created by brajaomar_j - Flaticon](https://www.flaticon.com/free-icons/markdown)

## Contributing

Contributions are most welcome! Please read the [Contributing Guidelines](CONTRIBUTING.md). Two test sites are included in the solution — one targeting Umbraco 17 / .NET 10 and one targeting Umbraco 16 / .NET 9 — both with unattended install configured; check `appSettings.json` for the admin credentials.
