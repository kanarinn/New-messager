package users

import (
	"errors"
	"strconv"
	"sync"
	"time"
)

type User struct {
	ID        string    `json:"id"`
	Username  string    `json:"username"`
	CreatedAt time.Time `json:"createdAt"`
}

var ErrUsernameTaken = errors.New("username already taken")

type record struct {
	user     User
	password string
}

// Store keeps users in memory for now. Everything is lost on restart.
type Store struct {
	mu     sync.Mutex
	nextID int
	byName map[string]record
}

func NewStore() *Store { return &Store{byName: map[string]record{}} }

func (s *Store) Create(username, password string) (User, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.byName[username]; ok {
		return User{}, ErrUsernameTaken
	}
	s.nextID++
	u := User{ID: strconv.Itoa(s.nextID), Username: username, CreatedAt: time.Now()}
	s.byName[username] = record{user: u, password: password}
	return u, nil
}
