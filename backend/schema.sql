-- ZEK Real Estate & Housing — PostgreSQL Schema Blueprint
-- Enforces web-app-only agent contact and owner/admin-only agent assignments.

CREATE TABLE admins (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(100) NOT NULL,
  passcode_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Note: No public off-platform phone/whatsapp/email columns are exposed on agents.
CREATE TABLE agents (
  id BIGSERIAL PRIMARY KEY,
  agent_id_number VARCHAR(50) UNIQUE NOT NULL,
  pin_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  avatar TEXT NOT NULL,
  focus VARCHAR(255) NOT NULL,
  zones TEXT[] NOT NULL DEFAULT '{}',
  rating NUMERIC(3, 2) NOT NULL DEFAULT 5.00,
  reviews_count INTEGER NOT NULL DEFAULT 0,
  active_listings_count INTEGER NOT NULL DEFAULT 0,
  experience VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Note: agent_id is nullable and may only be set or changed by an authenticated admin.
CREATE TABLE properties (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  price VARCHAR(100) NOT NULL,
  yield VARCHAR(50) NOT NULL,
  type VARCHAR(100) NOT NULL,
  beds INTEGER NOT NULL,
  baths INTEGER,
  area VARCHAR(100) NOT NULL,
  image TEXT NOT NULL,
  tag VARCHAR(100) NOT NULL,
  purpose VARCHAR(50) DEFAULT 'For Sale',
  status VARCHAR(50) DEFAULT 'Available',
  landmark TEXT,
  year_built INTEGER,
  parking INTEGER,
  title_document TEXT,
  description TEXT,
  amenities TEXT[] DEFAULT '{}',
  gallery TEXT[] DEFAULT '{}',
  agent_id BIGINT REFERENCES agents(id) ON DELETE SET NULL,
  date_added TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inquiries (
  id VARCHAR(64) PRIMARY KEY,
  property_id BIGINT REFERENCES properties(id) ON DELETE SET NULL,
  property_title VARCHAR(255),
  client_name VARCHAR(255) NOT NULL,
  client_phone VARCHAR(50) NOT NULL,
  client_email VARCHAR(255),
  type VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  preferred_date VARCHAR(50),
  preferred_time VARCHAR(50),
  preferred_zone VARCHAR(100),
  budget VARCHAR(100),
  status VARCHAR(50) NOT NULL DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inquiry_replies (
  id VARCHAR(64) PRIMARY KEY,
  inquiry_id VARCHAR(64) NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  sender VARCHAR(20) NOT NULL CHECK (sender IN ('agent', 'client')),
  text TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tours (
  id VARCHAR(64) PRIMARY KEY,
  property_id BIGINT REFERENCES properties(id) ON DELETE SET NULL,
  property_title VARCHAR(255) NOT NULL,
  property_location VARCHAR(255) NOT NULL,
  property_price VARCHAR(100) NOT NULL,
  property_image TEXT NOT NULL,
  purpose VARCHAR(50) NOT NULL,
  tour_type VARCHAR(100) NOT NULL,
  date VARCHAR(100) NOT NULL,
  time VARCHAR(50) NOT NULL,
  agent_name VARCHAR(255) NOT NULL,
  agent_avatar TEXT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Confirmed',
  meeting_point TEXT NOT NULL,
  notes TEXT
);

CREATE TABLE applications (
  id VARCHAR(64) PRIMARY KEY,
  property_id BIGINT REFERENCES properties(id) ON DELETE SET NULL,
  property_title VARCHAR(255) NOT NULL,
  property_location VARCHAR(255) NOT NULL,
  property_image TEXT NOT NULL,
  amount VARCHAR(100) NOT NULL,
  type VARCHAR(100) NOT NULL,
  status VARCHAR(100) NOT NULL DEFAULT 'Submitted',
  submitted_date VARCHAR(100) NOT NULL,
  current_step INTEGER NOT NULL DEFAULT 1,
  agent_name VARCHAR(255) NOT NULL,
  agent_avatar TEXT NOT NULL,
  monthly_income VARCHAR(100),
  move_in_date VARCHAR(100),
  documents_submitted TEXT[] DEFAULT '{}'
);

CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) DEFAULT 'Both',
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_preferences (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL DEFAULT 'Both',
  budget_max VARCHAR(100) NOT NULL,
  preferred_locations TEXT[] NOT NULL DEFAULT '{}',
  preferred_bedrooms INTEGER NOT NULL DEFAULT 3,
  move_in_timeline VARCHAR(100) NOT NULL,
  pets_allowed BOOLEAN NOT NULL DEFAULT FALSE,
  parking_needed BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE saved_properties (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  property_id BIGINT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, property_id)
);
