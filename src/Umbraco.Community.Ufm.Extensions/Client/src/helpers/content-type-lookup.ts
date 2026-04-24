import type { UmbControllerHost } from '@umbraco-cms/backoffice/controller-api';
import { UmbDocumentTypeDetailRepository } from '@umbraco-cms/backoffice/document-type';

export interface ContentTypeInfo {
  name: string;
  alias: string;
}

// Module-level cache: element type key -> {name, alias}.
// Shared across every instance of both Ufm components.
const cache = new Map<string, ContentTypeInfo>();
const inflight = new Map<string, Promise<ContentTypeInfo>>();

const EMPTY: ContentTypeInfo = { name: '', alias: '' };

export async function getContentTypeInfo(
  host: UmbControllerHost,
  key: string | undefined | null
): Promise<ContentTypeInfo> {
  if (!key) return EMPTY;

  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  let pending = inflight.get(key);
  if (!pending) {
    pending = (async () => {
      try {
        const repo = new UmbDocumentTypeDetailRepository(host);
        const { data } = await repo.requestByUnique(key);
        const info: ContentTypeInfo = {
          name: data?.name ?? '',
          alias: data?.alias ?? ''
        };
        cache.set(key, info);
        return info;
      } finally {
        // Always clear inflight so a failed request doesn't poison the cache
        // — a subsequent call for the same key can retry.
        inflight.delete(key);
      }
    })();
    inflight.set(key, pending);
  }

  return pending;
}
