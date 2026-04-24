Run the full pre-publish checklist for the Umbraco.Community.Ufm.Extensions package.

## 1. Build Client Bundle
```bash
cd src/Umbraco.Community.Ufm.Extensions/Client && npm install && npm run build
```
- Must be 0 TypeScript errors
- `../wwwroot/App_Plugins/UmbracoCommunityUfmExtensions/` contents refreshed (no stale chunks from earlier builds)

## 2. Build Solution
```bash
dotnet build src/Umbraco.Community.Ufm.Extensions.slnx -c Release
```
- Must be 0 errors
- Report any code warnings (ignore NuGet vulnerability warnings from Umbraco dependencies with no fix)

## 3. Run Tests (if present)
```bash
dotnet test src/Umbraco.Community.Ufm.Extensions.slnx
```
- All tests must pass
- If no test project exists, note that and recommend adding coverage for the UfmJS scope injection and context-fallback paths

## 4. Pack and Inspect
```bash
dotnet pack src/Umbraco.Community.Ufm.Extensions/Umbraco.Community.Ufm.Extensions.csproj -c Release -o ./nupkg-check
```
Verify the nupkg contains:
- `lib/net10.0/Umbraco.Community.Ufm.Extensions.dll`
- `staticwebassets/` or `wwwroot/App_Plugins/UmbracoCommunityUfmExtensions/` with the built JS bundle + sourcemaps
- `README_nuget.md`
- `LICENSE`
- `icon.png`
- Correct nuspec metadata: ID, title, description, authors, license expression, tags, repository URL, project URL, readme reference

## 5. Verify Documentation
Check these files are accurate and consistent:
- `.github/README.md` — badges, description, Supported Umbraco Versions table, installation, usage, acknowledgments, contributing
- `docs/README_nuget.md` — NuGet-audience version with absolute links back to GitHub
- `umbraco-marketplace.json` — Title matches PackageId, Category set, Description present, Tags populated, IconUrl valid, IssueTrackerUrl correct
- `CLAUDE.md` — architecture and commands still accurate
- `src/Umbraco.Community.Ufm.Extensions/Umbraco.Community.Ufm.Extensions.csproj` — no stray `Product` duplication, `Title`/`Description`/`PackageTags` set, `PackageReadmeFile` and `PackageLicenseExpression` present

## 6. Verify CI/CD
- `.github/workflows/release.yml` exists and references the correct `.csproj` path
- Version is injected via `/p:Version=${{github.ref_name}}`
- `NUGET_API_KEY` secret is referenced
- Release trigger pattern matches semver tags (`[0-9]+.[0-9]+.[0-9]+`)

## 7. Report
Summarize the results as a checklist with pass/fail for each item and a list of blockers that must be resolved before tagging.
