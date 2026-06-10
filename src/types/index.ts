export type UserRole =
  | 'super_admin'
  | 'school_admin'
  | 'management'
  | 'finance'
  | 'teacher'
  | 'parent'
  | 'student';

export type PlanTier = 'starter' | 'growth' | 'elite';
export type AssessmentType = 'homework' | 'test' | 'exam' | 'project' | 'classwork';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';
export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'partial' | 'payment_plan';
export type PaymentType = 'school_fees' | 'tuck_shop' | 'trip' | 'uniform' | 'activity' | 'other';
export type MessageChannel = 'direct' | 'class_broadcast' | 'staff_internal' | 'bulletin';
export type TripStatus = 'planned' | 'active' | 'completed' | 'cancelled';
export type CaseStatus = 'open' | 'investigating' | 'resolved' | 'escalated';
export type MaterialType = 'document' | 'link' | 'video' | 'past_paper' | 'study_guide' | 'notes' | 'research_guide';
export type EventType = 'general' | 'exam' | 'sports' | 'holiday' | 'parent_evening' | 'trip' | 'other';
export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'ready' | 'collected' | 'cancelled';

export interface School {
  id: string;
  name: string;
  subdomain: string;
  logo_url?: string;
  primary_color: string;
  secondary_color: string;
  plan_tier: PlanTier;
  ghl_widget_code?: string;
  ghl_sub_account_id?: string;
  ai_live: boolean;
  address?: string;
  phone?: string;
  email?: string;
  province?: string;
  country: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  school_id: string;
  email: string;
  phone?: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  fcm_token?: string;
  lang_pref: string;
  is_active: boolean;
  created_at: string;
}

export interface Student {
  id: string;
  school_id: string;
  learner_number: string;
  full_name: string;
  grade: number;
  class_name: string;
  dob?: string;
  photo_url?: string;
  medical_info: Record<string, string>;
  emergency_contacts: EmergencyContact[];
  created_at: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface ParentStudentLink {
  id: string;
  parent_id: string;
  student_id: string;
  relationship: string;
}

export interface Class {
  id: string;
  school_id: string;
  name: string;
  grade: number;
  teacher_id?: string;
  academic_year: string;
}

export interface Subject {
  id: string;
  school_id: string;
  name: string;
  grade: number;
  teacher_id?: string;
  class_id?: string;
}

export interface Assignment {
  id: string;
  school_id: string;
  teacher_id: string;
  class_id: string;
  subject_id: string;
  title: string;
  description?: string;
  due_at: string;
  max_score: number;
  assessment_type: AssessmentType;
  attachments: Attachment[];
  is_published: boolean;
  created_at: string;
  subject?: Subject;
  class?: Class;
  teacher?: User;
}

export interface Attachment {
  name: string;
  url: string;
  size?: number;
  type?: string;
}

export interface Submission {
  id: string;
  assignment_id: string;
  student_id: string;
  school_id: string;
  file_urls: string[];
  submitted_at: string;
  is_late: boolean;
  score?: number;
  feedback?: string;
  marked_at?: string;
  marked_by?: string;
  student?: Student;
}

export interface Result {
  id: string;
  school_id: string;
  student_id: string;
  subject_id: string;
  teacher_id: string;
  score: number;
  max_score: number;
  percentage: number;
  assessment_type: AssessmentType;
  assessment_name: string;
  term: 1 | 2 | 3 | 4;
  academic_year: string;
  teacher_comment?: string;
  is_flagged: boolean;
  flag_reason?: string;
  created_at: string;
  subject?: Subject;
  student?: Student;
}

export interface Message {
  id: string;
  school_id: string;
  sender_id: string;
  recipient_id: string;
  channel_type: MessageChannel;
  channel_id?: string;
  body: string;
  attachments: Attachment[];
  is_read: boolean;
  read_at?: string;
  created_at: string;
  sender?: User;
  recipient?: User;
}

export interface Bulletin {
  id: string;
  school_id: string;
  author_id: string;
  title: string;
  body: string;
  target_grades: number[];
  image_url?: string;
  attachment_url?: string;
  read_count: number;
  total_recipients: number;
  is_emergency: boolean;
  created_at: string;
  author?: User;
}

export interface AttendanceRecord {
  id: string;
  school_id: string;
  student_id: string;
  teacher_id: string;
  class_id: string;
  date: string;
  period: number;
  status: AttendanceStatus;
  note?: string;
  parent_notified: boolean;
  created_at: string;
  student?: Student;
}

export interface Payment {
  id: string;
  school_id: string;
  student_id: string;
  parent_id: string;
  amount_zar: number;
  payment_type: PaymentType;
  description?: string;
  status: PaymentStatus;
  due_date?: string;
  paid_at?: string;
  gateway_ref?: string;
  receipt_url?: string;
  term?: number;
  created_at: string;
  student?: Student;
}

export interface TuckShopItem {
  id: string;
  school_id: string;
  name: string;
  description?: string;
  price_zar: number;
  category: string;
  image_url?: string;
  is_available: boolean;
  max_daily_orders: number;
  emoji?: string;
}

export interface TuckShopOrder {
  id: string;
  school_id: string;
  student_id: string;
  parent_id: string;
  items: OrderItem[];
  total_zar: number;
  order_date: string;
  status: OrderStatus;
  payment_id?: string;
  created_at: string;
  student?: Student;
}

export interface OrderItem {
  item_id: string;
  name: string;
  price_zar: number;
  quantity: number;
}

export interface Trip {
  id: string;
  school_id: string;
  name: string;
  description?: string;
  destination: string;
  trip_date: string;
  return_date?: string;
  cost_per_learner?: number;
  teacher_in_charge: string;
  student_ids: string[];
  status: TripStatus;
  last_lat?: number;
  last_lng?: number;
  last_location_update?: string;
  current_milestone: string;
  panic_alert: boolean;
  created_at: string;
  teacher?: User;
}

export interface Event {
  id: string;
  school_id: string;
  title: string;
  description?: string;
  event_type: EventType;
  start_at: string;
  end_at?: string;
  target_grades: number[];
  created_by: string;
}

export interface LibraryItem {
  id: string;
  school_id: string;
  teacher_id: string;
  subject_id: string;
  title: string;
  description?: string;
  material_type: MaterialType;
  file_url?: string;
  external_url?: string;
  grade?: number;
  term?: number;
  created_at: string;
  subject?: Subject;
  teacher?: User;
}

export interface DisciplinaryCase {
  id: string;
  school_id: string;
  student_id: string;
  reporter_id: string;
  case_type: string;
  description: string;
  outcome?: string;
  status: CaseStatus;
  evidence_urls: string[];
  parent_notified: boolean;
  created_at: string;
  resolved_at?: string;
  student?: Student;
  reporter?: User;
}

export interface Gallery {
  id: string;
  school_id: string;
  title: string;
  event_id?: string;
  photo_urls: string[];
  is_published: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  school_id: string;
  title: string;
  body: string;
  notification_type: string;
  related_id?: string;
  is_read: boolean;
  created_at: string;
}

export interface Wallet {
  id: string;
  student_id: string;
  school_id: string;
  balance_zar: number;
  updated_at: string;
}

export interface AuthState {
  user: User | null;
  school: School | null;
  student: Student | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  consentGiven: boolean;
}

export interface SubjectSummary {
  subject: Subject;
  results: Result[];
  average: number;
  trend: number[];
  isAtRisk: boolean;
  latestResult?: Result;
}

export interface ConversationThread {
  id: string;
  participant: User;
  lastMessage: Message;
  unreadCount: number;
  messages: Message[];
}

export interface AvailableSlot {
  date: string;
  time: string;
  teacher_id: string;
  available: boolean;
}

export interface CartItem extends TuckShopItem {
  quantity: number;
}
