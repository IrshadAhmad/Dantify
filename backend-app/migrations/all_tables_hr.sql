-- This table stores information about employees, such as their name, contact details, and employment status.
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    clinic_id INT NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    user_id INT UNIQUE REFERENCES users(id) ON DELETE SET NULL, -- Links to the user if they have system access
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE,
    email VARCHAR(255) UNIQUE,
    address TEXT,
    job_title VARCHAR(100) NOT NULL, -- e.g., Dentist, Receptionist, Hygienist
    hire_date DATE NOT NULL,
    employment_status VARCHAR(50) NOT NULL, -- e.g., Full-time, Part-time, Contract
    is_active BOOLEAN DEFAULT TRUE, -- For soft delete
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores information about employee roles, such as their name and description.
CREATE TABLE employee_roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE, -- Role name (e.g., Admin, Dentist, Receptionist)
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Linking roles to employees
CREATE TABLE employee_role_assignments (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    role_id INT NOT NULL REFERENCES employee_roles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores payroll information for employees, including basic salary, bonuses, deductions, and total salary.
CREATE TABLE payroll (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    basic_salary DECIMAL(10, 2) NOT NULL,
    bonuses DECIMAL(10, 2) DEFAULT 0.00,
    deductions DECIMAL(10, 2) DEFAULT 0.00,
    total_salary DECIMAL(10, 2) GENERATED ALWAYS AS (basic_salary + bonuses - deductions) STORED,
    payment_date DATE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores attendance records for employees, including check-in and check-out times, total hours worked, and status.
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    check_in TIMESTAMP,
    check_out TIMESTAMP,
    total_hours INTERVAL GENERATED ALWAYS AS (check_out - check_in) STORED,
    status VARCHAR(50) DEFAULT 'Present', -- e.g., Present, Absent, Leave
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores leave requests for employees, including leave type, start and end dates, total days, status, and notes.
CREATE TABLE leaves (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    leave_type VARCHAR(50) NOT NULL, -- e.g., Sick Leave, Casual Leave, Vacation
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_days INT GENERATED ALWAYS AS (end_date - start_date + 1) STORED,
    status VARCHAR(50) DEFAULT 'Pending', -- e.g., Pending, Approved, Rejected
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores performance reviews for employees, including review date, reviewer, rating, and comments.
CREATE TABLE performance_reviews (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    review_date DATE NOT NULL,
    reviewer_id INT REFERENCES employees(id) ON DELETE SET NULL, -- Reviewer is also an employee
    rating INT CHECK (rating BETWEEN 1 AND 10), -- Rating out of 10
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores documents related to employees, such as contracts, certifications, and ID proofs.
CREATE TABLE hr_documents (
    id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    document_type VARCHAR(50) NOT NULL, -- e.g., Contract, Certification, ID Proof
    file_path TEXT NOT NULL, -- Path to the file
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE, -- For soft delete
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);