package helpers

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

type JsonResponseType struct {
	Msg string
	Code string
}

type JsonError struct{
	Message string
	Status int
	Json JsonResponseType
}
func ErrorHelper (c *gin.Context, j JsonError) {
	fmt.Printf("\t%s\n", j.Message)
	c.JSON(j.Status, gin.H{
		"msg": j.Json.Msg,
		"code": j.Json.Code,
	})
}