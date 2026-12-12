# Building & multi-major (Umbraco 17 / 18 / 19) support

This package supports Umbraco **17**, **18** and **19** from a single client bundle. There is
**one package project per Umbraco major**, and each ships the same bundle against that major's
Umbraco package range. Umbraco 17 and 18 both run on `net10.0`, so the target framework alone
cannot tell them apart. Umbraco 19 runs on `net11.0`, so its wrapper overrides the shared
`net10.0` default.

The layout follows `Umbraco.Community.AI.LogAnalyser`.

## Layout

| Project | Umbraco range | TFM | Produces |
| ------- | ------------- | --- | -------- |
| `src/Umbraco.Community.Ufm.Extensions.v17` | `[17.0.0, 18.0.0)` | `net10.0` | package `17.x` |
| `src/Umbraco.Community.Ufm.Extensions.v18` | `[18.0.0, 19.0.0)` | `net10.0` | package `18.x` |
| `src/Umbraco.Community.Ufm.Extensions.v19` | `[19.0.0, 20.0.0)` | `net11.0` | package `19.x` |

The range is on `Umbraco.Cms.Web.Common`, the only Umbraco dependency. It flows into the packed
`.nuspec`, so each package major installs only on its own Umbraco major.

**`src/Umbraco.Community.Ufm.Extensions` is not a project — it is the shared folder.** It holds
the TypeScript client (`Client/`), the built backoffice assets (`wwwroot/App_Plugins`) and two
MSBuild files, but no `.csproj`:

- `UfmExtensions.Shared.props`: package metadata (`PackageId`, description, icon, readme,
  licence), `AssemblyName`/`RootNamespace`, `StaticWebAssetBasePath=/`, the packed docs, and the
  `umbraco-package.json` link (visible in the IDE, not packed).
- `SharedBackofficeAssets.targets`: mirrors the shared `wwwroot` into each wrapper's own
  `wwwroot` (see below).

The wrapper projects own no sources or assets. Each imports both files and declares only its
Umbraco range and, for `.v19`, its TFM. All three produce the same assembly name and the same
`PackageId`. Package metadata changes go in `UfmExtensions.Shared.props`; new client files go in
`Client/`. Never add files to a wrapper.

Building the `.v19` project or `TestSite.v19` needs the **.NET 11 SDK**. The `.v17` and `.v18`
projects build with the .NET 10 SDK, and the .NET 11 SDK can build all of them.

## Build / pack

Build the client first; the wrappers fail with a clear error if `wwwroot` is empty.

```bash
cd src/Umbraco.Community.Ufm.Extensions/Client
npm install
npm run build
cd ../../..

# Everything (all wrappers and all test sites)
dotnet build src/Umbraco.Community.Ufm.Extensions.slnx

# One package per major
dotnet pack src/Umbraco.Community.Ufm.Extensions.v17/Umbraco.Community.Ufm.Extensions.v17.csproj -c Release /p:Version=17.0.0
dotnet pack src/Umbraco.Community.Ufm.Extensions.v18/Umbraco.Community.Ufm.Extensions.v18.csproj -c Release /p:Version=18.0.0
dotnet pack src/Umbraco.Community.Ufm.Extensions.v19/Umbraco.Community.Ufm.Extensions.v19.csproj -c Release /p:Version=19.0.0
```

## Why one project per major

The package has no C# code, so the per-major differences are only the Umbraco range and the
TFM. A single project could only express those with an MSBuild property such as
`-p:UmbracoMajor=18`, and that fails for the development workflow: **NuGet restore evaluates
each project once with its default properties**, ignoring `AdditionalProperties` metadata on a
`ProjectReference`. One solution could therefore never restore the package at several majors at
once, and the per-major test sites could not coexist in the solution (`NU1107`).

One project file per major gives each major its own restore. The whole solution, with every
package variant and every test site, builds together, and all the sites can run side by side.

A single wide range such as `[17.0.0, 20.0.0)` would avoid this, but it would let one release
install on every major, and the package major could no longer track the Umbraco major.

## Why the assets are mirrored

The SDK discovers static web assets only under the project's own folder:

```
ResolveProjectStaticWebAssets calls DefineStaticWebAssets with:
    CandidateAssets   = @(Content) matching "wwwroot/**"
    ContentRoot       = $(MSBuildProjectDirectory)\wwwroot\    (hardcoded)
```

A linked `<Content>` item from the shared folder would be recorded against the wrapper's
`wwwroot`, which would not exist, so the site would fail at startup with
`DirectoryNotFoundException` from `StaticWebAssetsLoader`.

`SharedBackofficeAssets.targets` therefore copies the shared `wwwroot` into each wrapper's own
`wwwroot` (git-ignored build output). It runs after `Restore`, so a cold build's evaluation
already sees the files, and before `ResolveProjectStaticWebAssets`, so a rebuilt client is
picked up within the same build. Vite content-hashes its chunk names, so files in the mirror
that no longer exist in the shared folder are deleted; otherwise stale chunks would be packed.

**`npm run watch` is not enough on its own.** A running test site serves the wrapper's mirror,
not the shared folder. After the client rebuilds, run `dotnet build` on the wrapper (or restart
the site) to refresh the mirror.

## The client is shared

There is one client bundle, built against the `@umbraco-cms/backoffice` 17 typings, for every
major. Everything it imports is resolved at runtime from the host backoffice (Vite externalises
`@umbraco/*`). If a major changes an API the bundle uses, fix it with a runtime feature check in
the shared client rather than a per-major build. The `UmbUfmRenderElement.prototype` patch in
`helpers/ufm-render-scope.ts` is the most fragile part; check it on every major's test site
after Umbraco updates.

## Test sites

| Project | Umbraco | Clean | uSync | References | https / http |
| ------- | ------- | ----- | ----- | ---------- | ------------ |
| `src/Umbraco.Community.Ufm.Extensions.TestSite.v17` | 17.9.0 | 7.0.8 | 17.6.5 | `.v17` | `44343` / `51980` |
| `src/Umbraco.Community.Ufm.Extensions.TestSite.v18` | 18.4.0 | 8.0.2 | 18.3.4 | `.v18` | `44344` / `51981` |
| `src/Umbraco.Community.Ufm.Extensions.TestSite.v19` | 19.0.0 | 19.0.0-rc04 | 19.0.1 | `.v19` | `44345` / `51982` |

Clean has no stable 19 release yet, so the v19 site uses the latest prerelease.

Each site installs unattended on first run (SQLite in `umbraco/Data`, git-ignored). Clean installs
its document types and sample content and copies its views and assets into the site on build. The
test data lives in `uSync/v{major}`:

- **v17**: the Block List data type with the Ufm labels (`DataTypes/BlockListMainContent.config`)
  and the content.
- **v18 / v19**: the Block List data type, copied from v17 with the rich text row label
  changed from `content` to `richContent` (Clean 8 and 19 renamed that property). The v17 content
  is not copied: it is shaped for Clean 7's document types, and importing it strips the rich text
  from Clean 8/19's own sample content (and fails on v19, where Clean dropped the `category`
  types). Clean's own sample content for that version is used instead; the `Content/` (and, on
  v19, `Element/`) files in those folders are uSync's export of it, written when Clean installed.
  Both sites set `uSync:Settings:ImportOnFirstBoot` so a fresh install applies the data type.

```bash
dotnet run --project src/Umbraco.Community.Ufm.Extensions.TestSite.v17 --launch-profile Umbraco.Web.UI
dotnet run --project src/Umbraco.Community.Ufm.Extensions.TestSite.v18 --launch-profile Umbraco.Web.UI
dotnet run --project src/Umbraco.Community.Ufm.Extensions.TestSite.v19 --launch-profile Umbraco.Web.UI
```

## Packaging model: version-aligned, one PackageId

There is **one** PackageId (`Umbraco.Community.Ufm.Extensions`). The package major tracks the
Umbraco major:

- Install on Umbraco 17 → `17.x` of this package.
- Install on Umbraco 18 → `18.x` of this package.
- Install on Umbraco 19 → `19.x` of this package.

The release workflow (`.github/workflows/release.yml`) picks the project to pack from the leading
major of the pushed tag: tagging `17.0.1` packs `.v17`, `18.0.0` packs `.v18`, and `19.0.0` packs
`.v19`. A tag whose major is not 17, 18 or 19 fails the build rather than publishing the wrong
variant. The workflow installs both the .NET 10 and .NET 11 SDKs.

Publishing uses **NuGet Trusted Publishing** (OIDC), so no long-lived API key is stored. The job
has `id-token: write`, exchanges the GitHub OIDC token for a short-lived key with
`NuGet/login@v1`, and pushes with that key. It needs:

- a trusted publishing policy on nuget.org for this repository and `release.yml`;
- a `NUGET_USER` repository secret holding the nuget.org username (not the email).

## Adding a new Umbraco major

1. Add `src/Umbraco.Community.Ufm.Extensions.vNN` (copy the latest wrapper; set the range and TFM).
2. Add `src/Umbraco.Community.Ufm.Extensions.TestSite.vNN` with `uSync/vNN` copied from the
   previous site, and new ports.
3. Add both to the `.slnx`, the wrapper's `wwwroot/` to `.gitignore`, and the major to the
   `case` in `release.yml`.
4. Update the tables in this file, `CLAUDE.md` and both READMEs.
