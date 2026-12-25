import { prisma } from "../../lib/prisma/prisma.js";

/*
  API endpoint:
  POST /api/v1/graphql
  Cookie: plt_tk=<authenticated-token>

  Get comments for a post:
  query GetPostComments($postId: ID!) {
    getPostComments(postId: $postId) {
      id
      content
      createdAt
      user {
        id
        username
        firstname
        lastname
      }
    }
  }

  Variables:
  {
    "postId": "POST_ID"
  }

  Add a comment:
  mutation AddComment($postId: ID!, $content: String!) {
    addComment(postId: $postId, content: $content) {
      id
      content
      createdAt
      user {
        id
        username
      }
    }
  }

  Variables:
  {
    "postId": "POST_ID",
    "content": "Comment text"
  }

  Delete a comment:
  mutation DeleteComment($commentId: ID!) {
    deleteComment(commentId: $commentId)
  }

  Variables:
  {
    "commentId": "COMMENT_ID"
  }
*/
export const commentResolvers = {
    Query: {
        getPostComments: async (_: any, { postId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            return prisma.comment.findMany({
                where: { postId },
                include: {
                    user: true,
                    post: true
                },
                orderBy: {
                    createdAt: "desc"
                }
            });
        }
    },

    Mutation: {
        addComment: async (_: any, { postId, content }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            if (!content?.trim()) {
                throw new Error("Comment content is required");
            }

            const post = await prisma.post.findUnique({
                where: { id: postId }
            });

            if (!post) {
                throw new Error("Post not found");
            }

            const comment = await prisma.comment.create({
                data: {
                    userId: context.id,
                    postId,
                    content: content.trim()
                },
                include: {
                    user: true,
                    post: true
                }
            });

            await prisma.analytics.upsert({
                where: { postId },
                create: {
                    postId,
                    commentCount: 1
                },
                update: {
                    commentCount: { increment: 1 }
                }
            });

            return comment;
        },

        deleteComment: async (_: any, { commentId }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const comment = await prisma.comment.findUnique({
                where: { id: commentId }
            });

            if (!comment) {
                throw new Error("Comment not found");
            }

            if (comment.userId !== context.id) {
                throw new Error("Forbidden");
            }

            await prisma.comment.delete({
                where: { id: commentId }
            });

            await prisma.analytics.updateMany({
                where: { postId: comment.postId },
                data: {
                    commentCount: { decrement: 1 }
                }
            });

            return true;
        }
    },

    Comment: {
        user: (parent: any) => parent.userId
            ? prisma.user.findUnique({ where: { id: parent.userId } })
            : null,
        post: (parent: any) => prisma.post.findUnique({
            where: { id: parent.postId }
        })
    }
};
