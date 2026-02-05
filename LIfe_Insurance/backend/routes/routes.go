package routes

import (
	"life-insurance-backend/controllers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine, auth *controllers.AuthController, contact *controllers.ContactController, lead *controllers.LeadController) {
	// CORS Setup - Allow Frontend
	config := cors.DefaultConfig()
	config.AllowAllOrigins = true // For "Rapid" dev. In prod, lock this down.
	config.AllowHeaders = []string{"Origin", "Content-Length", "Content-Type", "Authorization"}
	r.Use(cors.New(config))

	api := r.Group("/api")
	{
		// Auth
		api.POST("/auth/login", auth.Login)
		api.POST("/auth/register", auth.Register)

		// Contact
		api.POST("/contact", contact.Submit)

		// Leads
		api.POST("/leads", lead.CreateLead)
		api.GET("/leads", lead.GetLeads)
		api.GET("/leads/stats", lead.GetStats)
	}
}
