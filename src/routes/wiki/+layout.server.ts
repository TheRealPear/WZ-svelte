import { getAllWikiPages } from '#lib/wiki';

export function load() {
  return {
    pages: getAllWikiPages()
  };
}