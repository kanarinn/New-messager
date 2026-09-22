package main

import (
	"log"
	"net/http"
	"os"

	"github.com/kanarinn/Communication-app/services/auth/internal/httpapi"
	"github.com/kanarinn/Communication-app/services/auth/internal/users"
)

func main() {
	srv := httpapi.New(users.NewStore())

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("auth listening on :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, srv))
}
