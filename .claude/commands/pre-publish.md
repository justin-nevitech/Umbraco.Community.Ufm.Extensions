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
Pack every major (see `docs/BUILDING.md`):
```bash
dotnet pack src/Umbraco.Community.Ufm.Extensions.v17/Umbraco.Community.Ufm.Extensions.v17.csproj -c Release /p:Version=17.0.0 -o ./nupkg-check/17
dotnet pack src/Umbraco.Community.Ufm.Extensions.v18/Umbraco.Community.Ufm.Extensions.v18.csproj -c Release /p:Version=18.0.0 -o ./nupkg-check/18
dotnet pack src/Umbraco.Community.Ufm.Extensions.v19/Umbraco.Community.Ufm.Extensions.v19.csproj -c Release /p:Version=19.0.0 -o ./nupkg-check/19
```
Verify each nupkg contains:
- a single `lib/<tfm>/Umbraco.Community.Ufm.Extensions.dll`: `net10.0` for 17 and 18, `net11.0` for 19
- a nuspec dependency on `Umbraco.Cms.Web.Common` bounded to its major: `[17.0.0, 18.0.0)`, `[18.0.0, 19.0.0)`, `[19.0.0, 20.0.0)`
- `staticwebassets/App_Plugins/UmbracoCommunityUfmExtensions/` with the built JS bundle + sourcemaps, identical across the three packages and with no stale chunks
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
- `docs/BUILDING.md` — layout, version and test-site tables match the wrapper and test-site csprojs
- `src/Umbraco.Community.Ufm.Extensions/UfmExtensions.Shared.props` — no stray `Product` duplication, `Title`/`Description`/`PackageTags` set, `PackageReadmeFile` and `PackageLicenseExpression` present; the wrapper csprojs hold only their range and TFM

## 6. Verify CI/CD
- `.github/workflows/release.yml` exists and selects `src/Umbraco.Community.Ufm.Extensions.v{major}` from the tag's major, failing on any major without a wrapper
- It installs both the .NET 10 and .NET 11 SDKs
- Version is injected via `/p:Version=${{ github.ref_name }}`
- Publishing uses Trusted Publishing: `id-token: write` permission, `NuGet/login@v1` with `user: ${{ secrets.NUGET_USER }}`, and the push uses `steps.login.outputs.NUGET_API_KEY` (no stored API key)
- Remind Justin that nuget.org needs a trusted publishing policy for this repo and workflow, and the repo needs the `NUGET_USER` secret
- Release trigger pattern matches semver tags (`[0-9]+.[0-9]+.[0-9]+`)

## 7. Report
Summarize the results as a checklist with pass/fail for each item and a list of blockers that must be resolved before tagging.
