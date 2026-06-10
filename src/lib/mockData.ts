import type {
  School, User, Student, Class, Subject, Assignment, Submission,
  Result, Message, Bulletin, AttendanceRecord, Payment, TuckShopItem,
  TuckShopOrder, Trip, Event, LibraryItem, DisciplinaryCase, Gallery,
  Notification, Wallet, ParentStudentLink
} from '@/types';

// ─── SCHOOL ───────────────────────────────────────────────────────────────────
export const mockSchool: School = {
  id: 'school-001',
  name: "St Mary's College",
  subdomain: 'stmarys',
  logo_url: undefined,
  primary_color: '#534AB7',
  secondary_color: '#1D9E75',
  plan_tier: 'growth',
  ghl_widget_code: 'https://widget.gohighlevel.com/demo',
  ai_live: true,
  address: '34 Rivonia Road, Sandton, Johannesburg, 2196',
  phone: '+27 11 807 4444',
  email: 'admin@stmarys.school.za',
  province: 'Gauteng',
  country: 'ZA',
  created_at: '2024-01-15T08:00:00Z',
  updated_at: '2025-05-01T08:00:00Z',
};

// ─── USERS ────────────────────────────────────────────────────────────────────
export const mockUsers: User[] = [
  {
    id: 'user-principal',
    school_id: 'school-001',
    email: 'principal@stmarys.school.za',
    phone: '+27 82 111 0001',
    full_name: 'Mrs P. Mahlangu',
    role: 'management',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'user-teacher-dlamini',
    school_id: 'school-001',
    email: 'sdlamini@stmarys.school.za',
    phone: '+27 82 222 0001',
    full_name: 'Mrs S. Dlamini',
    role: 'teacher',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'user-teacher-nkosi',
    school_id: 'school-001',
    email: 'tnkosi@stmarys.school.za',
    phone: '+27 82 222 0002',
    full_name: 'Mr T. Nkosi',
    role: 'teacher',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'user-teacher-hendricks',
    school_id: 'school-001',
    email: 'khendricks@stmarys.school.za',
    phone: '+27 82 222 0003',
    full_name: 'Ms K. Hendricks',
    role: 'teacher',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'user-teacher-vdberg',
    school_id: 'school-001',
    email: 'pvdberg@stmarys.school.za',
    phone: '+27 82 222 0004',
    full_name: 'Mr P. van der Berg',
    role: 'teacher',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'user-parent-nomsa',
    school_id: 'school-001',
    email: 'nomsa.molefe@gmail.com',
    phone: '+27 72 333 0001',
    full_name: 'Nomsa Molefe',
    role: 'parent',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'user-parent-bongani',
    school_id: 'school-001',
    email: 'bongani.khumalo@gmail.com',
    phone: '+27 72 333 0002',
    full_name: 'Bongani Khumalo',
    role: 'parent',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'user-student-thabo',
    school_id: 'school-001',
    email: 'thabo.molefe@students.stmarys.school.za',
    full_name: 'Thabo Molefe',
    role: 'student',
    is_active: true,
    lang_pref: 'en',
    created_at: '2024-01-20T08:00:00Z',
  },
];

// ─── STUDENTS ─────────────────────────────────────────────────────────────────
export const mockStudents: Student[] = [
  {
    id: 'student-thabo',
    school_id: 'school-001',
    learner_number: 'STM-2025-001',
    full_name: 'Thabo Molefe',
    grade: 9,
    class_name: '9B',
    dob: '2010-03-15',
    medical_info: { allergies: 'Peanuts', blood_type: 'O+', doctor: 'Dr Sithole, 011 807 1234' },
    emergency_contacts: [
      { name: 'Nomsa Molefe', relationship: 'Mother', phone: '+27 72 333 0001' },
      { name: 'David Molefe', relationship: 'Father', phone: '+27 72 333 0002' },
    ],
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'student-amahle',
    school_id: 'school-001',
    learner_number: 'STM-2025-002',
    full_name: 'Amahle Mokoena',
    grade: 9,
    class_name: '9B',
    dob: '2010-07-22',
    medical_info: { allergies: 'None', blood_type: 'A+' },
    emergency_contacts: [
      { name: 'Zanele Mokoena', relationship: 'Mother', phone: '+27 71 444 0001' },
    ],
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'student-naledi',
    school_id: 'school-001',
    learner_number: 'STM-2025-003',
    full_name: 'Naledi Khumalo',
    grade: 9,
    class_name: '9B',
    dob: '2010-11-05',
    medical_info: { allergies: 'Penicillin', blood_type: 'B+' },
    emergency_contacts: [
      { name: 'Bongani Khumalo', relationship: 'Father', phone: '+27 72 333 0002' },
    ],
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'student-sipho',
    school_id: 'school-001',
    learner_number: 'STM-2025-004',
    full_name: 'Sipho Pretorius',
    grade: 9,
    class_name: '9B',
    dob: '2010-02-18',
    medical_info: { allergies: 'None', blood_type: 'AB+' },
    emergency_contacts: [
      { name: 'Riana Pretorius', relationship: 'Mother', phone: '+27 82 555 0001' },
    ],
    created_at: '2024-01-20T08:00:00Z',
  },
  {
    id: 'student-liam',
    school_id: 'school-001',
    learner_number: 'STM-2025-005',
    full_name: 'Liam de Wet',
    grade: 9,
    class_name: '9B',
    dob: '2010-09-30',
    medical_info: { allergies: 'Dust mites', blood_type: 'O-', inhaler: 'Ventolin PRN' },
    emergency_contacts: [
      { name: 'Johan de Wet', relationship: 'Father', phone: '+27 83 666 0001' },
    ],
    created_at: '2024-01-20T08:00:00Z',
  },
];

// ─── PARENT-STUDENT LINKS ─────────────────────────────────────────────────────
export const mockLinks: ParentStudentLink[] = [
  { id: 'link-001', parent_id: 'user-parent-nomsa', student_id: 'student-thabo', relationship: 'mother' },
  { id: 'link-002', parent_id: 'user-parent-bongani', student_id: 'student-naledi', relationship: 'father' },
];

// ─── CLASSES ──────────────────────────────────────────────────────────────────
export const mockClasses: Class[] = [
  { id: 'class-9b', school_id: 'school-001', name: '9B', grade: 9, teacher_id: 'user-teacher-dlamini', academic_year: '2025' },
  { id: 'class-9a', school_id: 'school-001', name: '9A', grade: 9, teacher_id: 'user-teacher-nkosi', academic_year: '2025' },
];

// ─── SUBJECTS ─────────────────────────────────────────────────────────────────
export const mockSubjects: Subject[] = [
  { id: 'subj-maths', school_id: 'school-001', name: 'Mathematics', grade: 9, teacher_id: 'user-teacher-dlamini', class_id: 'class-9b' },
  { id: 'subj-history', school_id: 'school-001', name: 'History', grade: 9, teacher_id: 'user-teacher-nkosi', class_id: 'class-9b' },
  { id: 'subj-science', school_id: 'school-001', name: 'Life Sciences', grade: 9, teacher_id: 'user-teacher-hendricks', class_id: 'class-9b' },
  { id: 'subj-geo', school_id: 'school-001', name: 'Geography', grade: 9, teacher_id: 'user-teacher-vdberg', class_id: 'class-9b' },
  { id: 'subj-english', school_id: 'school-001', name: 'English FAL', grade: 9, teacher_id: 'user-teacher-dlamini', class_id: 'class-9b' },
  { id: 'subj-afrikaans', school_id: 'school-001', name: 'Afrikaans HL', grade: 9, teacher_id: 'user-teacher-vdberg', class_id: 'class-9b' },
];

// ─── RESULTS ──────────────────────────────────────────────────────────────────
export const mockResults: Result[] = [
  // Thabo
  { id: 'r-001', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-maths', teacher_id: 'user-teacher-dlamini', score: 72, max_score: 100, percentage: 72, assessment_type: 'test', assessment_name: 'Algebra Test 1', term: 2, academic_year: '2025', teacher_comment: 'Good work on equations. Keep practising fractions.', is_flagged: false, created_at: '2025-04-10T10:00:00Z' },
  { id: 'r-002', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-maths', teacher_id: 'user-teacher-dlamini', score: 68, max_score: 100, percentage: 68, assessment_type: 'classwork', assessment_name: 'Geometry Classwork', term: 2, academic_year: '2025', is_flagged: false, created_at: '2025-04-18T10:00:00Z' },
  { id: 'r-003', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-history', teacher_id: 'user-teacher-nkosi', score: 81, max_score: 100, percentage: 81, assessment_type: 'test', assessment_name: 'Colonialism Essay', term: 2, academic_year: '2025', teacher_comment: 'Excellent analysis. Well-structured arguments.', is_flagged: false, created_at: '2025-04-12T10:00:00Z' },
  { id: 'r-004', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-science', teacher_id: 'user-teacher-hendricks', score: 76, max_score: 100, percentage: 76, assessment_type: 'test', assessment_name: 'Cell Biology Test', term: 2, academic_year: '2025', is_flagged: false, created_at: '2025-04-15T10:00:00Z' },
  { id: 'r-005', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-geo', teacher_id: 'user-teacher-vdberg', score: 52, max_score: 100, percentage: 52, assessment_type: 'test', assessment_name: 'Climate Zones Test', term: 2, academic_year: '2025', teacher_comment: 'Thabo is struggling with map work. Extra support recommended.', is_flagged: true, flag_reason: 'Below pass mark — academic support needed', created_at: '2025-04-20T10:00:00Z' },
  { id: 'r-006', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-english', teacher_id: 'user-teacher-dlamini', score: 79, max_score: 100, percentage: 79, assessment_type: 'test', assessment_name: 'Comprehension Test', term: 2, academic_year: '2025', is_flagged: false, created_at: '2025-04-22T10:00:00Z' },
  { id: 'r-007', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-afrikaans', teacher_id: 'user-teacher-vdberg', score: 65, max_score: 100, percentage: 65, assessment_type: 'test', assessment_name: 'Begripstoets', term: 2, academic_year: '2025', is_flagged: false, created_at: '2025-04-25T10:00:00Z' },
  // Previous term results for trend
  { id: 'r-t1-001', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-maths', teacher_id: 'user-teacher-dlamini', score: 65, max_score: 100, percentage: 65, assessment_type: 'test', assessment_name: 'Term 1 Maths Test', term: 1, academic_year: '2025', is_flagged: false, created_at: '2025-02-10T10:00:00Z' },
  { id: 'r-t1-002', school_id: 'school-001', student_id: 'student-thabo', subject_id: 'subj-geo', teacher_id: 'user-teacher-vdberg', score: 58, max_score: 100, percentage: 58, assessment_type: 'test', assessment_name: 'Term 1 Geo Test', term: 1, academic_year: '2025', is_flagged: false, created_at: '2025-02-15T10:00:00Z' },
  // Naledi
  { id: 'r-008', school_id: 'school-001', student_id: 'student-naledi', subject_id: 'subj-maths', teacher_id: 'user-teacher-dlamini', score: 88, max_score: 100, percentage: 88, assessment_type: 'test', assessment_name: 'Algebra Test 1', term: 2, academic_year: '2025', teacher_comment: 'Excellent — top of the class!', is_flagged: false, created_at: '2025-04-10T10:00:00Z' },
  { id: 'r-009', school_id: 'school-001', student_id: 'student-naledi', subject_id: 'subj-science', teacher_id: 'user-teacher-hendricks', score: 91, max_score: 100, percentage: 91, assessment_type: 'test', assessment_name: 'Cell Biology Test', term: 2, academic_year: '2025', is_flagged: false, created_at: '2025-04-15T10:00:00Z' },
];

// ─── ASSIGNMENTS ──────────────────────────────────────────────────────────────
export const mockAssignments: Assignment[] = [
  {
    id: 'assign-001',
    school_id: 'school-001',
    teacher_id: 'user-teacher-dlamini',
    class_id: 'class-9b',
    subject_id: 'subj-maths',
    title: 'Algebra Problem Set — Chapter 7',
    description: 'Complete exercises 7.1 to 7.4 from the textbook. Show all working. Due before Friday period 1.',
    due_at: '2025-05-23T07:30:00Z',
    max_score: 50,
    assessment_type: 'homework',
    attachments: [{ name: 'Chapter7_Reference.pdf', url: '#', size: 1240000, type: 'pdf' }],
    is_published: true,
    created_at: '2025-05-19T10:00:00Z',
  },
  {
    id: 'assign-002',
    school_id: 'school-001',
    teacher_id: 'user-teacher-hendricks',
    class_id: 'class-9b',
    subject_id: 'subj-science',
    title: 'Photosynthesis Research Assignment',
    description: 'Research the process of photosynthesis and write a 500-word report. Include diagrams. Submit as PDF.',
    due_at: '2025-05-28T23:59:00Z',
    max_score: 100,
    assessment_type: 'project',
    attachments: [],
    is_published: true,
    created_at: '2025-05-14T10:00:00Z',
  },
  {
    id: 'assign-003',
    school_id: 'school-001',
    teacher_id: 'user-teacher-nkosi',
    class_id: 'class-9b',
    subject_id: 'subj-history',
    title: 'Cold War Source Analysis',
    description: 'Analyse the provided primary sources about the Cold War and answer the questions in your workbook.',
    due_at: '2025-05-22T15:00:00Z',
    max_score: 30,
    assessment_type: 'classwork',
    attachments: [{ name: 'ColdWar_Sources.pdf', url: '#', size: 890000, type: 'pdf' }],
    is_published: true,
    created_at: '2025-05-18T08:00:00Z',
  },
];

// ─── SUBMISSIONS ──────────────────────────────────────────────────────────────
export const mockSubmissions: Submission[] = [
  { id: 'sub-001', assignment_id: 'assign-002', student_id: 'student-thabo', school_id: 'school-001', file_urls: ['thabo_photosynthesis.pdf'], submitted_at: '2025-05-20T19:32:00Z', is_late: false, created_at: '2025-05-20T19:32:00Z' } as Submission & { created_at: string },
  { id: 'sub-002', assignment_id: 'assign-002', student_id: 'student-amahle', school_id: 'school-001', file_urls: ['amahle_photosynthesis.pdf'], submitted_at: '2025-05-21T08:15:00Z', is_late: false, score: 82, feedback: 'Excellent diagrams! Great work.', marked_at: '2025-05-21T14:00:00Z', marked_by: 'user-teacher-hendricks' } as Submission,
  { id: 'sub-003', assignment_id: 'assign-002', student_id: 'student-naledi', school_id: 'school-001', file_urls: ['naledi_photosynthesis.pdf'], submitted_at: '2025-05-14T21:05:00Z', is_late: false, score: 94, feedback: 'Outstanding — best in class!', marked_at: '2025-05-15T09:00:00Z', marked_by: 'user-teacher-hendricks' } as Submission,
  { id: 'sub-004', assignment_id: 'assign-001', student_id: 'student-liam', school_id: 'school-001', file_urls: ['liam_algebra.pdf'], submitted_at: '2025-05-22T20:45:00Z', is_late: true } as Submission,
];

// ─── MESSAGES ─────────────────────────────────────────────────────────────────
export const mockMessages: Message[] = [
  {
    id: 'msg-001',
    school_id: 'school-001',
    sender_id: 'user-teacher-dlamini',
    recipient_id: 'user-parent-nomsa',
    channel_type: 'direct',
    body: "Good afternoon Mrs Molefe. I wanted to discuss Thabo's recent Algebra test result. He scored 72%, which is good, but I believe he can do better. Could we schedule a meeting?",
    attachments: [],
    is_read: true,
    read_at: '2025-05-19T14:30:00Z',
    created_at: '2025-05-19T13:45:00Z',
  },
  {
    id: 'msg-002',
    school_id: 'school-001',
    sender_id: 'user-parent-nomsa',
    recipient_id: 'user-teacher-dlamini',
    channel_type: 'direct',
    body: "Thank you Mrs Dlamini. Yes, I'd love to meet. I've noticed Thabo has been a bit distracted lately. When are you available?",
    attachments: [],
    is_read: true,
    read_at: '2025-05-19T15:05:00Z',
    created_at: '2025-05-19T14:55:00Z',
  },
  {
    id: 'msg-003',
    school_id: 'school-001',
    sender_id: 'user-teacher-dlamini',
    recipient_id: 'user-parent-nomsa',
    channel_type: 'direct',
    body: "I'm available Thursday 22 May at 14:00 or Friday 23 May at 11:00. Would either of those work for you?",
    attachments: [],
    is_read: false,
    created_at: '2025-05-19T15:30:00Z',
  },
  {
    id: 'msg-004',
    school_id: 'school-001',
    sender_id: 'user-principal',
    recipient_id: 'user-parent-nomsa',
    channel_type: 'bulletin',
    body: "Dear Parents, please be reminded that Term 2 school fees are due by 31 May 2025. Families experiencing financial difficulty are encouraged to contact the finance office.",
    attachments: [],
    is_read: false,
    created_at: '2025-05-15T09:00:00Z',
  },
  {
    id: 'msg-005',
    school_id: 'school-001',
    sender_id: 'user-teacher-hendricks',
    recipient_id: 'user-student-thabo',
    channel_type: 'direct',
    body: "Hi Thabo, well done on submitting your photosynthesis assignment! I'm marking it now. Keep it up!",
    attachments: [],
    is_read: false,
    created_at: '2025-05-21T10:15:00Z',
  },
];

// ─── BULLETINS ────────────────────────────────────────────────────────────────
export const mockBulletins: Bulletin[] = [
  {
    id: 'bull-001',
    school_id: 'school-001',
    author_id: 'user-principal',
    title: '🎉 St Mary\'s Wins the Gauteng Schools Debating Championship!',
    body: "We are incredibly proud to announce that our Grade 11 debating team has won the Gauteng Schools Debating Championship for the third consecutive year! The team will represent Gauteng at the National Schools Championships in Cape Town next month. Congratulations to all team members and coaches!",
    target_grades: [],
    read_count: 287,
    total_recipients: 312,
    is_emergency: false,
    created_at: '2025-05-20T08:00:00Z',
  },
  {
    id: 'bull-002',
    school_id: 'school-001',
    author_id: 'user-principal',
    title: '⚠️ Term 2 Exam Timetable Now Available',
    body: "The Term 2 examination timetable has been published. Exams will run from 16 June to 27 June 2025. Please ensure all learners are aware of their exam schedule. The full timetable is available on the school website and the Skooled app under Calendar.",
    target_grades: [],
    read_count: 198,
    total_recipients: 312,
    is_emergency: false,
    created_at: '2025-05-18T09:00:00Z',
  },
  {
    id: 'bull-003',
    school_id: 'school-001',
    author_id: 'user-teacher-dlamini',
    title: 'Grade 9 Maths: Extra Lessons This Week',
    body: "Attention Grade 9 learners: There will be extra Maths lessons this Tuesday and Thursday from 14:00 to 15:30 in Room 14. These sessions will focus on algebraic expressions and equations in preparation for the upcoming exam. Attendance is strongly encouraged.",
    target_grades: [9],
    read_count: 42,
    total_recipients: 67,
    is_emergency: false,
    created_at: '2025-05-17T11:00:00Z',
  },
  {
    id: 'bull-004',
    school_id: 'school-001',
    author_id: 'user-principal',
    title: '🚌 Grade 9B Science Museum Trip — Reminders',
    body: "Reminder: The Grade 9B trip to Sci-Bono Discovery Centre is on Friday 23 May 2025. The bus departs at 07:30 from the main gate. Learners must wear full school uniform, bring a packed lunch, and have their consent form signed. Emergency contact numbers have been shared with teachers. All parents will receive live GPS updates via the Skooled app.",
    target_grades: [9],
    read_count: 28,
    total_recipients: 30,
    is_emergency: false,
    created_at: '2025-05-19T08:00:00Z',
  },
];

// ─── ATTENDANCE ───────────────────────────────────────────────────────────────
const today = new Date('2025-05-22');
export const mockAttendance: AttendanceRecord[] = [
  { id: 'att-001', school_id: 'school-001', student_id: 'student-thabo', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-19', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-19T08:00:00Z' },
  { id: 'att-002', school_id: 'school-001', student_id: 'student-thabo', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-20', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-20T08:00:00Z' },
  { id: 'att-003', school_id: 'school-001', student_id: 'student-thabo', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-21', period: 1, status: 'late', note: 'Traffic delay', parent_notified: true, created_at: '2025-05-21T08:30:00Z' },
  { id: 'att-004', school_id: 'school-001', student_id: 'student-thabo', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-22', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-22T08:00:00Z' },
  { id: 'att-005', school_id: 'school-001', student_id: 'student-amahle', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-22', period: 1, status: 'absent', parent_notified: true, created_at: '2025-05-22T08:00:00Z' },
  { id: 'att-006', school_id: 'school-001', student_id: 'student-naledi', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-22', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-22T08:00:00Z' },
  { id: 'att-007', school_id: 'school-001', student_id: 'student-sipho', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-22', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-22T08:00:00Z' },
  { id: 'att-008', school_id: 'school-001', student_id: 'student-liam', teacher_id: 'user-teacher-dlamini', class_id: 'class-9b', date: '2025-05-22', period: 1, status: 'present', parent_notified: false, created_at: '2025-05-22T08:00:00Z' },
];

// ─── PAYMENTS ─────────────────────────────────────────────────────────────────
export const mockPayments: Payment[] = [
  {
    id: 'pay-001',
    school_id: 'school-001',
    student_id: 'student-thabo',
    parent_id: 'user-parent-nomsa',
    amount_zar: 6800,
    payment_type: 'school_fees',
    description: 'Term 2 School Fees — Thabo Molefe (Grade 9B)',
    status: 'overdue',
    due_date: '2025-05-01',
    term: 2,
    created_at: '2025-04-01T08:00:00Z',
  },
  {
    id: 'pay-002',
    school_id: 'school-001',
    student_id: 'student-thabo',
    parent_id: 'user-parent-nomsa',
    amount_zar: 450,
    payment_type: 'trip',
    description: 'Grade 9B Sci-Bono Discovery Centre Trip',
    status: 'pending',
    due_date: '2025-05-21',
    term: 2,
    created_at: '2025-05-10T08:00:00Z',
  },
  {
    id: 'pay-003',
    school_id: 'school-001',
    student_id: 'student-thabo',
    parent_id: 'user-parent-nomsa',
    amount_zar: 5500,
    payment_type: 'school_fees',
    description: 'Term 1 School Fees — Thabo Molefe',
    status: 'paid',
    due_date: '2025-02-01',
    paid_at: '2025-01-28T10:00:00Z',
    gateway_ref: 'PF-2025-001-T1',
    term: 1,
    created_at: '2025-01-01T08:00:00Z',
  },
];

// ─── TUCK SHOP ────────────────────────────────────────────────────────────────
export const mockTuckShopItems: TuckShopItem[] = [
  { id: 'tuck-001', school_id: 'school-001', name: 'Cheese & Tomato Roll', description: 'Freshly baked white roll', price_zar: 18, category: 'meal', is_available: true, max_daily_orders: 80, emoji: '🥪' },
  { id: 'tuck-002', school_id: 'school-001', name: 'Fruit Salad Cup', description: 'Seasonal fresh fruit', price_zar: 12, category: 'healthy', is_available: true, max_daily_orders: 60, emoji: '🍎' },
  { id: 'tuck-003', school_id: 'school-001', name: 'Juice Box (250ml)', description: 'Apple or Orange', price_zar: 8, category: 'drink', is_available: true, max_daily_orders: 100, emoji: '🧃' },
  { id: 'tuck-004', school_id: 'school-001', name: 'Hot Dog', description: 'Vienna sausage in a toasted roll', price_zar: 22, category: 'meal', is_available: true, max_daily_orders: 50, emoji: '🌭' },
  { id: 'tuck-005', school_id: 'school-001', name: 'Oats Bar', description: 'Honey & oat energy bar', price_zar: 10, category: 'snack', is_available: true, max_daily_orders: 100, emoji: '🍫' },
];

export const mockTuckShopOrders: TuckShopOrder[] = [
  {
    id: 'order-001',
    school_id: 'school-001',
    student_id: 'student-thabo',
    parent_id: 'user-parent-nomsa',
    items: [
      { item_id: 'tuck-001', name: 'Cheese & Tomato Roll', price_zar: 18, quantity: 1 },
      { item_id: 'tuck-003', name: 'Juice Box', price_zar: 8, quantity: 1 },
    ],
    total_zar: 26,
    order_date: '2025-05-22',
    status: 'ready',
    created_at: '2025-05-22T07:00:00Z',
  },
];

// ─── TRIP ─────────────────────────────────────────────────────────────────────
export const mockTrip: Trip = {
  id: 'trip-001',
  school_id: 'school-001',
  name: 'Grade 9B Science Museum Trip',
  description: 'Educational visit to Sci-Bono Discovery Centre, Newtown.',
  destination: 'Sci-Bono Discovery Centre, Newtown, Johannesburg',
  trip_date: '2025-05-23',
  return_date: '2025-05-23',
  cost_per_learner: 450,
  teacher_in_charge: 'user-teacher-hendricks',
  student_ids: ['student-thabo', 'student-amahle', 'student-naledi', 'student-sipho', 'student-liam'],
  status: 'active',
  last_lat: -26.2041,
  last_lng: 28.0473,
  last_location_update: new Date().toISOString(),
  current_milestone: 'departed',
  panic_alert: false,
  created_at: '2025-05-01T08:00:00Z',
};

// Route waypoints from St Mary's (Sandton) to Sci-Bono (Newtown)
export const tripRoute: [number, number][] = [
  [-26.1080, 28.0567], // St Mary's College area (Sandton)
  [-26.1200, 28.0500],
  [-26.1400, 28.0480],
  [-26.1600, 28.0460],
  [-26.1800, 28.0450],
  [-26.1950, 28.0440],
  [-26.2041, 28.0473], // Johannesburg CBD
  [-26.2050, 28.0420],
  [-26.2060, 28.0380],
  [-26.2072, 28.0330], // Sci-Bono Discovery Centre (Newtown)
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
export const mockEvents: Event[] = [
  { id: 'evt-001', school_id: 'school-001', title: 'Grade 9B Science Museum Trip', event_type: 'trip', start_at: '2025-05-23T07:30:00Z', end_at: '2025-05-23T16:00:00Z', target_grades: [9], description: 'Sci-Bono Discovery Centre, Newtown', created_by: 'user-principal' },
  { id: 'evt-002', school_id: 'school-001', title: 'Term 2 Exams Begin', event_type: 'exam', start_at: '2025-06-16T08:00:00Z', target_grades: [], description: 'All grades — exam timetable on school website', created_by: 'user-principal' },
  { id: 'evt-003', school_id: 'school-001', title: 'Youth Day — Public Holiday', event_type: 'holiday', start_at: '2025-06-16T00:00:00Z', target_grades: [], description: 'School closed', created_by: 'user-principal' },
  { id: 'evt-004', school_id: 'school-001', title: 'Parents Evening — Grades 9 & 10', event_type: 'parent_evening', start_at: '2025-06-05T17:00:00Z', end_at: '2025-06-05T20:00:00Z', target_grades: [9, 10], description: 'Book your slot via the Skooled app', created_by: 'user-principal' },
  { id: 'evt-005', school_id: 'school-001', title: 'Inter-House Athletics Day', event_type: 'sports', start_at: '2025-05-30T08:00:00Z', end_at: '2025-05-30T15:00:00Z', target_grades: [], description: 'Sandton Sports Complex', created_by: 'user-principal' },
  { id: 'evt-006', school_id: 'school-001', title: 'Term 2 Ends', event_type: 'holiday', start_at: '2025-06-27T12:00:00Z', target_grades: [], description: 'Last day of Term 2', created_by: 'user-principal' },
  { id: 'evt-007', school_id: 'school-001', title: 'Grade 9 Maths Extra Lessons', event_type: 'general', start_at: '2025-05-27T14:00:00Z', end_at: '2025-05-27T15:30:00Z', target_grades: [9], description: 'Room 14 — Algebraic expressions', created_by: 'user-teacher-dlamini' },
  { id: 'evt-008', school_id: 'school-001', title: 'Grade 9 Maths Extra Lessons', event_type: 'general', start_at: '2025-05-29T14:00:00Z', end_at: '2025-05-29T15:30:00Z', target_grades: [9], description: 'Room 14 — Equations', created_by: 'user-teacher-dlamini' },
];

// ─── LIBRARY ──────────────────────────────────────────────────────────────────
export const mockLibraryItems: LibraryItem[] = [
  { id: 'lib-001', school_id: 'school-001', teacher_id: 'user-teacher-dlamini', subject_id: 'subj-maths', title: 'Algebra — Chapter 7 Revision Notes', material_type: 'notes', grade: 9, term: 2, created_at: '2025-05-10T10:00:00Z' },
  { id: 'lib-002', school_id: 'school-001', teacher_id: 'user-teacher-dlamini', subject_id: 'subj-maths', title: '2024 Grade 9 Mathematics Past Paper (Term 2)', material_type: 'past_paper', grade: 9, term: 2, created_at: '2025-05-01T10:00:00Z' },
  { id: 'lib-003', school_id: 'school-001', teacher_id: 'user-teacher-dlamini', subject_id: 'subj-maths', title: 'Equations & Inequalities Study Guide', material_type: 'study_guide', grade: 9, term: 2, created_at: '2025-04-20T10:00:00Z' },
  { id: 'lib-004', school_id: 'school-001', teacher_id: 'user-teacher-hendricks', subject_id: 'subj-science', title: 'Cell Biology — Revision Video (Khan Academy)', material_type: 'video', external_url: 'https://www.khanacademy.org', grade: 9, term: 2, created_at: '2025-05-05T10:00:00Z' },
  { id: 'lib-005', school_id: 'school-001', teacher_id: 'user-teacher-hendricks', subject_id: 'subj-science', title: 'Life Sciences Textbook — Chapters 4–6', material_type: 'document', grade: 9, term: 2, created_at: '2025-04-25T10:00:00Z' },
  { id: 'lib-006', school_id: 'school-001', teacher_id: 'user-teacher-nkosi', subject_id: 'subj-history', title: 'Cold War Primary Sources Pack', material_type: 'document', grade: 9, term: 2, created_at: '2025-05-12T10:00:00Z' },
  { id: 'lib-007', school_id: 'school-001', teacher_id: 'user-teacher-nkosi', subject_id: 'subj-history', title: 'How to Analyse a Historical Source — Guide', material_type: 'research_guide', grade: 9, term: 2, created_at: '2025-05-08T10:00:00Z' },
  { id: 'lib-008', school_id: 'school-001', teacher_id: 'user-teacher-vdberg', subject_id: 'subj-geo', title: 'Climate Zones & Biomes — Study Guide', material_type: 'study_guide', grade: 9, term: 2, created_at: '2025-05-14T10:00:00Z' },
  { id: 'lib-009', school_id: 'school-001', teacher_id: 'user-teacher-vdberg', subject_id: 'subj-geo', title: '2024 Geography Past Paper (Term 2)', material_type: 'past_paper', grade: 9, term: 2, created_at: '2025-04-30T10:00:00Z' },
  { id: 'lib-010', school_id: 'school-001', teacher_id: 'user-teacher-dlamini', subject_id: 'subj-english', title: 'Novel Study: "Long Walk to Freedom" — Notes', material_type: 'notes', grade: 9, term: 2, created_at: '2025-05-02T10:00:00Z' },
];

// ─── DISCIPLINARY ─────────────────────────────────────────────────────────────
export const mockCases: DisciplinaryCase[] = [
  {
    id: 'case-001',
    school_id: 'school-001',
    student_id: 'student-sipho',
    reporter_id: 'user-teacher-nkosi',
    case_type: 'misconduct',
    description: 'Sipho was involved in a verbal altercation with a Grade 8 learner during break. Both learners have been spoken to separately. Sipho was reminded of the school\'s code of conduct regarding respectful behaviour.',
    status: 'open',
    evidence_urls: [],
    parent_notified: true,
    created_at: '2025-05-20T10:30:00Z',
  },
];

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
export const mockNotifications: Notification[] = [
  { id: 'notif-001', user_id: 'user-parent-nomsa', school_id: 'school-001', title: 'New message from Mrs Dlamini', body: 'Mrs Dlamini sent you a message about Thabo\'s progress.', notification_type: 'message', is_read: false, created_at: '2025-05-19T15:30:00Z' },
  { id: 'notif-002', user_id: 'user-parent-nomsa', school_id: 'school-001', title: 'Thabo was late today', body: 'Thabo was marked late for Period 1 on 21 May. Note: Traffic delay.', notification_type: 'attendance', is_read: true, created_at: '2025-05-21T08:35:00Z' },
  { id: 'notif-003', user_id: 'user-parent-nomsa', school_id: 'school-001', title: 'Payment overdue', body: 'Term 2 school fees of R6,800 were due on 1 May. Please pay as soon as possible.', notification_type: 'payment', is_read: false, created_at: '2025-05-05T09:00:00Z' },
  { id: 'notif-004', user_id: 'user-parent-nomsa', school_id: 'school-001', title: 'Geography result added', body: 'Thabo received 52% for Climate Zones Test. Geography requires attention.', notification_type: 'result', is_read: false, created_at: '2025-04-20T11:00:00Z' },
  { id: 'notif-005', user_id: 'user-student-thabo', school_id: 'school-001', title: 'Assignment feedback', body: 'Ms Hendricks has marked your Photosynthesis assignment. Check your results!', notification_type: 'result', is_read: false, created_at: '2025-05-21T14:05:00Z' },
];

// ─── WALLETS ──────────────────────────────────────────────────────────────────
export const mockWallet: Wallet = {
  id: 'wallet-001',
  student_id: 'student-thabo',
  school_id: 'school-001',
  balance_zar: 85.50,
  updated_at: '2025-05-22T07:05:00Z',
};

// ─── TEACHER TIMETABLE ────────────────────────────────────────────────────────
export const mockTimetable = [
  { period: 1, time: '07:30 – 08:20', subject: 'Mathematics', class: '9B', room: '14' },
  { period: 2, time: '08:20 – 09:10', subject: 'Mathematics', class: '8A', room: '14' },
  { period: 3, time: '09:10 – 10:00', subject: 'English FAL', class: '9B', room: '14' },
  { period: 4, time: '10:30 – 11:20', subject: 'Mathematics', class: '9A', room: '14' },
  { period: 5, time: '11:20 – 12:10', subject: 'English FAL', class: '8B', room: '12' },
  { period: 6, time: '13:00 – 13:50', subject: 'Free Period', class: '', room: '' },
  { period: 7, time: '13:50 – 14:40', subject: 'Extra Lessons', class: '9 Maths', room: '14' },
];

// ─── HELPER: Get user by ID ────────────────────────────────────────────────────
export const getUserById = (id: string): User | undefined =>
  mockUsers.find(u => u.id === id);

export const getStudentById = (id: string): Student | undefined =>
  mockStudents.find(s => s.id === id);

export const getSubjectById = (id: string): Subject | undefined =>
  mockSubjects.find(s => s.id === id);

export const getResultsForStudent = (studentId: string): Result[] =>
  mockResults.filter(r => r.student_id === studentId);

export const getSubjectAverage = (results: Result[]): number => {
  if (!results.length) return 0;
  return Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length);
};

export const getSubmissionsForAssignment = (assignmentId: string): Submission[] =>
  mockSubmissions.filter(s => s.assignment_id === assignmentId);

export const getAttendanceRate = (studentId: string): number => {
  const records = mockAttendance.filter(a => a.student_id === studentId);
  if (!records.length) return 100;
  const present = records.filter(a => a.status === 'present' || a.status === 'late').length;
  return Math.round((present / records.length) * 100);
};
