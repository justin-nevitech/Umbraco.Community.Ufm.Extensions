Review ALL source files in `src/Umbraco.Community.Ufm.Extensions/` for:

## Scaffolding vs real features
- Flag any controllers, endpoints, composers, or constants that look like project-template leftovers rather than features the package ships (e.g. demo endpoints, `Thread.Sleep`, lorem placeholders)
- Flag empty/`...` descriptions, unused folders, and unused `using` directives

## C# / Umbraco
- Composers must be idempotent and not throw during `Compose(IUmbracoBuilder)`
- Controllers that exist must enforce the correct `[Authorize]` policy and `[MapToApi]` alias
- `IComposer` + extension-method registration preferred over manual `Program.cs` changes for consumers
- No generic `throw new Exception()` — use specific types
- Reference only the Umbraco meta-packages actually used (avoid pulling `Api.Management` / `Api.Common` if no endpoints exist)

## Client bundle (TypeScript / Lit)
- `Client/src/bundle.manifests.ts` manifests: aliases unique, names readable, `meta.alias` values don't collide with Umbraco built-ins
- Prototype patches (`ufm-render-scope.ts`): idempotent, feature-detected (`Object.getOwnPropertyDescriptor` guard), safe to run even if Umbraco refactors
- Sync context-request dispatches: respect `UmbContextToken` discriminators; fail gracefully when no provider is reachable
- Resource / observable subscriptions cleaned up in `destroy()` / `hostDisconnected()`
- No `console.log` / debug noise in shipped code
- Cache helpers (`content-type-lookup.ts`) guard against re-entrancy, handle `undefined` / `null` keys, and clear inflight promises on failure

## Ufm-specific correctness
- `ufmComponent` tokens require a colon in the syntax (e.g. `{contentTypeName:}`) per the built-in Ufm tokenizer — documentation and examples must reflect this
- UfmJS scope injection must only fire when the incoming value is a plain object (arrays / primitives left alone)
- Block entry context fallback order: `UMB_BLOCK_ENTRY_CONTEXT` first, then `UMB_BLOCK_WORKSPACE_CONTEXT`
- Content type resolution path covers list, grid, RTE, inline, AND edit drawer header

## Build hygiene
- `npm run build` (from `Client/`) produces a clean bundle with no orphan chunks in `wwwroot/App_Plugins/UmbracoCommunityUfmExtensions/`
- `dotnet build src/Umbraco.Community.Ufm.Extensions.slnx` is 0 errors, warnings explained

Report ALL findings with file paths and line numbers. Flag severity as Critical, High, Medium, or Low.
