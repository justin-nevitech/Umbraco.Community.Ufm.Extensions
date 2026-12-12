# Contributing Guidelines

Contributions to this package are most welcome! 

There are test sites for Umbraco 17, 18 and 19 in the solution (`src/Umbraco.Community.Ufm.Extensions.TestSite.v17`, `.v18` and `.v19`) to make working with this repository easier.
Each is configured to do an unattended install, check `appsettings.Development.json` for the login details. The v19 site needs the .NET 11 SDK.

The package itself is built from a shared folder by one project per Umbraco major; see [docs/BUILDING.md](../docs/BUILDING.md).