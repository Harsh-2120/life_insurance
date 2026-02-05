package models

import (
	"time"

	"gorm.io/gorm"
)

// User represents an authenticated backend user (e.g. Admin)
type User struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time      `json:"createdAt"`
	UpdatedAt time.Time      `json:"updatedAt"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
	FullName  string         `json:"fullName"`
	Email     string         `gorm:"uniqueIndex" json:"email"`
	Phone     string         `json:"phone"`
	Password  string         `json:"-"` // Store hash in real app, plain for now as per "Rapid" req
	IsAdmin   bool           `json:"isAdmin"`
}

// ContactQuery represents a submission from the Contact Us form
type ContactQuery struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time `json:"createdAt"`
	Name      string    `json:"name"`
	Email     string    `json:"email"`
	Subject   string    `json:"subject"`
	Message   string    `json:"message"`
	Status    string    `json:"status" gorm:"default:'New'"` // New, Read, Replied
}

// Lead represents a policy application.
// We use a "Single Table Inheritance" / Flat approach to handle all categories (Child, Retirement, etc.)
// to support the polymorphic nature of the frontend "InsuranceTable" easily.
type Lead struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time      `json:"createdAt"`
	UpdatedAt time.Time      `json:"updatedAt"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`

	// Common Fields
	Type          string `json:"type"` // child-education, retirement, etc.
	PolicyName    string `json:"policyName"`
	Status        string `json:"status" gorm:"default:'Pending'"` // Pending, Reviewed, Approved
	FirstName     string `json:"firstName"`
	LastName      string `json:"lastName"`
	CustomerName  string `json:"customerName"` // Computed or stored for convenience
	Email         string `json:"email"`
	Mobile        string `json:"mobile"`
	Gender        string `json:"gender"`
	Dob           string `json:"dob"` // YYYY-MM-DD
	AnnualIncome  string `json:"annualIncome"`
	State         string `json:"state"`
	IsNri         string `json:"isNri"`
	IsStaff       string `json:"isStaff"`
	AcceptedTerms bool   `json:"acceptedTerms"`

	// Category: Child Education
	RelationWithChild string `json:"relationWithChild,omitempty"`
	ChildFirstName    string `json:"childFirstName,omitempty"`
	ChildLastName     string `json:"childLastName,omitempty"`
	ChildDob          string `json:"childDob,omitempty"`
	ChildGender       string `json:"childGender,omitempty"`
	TargetCollegeYear int    `json:"targetCollegeYear,omitempty"`
	CurrentSavings    string `json:"currentSavings,omitempty"`

	// Category: Retirement
	CurrentAge     int    `json:"currentAge"`
	RetirementAge  int    `json:"retirementAge"`
	DesiredPension string `json:"desiredPension,omitempty"`

	// Category: Financial Security
	TotalLoans        string `json:"totalLoans,omitempty"`
	MonthlyEmi        string `json:"monthlyEmi,omitempty"`
	ExistingInsurance string `json:"existingInsurance,omitempty"`

	// Category: Family Protection
	DeathBenefitCover string `json:"deathBenefitCover,omitempty"`
	SmokerStatus      string `json:"smokerStatus,omitempty"`
	LifestyleDetails  string `json:"lifestyleDetails,omitempty"`

	// Category: Wealth Creation
	MonthlyInvestment string `json:"monthlyInvestment,omitempty"`
	RiskAppetite      string `json:"riskAppetite,omitempty"`
}

// BeforeSave hook to ensure CustomerName is populated if missing
func (l *Lead) BeforeSave(tx *gorm.DB) (err error) {
	if l.CustomerName == "" {
		l.CustomerName = l.FirstName + " " + l.LastName
	}
	return
}
