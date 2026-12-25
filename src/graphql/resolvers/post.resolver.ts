import { prisma } from "../../lib/prisma/prisma.js";
import { logger } from "../../utils/logger/index.js";

/*
  User posts query shape:
  query {
    getUserPost {
      id
      description
      type
      user {
        id
        username
        firstname
        lastname
      }
      media {
        id
        url
        type
      }
      likes {
        id
      }
      reposts {
        id
      }
      comments {
        id
        content
      }
      analytics {
        likeCount
        commentCount
        respostCount
        shareCount
        bookmarkCount
        viewCount
      }
    }
  }
*/
export const PostResolvers = {
    Query: {
        getUserPost: async (_: any, args: any, context: any) => {
            const userId = context.id ?? context?.userId ?? context?.user ?? context?.username;

            if (!userId) {
                throw new Error("Unauthorized");
            }

            const UserPosts = await prisma.post.findMany({
                where: {
                    OR: [
                        {user: {
                            username: userId
                        }},
                        {
                            userId: userId
                        }
                    ]
                },
                include: {
                    media: true,
                    user: true,
                    likes: true,
                    reposts: true,
                    comments: true,
                    shares: true,
                    bookmarks: true,
                    views: true,
                    Analytics: true
                }
            })

            return UserPosts;
        }
    },
    Post: {
        analytics: (parent: any) => parent.analytics ?? parent.Analytics
    }
}