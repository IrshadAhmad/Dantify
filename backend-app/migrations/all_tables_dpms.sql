-- ** Tables for Dental Patient Management System **
Please provide step by step complete codes for login and register using standard folders and react native, expo, react native paper components, and typescript. Consider that APIs post methods already available on http://localhost:8000/api/auth/login and http://localhost:8000/api/auth/register. Use .env file to store base URL:
-- This table stores information about roles, such as their name and description.
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(20) NOT NULL UNIQUE -- e.g., superadmin, admin, resident, security
    description VARCHAR(255)
);

-- This table stores information about users, such as their name, contact details, and employment status.
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role_id INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_role FOREIGN KEY (role_id) REFERENCES roles (id)
);

-- This table stores information about clinics, such as their name, address, and contact details.
CREATE TABLE clinics (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores information about dentists, such as their name, specialization, and contact details.
CREATE TABLE dentists (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    user_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users (id)
);

-- This table stores information about dentist clinics, such as their day of week, start time, and end time.
CREATE TABLE dentist_clinics (
    id SERIAL PRIMARY KEY,
    dentist_id INTEGER NOT NULL,
    clinic_id INTEGER NOT NULL,
    day_of_week VARCHAR(10) NOT NULL,  -- e.g., "Monday"
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
)

-- This table stores information about insurance providers, such as their name, address, and contact details.
CREATE TABLE insurance_providers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores information about patients, such as their name, address, and contact details.
CREATE TABLE patients (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    dob DATE NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    user_id INTEGER NOT NULL,
    insurance_provider_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_insurance_provider FOREIGN KEY (insurance_provider_id) REFERENCES insurance_providers (id)
);

-- This table stores information about appointment status such as scheduled, confirmed etc.
CREATE TABLE appointment_status (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO appointment_status (name, description) VALUES
('Scheduled', 'The appointment is scheduled for a specific time.'),
('Confirmed', 'The patient has confirmed the appointment.'),
('Checked-In', 'The patient has arrived at the clinic.'),
('In Progress', 'The appointment is currently in progress.'),
('Completed', 'The appointment has been completed successfully.'),
('Canceled', 'The appointment was canceled.'),
('No-Show', 'The patient did not show up for the appointment.'),
('Rescheduled', 'The appointment was rescheduled to another time.'),
('Pending Confirmation', 'The appointment is awaiting confirmation.'),
('Awaiting Payment', 'Payment is pending for the appointment.'),
('Missed', 'The patient missed the appointment.'),
('Follow-Up Required', 'A follow-up appointment is required.'),
('Blocked', 'The time slot is reserved and unavailable.');

-- This table stores information about appointments, such as their date, notes, patient, dentist, and status.
CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    appointment_date TIMESTAMP,
    notes TEXT,
    patient_id INTEGER NOT NULL,
    dentist_id INTEGER NOT NULL,
    appointment_status_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id)
);

-- The Services table in the context of a Dental Practice Management System serves as a centralized repository 
-- for managing the various dental services offered by the clinic or hospital. It plays a crucial role in facilitating 
-- operations such as appointment booking, billing, reporting, and treatment planning.
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    duration_minutes INT NOT NULL, -- Estimated duration of the service in minutes
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores information about appointment services, such as the quantity of services provided for an appointment.
CREATE TABLE appointment_services (
    id SERIAL PRIMARY KEY,
    quantity INT DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id),
    CONSTRAINT fk_service FOREIGN KEY (service_id) REFERENCES services (id)
);

-- This table stores information about bills, such as the total amount, paid amount, balance amount, payment status, and notes.
CREATE TABLE bills (
    id SERIAL PRIMARY KEY,
    total_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    paid_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    balance_amount NUMERIC(10, 2) GENERATED ALWAYS AS (total_amount - paid_amount) STORED,
    payment_status VARCHAR(50) DEFAULT 'Pending', -- Example statuses: Pending, Paid, Partial
    notes TEXT,
    appointment_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE, -- Soft delete
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id),
);

-- This table stores information about bill services, such as the quantity of services included in the bill.
CREATE TABLE bill_services (
    id SERIAL PRIMARY KEY,
    bill_id INT NOT NULL,
    quantity INT DEFAULT 1 CHECK (quantity > 0),
    price NUMERIC(10, 2) NOT NULL,
    service_id INT NOT NULL,
    bill_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_service FOREIGN KEY (service_id) REFERENCES services (id),
    CONSTRAINT fk_bill FOREIGN KEY (bill_id) REFERENCES bills (id)
);

-- This table stores information about treatment plans, such as the total cost, notes, and status.
CREATE TABLE treatment_plans (
    id SERIAL PRIMARY KEY,
    total_cost NUMERIC(10, 2) DEFAULT 0.00,
    notes TEXT,
    status VARCHAR(50) DEFAULT 'Proposed', -- Example statuses: Proposed, Ongoing, Completed
    is_active BOOLEAN DEFAULT TRUE, -- Soft delete
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
);

-- This table stores information about treatment plan services, such as the quantity of services included in the treatment plan.
CREATE TABLE treatment_plan_services (
    id SERIAL PRIMARY KEY,
    quantity INT DEFAULT 1 CHECK (quantity > 0),
    price NUMERIC(10, 2) NOT NULL,
    service_id INT NOT NULL,
    treatment_plan_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_service FOREIGN KEY (service_id) REFERENCES services (id),
    CONSTRAINT fk_treatment_plan FOREIGN KEY (treatment_plan_id) REFERENCES treatment_plans (id)
);

-- Probable Values for payment_mode
-- Cash: Direct cash payments.
-- Credit Card: Payments made via credit card.
-- Debit Card: Payments made via debit card.
-- Bank Transfer: Payments made through electronic bank transfers.
-- Check: Payments made using checks.
-- Online Payment: Payments made using online gateways (e.g., PayPal, Stripe).
-- Mobile Wallet: Payments through digital wallets (e.g., Google Pay, Apple Pay, Samsung Pay).
-- Insurance: Payments covered directly by an insurance provider.
-- EMI (Installments): Payments made in installments.
-- Gift Card/Voucher: Payments using gift cards or promotional vouchers.
-- UPI (Unified Payment Interface): Payments made via UPI (specific to regions like India).
-- Other: Any other non-standard or custom payment methods.

-- This table stores information about payments, such as the amount, payment date, payment mode, and notes.
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    amount NUMERIC(10, 2) NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_mode VARCHAR(50) NOT NULL CHECK (payment_mode IN (
        'Cash', 'Credit Card', 'Debit Card', 'Bank Transfer', 
        'Check', 'Online Payment', 'Mobile Wallet', 
        'Insurance', 'EMI', 'Gift Card/Voucher', 'UPI', 'Other'
    )),
    transaction_reference VARCHAR(100), -- Optional field for transaction reference numbers
    notes VARCHAR(255),
    bill_id INT NOT NULL,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bill FOREIGN KEY (bill_id) REFERENCES bills (id),
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
);

-- This table stores information about prescriptions, such as the date, notes, and status.
CREATE TABLE prescriptions (
    id SERIAL PRIMARY KEY,
    prescription_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    appointment_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id)
);

-- This table stores information about prescription items, such as the medication name, dosage, frequency, duration, and instructions.
CREATE TABLE prescription_items (
    id SERIAL PRIMARY KEY,
    medication_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100),
    frequency VARCHAR(100),
    duration VARCHAR(100),
    instructions TEXT,
    prescription_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_prescription FOREIGN KEY (prescription_id) REFERENCES prescriptions (id)
);

-- This table stores information about medical history, such as the condition name, notes, diagnosed date, and resolved date.
CREATE TABLE medical_history (
    id SERIAL PRIMARY KEY,
    condition_name VARCHAR(255) NOT NULL,
    notes TEXT,
    diagnosed_date DATE,
    resolved_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    appointment_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id)
);

-- This table stores information about xrays and images, such as the file path, image type, description, and status.
CREATE TABLE xrays_and_images (
    id SERIAL PRIMARY KEY,
    file_path TEXT NOT NULL,
    image_type VARCHAR(50) DEFAULT 'X-Ray', -- e.g., X-Ray, Scan
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    appointment_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id)
);

-- This table stores information about feedback from patients, such as the feedback text, rating, and status.
CREATE TABLE feedbacks (
    id SERIAL PRIMARY KEY,
    feedback_text TEXT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
);

-- This table stores information about documents, such as the file path, document type, and status.
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    file_path TEXT NOT NULL,
    document_type VARCHAR(50) NOT NULL, -- e.g., Consent Form, Insurance Document
    uploaded_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id)
);

-- This table stores information about lab works, such as the lab name, lab test type, test date, result document, result image, and status.
CREATE TABLE lab_works (
    id SERIAL PRIMARY KEY,
    lab_name VARCHAR(255) NOT NULL,
    lab_test_type VARCHAR(100) NOT NULL,
    test_date DATE,
    result_document_id INT ON DELETE SET NULL, -- Link to documents table
    result_image_id INT ON DELETE SET NULL, -- Link to xrays_and_images table
    is_active BOOLEAN DEFAULT TRUE,
    patient_id INT NOT NULL,
    dentist_id INT NOT NULL,
    clinic_id INT NOT NULL,
    appointment_id INT NOT NULL,
    xrays_and_images_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
    CONSTRAINT fk_appointment FOREIGN KEY (appointment_id) REFERENCES appointments (id),
    CONSTRAINT fk_result_document FOREIGN KEY (result_document_id) REFERENCES documents (id),
    CONSTRAINT fk_result_image FOREIGN KEY (result_image_id) REFERENCES xrays_and_images (id)
);

-- This table stores information about communication types, such as the type name, description, and status.
CREATE TABLE communication_types (
    id SERIAL PRIMARY KEY,
    type_name VARCHAR(50) UNIQUE NOT NULL, -- e.g., Email, SMS, WhatsApp
    description TEXT, -- Optional: Additional information about the type
    is_active BOOLEAN DEFAULT TRUE
);

INSERT INTO communication_types (name, description) VALUES
('Email', 'Email communications such as receipts or reminders'),
('SMS', 'Short message service communications'),
('WhatsApp', 'Messages sent via WhatsApp'),
('Phone Call', 'Details of phone call communications'),
('In-App Notification', 'Notifications sent within the app'),
('Postal Mail', 'Traditional postal mail'),
('Fax', 'Communication via fax machines'),
('Push Notification', 'Push notifications to mobile devices'),
('Chatbot', 'Automated chatbot interactions'),
('Social Media', 'Social media communications');

-- This table stores information about communication logs, such as the communication type, message content, sent date, and status.
CREATE TABLE communication_logs (
    id SERIAL PRIMARY KEY,
    communication_type_id INT NOT NULL,
    message_content TEXT,
    sent_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) DEFAULT 'Sent', -- e.g., Sent, Failed
    is_active BOOLEAN DEFAULT TRUE,
    user_id INT NOT NULL,
    patient_id INT DELETE CASCADE,
    dentist_id INT DELETE CASCADE,
    clinic_id INT DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES patients (id),
    CONSTRAINT fk_dentist FOREIGN KEY (dentist_id) REFERENCES dentists (id),
    CONSTRAINT fk_clinic FOREIGN KEY (clinic_id) REFERENCES clinics (id),
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_communication_type FOREIGN KEY (communication_type_id) REFERENCES communication_types (id)
);

-- This table stores information about audit logs, such as the action, table name, record ID, action details, user ID, and timestamp.
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    action VARCHAR(255) NOT NULL, -- e.g., CREATE, UPDATE, DELETE
    table_name VARCHAR(255) NOT NULL,
    record_id INT, -- The ID of the record affected
    action_details TEXT,
    user_id INT NOT NULL,
    action_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users (id)
);