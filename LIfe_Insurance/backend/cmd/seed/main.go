package main

import (
	"fmt"
	"life-insurance-backend/models"
	"log"
	"math/rand"
	"os"
	"time"

	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var (
	leadTypes = []string{
		"child-education",
		"carefree-retirement", // Matches frontend slug
		"financial-security",
		"family-protection",
		"wealth-creation",
	}
	statuses   = []string{"Pending", "Reviewed", "Approved", "Rejected"}
	firstNames = []string{"Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Ayaan", "Krishna", "Ishaan", "Diya", "Saanvi", "Aditi", "Kiara", "Ananya", "Pari", "Riya", "Myra", "Aadhya", "Anvi"}
	lastNames  = []string{"Sharma", "Verma", "Gupta", "Singh", "Kumar", "Patel", "Mehta", "Shah", "Reddy", "Nair", "Iyer", "Khan", "Desai", "Joshi", "Malhotra"}
	states     = []string{"Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Gujarat", "UP", "Telangana"}
	genders    = []string{"Male", "Female"}
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using defaults")
	}

	host := os.Getenv("DB_HOST")
	user := os.Getenv("DB_USER")
	password := os.Getenv("DB_PASSWORD")
	port := os.Getenv("DB_PORT")
	dbname := os.Getenv("DB_NAME")
	sslmode := os.Getenv("DB_SSLMODE")

	// 1. Ensure Database Exists
	rootDsn := fmt.Sprintf("host=%s user=%s password=%s dbname=postgres port=%s sslmode=%s", host, user, password, port, sslmode)
	rootDb, err := gorm.Open(postgres.Open(rootDsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to system database. Please check your .env password. Error:", err)
	}

	var count int
	rootDb.Raw("SELECT count(*) FROM pg_database WHERE datname = ?", dbname).Scan(&count)
	if count == 0 {
		log.Printf("Creating database %s...", dbname)
		if err := rootDb.Exec(fmt.Sprintf("CREATE DATABASE %s", dbname)).Error; err != nil {
			log.Fatal("Database creation failed:", err)
		}
	}

	// 2. Connect to actual DB
	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=%s", host, user, password, dbname, port, sslmode)
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	fmt.Println("Running Migrations...")
	db.AutoMigrate(&models.Lead{})

	fmt.Println("Starting Seed (20,000 records)... This might take a moment.")
	start := time.Now()

	// Clear existing leads nicely
	db.Exec("DELETE FROM leads")

	const batchSize = 100
	const totalRecords = 20000

	var leads []models.Lead

	for i := 0; i < totalRecords; i++ {
		leadType := leadTypes[rand.Intn(len(leadTypes))]
		firstName := firstNames[rand.Intn(len(firstNames))]
		lastName := lastNames[rand.Intn(len(lastNames))]
		gender := genders[rand.Intn(len(genders))]
		income := randomIncome()

		// Base Lead Data
		lead := models.Lead{
			Type:          leadType,
			Status:        statuses[rand.Intn(len(statuses))],
			FirstName:     firstName,
			LastName:      lastName,
			CustomerName:  firstName + " " + lastName,
			Email:         fmt.Sprintf("%s.%s%d@example.com", firstName, lastName, i),
			Mobile:        fmt.Sprintf("9%09d", rand.Intn(1000000000)),
			Gender:        gender,
			Dob:           randomDate(1975, 1995), // Parent/User approx age 30-50
			AnnualIncome:  income,
			State:         states[rand.Intn(len(states))],
			IsNri:         randomYesNo(),
			IsStaff:       "No",
			AcceptedTerms: true,
			CreatedAt:     time.Now().Add(-time.Duration(rand.Intn(10000)) * time.Hour),
		}

		// --- CATEGORY SPECIFIC "RICH" DATA GENERATION ---
		// Even if the frontend form doesn't capture these yet, the Admin Panel expects them
		// to avoid "N/A" and look realistic for the demo.

		switch leadType {
		case "child-education":
			lead.PolicyName = []string{"Smart Champ Insurance", "Child Future Plan", "Education Shield"}[rand.Intn(3)]
			lead.RelationWithChild = randomRelation()
			lead.ChildFirstName = "Baby" + firstName
			lead.ChildLastName = lastName
			lead.ChildDob = randomDate(2015, 2023)
			lead.ChildGender = randomGender()
			lead.TargetCollegeYear = 2035 + rand.Intn(10)                   // e.g., 2035-2045
			lead.CurrentSavings = fmt.Sprintf("%d,00,000", rand.Intn(15)+1) // 1-15 Lakhs

		case "carefree-retirement":
			lead.PolicyName = []string{"Annuity Plus Pension", "Golden Years Wealth", "Retire Rich"}[rand.Intn(3)]
			currentAge := 2024 - (1975 + rand.Intn(20)) // roughly 30-50
			lead.CurrentAge = currentAge
			lead.RetirementAge = 60
			lead.DesiredPension = fmt.Sprintf("%d,000", (rand.Intn(10)+5)*10) // 50,000 - 1,50,000

		case "financial-security":
			lead.PolicyName = []string{"Loan Guard Plus", "Asset Protector", "Family Income Pro"}[rand.Intn(3)]
			lead.TotalLoans = fmt.Sprintf("%d,00,000", rand.Intn(80)+10) // 10-90 Lakhs
			lead.MonthlyEmi = fmt.Sprintf("%d,000", rand.Intn(50)+10)    // 10-60k
			lead.ExistingInsurance = fmt.Sprintf("%d,00,000", rand.Intn(50)+5)

		case "family-protection":
			lead.PolicyName = []string{"Term Shield 100", "Life Secure 360", "Pure Protection"}[rand.Intn(3)]
			lead.DeathBenefitCover = fmt.Sprintf("%d Crore", rand.Intn(5)+1) // 1-5 Crore
			lead.SmokerStatus = randomYesNo()
			if lead.SmokerStatus == "Yes" {
				lead.LifestyleDetails = "Occasional Smoker"
			} else {
				lead.LifestyleDetails = "Healthy Lifestyle, Yoga Practitioner"
			}

		case "wealth-creation":
			lead.PolicyName = []string{"Market Link Growth", "Wealth Booster", "Global Opportunity"}[rand.Intn(3)]
			lead.MonthlyInvestment = fmt.Sprintf("%d,000", rand.Intn(45)+5) // 5k - 50k
			lead.RiskAppetite = randomRisk()
		}

		leads = append(leads, lead)

		// Batch Insert
		if len(leads) >= batchSize {
			if err := db.Create(&leads).Error; err != nil {
				log.Printf("Error inserting batch: %v", err)
			}
			if (i+1)%5000 == 0 {
				fmt.Printf("Inserted %d records...\n", i+1)
			}
			leads = nil // Reset slice
		}
	}

	// Insert remaining
	if len(leads) > 0 {
		if err := db.Create(&leads).Error; err != nil {
			log.Printf("Error inserting remaining batch: %v", err)
		}
	}

	elapsed := time.Since(start)
	fmt.Printf("Seeding completed in %s\n", elapsed)
}

// Helpers

func randomDate(minYear, maxYear int) string {
	year := minYear + rand.Intn(maxYear-minYear+1)
	month := 1 + rand.Intn(12)
	day := 1 + rand.Intn(28)
	return fmt.Sprintf("%04d-%02d-%02d", year, month, day)
}

func randomIncome() string {
	options := []string{"< 2.5 Lacs", "2.5 Lacs - 5 Lacs", "5 Lacs - 7 Lacs", "7 Lacs - 10 Lacs", "> 10 Lacs"}
	return options[rand.Intn(len(options))]
}

func randomYesNo() string {
	if rand.Intn(10) > 8 { // 20% chance of 'Yes' for things like smoker/NRI
		return "Yes"
	}
	return "No"
}

func randomRelation() string {
	if rand.Intn(2) == 0 {
		return "Father"
	}
	return "Mother"
}

func randomGender() string {
	if rand.Intn(2) == 0 {
		return "Male"
	}
	return "Female"
}

func randomRisk() string {
	opts := []string{"Low", "Moderate", "High", "Aggressive"}
	return opts[rand.Intn(len(opts))]
}
