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
`;