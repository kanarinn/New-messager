export interface User {
  id: string
  username: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface FriendRequest {
  id: number
  user: User
  createdAt: string
}

export interface FriendsResponse {
  friends: User[]
  incoming: FriendRequest[]
  outgoing: FriendRequest[]
}
