-- NPS Singanayakanahalli PostgreSQL Schema (Supabase)

CREATE TABLE IF NOT EXISTS registrations (
  id TEXT PRIMARY KEY,
  idempotency_key TEXT UNIQUE,
  student_name TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  student_dob TEXT,
  grade TEXT,
  phone TEXT,
  email TEXT,
  source TEXT DEFAULT 'Admission Registration',
  payment_status TEXT DEFAULT 'Pending',
  payment_id TEXT,
  order_id TEXT,
  amount INTEGER DEFAULT 500,
  currency TEXT DEFAULT 'INR',
  payment_channel TEXT,
  paid_at TEXT,
  application_submitted INTEGER DEFAULT 0,
  reminder_1_sent INTEGER DEFAULT 0,
  reminder_1_at TEXT,
  reminder_2_sent INTEGER DEFAULT 0,
  reminder_2_at TEXT,
  airtable_record_id TEXT,
  status TEXT DEFAULT 'New',
  admin_notes TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_reg_payment_status ON registrations(payment_status);
CREATE INDEX IF NOT EXISTS idx_reg_payment_id ON registrations(payment_id);
CREATE INDEX IF NOT EXISTS idx_reg_phone ON registrations(phone);
CREATE INDEX IF NOT EXISTS idx_reg_created_at ON registrations(created_at DESC);

CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  registration_id TEXT,
  payment_id TEXT,
  full_name TEXT NOT NULL,
  dob TEXT,
  dob_words TEXT,
  class_applying TEXT,
  academic_year TEXT DEFAULT '2027-28',
  place_of_birth TEXT,
  nationality TEXT,
  religion TEXT,
  category TEXT,
  mother_tongue TEXT,
  gender TEXT,
  disability TEXT,
  learning_disability TEXT,
  student_aadhar TEXT,
  sibling_details TEXT,
  second_language TEXT,
  father_name TEXT,
  father_mobile TEXT,
  father_email TEXT,
  father_profession TEXT,
  father_position TEXT,
  father_office TEXT,
  father_address TEXT,
  father_tel TEXT,
  father_annual_income TEXT,
  father_aadhar TEXT,
  mother_name TEXT,
  mother_mobile TEXT,
  mother_email TEXT,
  mother_profession TEXT,
  mother_position TEXT,
  mother_office TEXT,
  mother_address TEXT,
  mother_tel TEXT,
  mother_annual_income TEXT,
  mother_aadhar TEXT,
  history_json TEXT,
  declaration_name TEXT,
  declaration_date TEXT,
  payload_json TEXT,
  email_sent INTEGER DEFAULT 0,
  review_status TEXT DEFAULT 'Submitted',
  admin_notes TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_app_reg_id ON applications(registration_id);
CREATE INDEX IF NOT EXISTS idx_app_payment_id ON applications(payment_id);
CREATE INDEX IF NOT EXISTS idx_app_created_at ON applications(created_at DESC);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  ref_code TEXT,
  idempotency_key TEXT,
  parent_name TEXT NOT NULL,
  child_name TEXT,
  child_dob TEXT,
  grade TEXT,
  phone TEXT,
  email TEXT,
  message TEXT,
  source TEXT DEFAULT 'Website Enquiry',
  mobile_verified INTEGER DEFAULT 0,
  email_sent INTEGER DEFAULT 0,
  airtable_record_id TEXT,
  status TEXT DEFAULT 'New',
  admin_notes TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enq_phone ON enquiries(phone);
CREATE INDEX IF NOT EXISTS idx_enq_created_at ON enquiries(created_at DESC);

CREATE TABLE IF NOT EXISTS career_applications (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  gender TEXT,
  applying_for TEXT,
  qualification TEXT,
  experience TEXT,
  resume_filename TEXT,
  resume_mime TEXT,
  resume_size INTEGER DEFAULT 0,
  resume_path TEXT,
  resume_data BYTEA,
  email_sent INTEGER DEFAULT 0,
  status TEXT DEFAULT 'New',
  admin_notes TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_career_created_at ON career_applications(created_at DESC);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  registration_id TEXT,
  order_id TEXT,
  payment_id TEXT,
  event_id TEXT,
  student_name TEXT,
  parent_name TEXT,
  grade TEXT,
  phone TEXT,
  email TEXT,
  amount INTEGER DEFAULT 500,
  currency TEXT DEFAULT 'INR',
  status TEXT DEFAULT 'created',
  channel TEXT,
  raw_payload TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pay_order_id ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_pay_payment_id ON payments(payment_id);
CREATE INDEX IF NOT EXISTS idx_pay_created_at ON payments(created_at DESC);

CREATE TABLE IF NOT EXISTS hook_logs (
  id TEXT PRIMARY KEY,
  hook_type TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  recipient TEXT,
  status TEXT NOT NULL,
  details TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_hook_created_at ON hook_logs(created_at DESC);
