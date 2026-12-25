# GraphQL Mutation API

Send mutation requests to:

```text
POST http://localhost:3001/api/v1/graphql
Content-Type: application/json
Cookie: plt_tk=<authenticated-token>
```

## Bookmark a post

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation BookmarkPost($postId: ID!) { bookmarkPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Remove a bookmark

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation UnbookmarkPost($postId: ID!) { unbookmarkPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Repost a post

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation RepostPost($postId: ID!) { repostPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Remove a repost

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation UnrepostPost($postId: ID!) { unrepostPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Add a comment

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation AddComment($postId: ID!, $content: String!) { addComment(postId: $postId, content: $content) { id content createdAt user { id username } } }",
    "variables": { "postId": "POST_ID", "content": "Comment text" }
  }'
```

## Delete a comment

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation DeleteComment($commentId: ID!) { deleteComment(commentId: $commentId) }",
    "variables": { "commentId": "COMMENT_ID" }
  }'
```

## Follow a user

```bash
curl -b cookies.txt -X POST http://localhost:3001/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation FollowUser($userId: ID!) { followUser(userId: $userId) }",
    "variables": { "userId": "USER_ID" }
  }'
```

