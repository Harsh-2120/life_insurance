package controllers

import (
	"net/http"
	"life-insurance-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type ContactController struct {
	DB *gorm.DB
}

func NewContactController(db *gorm.DB) *ContactController {
	return &ContactController{DB: db}
}

func (cc *ContactController) Submit(c *gin.Context) {
	var input models.ContactQuery
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := cc.DB.Create(&input).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to submit query"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Query submitted successfully", "id": input.ID})
}
