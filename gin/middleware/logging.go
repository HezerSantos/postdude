package middleware

import (
	"fmt"
	"net/http"
	"github.com/gin-gonic/gin"
	"time"
)
const (
    Red    = "\033[31m"
    Green  = "\033[32m"
    Yellow = "\033[33m"
    Blue   = "\033[34m"
    Magenta = "\033[35m"
    Reset  = "\033[0m"
)

type ResponseRecorder struct {
	gin.ResponseWriter
	statusCode int
}

func (rr *ResponseRecorder) WriteHeader(code int) {
	rr.statusCode = code
	rr.ResponseWriter.WriteHeader(code)

}

func LogginMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		scheme := "http"
		r := c.Request
		w := c.Writer
		if r.TLS != nil {
			scheme = "https"
		}


		fmt.Printf(Yellow + "Request @ %s:\n", time.Now().Format("02 Jan 2006 03:04PM") + Reset)
		fmt.Printf("	Request Url: %s://%s%s\n", scheme, r.Host, r.URL.String())
		fmt.Printf("	From: %s\n", r.Header.Get("Origin"))
		fmt.Printf("	%s %s\n", r.Method, r.RequestURI)

		start := time.Now()
		responseRecorder := &ResponseRecorder{ResponseWriter: w, statusCode: http.StatusOK};
		c.Writer = responseRecorder;
		c.Next()


		duration := time.Since(start)
		fmt.Printf(Green+ "	Status: %d %dms" + Reset, responseRecorder.statusCode, duration.Milliseconds())
		fmt.Println()
	}
}