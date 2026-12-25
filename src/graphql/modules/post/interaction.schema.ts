export const InteractionTypeDefs = /* GraphQL */ `
  type Like {
    id: ID!
    user: User!
    post: Post!
    createdAt: String!
  }

  type Repost {
    id: ID!
    user: User!
    post: Post!
    createdAt: String!
  }

  type Comment {
    id: ID!
    user: User!
    post: Post!
    content: String!
    createdAt: String!
  }

  type Share {
    id: ID!
    sender: User!
    receiver: User!
    post: Post!
    createdAt: String!
  }

  type Bookmark {
    id: ID!
    user: User!
    post: Post
  }

  type View {
    id: ID!
    user: User
    post: Post!
    createdAt: String!
  }

  type Analytics {
    id: ID!
    post: Post!
    likeCount: Int!
    commentCount: Int!
    respostCount: Int!
    shareCount: Int!
    bookmarkCount: Int!
    viewCount: Int!
  }

  extend type Mutation {
    bookmarkPost(postId: ID!): Boolean!
    unbookmarkPost(postId: ID!): Boolean!
    repostPost(postId: ID!): Boolean!
    unrepostPost(postId: ID!): Boolean!
    addComment(postId: ID!, content: String!): Comment!
    deleteComment(commentId: ID!): Boolean!
  }

  extend type Query {
    getPostComments(postId: ID!): [Comment!]!
    getMyBookmarks: [Bookmark!]!
    getMyReposts: [Repost!]!
  }
`;