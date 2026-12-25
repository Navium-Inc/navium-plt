import { prisma } from "../../lib/prisma/prisma.js";

/*
  API endpoint:
  POST /api/v1/graphql
  Cookie: plt_tk=<authenticated-token>

  Get the authenticated user's bookmarks:
  query {
    getMyBookmarks {
      id
      post {
        id
        description
        type
        media {
          id
          url
          type
        }
        user {
          id
          username
        }
      }
    }
  }

  Bookmark a post:
  mutation BookmarkPost($postId: ID!) {
    bookmarkPost(postId: $postId)
  }

  Variables:
  {
    "postId": "POST_ID"
  }

  Remove a bookmark:
  mutation UnbookmarkPost($postId: ID!) {
    unbookmarkPost(postId: $postId)
  }

  Variables:
  {
    "postId": "POST_ID"
  }

  Response:
  {
    "result": {
      "data": {
        "bookmarkPost": true
      }
    }
  }
*/
export const bookmarkResolvers = {
    Query: {
        getMyBookmarks: async (_: any, _args: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            return prisma.bookmark.findMany({
                where: {
                    userId: context.id,
                    postId: { not: null }
                },
                include: {
                    post: {
                        include: {
                            media: true,
                            user: true
                        }
                    }
                }
            });
        }
    },

    Mutation: {
        bookmarkPost: async (_: any, { postId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const post = await prisma.post.findUnique({
                where: { id: postId }
            });

            if (!post) {
                throw new Error("Post not found");
            }

            const existingBookmark = await prisma.bookmark.findFirst({
                where: {
                    userId: context.id,
                    postId
                }
            });

            if (existingBookmark) {
                return true;
            }

            await prisma.bookmark.create({
                data: {
                    userId: context.id,
                    postId
                }
            });

            await prisma.analytics.upsert({
                where: { postId },
                create: {
                    postId,
                    bookmarkCount: 1
                },
                update: {
                    bookmarkCount: { increment: 1 }
                }
            });

            return true;
        },

        unbookmarkPost: async (_: any, { postId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const deleted = await prisma.bookmark.deleteMany({
                where: {
                    userId: context.id,
                    postId
                }
            });

            if (deleted.count > 0) {
                await prisma.analytics.updateMany({
                    where: { postId },
                    data: {
                        bookmarkCount: { decrement: 1 }
                    }
                });
            }

            return true;
        }
    },

    Bookmark: {
        user: (parent: any) => parent.userId
            ? prisma.user.findUnique({ where: { id: parent.userId } })
            : null,
        post: (parent: any) => parent.postId
            ? prisma.post.findUnique({ where: { id: parent.postId } })
            : null
    }
};