# Umbraco.Community.Ufm.Extensions

[![Downloads](https://img.shields.io/nuget/dt/Umbraco.Community.Ufm.Extensions?color=cc9900)](https://www.nuget.org/packages/Umbraco.Community.Ufm.Extensions/)
[![NuGet](https://img.shields.io/nuget/vpre/Umbraco.Community.Ufm.Extensions?color=0273B3)](https://www.nuget.org/packages/Umbraco.Community.Ufm.Extensions)
[![GitHub license](https://img.shields.io/github/license/justin-nevitech/Umbraco.Community.Ufm.Extensions?color=8AB803)](https://github.com/justin-nevitech/Umbraco.Community.Ufm.Extensions/blob/main/LICENSE)

An Umbraco package that extends [Umbraco Flavoured Markdown (Ufm)](https://docs.umbraco.com/umbraco-cms/fundamentals/backoffice/property-editors/built-in-umbraco-property-editors/block-list-editor#umbraco-flavoured-markdown) with the block's content type information. It adds two components (`{contentTypeName:}` / `{contentTypeAlias:}`) for rendering the content type name and alias as standalone tokens, and injects `$contentTypeName` / `$contentTypeAlias` scope variables into UfmJS expressions — restoring the V13-style `${ title || $contentTypeName }` fallback pattern in Umbraco v16 and v17+ block labels.

![Content type name and alias being used in a Block List label](https://raw.githubusercontent.com/justin-nevitech/Umbraco.Community.Ufm.Extensions/main/docs/screenshot-showing-the-content-type-name-and-alias-being-used-on-a-block-list.png)

## How It Works

1. The package registers two `ufmComponent` extensions — `contentTypeName` and `contentTypeAlias` — that render custom elements which consume `UMB_BLOCK_ENTRY_CONTEXT` and resolve the content type via `UmbDocumentTypeDetailRepository`.
2. On bundle load, a one-time patch of `UmbUfmRenderElement.prototype` intercepts every `.value =` assignment and spreads `$contentTypeName` / `$contentTypeAlias` into the value from either `UMB_BLOCK_ENTRY_CONTEXT` (list/grid path) or `UMB_BLOCK_WORKSPACE_CONTEXT` (edit drawer path) before UfmJS sees the value.

Both the components and the scope variables are resolved synchronously from the block's entry or workspace context — no async flicker on first paint.

## Supported Umbraco Versions

| Umbraco | .NET | Status |
|---|---|---|
| 17.x | .NET 10 | Supported |
| 16.x | .NET 9  | Supported |

## Installation

```bash
dotnet add package Umbraco.Community.Ufm.Extensions
```

No configuration required. The components and scope variables register automatically on first load of the backoffice.

## Usage

Open the **Block appearance → Label** field on any block type (Block List, Block Grid, or RTE blocks) and set it to a Ufm expression that uses the tokens or scope variables.

![Block List block type label configured with content type name and alias](https://raw.githubusercontent.com/justin-nevitech/Umbraco.Community.Ufm.Extensions/main/docs/screenshot-showing-the-block-list-configuration-with-the-label-using-content-type-name-and-alias.png)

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

For full documentation and source code, visit the [GitHub repository](https://github.com/justin-nevitech/Umbraco.Community.Ufm.Extensions).
