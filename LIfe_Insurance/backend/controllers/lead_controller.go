package controllers

import (
	"net/http"
	"strconv"
	"life-insurance-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type LeadController struct {
	DB *gorm.DB
}

func NewLeadController(db *gorm.DB) *LeadController {
	return &LeadController{DB: db}
}

// CreateLead handles the "Apply Now" form submission
func (lc *LeadController) CreateLead(c *gin.Context) {
	var input models.Lead
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Auto-fill CustomerName if generic applied
	if input.CustomerName == "" {
		input.CustomerName = input.FirstName + " " + input.LastName
	}

	if err := lc.DB.Create(&input).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create lead"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Lead created successfully", "lead": input})
}

// GetLeads handles listing for Admin Dashboard with pagination and filtering
func (lc *LeadController) GetLeads(c *gin.Context) {
	var leads []models.Lead
	
	// Pagination
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "20"))
	offset := (page - 1) * limit

	query := lc.DB.Model(&models.Lead{})

	// Filtering
	if leadType := c.Query("type"); leadType != "" {
		query = query.Where("type = ?", leadType)
	}
	if search := c.Query("search"); search != "" {
		searchPattern := "%" + search + "%"
		query = query.Where("customer_name LIKE ? OR mobile LIKE ? OR email LIKE ?", searchPattern, searchPattern, searchPattern)
	}

	// Count total for pagination meta
	var total int64
	query.Count(&total)

	// Fetch data
	if err := query.Order("created_at desc").Offset(offset).Limit(limit).Find(&leads).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch leads"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  leads,
		"meta": gin.H{
			"current_page": page,
			"per_page":     limit,
			"total":        total,
			"total_pages":  (total + int64(limit) - 1) / int64(limit),
		},
	})
}

// GetStats returns summary counts for the dashboard
func (lc *LeadController) GetStats(c *gin.Context) {
	type Stat struct {
		Type  string `json:"type"`
		Count int64  `json:"count"`
	}

	var stats []Stat
	if err := lc.DB.Model(&models.Lead{}).Select("type, count(*) as count").Group("type").Scan(&stats).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch stats"})
		return
	}

	// Flatten to map for frontend convenience { "child-education": 10, ... }
	response := make(map[string]int64)
	for _, s := range stats {
		response[s.Type] = s.Count
	}

	c.JSON(http.StatusOK, response)
}
