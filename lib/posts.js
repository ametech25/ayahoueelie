// Les brouillons ne sont visibles que dans l'aperçu (NEXT_PUBLIC_SHOW_DRAFTS=1)
export const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

export function visiblePosts(posts = []) {
  return posts.filter((p) => SHOW_DRAFTS || !p.draft);
}
