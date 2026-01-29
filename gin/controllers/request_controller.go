package controllers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"gin-server/helpers"
	"io"
	"net/http"
	"strings"
	"sync"
	"github.com/gin-gonic/gin"
)

//Client request struct
type ClientReuest struct{
	Method string `json:"method" binding:"required"`
	Url string `json:"url" binding:"required"`
	Headers []struct{Key string; Value string} `json:"headers"`
	Params []struct{Key string; Value string} `json:"params"`
	Body []struct{Key string; Value string} `json:"body"`
	Count int `json:"count"`
}


func SendRequest(c *gin.Context) {
	var cr ClientReuest

	//Parse the JSON body into struct
	err := c.BindJSON(&cr)
	if err != nil {
		helpers.ErrorHelper(
			c, 
			helpers.JsonError{
				Message: "Error Processing Body", 
				Status: 400, 
				Json: helpers.JsonResponseType{
					Msg: "Invalid Request", 
					Code: "INVALID_REQUEST",
			}})
		return
	}


	//Create an empty io.Reader
	var requestBody io.Reader

	//Convert the body to json if body is not empty
	if len(cr.Body) != 0 {
		var requestBodyMap = map[string]interface{}{}

		for _, bodyItem := range cr.Body {
			requestBodyMap[bodyItem.Key] = bodyItem.Value
		}

		jsonBodyData, err := json.Marshal(requestBodyMap)
		if err != nil {
			helpers.ErrorHelper(
				c, 
				helpers.JsonError{
					Message: "Error Processing Request 1",
					Status: 500,
					Json: helpers.JsonResponseType{
						Msg: "Invalid Server",
						Code: "INVALID_SERVER",
					},
			})
			return
		}
		requestBodyJSON := bytes.NewReader(jsonBodyData)
		requestBody = requestBodyJSON
	}

	//Add the query parameters from CR to blank request
	if len(cr.Params) >= 1 {
		cr.Url += "?"

		for i, param := range cr.Params {
			cr.Url += fmt.Sprintf("%s=%s", param.Key, param.Value)
			if i != (len(cr.Params) - 1) {
				cr.Url += "&"
			}
		}
	}

	var respStatusCode int
	var contentType string
	var body []byte
	responseHeaders := map[string]interface{}{}
	var mu sync.Mutex
	done := make(chan struct{})

	var bodyBytes []byte
	if requestBody != nil {
		bodyBytes, _ = io.ReadAll(requestBody)
	}

	
	for i := 0; i < cr.Count; i++ {
		go func(i int){
			
			var reqBody io.Reader
			if bodyBytes != nil {
				reqBody = bytes.NewReader(bodyBytes) // fresh reader per goroutine
			}
			//Create a blank request
			req, err := http.NewRequest(
				cr.Method, 
				cr.Url, 
				reqBody,
			)
			
			if err != nil {
				fmt.Println(err.Error())
				helpers.ErrorHelper(
					c, 
					helpers.JsonError{
						Message: "Error Processing Request 2",
						Status: 500,
						Json: helpers.JsonResponseType{
							Msg: "Invalid Server",
							Code: "INVALID_SERVER",
						},
				})
				return
			}

			//Set content type to json if body is not nil
			if requestBody != nil {
				req.Header.Set("Content-Type", "application/json; charset=utf-8")
			}
			//Add the headers from CR to blank request
			for _, header := range cr.Headers {
				req.Header.Set(header.Key, header.Value)
			}
			

			//Create a blank http client
			client := &http.Client{}
			resp, err := client.Do(req)

			if err != nil {
				fmt.Println(err.Error())
				helpers.ErrorHelper(
					c, 
					helpers.JsonError{
						Message: "Error Processing Request 3",
						Status: 500,
						Json: helpers.JsonResponseType{
							Msg: "Invalid Server",
							Code: "INVALID_SERVER",
						},
				})
				return
			}
			defer resp.Body.Close()

			if i == (cr.Count - 1) {
				//Read the body stream
				body, _ = io.ReadAll(resp.Body)

				//Get content type
				contentType = resp.Header.Get("Content-Type")

				//Set response headers to a map
				

				mu.Lock()
				for name, values := range resp.Header {
					if len(values) == 1 {
						responseHeaders[name] = values[0]
					} else {
						responseHeaders[name] = values
					}
				}
				mu.Unlock()
				respStatusCode = resp.StatusCode
			}
			done <- struct{}{}
		}(i)
	}

	for i := 0; i < cr.Count; i++ {
		<-done
	}

	//If content type is JSON, parse the JSON
	if strings.HasPrefix(contentType, "application/json") {
		var data interface{}
		
		if err := json.Unmarshal(body, &data); err != nil {
			helpers.ErrorHelper(c, helpers.JsonError{
				Message: "Error parsing response",
				Status:  500,
				Json: helpers.JsonResponseType{
					Msg:  "Invalid Server Response",
					Code: "INVALID_SERVER",
				},
			})
			return
		}

		c.JSON(200, gin.H{
			"statusCode": respStatusCode,
			"headers": responseHeaders,
			"requestBody": data,

		})
		return
	}

	c.JSON(200, gin.H{
		"statusCode": respStatusCode,
		"headers": responseHeaders,
		"requestBody": string(body),

	})
}