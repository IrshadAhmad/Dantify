-- This table stores information about each inventory item, such as its name, type, and unit of measurement.
CREATE TABLE inventory_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL, -- Name of the item
    description VARCHAR(255), -- Description of the item
    item_type VARCHAR(50) NOT NULL, -- e.g., Consumable, Equipment
    unit_of_measurement VARCHAR(50) NOT NULL, -- e.g., Piece, Pack, Bottle
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table tracks the stock levels of inventory items for each clinic.
CREATE TABLE inventory_stock (
    id SERIAL PRIMARY KEY,
    clinic_id INT NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    inventory_item_id INT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 0, -- Current quantity of the item in stock
    reorder_level INT DEFAULT 0, -- Minimum quantity before reorder is required
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE -- For soft delete
);

-- This table records all inventory-related transactions, such as purchases, usage, or adjustments.
CREATE TABLE inventory_transactions (
    id SERIAL PRIMARY KEY,
    inventory_item_id INT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    clinic_id INT NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    transaction_type VARCHAR(50) NOT NULL, -- e.g., Purchase, Usage, Adjustment
    quantity INT NOT NULL, -- Quantity involved in the transaction
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT, -- Optional notes about the transaction
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores information about suppliers, such as their name, contact details, and address.
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL, -- Supplier name
    contact_person VARCHAR(255), -- Contact person at the supplier
    phone VARCHAR(50), -- Contact phone number
    email VARCHAR(255), -- Contact email
    address TEXT, -- Supplier address
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE -- For soft delete
);

-- This table tracks the purchase orders for inventory items from suppliers.
CREATE TABLE inventory_purchase_orders (
    id SERIAL PRIMARY KEY,
    supplier_id INT NOT NULL REFERENCES suppliers(id) ON DELETE CASCADE,
    clinic_id INT NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10, 2) NOT NULL, -- Total cost of the order
    status VARCHAR(50) DEFAULT 'Pending', -- e.g., Pending, Approved, Received
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- This table stores the items included in each purchase order.
CREATE TABLE inventory_purchase_order_items (
    id SERIAL PRIMARY KEY,
    purchase_order_id INT NOT NULL REFERENCES inventory_purchase_orders(id) ON DELETE CASCADE,
    inventory_item_id INT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    quantity INT NOT NULL, -- Quantity of the item ordered
    unit_price DECIMAL(10, 2) NOT NULL, -- Price per unit
    total_price DECIMAL(10, 2) NOT NULL GENERATED ALWAYS AS (quantity * unit_price) STORED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

