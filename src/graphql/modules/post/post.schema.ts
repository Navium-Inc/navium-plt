
export const PostTypeDefs = `
    enum PostType {
        TEXT
        IMAGE
        VIDEO 
        MIXED
    }    
    
    enum MediaType {
        IMAGE
        VIDEO
    }

    type Media {
        id: ID!
        url: String!
        type: MediaType!

        postId: String!
        post: Post!
    }

    type Post {
        id: ID!
        description: String!
        type: PostType!

        user:  User
        media: [Media!]!

        likes: [Like!]!
        reposts: [Repost!]!
        comments: [Comment!]!
        shares: [Share!]!
        bookmarks: [Bookmark!]!
        views: [View!]!

        analytics: Analytics
    }    

    extend type Query {
        getUserPost: [Post!]!
    }
`