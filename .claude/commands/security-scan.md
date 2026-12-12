Perform a security review of `src/Umbraco.Community.Ufm.Extensions/` and its client bundle.

## Dependency Review
Run:
```bash
dotnet list src/Umbraco.Community.Ufm.Extensions.v17/Umbraco.Community.Ufm.Extensions.v17.csproj package --vulnerable
dotnet list src/Umbraco.Community.Ufm.Extensions.v18/Umbraco.Community.Ufm.Extensions.v18.csproj package --vulnerable
dotnet list src/Umbraco.Community.Ufm.Extensions.v19/Umbraco.Community.Ufm.Extensions.v19.csproj package --vulnerable
```
Report any known CVEs. Ignore transitive warnings from Umbraco core packages that have no fix available.

Also check `src/Umbraco.Community.Ufm.Extensions/Client/package.json` for vulnerable npm deps via `npm audit --omit=dev` (from the Client/ folder). The client code is shipped as a pre-built bundle so runtime dependencies matter more than devDependencies.

## C# / backoffice API
- Every controller action reachable at `/umbraco/…` must enforce an `[Authorize]` policy (`AuthorizationPolicies.*`) — any anonymous endpoint is a Critical finding
- `[MapToApi(Constants.ApiName)]` must be set, and the controller must inherit from the package's base so auth is consistent
- No user-supplied values reflected in exception messages (information disclosure)
- No action executes a long-blocking `Thread.Sleep` / `Task.Delay` — DoS vector
- No file system, process, or network I/O driven directly by untrusted query/body input

## Client bundle (TypeScript)
- Prototype patching only targets known Umbraco classes (`UmbUfmRenderElement`, `UmbUfmElementBase` if present). No global `window` / `document` polyfills that could shadow host behavior.
- Context-request dispatching does not expose sensitive host state to unrelated listeners — callback returns `true` only when discriminator passes
- No `eval` / `new Function(...)` / dynamic script injection
- No use of `unsafeHTML` with user-supplied strings
- Cache keys are bounded — no unbounded Map growth keyed by user input

## OWASP / generic
- Swagger doc registration (`UmbracoCommunityUfmExtensionsApiComposer`) must scope to the package's controllers only — check `CustomOperationHandler.CanHandle` namespace filter
- No hard-coded secrets, keys, or tokens in source, config, or bundled JS
- `.gitignore` excludes build output, `App_Data/`, `bin/`, `obj/`, node_modules, and any `.env` files

Report findings with severity (Critical/High/Medium/Low), file path, line number, and recommended fix.
