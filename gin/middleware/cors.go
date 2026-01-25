package middleware

import (
	"github.com/rs/cors"
	"github.com/gin-gonic/gin"
	"net/http"
)

var allowedHeaders = []string{    
	"Content-Type", 
    "Authorization", 
    "Cookie", 
    "csrfToken",
	"Server-Id",
}

var CorsHandler = cors.New(cors.Options{
	AllowedOrigins: []string{"http://localhost:5173"},
	AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "PATCH"},
	AllowedHeaders: allowedHeaders,
	AllowCredentials: true,
})


func CorsMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		CorsHandler.Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			c.Next()
		})).ServeHTTP(c.Writer, c.Request)
	}
}