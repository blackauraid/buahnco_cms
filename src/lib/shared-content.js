// Server-only access to the P1 shared repository. CMS UI components do not use it yet.
import "server-only";
import { LocalStorageProvider } from "buahnco-shared/storage/local";
import { ContentRepository } from "buahnco-shared/repositories/content";
import { readStorageConfig } from "buahnco-shared/config";

export function createSharedContentRepository(env = process.env) {
  const config = readStorageConfig(env);
  return new ContentRepository({
    provider: new LocalStorageProvider({ root: config.root }),
    env,
  });
}
