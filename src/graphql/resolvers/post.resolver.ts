import { prisma } from "../../lib/prisma/prisma.js";
import { logger } from "../../utils/logger/index.js";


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