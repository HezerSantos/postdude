package controllers

import (
	"gin-server/helpers"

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
		helpers.ErrorHelper(
			c, 
			helpers.JsonError{
				Message: "Error Processing Body", 
				Status: 400, 
				Json: helpers.JsonResponseType{
					Msg: "Invalid Server", 
					Code: "INVALID_SERVER",
			}})
		return
	}

	c.JSON(200, gin.H{"done": "done"})
}