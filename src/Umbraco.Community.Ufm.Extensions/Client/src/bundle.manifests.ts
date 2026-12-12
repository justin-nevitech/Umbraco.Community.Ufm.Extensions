// Job of the bundle is to collate all the manifests from different parts of the extension and load other manifests
// We load this bundle from umbraco-package.json

// Side-effect import: patches <umb-ufm-render> so `$contentTypeName` and
// `$contentTypeAlias` are in the UfmJS scope inside block labels.
import './helpers/ufm-render-scope.js';

export const manifests: Array<UmbExtensionManifest> = [
  {
    type: 'ufmComponent',
    alias: 'Umbraco.Community.Ufm.Extensions.ContentTypeName',
    name: 'Content Type Name Ufm Component',
    api: () => import('./components/content-type-name.component.js'),
    meta: {
      alias: 'contentTypeName'
    }
  },
  {
    type: 'ufmComponent',
    alias: 'Umbraco.Community.Ufm.Extensions.ContentTypeAlias',
    name: 'Content Type Alias Ufm Component',
    api: () => import('./components/content-type-alias.component.js'),
    meta: {
      alias: 'contentTypeAlias'
    }
  },
  {
    type: 'ufmComponent',
    alias: 'Umbraco.Community.Ufm.Extensions.Debug',
    name: 'Debug Dump Ufm Component',
    api: () => import('./components/debug-dump.component.js'),
    meta: {
      alias: 'debug'
    }
  }
];
