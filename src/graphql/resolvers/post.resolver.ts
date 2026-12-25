import { prisma } from "../../lib/prisma/prisma.js";
import { logger } from "../../utils/logger/index.js";

/*
  API endpoint: POST /api/v1/graphql
  Authentication: send the plt_tk cookie (e.g. -b cookies.txt).

  Create a text post:
  mutation CreatePost($description: String!, $type: PostType!) {
    createPost(description: $description, type: $type) {
      id
      description
      type
      user {
        id
        username
      }
    }
  }

  Variables:
  {
    "description": "Hello from Navium",
    "type": "TEXT"
  }

  Create a post with media:
  mutation CreatePost($description: String!, $type: PostType!, $media: [CreatePostMediaInput!]) {
    createPost(description: $description, type: $type, media: $media) {
      id
      description
      type
      media {
        id
        url
        type
      }
    }
  }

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
    Mutation: {
        createPost: async (_: any, { description, type, media = [] }: any, context: any) => {
            if (!context?.id) {
                throw new Error("Unauthorized");
            }

            const post = await prisma.post.create({
                data: {
                    description,
                    type,
                    userId: context.id,
                    ...(media.length > 0
                        ? { media: { create: media } }
                        : {})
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
            });

            return post;
        }
    },
    Post: {
        analytics: (parent: any) => parent.analytics ?? parent.Analytics
    }
}