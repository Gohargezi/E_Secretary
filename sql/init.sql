CREATE TABLE specialties (
    specialty_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,      
    standard_code VARCHAR(20) UNIQUE,        
    is_active BOOLEAN DEFAULT TRUE            
);

CREATE TABLE insurance_companies (
    insurance_id SERIAL PRIMARY KEY,    
    name VARCHAR(100) NOT NULL UNIQUE,  
    is_active BOOLEAN DEFAULT TRUE  
);

CREATE TABLE medical_centers (
    center_id SERIAL PRIMARY KEY,      
    name VARCHAR(150) NOT NULL, 
    phone VARCHAR(20), 
    address TEXT,             
    city_id INT REFERENCES city(id) ON DELETE SET NULL, 
    is_active BOOLEAN DEFAULT TRUE    
);

CREATE TABLE doctors (
    doctor_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone VARCHAR(20),
    office_phone VARCHAR(20),
    specialty_id INT REFERENCES specialties(specialty_id) ON DELETE SET NULL,
    works_on_holiday BOOLEAN DEFAULT FALSE,
    address TEXT,
    city_id INT REFERENCES city(id) ON DELETE SET NULL,
    medical_license_number VARCHAR(50) UNIQUE,
    visit_duration_minutes INT,     
    visit_interval_minutes INT,
    auth_token VARCHAR(50) UNIQUE 
);

CREATE TABLE patients (
    patient_id SERIAL PRIMARY KEY,          
    first_name VARCHAR(50) NOT NULL,       
    last_name VARCHAR(50) NOT NULL,        
    national_code VARCHAR(20) UNIQUE NOT NULL, 
    auth_token VARCHAR(50) UNIQUE,         
    birth_date DATE,                        
    phone VARCHAR(20),                      
    insurance_id INT REFERENCES insurance_companies(insurance_id) ON DELETE SET NULL, -- ارجاع به بیمه
    insurance_number VARCHAR(50)            
);

CREATE TABLE doctor_schedules (
    schedule_id SERIAL PRIMARY KEY,        
    doctor_id INT REFERENCES doctors(doctor_id) ON DELETE CASCADE,  
    center_id INT REFERENCES medical_centers(center_id) ON DELETE SET NULL, 
    day_of_week SMALLINT NOT NULL,       
    start_time TIME NOT NULL,            
    end_time TIME NOT NULL,            
    is_active BOOLEAN DEFAULT TRUE 
);


CREATE TYPE appointment_status AS ENUM ('active', 'canceled', 'completed');

CREATE TABLE drugs (
    id SERIAL PRIMARY KEY,
    drug_name VARCHAR(255) NOT NULL,
    dosage_form VARCHAR(100),
    atc_code VARCHAR(20),
    description TEXT
);

CREATE TABLE appointments (
    appointment_id SERIAL PRIMARY KEY,
    doctor_id INT REFERENCES doctors(doctor_id) ON DELETE CASCADE,
    patient_id INT REFERENCES patients(patient_id) ON DELETE CASCADE,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    duration_minutes INT NOT NULL,
    status appointment_status DEFAULT 'active'
);

CREATE TABLE prescriptions (
    prescription_id SERIAL PRIMARY KEY,          
    appointment_id INT REFERENCES appointments(appointment_id) ON DELETE CASCADE,  
    drug_id INT REFERENCES drugs(id) ON DELETE SET NULL,   
    dosage VARCHAR(100) ,                
    notes TEXT            
);
