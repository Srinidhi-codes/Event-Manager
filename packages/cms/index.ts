// packages/cms/index.ts
// Stubbed Basehub CMS integration – safe to use without installing `basehub`

export const basehub = {
  query: async (_q?: any) => ({}),
};

export function fragmentOn(_: string, __: any) {
  return {};
}

// Types
export type PostMeta = any;
export type Post = any;
export type LegalPostMeta = any;
export type LegalPost = any;

/* -------------------------------------------------------------------------------------------------
 * Blog (stubbed)
 * -----------------------------------------------------------------------------------------------*/

export const blog = {
  postsQuery: {},
  latestPostQuery: {},
  postQuery: (_slug: string) => ({}),

  getPosts: async (): Promise<PostMeta[]> => {
    return [];
  },

  getLatestPost: async (): Promise<Post | null> => {
    return null;
  },

  getPost: async (_slug: string): Promise<Post | null> => {
    return null;
  },
};

/* -------------------------------------------------------------------------------------------------
 * Legal (stubbed)
 * -----------------------------------------------------------------------------------------------*/

export const legal = {
  postsQuery: {},
  latestPostQuery: {},
  postQuery: (_slug: string) => ({}),

  getPosts: async (): Promise<LegalPost[]> => {
    return [];
  },

  getLatestPost: async (): Promise<LegalPost | null> => {
    return null;
  },

  getPost: async (_slug: string): Promise<LegalPost | null> => {
    return null;
  },
};
