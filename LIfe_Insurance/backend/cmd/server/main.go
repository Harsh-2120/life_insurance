package main

import (
	// Dependencies verified: github.com/glebarez/sqlite is available
	"fmt"
	"life-insurance-backend/controllers"
	"life-insurance-backend/models"
	"life-insurance-backend/routes"
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func main() {
	// Load .env file
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using defaults")
	}

	// 1. Ensure Database Exists (Connect to default 'postgres' first)
	host := os.Getenv("DB_HOST")
	user := os.Getenv("DB_USER")
	password := os.Getenv("DB_PASSWORD")
	port := os.Getenv("DB_PORT")
	dbname := os.Getenv("DB_NAME")
	sslmode := os.Getenv("DB_SSLMODE")

	// Initial connection to 'postgres' database to check/create target db
	rootDsn := fmt.Sprintf("host=%s user=%s password=%s dbname=postgres port=%s sslmode=%s", host, user, password, port, sslmode)
	rootDb, err := gorm.Open(postgres.Open(rootDsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to PostgreSQL system database. Please check your password in .env. Error:", err)
	}

	// Check if target database exists
	var count int
	rootDb.Raw("SELECT count(*) FROM pg_database WHERE datname = ?", dbname).Scan(&count)
	if count == 0 {
		log.Printf("Database %s not found, creating it...", dbname)
		// Use Exec with fmt.Sprintf because CREATE DATABASE can't use parameters in the same way
		if err := rootDb.Exec(fmt.Sprintf("CREATE DATABASE %s", dbname)).Error; err != nil {
			log.Fatal("Failed to create database:", err)
		}
	}

	// Now connect to the actual database
	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=%s", host, user, password, dbname, port, sslmode)
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database after creation. Error:", err)
	}

	// 2. Auto Migrate
	log.Println("Running AutoMigrate...")
	err = db.AutoMigrate(&models.User{}, &models.ContactQuery{}, &models.Lead{})
	if err != nil {
		log.Fatal("AutoMigrate failed:", err)
	}

	// 3. Initialize Controllers
	authController := controllers.NewAuthController(db)
	contactController := controllers.NewContactController(db)
	leadController := controllers.NewLeadController(db)

	// 4. Setup Router
	r := gin.Default()
	routes.SetupRoutes(r, authController, contactController, leadController)

	// 5. Start Server
	log.Println("Server starting on :8080")
	r.Run(":8080")
}
