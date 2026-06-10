-- ============================================================
-- Skooled — Complete Supabase PostgreSQL Schema
-- Run this in the Supabase SQL editor for your project
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── SCHOOLS (multi-tenant root) ──────────────────────────────────────────────
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  subdomain TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#534AB7',
  secondary_color TEXT DEFAULT '#1D9E75',
  plan_tier TEXT DEFAULT 'starter' CHECK (plan_tier IN ('starter','growth','elite')),
  ghl_widget_code TEXT,
  ghl_sub_account_id TEXT,
  ai_live BOOLEAN DEFAULT false,
  address TEXT,
  phone TEXT,
  email TEXT,
  province TEXT,
  country TEXT DEFAULT 'ZA',
  payfast_merchant_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── USERS (all roles) ────────────────────────────────────────────────────────
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin','school_admin','management','finance','teacher','parent','student')),
  avatar_url TEXT,
  fcm_token TEXT,
  lang_pref TEXT DEFAULT 'en',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_school ON users(school_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);

-- ── STUDENTS ─────────────────────────────────────────────────────────────────
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  learner_number TEXT NOT NULL,
  full_name TEXT NOT NULL,
  grade INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 12),
  class_name TEXT NOT NULL,
  dob DATE,
  photo_url TEXT,
  medical_info JSONB DEFAULT '{}',
  emergency_contacts JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(school_id, learner_number)
);
CREATE INDEX idx_students_school ON students(school_id);
CREATE INDEX idx_students_grade ON students(school_id, grade);

-- ── PARENT-STUDENT LINKS ──────────────────────────────────────────────────────
CREATE TABLE parent_student_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES users(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  relationship TEXT DEFAULT 'parent',
  UNIQUE(parent_id, student_id)
);

-- ── CLASSES ──────────────────────────────────────────────────────────────────
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  grade INTEGER NOT NULL,
  teacher_id UUID REFERENCES users(id),
  academic_year TEXT DEFAULT '2025'
);

-- ── SUBJECTS ─────────────────────────────────────────────────────────────────
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  grade INTEGER NOT NULL,
  teacher_id UUID REFERENCES users(id),
  class_id UUID REFERENCES classes(id)
);

-- ── ASSIGNMENTS ───────────────────────────────────────────────────────────────
CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES users(id),
  class_id UUID REFERENCES classes(id),
  subject_id UUID REFERENCES subjects(id),
  title TEXT NOT NULL,
  description TEXT,
  due_at TIMESTAMPTZ NOT NULL,
  max_score INTEGER DEFAULT 100,
  assessment_type TEXT DEFAULT 'homework' CHECK (assessment_type IN ('homework','test','exam','project','classwork')),
  attachments JSONB DEFAULT '[]',
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_assignments_class ON assignments(class_id);
CREATE INDEX idx_assignments_due ON assignments(due_at);

-- ── SUBMISSIONS ───────────────────────────────────────────────────────────────
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id),
  school_id UUID REFERENCES schools(id),
  file_urls JSONB DEFAULT '[]',
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  is_late BOOLEAN DEFAULT false,
  score INTEGER,
  feedback TEXT,
  marked_at TIMESTAMPTZ,
  marked_by UUID REFERENCES users(id),
  UNIQUE(assignment_id, student_id)
);

-- ── RESULTS ───────────────────────────────────────────────────────────────────
CREATE TABLE results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id),
  subject_id UUID REFERENCES subjects(id),
  teacher_id UUID REFERENCES users(id),
  score DECIMAL(5,2) NOT NULL,
  max_score DECIMAL(5,2) DEFAULT 100,
  percentage DECIMAL(5,2) GENERATED ALWAYS AS (ROUND((score/max_score)*100, 2)) STORED,
  assessment_type TEXT DEFAULT 'test',
  assessment_name TEXT NOT NULL,
  term INTEGER CHECK (term IN (1,2,3,4)),
  academic_year TEXT DEFAULT '2025',
  teacher_comment TEXT,
  is_flagged BOOLEAN DEFAULT false,
  flag_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_results_student ON results(student_id);
CREATE INDEX idx_results_subject ON results(subject_id);
CREATE INDEX idx_results_term ON results(school_id, term, academic_year);

-- ── MESSAGES ──────────────────────────────────────────────────────────────────
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  channel_type TEXT DEFAULT 'direct' CHECK (channel_type IN ('direct','class_broadcast','staff_internal','bulletin')),
  channel_id TEXT,
  body TEXT NOT NULL,
  attachments JSONB DEFAULT '[]',
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_messages_recipient ON messages(recipient_id, is_read);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_channel ON messages(channel_id);

-- ── BULLETINS ─────────────────────────────────────────────────────────────────
CREATE TABLE bulletins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  target_grades JSONB DEFAULT '[]',
  image_url TEXT,
  attachment_url TEXT,
  read_count INTEGER DEFAULT 0,
  total_recipients INTEGER DEFAULT 0,
  is_emergency BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── ATTENDANCE ────────────────────────────────────────────────────────────────
CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id),
  student_id UUID REFERENCES students(id),
  teacher_id UUID REFERENCES users(id),
  class_id UUID REFERENCES classes(id),
  date DATE NOT NULL,
  period INTEGER DEFAULT 1,
  status TEXT DEFAULT 'present' CHECK (status IN ('present','absent','late','excused')),
  note TEXT,
  parent_notified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, date, period)
);
CREATE INDEX idx_attendance_student ON attendance(student_id, date);
CREATE INDEX idx_attendance_class ON attendance(class_id, date);

-- ── PAYMENTS ──────────────────────────────────────────────────────────────────
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id),
  parent_id UUID REFERENCES users(id),
  amount_zar DECIMAL(10,2) NOT NULL,
  payment_type TEXT DEFAULT 'school_fees' CHECK (payment_type IN ('school_fees','tuck_shop','trip','uniform','activity','other')),
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','paid','overdue','partial','payment_plan')),
  due_date DATE,
  paid_at TIMESTAMPTZ,
  gateway_ref TEXT,
  receipt_url TEXT,
  term INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_payments_parent ON payments(parent_id, status);
CREATE INDEX idx_payments_student ON payments(student_id);

-- ── TUCK SHOP ITEMS ───────────────────────────────────────────────────────────
CREATE TABLE tuck_shop_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price_zar DECIMAL(6,2) NOT NULL,
  category TEXT DEFAULT 'snack',
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  max_daily_orders INTEGER DEFAULT 100
);

-- ── TUCK SHOP ORDERS ──────────────────────────────────────────────────────────
CREATE TABLE tuck_shop_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id),
  student_id UUID REFERENCES students(id),
  parent_id UUID REFERENCES users(id),
  items JSONB NOT NULL,
  total_zar DECIMAL(8,2) NOT NULL,
  order_date DATE DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','paid','preparing','ready','collected','cancelled')),
  payment_id UUID REFERENCES payments(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TRIPS ─────────────────────────────────────────────────────────────────────
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  destination TEXT NOT NULL,
  trip_date DATE NOT NULL,
  return_date DATE,
  cost_per_learner DECIMAL(8,2),
  teacher_in_charge UUID REFERENCES users(id),
  student_ids JSONB DEFAULT '[]',
  status TEXT DEFAULT 'planned' CHECK (status IN ('planned','active','completed','cancelled')),
  last_lat DECIMAL(9,6),
  last_lng DECIMAL(9,6),
  last_location_update TIMESTAMPTZ,
  current_milestone TEXT DEFAULT 'planned',
  panic_alert BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TRIP CONSENTS ─────────────────────────────────────────────────────────────
CREATE TABLE trip_consents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id),
  student_id UUID REFERENCES students(id),
  parent_id UUID REFERENCES users(id),
  signed_at TIMESTAMPTZ DEFAULT NOW(),
  signature_data TEXT,
  UNIQUE(trip_id, student_id)
);

-- ── EVENTS / CALENDAR ─────────────────────────────────────────────────────────
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  event_type TEXT DEFAULT 'general' CHECK (event_type IN ('general','exam','sports','holiday','parent_evening','trip','other')),
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ,
  target_grades JSONB DEFAULT '[]',
  created_by UUID REFERENCES users(id)
);
CREATE INDEX idx_events_school ON events(school_id, start_at);

-- ── LIBRARY / LEARNING MATERIALS ──────────────────────────────────────────────
CREATE TABLE library_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES users(id),
  subject_id UUID REFERENCES subjects(id),
  title TEXT NOT NULL,
  description TEXT,
  material_type TEXT DEFAULT 'document' CHECK (material_type IN ('document','link','video','past_paper','study_guide','notes','research_guide')),
  file_url TEXT,
  external_url TEXT,
  grade INTEGER,
  term INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── DISCIPLINARY CASES ────────────────────────────────────────────────────────
CREATE TABLE disciplinary_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id),
  student_id UUID REFERENCES students(id),
  reporter_id UUID REFERENCES users(id),
  case_type TEXT DEFAULT 'misconduct',
  description TEXT NOT NULL,
  outcome TEXT,
  status TEXT DEFAULT 'open' CHECK (status IN ('open','investigating','resolved','escalated')),
  evidence_urls JSONB DEFAULT '[]',
  parent_notified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- ── PHOTO GALLERIES ───────────────────────────────────────────────────────────
CREATE TABLE galleries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id),
  title TEXT NOT NULL,
  event_id UUID REFERENCES events(id),
  photo_urls JSONB DEFAULT '[]',
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── NOTIFICATIONS ─────────────────────────────────────────────────────────────
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  school_id UUID REFERENCES schools(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  notification_type TEXT DEFAULT 'general',
  related_id UUID,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);

-- ── WALLETS (tuck shop) ───────────────────────────────────────────────────────
CREATE TABLE wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) UNIQUE,
  school_id UUID REFERENCES schools(id),
  balance_zar DECIMAL(10,2) DEFAULT 0 CHECK (balance_zar >= 0),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── POPIA CONSENTS ────────────────────────────────────────────────────────────
CREATE TABLE popia_consents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  school_id UUID REFERENCES schools(id),
  consented_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT,
  version TEXT DEFAULT '1.0'
);

-- ════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS)
-- ════════════════════════════════════════════════════════════════

ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- Schools: users can only see their own school
CREATE POLICY "Users see own school" ON schools
  FOR SELECT USING (
    id IN (SELECT school_id FROM users WHERE id = auth.uid())
  );

-- Users: users can see users in their school
CREATE POLICY "Users see school members" ON users
  FOR SELECT USING (
    school_id IN (SELECT school_id FROM users WHERE id = auth.uid())
  );

-- Results: parents see only their children's results, teachers see their students, management sees all
CREATE POLICY "Parents see child results" ON results
  FOR SELECT USING (
    student_id IN (
      SELECT psl.student_id FROM parent_student_links psl
      JOIN users u ON u.id = psl.parent_id WHERE u.id = auth.uid()
    )
    OR teacher_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('management','school_admin','finance')
    )
  );

-- Messages: users see only their own messages
CREATE POLICY "Users see own messages" ON messages
  FOR SELECT USING (
    sender_id = auth.uid() OR recipient_id = auth.uid()
  );

CREATE POLICY "Users send messages" ON messages
  FOR INSERT WITH CHECK (sender_id = auth.uid());

-- Payments: parents see own payments, management/finance see all
CREATE POLICY "Parents see own payments" ON payments
  FOR SELECT USING (
    parent_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('management','school_admin','finance')
    )
  );

-- ════════════════════════════════════════════════════════════════
-- REALTIME CHANNELS
-- SUPABASE_REALTIME: Subscribe to changes:
-- supabase.channel('messages').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `recipient_id=eq.${userId}` }, callback).subscribe()
-- supabase.channel('results').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'results', filter: `student_id=eq.${studentId}` }, callback).subscribe()
-- supabase.channel('trip-location').on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'trips', filter: `id=eq.${tripId}` }, callback).subscribe()
-- ════════════════════════════════════════════════════════════════

-- ════════════════════════════════════════════════════════════════
-- USEFUL FUNCTIONS
-- ════════════════════════════════════════════════════════════════

-- Calculate student term average
CREATE OR REPLACE FUNCTION get_student_term_average(p_student_id UUID, p_term INTEGER, p_year TEXT DEFAULT '2025')
RETURNS DECIMAL AS $$
  SELECT ROUND(AVG(percentage), 2) FROM results
  WHERE student_id = p_student_id AND term = p_term AND academic_year = p_year;
$$ LANGUAGE SQL;

-- Get student attendance rate
CREATE OR REPLACE FUNCTION get_attendance_rate(p_student_id UUID, p_from DATE DEFAULT '2025-01-01', p_to DATE DEFAULT CURRENT_DATE)
RETURNS DECIMAL AS $$
  SELECT ROUND(
    (COUNT(*) FILTER (WHERE status IN ('present','late'))::DECIMAL / NULLIF(COUNT(*), 0)) * 100,
    1
  ) FROM attendance
  WHERE student_id = p_student_id AND date BETWEEN p_from AND p_to;
$$ LANGUAGE SQL;
