package controllers

import (
	"github.com/gin-gonic/gin"
)


type ClientReuest struct{
	Method string `json:"method" binding:"required"`
	Headers []struct{Key string; Value string} `json:"headers"`
	Params []struct{Key string; Value string} `json:"params"`
	Body []struct{Key string; Value string} `json:"body"`
}


func SendRequest(c *gin.Context) {
	var cr ClientReuest

	err := c.BindJSON(&cr)
	if err != nil {
		
	}
}