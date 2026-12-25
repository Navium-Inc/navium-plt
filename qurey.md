# GraphQL API

Send mutation requests to:

```text
POST https://api.aurenith.space/api/v1/graphql
Content-Type: application/json
Cookie: plt_tk=<authenticated-token>
```

## Create a text post

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation CreatePost($description: String!, $type: PostType!) { createPost(description: $description, type: $type) { id description type user { id username } } }",
    "variables": {
      "description": "Hello from Navium",
      "type": "TEXT"
    }
  }'
```

## Create a post with media

`type` can be `IMAGE`, `VIDEO`, or `MIXED` when supplying media.

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation CreatePost($description: String!, $type: PostType!, $media: [CreatePostMediaInput!]) { createPost(description: $description, type: $type, media: $media) { id description type media { id url type } } }",
    "variables": {
      "description": "A post with an image",
      "type": "IMAGE",
      "media": [
        { "url": "https://example.com/image.jpg", "type": "IMAGE" }
      ]
    }
  }'
```

## Get your bookmarks

Returns bookmarks for the authenticated user.

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getMyBookmarks { id post { id description type media { id url type } user { id username } } } }"
  }'
```

## Get your reposts

Returns reposts created by the authenticated user.

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getMyReposts { id createdAt post { id description type media { id url type } user { id username } } } }"
  }'
```

## Bookmark a post

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation BookmarkPost($postId: ID!) { bookmarkPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Remove a bookmark

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation UnbookmarkPost($postId: ID!) { unbookmarkPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Repost a post

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation RepostPost($postId: ID!) { repostPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Remove a repost

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation UnrepostPost($postId: ID!) { unrepostPost(postId: $postId) }",
    "variables": { "postId": "POST_ID" }
  }'
```

## Add a comment

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation AddComment($postId: ID!, $content: String!) { addComment(postId: $postId, content: $content) { id content createdAt user { id username } } }",
    "variables": { "postId": "POST_ID", "content": "Comment text" }
  }'
```

## Delete a comment

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation DeleteComment($commentId: ID!) { deleteComment(commentId: $commentId) }",
    "variables": { "commentId": "COMMENT_ID" }
  }'
```

## Follow a user

```bash
curl -b cookies.txt -X POST https://api.aurenith.space/api/v1/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation FollowUser($userId: ID!) { followUser(userId: $userId) }",
    "variables": { "userId": "USER_ID" }
  }'
```

