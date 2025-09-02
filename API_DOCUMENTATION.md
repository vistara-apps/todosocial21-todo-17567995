# Social Todo App API Documentation

This document provides comprehensive documentation for the Social Todo App API endpoints, request/response formats, and authentication requirements.

## Base URL

All API endpoints are relative to the base URL of the application.

## Authentication

Authentication is handled through wallet connections. The user's wallet address is used to identify them in the system.

## API Endpoints

### Todos API

#### Get Todos

Retrieves todos based on query parameters.

- **URL**: `/api/todos`
- **Method**: `GET`
- **Query Parameters**:
  - `address` (optional): Filter todos by creator address. If provided, returns all todos created by this address plus public todos from other users.
- **Response**:
  - Status Code: 200 OK
  - Body: Array of Todo objects
  ```json
  [
    {
      "id": "1234567890",
      "text": "Learn about Base blockchain",
      "completed": false,
      "createdBy": "0x1234567890123456789012345678901234567890",
      "createdAt": "2024-01-15T00:00:00.000Z",
      "likes": 12,
      "likedBy": ["0x2345678901234567890123456789012345678901"],
      "category": "learning",
      "priority": "high",
      "isPublic": true
    }
  ]
  ```

#### Create Todo

Creates a new todo item.

- **URL**: `/api/todos`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "text": "Learn about Base blockchain",
    "category": "learning",
    "priority": "high",
    "isPublic": true,
    "createdBy": "0x1234567890123456789012345678901234567890"
  }
  ```
- **Response**:
  - Status Code: 201 Created
  - Body: The created Todo object
  ```json
  {
    "id": "1234567890",
    "text": "Learn about Base blockchain",
    "completed": false,
    "createdBy": "0x1234567890123456789012345678901234567890",
    "createdAt": "2024-01-15T00:00:00.000Z",
    "likes": 0,
    "likedBy": [],
    "category": "learning",
    "priority": "high",
    "isPublic": true
  }
  ```

#### Update Todo

Updates an existing todo item.

- **URL**: `/api/todos`
- **Method**: `PUT`
- **Query Parameters**:
  - `id`: The ID of the todo to update
- **Request Body**:
  ```json
  {
    "completed": true,
    "likes": 13,
    "likedBy": ["0x2345678901234567890123456789012345678901", "0x3456789012345678901234567890123456789012"]
  }
  ```
- **Response**:
  - Status Code: 200 OK
  - Body: The updated Todo object
  ```json
  {
    "id": "1234567890",
    "text": "Learn about Base blockchain",
    "completed": true,
    "createdBy": "0x1234567890123456789012345678901234567890",
    "createdAt": "2024-01-15T00:00:00.000Z",
    "likes": 13,
    "likedBy": ["0x2345678901234567890123456789012345678901", "0x3456789012345678901234567890123456789012"],
    "category": "learning",
    "priority": "high",
    "isPublic": true
  }
  ```

#### Delete Todo

Deletes a todo item.

- **URL**: `/api/todos`
- **Method**: `DELETE`
- **Query Parameters**:
  - `id`: The ID of the todo to delete
  - `address`: The address of the user making the request (for authorization)
- **Response**:
  - Status Code: 200 OK
  - Body: The deleted Todo object
  ```json
  {
    "id": "1234567890",
    "text": "Learn about Base blockchain",
    "completed": true,
    "createdBy": "0x1234567890123456789012345678901234567890",
    "createdAt": "2024-01-15T00:00:00.000Z",
    "likes": 13,
    "likedBy": ["0x2345678901234567890123456789012345678901", "0x3456789012345678901234567890123456789012"],
    "category": "learning",
    "priority": "high",
    "isPublic": true
  }
  ```

### Users API

#### Get User Profile

Retrieves a user's profile.

- **URL**: `/api/users`
- **Method**: `GET`
- **Query Parameters**:
  - `address`: The address of the user to retrieve
- **Response**:
  - Status Code: 200 OK
  - Body: User object
  ```json
  {
    "address": "0x1234567890123456789012345678901234567890",
    "name": "John Doe",
    "avatar": "https://example.com/avatar.jpg",
    "totalTodos": 10,
    "completedTodos": 5
  }
  ```

#### Update User Profile

Updates a user's profile.

- **URL**: `/api/users`
- **Method**: `PUT`
- **Query Parameters**:
  - `address`: The address of the user to update
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "avatar": "https://example.com/avatar.jpg"
  }
  ```
- **Response**:
  - Status Code: 200 OK
  - Body: Updated User object
  ```json
  {
    "address": "0x1234567890123456789012345678901234567890",
    "name": "John Doe",
    "avatar": "https://example.com/avatar.jpg",
    "totalTodos": 10,
    "completedTodos": 5
  }
  ```

#### Update User Stats

Updates a user's todo statistics.

- **URL**: `/api/users/stats`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "address": "0x1234567890123456789012345678901234567890",
    "totalTodos": 10,
    "completedTodos": 5
  }
  ```
- **Response**:
  - Status Code: 200 OK
  - Body: Updated User object
  ```json
  {
    "address": "0x1234567890123456789012345678901234567890",
    "name": "John Doe",
    "avatar": "https://example.com/avatar.jpg",
    "totalTodos": 10,
    "completedTodos": 5
  }
  ```

## Data Models

### Todo

```typescript
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdBy: `0x${string}`;
  createdAt: Date;
  likes: number;
  likedBy: `0x${string}`[];
  category: 'personal' | 'work' | 'health' | 'learning' | 'social';
  priority: 'low' | 'medium' | 'high';
  isPublic: boolean;
}
```

### User

```typescript
interface User {
  address: `0x${string}`;
  name?: string;
  avatar?: string;
  totalTodos: number;
  completedTodos: number;
}
```

## Error Handling

All API endpoints return appropriate HTTP status codes:

- `200 OK`: Request succeeded
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `403 Forbidden`: User not authorized to perform the action
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

Error responses include a JSON object with an `error` field containing a descriptive message:

```json
{
  "error": "Failed to fetch todos"
}
```

## Rate Limiting

The API currently does not implement rate limiting, but may do so in future versions.

## Versioning

The current API version is v1. Future versions will be specified in the URL path.

## Webhook Support

The API currently does not support webhooks, but may do so in future versions.

## Changelog

### v1.0.0 (Initial Release)
- Basic CRUD operations for todos
- User profile management
- Social features (likes, public/private todos)

