import { prisma } from "../../lib/prisma/prisma.js";

/*
  API endpoint:
  POST /api/v1/graphql
  Cookie: plt_tk=<authenticated-token>

  Repost a post:
  mutation RepostPost($postId: ID!) {
    repostPost(postId: $postId)
  }

  Variables:
  {
    "postId": "POST_ID"
  }

  Remove a repost:
  mutation UnrepostPost($postId: ID!) {
    unrepostPost(postId: $postId)
  }

  Variables:
  {
    "postId": "POST_ID"
  }

  Response:
  {
    "result": {
      "data": {
        "repostPost": true
      }
    }
  }
*/
export const repostResolvers = {
    Mutation: {
        repostPost: async (_: any, { postId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const post = await prisma.post.findUnique({
                where: { id: postId }
            });

            if (!post) {
                throw new Error("Post not found");
            }

            const existingRepost = await prisma.repost.findUnique({
                where: {
                    userId_postId: {
                        userId: context.id,
                        postId
                    }
                }
            });

            if (existingRepost) {
                return true;
            }

            await prisma.repost.create({
                data: {
                    userId: context.id,
                    postId
                }
            });

            await prisma.analytics.upsert({
                where: { postId },
                create: {
                    postId,
                    respostCount: 1
                },
                update: {
                    respostCount: { increment: 1 }
                }
            });

            return true;
        },

        unrepostPost: async (_: any, { postId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const deleted = await prisma.repost.deleteMany({
                where: {
                    userId: context.id,
                    postId
                }
            });

            if (deleted.count > 0) {
                await prisma.analytics.updateMany({
                    where: { postId },
                    data: {
                        respostCount: { decrement: 1 }
                    }
                });
            }

            return true;
        }
    },

    Repost: {
        user: (parent: any) => prisma.user.findUnique({
            where: { id: parent.userId }
        }),
        post: (parent: any) => prisma.post.findUnique({
            where: { id: parent.postId }
        })
    }
};