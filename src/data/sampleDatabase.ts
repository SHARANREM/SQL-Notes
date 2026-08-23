import { TableColumn } from '../types';

export interface TeacherRecord {
  TeacherID: number;
  TeacherName: string;
  Gender: string;
  Email: string | null;
  Phone: string | null;
  Department: string;
  HireDate: string;
  Salary: number;
}

export interface StudentSubjectRecord {
  SubjectID: number;
  SubjectName: string;
  TeacherID: number;
  TotalCredits: number;
  MaxMarks: number;
}

export interface StudentClassRecord {
  StudentID: number;
  FirstName: string;
  LastName: string;
  Gender: string;
  ClassGrade: string;
  Section: string;
  DateOfBirth: string;
  City: string;
  AdmissionYear: number;
  // Computed / convenience fields for legacy queries
  roll_no?: number;
  name?: string;
  age?: number;
  gender?: string;
  department?: string | null;
  city?: string;
  marks?: number | null;
  dob?: string;
}

export interface StudentAttendanceRecord {
  AttendanceID: number;
  StudentID: number;
  AttendanceDate: string;
  Status: 'Present' | 'Absent' | 'On Leave';
  Remarks: string | null;
}

export interface StudentMarklistRecord {
  MarkID: number;
  StudentID: number;
  SubjectID: number;
  ExamTerm: 'Quarterly' | 'Half-Yearly' | 'Annual';
  MarksObtained: number | null;
  MaxMarks: number;
  Grade: string | null;
}

// -------------------------------------------------------------
// TABLE SCHEMAS (DDL METADATA)
// -------------------------------------------------------------

export const TEACHERS_TABLE_COLUMNS: TableColumn[] = [
  { name: 'TeacherID', type: 'INT', isKey: true, nullable: false, description: 'Primary Key - Unique Faculty Identifier' },
  { name: 'TeacherName', type: 'VARCHAR(50)', nullable: false, description: 'Full Name of the Teacher' },
  { name: 'Gender', type: 'VARCHAR(10)', nullable: false, description: 'Male / Female' },
  { name: 'Email', type: 'VARCHAR(100)', nullable: true, description: 'Official Institutional Email' },
  { name: 'Phone', type: 'VARCHAR(20)', nullable: true, description: 'Contact Mobile Number' },
  { name: 'Department', type: 'VARCHAR(40)', nullable: false, description: 'Academic Department' },
  { name: 'HireDate', type: 'DATE', nullable: false, description: 'Date of joining (YYYY-MM-DD)' },
  { name: 'Salary', type: 'DECIMAL(10,2)', nullable: false, description: 'Monthly base salary (INR)' },
];

export const STUDENT_SUBJECT_TABLE_COLUMNS: TableColumn[] = [
  { name: 'SubjectID', type: 'INT', isKey: true, nullable: false, description: 'Primary Key - Unique Course Code' },
  { name: 'SubjectName', type: 'VARCHAR(60)', nullable: false, description: 'Title of the Academic Subject' },
  { name: 'TeacherID', type: 'INT', nullable: false, description: 'Foreign Key referencing Teachers(TeacherID)' },
  { name: 'TotalCredits', type: 'INT', nullable: false, description: 'Credit weightage (2 to 4 credits)' },
  { name: 'MaxMarks', type: 'INT', nullable: false, description: 'Maximum evaluable score (100)' },
];

export const STUDENT_CLASS_TABLE_COLUMNS: TableColumn[] = [
  { name: 'StudentID', type: 'INT', isKey: true, nullable: false, description: 'Primary Key - Unique Student Roll ID (1001-1100)' },
  { name: 'FirstName', type: 'VARCHAR(50)', nullable: false, description: 'Given Student First Name' },
  { name: 'LastName', type: 'VARCHAR(50)', nullable: false, description: 'Surname / Family Initial' },
  { name: 'Gender', type: 'VARCHAR(10)', nullable: false, description: 'Male / Female' },
  { name: 'ClassGrade', type: 'VARCHAR(15)', nullable: false, description: 'Standard (Class 10, Class 11, Class 12)' },
  { name: 'Section', type: 'CHAR(1)', nullable: false, description: 'Section Division (A, B, C)' },
  { name: 'DateOfBirth', type: 'DATE', nullable: false, description: 'Birth Date (YYYY-MM-DD)' },
  { name: 'City', type: 'VARCHAR(50)', nullable: false, description: 'Domicile City of Residence' },
  { name: 'AdmissionYear', type: 'INT', nullable: false, description: 'Enrolled Academic Year (2021-2024)' },
];

export const STUDENT_ATTENDANCE_TABLE_COLUMNS: TableColumn[] = [
  { name: 'AttendanceID', type: 'INT', isKey: true, nullable: false, description: 'Primary Key - Attendance Record Sequence' },
  { name: 'StudentID', type: 'INT', nullable: false, description: 'Foreign Key referencing StudentClass(StudentID)' },
  { name: 'AttendanceDate', type: 'DATE', nullable: false, description: 'Date of Roll Call (YYYY-MM-DD)' },
  { name: 'Status', type: 'VARCHAR(15)', nullable: false, description: 'Present / Absent / On Leave' },
  { name: 'Remarks', type: 'VARCHAR(100)', nullable: true, description: 'Medical Leave, Sports Duty, Late, or NULL' },
];

export const STUDENT_MARKLIST_TABLE_COLUMNS: TableColumn[] = [
  { name: 'MarkID', type: 'INT', isKey: true, nullable: false, description: 'Primary Key - Mark Ledger ID' },
  { name: 'StudentID', type: 'INT', nullable: false, description: 'Foreign Key referencing StudentClass(StudentID)' },
  { name: 'SubjectID', type: 'INT', nullable: false, description: 'Foreign Key referencing StudentSubject(SubjectID)' },
  { name: 'ExamTerm', type: 'VARCHAR(25)', nullable: false, description: 'Quarterly / Half-Yearly / Annual' },
  { name: 'MarksObtained', type: 'DECIMAL(5,2)', nullable: true, description: 'Score scored (0 to 100, NULL if Absent)' },
  { name: 'MaxMarks', type: 'DECIMAL(5,2)', nullable: false, description: 'Maximum possible marks (100.00)' },
  { name: 'Grade', type: 'VARCHAR(5)', nullable: true, description: 'Letter Grade (A+, A, B, C, F, NULL)' },
];

// -------------------------------------------------------------
// SEED DATA RECORDS (100s of realistic data records)
// -------------------------------------------------------------

export const SAMPLE_TEACHERS: TeacherRecord[] = [
  { TeacherID: 1, TeacherName: 'Dr. Radhakrishnan S', Gender: 'Male', Email: 'radhakrishnan@school.edu', Phone: '9840112233', Department: 'Mathematics', HireDate: '2015-06-01', Salary: 65000 },
  { TeacherID: 2, TeacherName: 'Mrs. Anandhi Sundaram', Gender: 'Female', Email: 'anandhi.s@school.edu', Phone: '9840223344', Department: 'Computer Science', HireDate: '2017-08-15', Salary: 58000 },
  { TeacherID: 3, TeacherName: 'Mr. Arvind Swamy', Gender: 'Male', Email: 'arvind.swamy@school.edu', Phone: '9840334455', Department: 'Physics', HireDate: '2016-04-10', Salary: 62000 },
  { TeacherID: 4, TeacherName: 'Dr. Meenakshi Sundaram', Gender: 'Female', Email: 'meenakshi.s@school.edu', Phone: '9840445566', Department: 'Chemistry', HireDate: '2014-01-05', Salary: 70000 },
  { TeacherID: 5, TeacherName: 'Mrs. Kavitha Raman', Gender: 'Female', Email: 'kavitha.r@school.edu', Phone: '9840556677', Department: 'English', HireDate: '2018-09-20', Salary: 54000 },
  { TeacherID: 6, TeacherName: 'Mr. Rajesh Nambiar', Gender: 'Male', Email: 'rajesh.n@school.edu', Phone: '9840667788', Department: 'Biology', HireDate: '2019-02-12', Salary: 52000 },
  { TeacherID: 7, TeacherName: 'Mrs. Subhashini K', Gender: 'Female', Email: 'subhashini.k@school.edu', Phone: '9840778899', Department: 'Social Science', HireDate: '2016-11-01', Salary: 59000 },
  { TeacherID: 8, TeacherName: 'Mr. Harish Kumar', Gender: 'Male', Email: 'harish.k@school.edu', Phone: '9840889900', Department: 'Commerce', HireDate: '2018-05-18', Salary: 56000 },
  { TeacherID: 9, TeacherName: 'Dr. Shalini Venkat', Gender: 'Female', Email: 'shalini.v@school.edu', Phone: '9840990011', Department: 'AI & Data Science', HireDate: '2020-07-01', Salary: 64000 },
  { TeacherID: 10, TeacherName: 'Mr. Venkatraman G', Gender: 'Male', Email: 'venkat.g@school.edu', Phone: null, Department: 'Physical Education', HireDate: '2015-03-25', Salary: 48000 },
  { TeacherID: 11, TeacherName: 'Mrs. Deepa Balaji', Gender: 'Female', Email: 'deepa.b@school.edu', Phone: '9841112233', Department: 'Economics', HireDate: '2019-10-15', Salary: 53000 },
  { TeacherID: 12, TeacherName: 'Mr. Prakash Chandran', Gender: 'Male', Email: null, Phone: '9841223344', Department: 'Environmental Science', HireDate: '2021-01-10', Salary: 45000 },
];

export const SAMPLE_SUBJECTS: StudentSubjectRecord[] = [
  { SubjectID: 201, SubjectName: 'Mathematics - Advanced', TeacherID: 1, TotalCredits: 4, MaxMarks: 100 },
  { SubjectID: 202, SubjectName: 'Computer Science & Python', TeacherID: 2, TotalCredits: 4, MaxMarks: 100 },
  { SubjectID: 203, SubjectName: 'Physics Mechanics & Optics', TeacherID: 3, TotalCredits: 3, MaxMarks: 100 },
  { SubjectID: 204, SubjectName: 'Chemistry & Lab Practicals', TeacherID: 4, TotalCredits: 3, MaxMarks: 100 },
  { SubjectID: 205, SubjectName: 'English Literature & Composition', TeacherID: 5, TotalCredits: 2, MaxMarks: 100 },
  { SubjectID: 206, SubjectName: 'Biology & Genetics', TeacherID: 6, TotalCredits: 3, MaxMarks: 100 },
  { SubjectID: 207, SubjectName: 'Social Science & History', TeacherID: 7, TotalCredits: 2, MaxMarks: 100 },
  { SubjectID: 208, SubjectName: 'Accountancy & Business Studies', TeacherID: 8, TotalCredits: 4, MaxMarks: 100 },
  { SubjectID: 209, SubjectName: 'AI & Data Fundamentals', TeacherID: 9, TotalCredits: 3, MaxMarks: 100 },
  { SubjectID: 210, SubjectName: 'Economics & Statistics', TeacherID: 11, TotalCredits: 3, MaxMarks: 100 },
];

const FIRST_NAMES = [
  'Arun', 'Priya', 'Rahul', 'Ananya', 'Rohan', 'Sneha', 'Vikram', 'Pooja', 'Karthik', 'Meera',
  'Aditya', 'Divya', 'Siddharth', 'Nandhini', 'Gautam', 'Janani', 'Manoj', 'Aarthi', 'Suresh', 'Swetha',
  'Deepak', 'Keerthana', 'Farhan', 'Shreya', 'Pranav', 'Lakshmi', 'Naveen', 'Pavithra', 'Sanjay', 'Harini',
  'Akash', 'Bhavana', 'Dinesh', 'Lavanya', 'Eshwar', 'Madhumitha', 'Ganesh', 'Monika', 'Hemant', 'Nithya',
  'Indrajit', 'Preethi', 'Jagan', 'Radha', 'Kamalesh', 'Rashmi', 'Lokesh', 'Sai Priya', 'Manikandan', 'Samyuktha',
  'Nilesh', 'Saranya', 'Omkar', 'Soundarya', 'Pradeep', 'Sunita', 'Raghav', 'Tejaswini', 'Sachin', 'Urmila',
  'Tanmay', 'Vaishnavi', 'Umesh', 'Varsha', 'Varun', 'Vidya', 'Yash', 'Yamini', 'Zeeshan', 'Abinaya',
  'Balaji', 'Charulatha', 'Dharun', 'Gayathri', 'Hariharan', 'Hemalatha', 'Jayant', 'Kalyani', 'Kishore', 'Leela',
  'Mithun', 'Mythili', 'Niranjan', 'Nirmala', 'Parthiban', 'Padmashree', 'Rohit', 'Revathi', 'Sai Saran', 'Sandhya',
  'Santhosh', 'Shalini', 'Saravanan', 'Sindhu', 'Tarun', 'Thenmozhi', 'Vignesh', 'Vasanthi', 'Yogesh', 'Yuvasri',
];

const LAST_NAMES = [
  'Kumar', 'Sharma', 'Verma', 'Iyer', 'Gupta', 'Patel', 'Singh', 'Reddy', 'Raja', 'Nair',
  'Sundaram', 'Natarajan', 'Subramanian', 'Krishnan', 'Menon', 'Rao', 'Deshmukh', 'Joshi', 'Chopra', 'Banerjee',
  'Chatterjee', 'Dutta', 'Bose', 'Mukherjee', 'Pillai', 'Shetty', 'Hegde', 'Gowda', 'Naidu', 'Chowdary',
];

const CITIES = [
  'Chennai', 'Bengaluru', 'Hyderabad', 'Mumbai', 'Delhi', 'Kolkata', 'Pune', 'Coimbatore', 'Madurai', 'Trichy',
  'Salem', 'Kochi', 'Trivandrum', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Visakhapatnam', 'Mysuru', 'Mangalore',
];

const CLASSES = ['Class 10', 'Class 11', 'Class 12'];
const SECTIONS = ['A', 'B', 'C'];

// Generate 100 comprehensive student records
export const SAMPLE_STUDENT_CLASS: StudentClassRecord[] = Array.from({ length: 100 }, (_, idx) => {
  const studentId = 1001 + idx;
  const firstName = FIRST_NAMES[idx % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(idx * 3 + 1) % LAST_NAMES.length];
  const isFemale = idx % 2 === 1;
  const gender = isFemale ? 'Female' : 'Male';
  const grade = CLASSES[idx % 3];
  const section = SECTIONS[idx % 3];
  const city = CITIES[(idx * 7) % CITIES.length];
  
  // Birth year between 2005 and 2009 based on class grade
  const birthYear = grade === 'Class 12' ? 2006 : grade === 'Class 11' ? 2007 : 2008;
  const birthMonth = String((idx % 12) + 1).padStart(2, '0');
  const birthDay = String(((idx * 5) % 28) + 1).padStart(2, '0');
  const dateOfBirth = `${birthYear}-${birthMonth}-${birthDay}`;
  
  const admissionYear = 2021 + (idx % 4);

  // Legacy mappings for queries that run on students table
  const deptList = ['CS', 'IT', 'DS', 'AI', 'Commerce', 'Science'];
  const legacyDept = idx === 9 ? null : deptList[idx % deptList.length];
  const legacyMarks = idx === 9 ? null : Number((55 + ((idx * 13) % 43) + (idx % 2 === 0 ? 2 : 0)).toFixed(1));
  const age = 2024 - birthYear;

  return {
    StudentID: studentId,
    FirstName: firstName,
    LastName: lastName,
    Gender: gender,
    ClassGrade: grade,
    Section: section,
    DateOfBirth: dateOfBirth,
    City: city,
    AdmissionYear: admissionYear,
    // Alias compatibility
    roll_no: studentId,
    name: `${firstName} ${lastName}`,
    age,
    gender: gender === 'Male' ? 'M' : 'F',
    department: legacyDept,
    city,
    marks: legacyMarks,
    dob: dateOfBirth,
  };
});

// Generate 180 Student Attendance records
export const SAMPLE_STUDENT_ATTENDANCE: StudentAttendanceRecord[] = (() => {
  const records: StudentAttendanceRecord[] = [];
  let attId = 3001;
  const dates = ['2024-03-01', '2024-03-02', '2024-03-03', '2024-03-04', '2024-03-05', '2024-03-06'];

  for (let sIdx = 0; sIdx < 30; sIdx++) {
    const studentId = 1001 + sIdx;
    for (const d of dates) {
      const hash = (studentId * 17 + d.charCodeAt(9)) % 10;
      let status: 'Present' | 'Absent' | 'On Leave' = 'Present';
      let remarks: string | null = null;

      if (hash === 7) {
        status = 'Absent';
        remarks = 'Unexcused Absence';
      } else if (hash === 9) {
        status = 'On Leave';
        remarks = 'Medical / Sick Leave';
      } else if (hash === 2) {
        status = 'Present';
        remarks = 'Late arrival (10 mins)';
      }

      records.push({
        AttendanceID: attId++,
        StudentID: studentId,
        AttendanceDate: d,
        Status: status,
        Remarks: remarks,
      });
    }
  }
  return records;
})();

// Generate 250 Student Marklist records
export const SAMPLE_STUDENT_MARKLIST: StudentMarklistRecord[] = (() => {
  const records: StudentMarklistRecord[] = [];
  let markId = 5001;
  const terms: ('Quarterly' | 'Half-Yearly' | 'Annual')[] = ['Quarterly', 'Half-Yearly', 'Annual'];
  const subjects = [201, 202, 203, 204, 205]; // Core subjects

  for (let sIdx = 0; sIdx < 50; sIdx++) {
    const studentId = 1001 + sIdx;
    for (const subjId of subjects) {
      const term = terms[sIdx % 3];
      const baseScore = 50 + ((studentId * 7 + subjId * 11) % 49);
      
      // Introduce realistic NULL for absent student (student 1010)
      const isAbsent = studentId === 1010 && subjId === 202;
      const marksObtained = isAbsent ? null : baseScore;
      
      let grade: string | null = null;
      if (marksObtained !== null) {
        if (marksObtained >= 90) grade = 'A+';
        else if (marksObtained >= 80) grade = 'A';
        else if (marksObtained >= 70) grade = 'B';
        else if (marksObtained >= 60) grade = 'C';
        else if (marksObtained >= 50) grade = 'D';
        else grade = 'F';
      }

      records.push({
        MarkID: markId++,
        StudentID: studentId,
        SubjectID: subjId,
        ExamTerm: term,
        MarksObtained: marksObtained,
        MaxMarks: 100,
        Grade: grade,
      });
    }
  }
  return records;
})();

// -------------------------------------------------------------
// LEGACY ALIASES & COMPATIBILITY
// -------------------------------------------------------------

export const STUDENTS_TABLE_COLUMNS: TableColumn[] = [
  { name: 'roll_no', type: 'INT', isKey: true, nullable: false, description: 'Unique Student Roll Number' },
  { name: 'name', type: 'VARCHAR(50)', nullable: false, description: 'Full Name of Student' },
  { name: 'age', type: 'INT', nullable: false, description: 'Age in years' },
  { name: 'gender', type: 'CHAR(1)', nullable: false, description: 'M / F' },
  { name: 'department', type: 'VARCHAR(20)', nullable: true, description: 'CS / IT / DS / AI / NULL' },
  { name: 'city', type: 'VARCHAR(30)', nullable: false, description: 'City of residence' },
  { name: 'marks', type: 'DECIMAL(5,2)', nullable: true, description: 'Exam score out of 100 (NULL for absent)' },
  { name: 'dob', type: 'DATE', nullable: false, description: 'Date of Birth (YYYY-MM-DD)' },
];

export const SAMPLE_STUDENTS = SAMPLE_STUDENT_CLASS.slice(0, 10);

// -------------------------------------------------------------
// SQL SCRIPT GENERATOR UTILITY (FOR FILE DOWNLOAD)
// -------------------------------------------------------------

export function generateStudentDbSqlScript(): string {
  const header = `-- ==============================================================================
-- DATABASE CREATION & SEED SCRIPT: StudentDB
-- Generated for SQL Interactive Learning & Practice
-- Tables:
--   1. Teachers
--   2. StudentSubject
--   3. StudentClass
--   4. StudentAttendance
--   5. StudentMarklist
-- Total Records: Hundreds of fully relational student, teacher, mark, and attendance rows.
-- ==============================================================================

DROP DATABASE IF EXISTS StudentDB;
CREATE DATABASE StudentDB;
USE StudentDB;

-- ------------------------------------------------------------------------------
-- 1. CREATE TABLE: Teachers
-- ------------------------------------------------------------------------------
CREATE TABLE Teachers (
    TeacherID INT PRIMARY KEY,
    TeacherName VARCHAR(50) NOT NULL,
    Gender VARCHAR(10) NOT NULL,
    Email VARCHAR(100),
    Phone VARCHAR(20),
    Department VARCHAR(40) NOT NULL,
    HireDate DATE NOT NULL,
    Salary DECIMAL(10,2) NOT NULL
);

-- ------------------------------------------------------------------------------
-- 2. CREATE TABLE: StudentSubject
-- ------------------------------------------------------------------------------
CREATE TABLE StudentSubject (
    SubjectID INT PRIMARY KEY,
    SubjectName VARCHAR(60) NOT NULL,
    TeacherID INT NOT NULL,
    TotalCredits INT NOT NULL CHECK (TotalCredits > 0),
    MaxMarks INT NOT NULL DEFAULT 100,
    CONSTRAINT fk_subject_teacher FOREIGN KEY (TeacherID) REFERENCES Teachers(TeacherID)
);

-- ------------------------------------------------------------------------------
-- 3. CREATE TABLE: StudentClass
-- ------------------------------------------------------------------------------
CREATE TABLE StudentClass (
    StudentID INT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Gender VARCHAR(10) NOT NULL,
    ClassGrade VARCHAR(15) NOT NULL,
    Section CHAR(1) NOT NULL,
    DateOfBirth DATE NOT NULL,
    City VARCHAR(50) NOT NULL,
    AdmissionYear INT NOT NULL
);

-- ------------------------------------------------------------------------------
-- 4. CREATE TABLE: StudentAttendance
-- ------------------------------------------------------------------------------
CREATE TABLE StudentAttendance (
    AttendanceID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    AttendanceDate DATE NOT NULL,
    Status VARCHAR(15) NOT NULL,
    Remarks VARCHAR(100),
    CONSTRAINT fk_att_student FOREIGN KEY (StudentID) REFERENCES StudentClass(StudentID)
);

-- ------------------------------------------------------------------------------
-- 5. CREATE TABLE: StudentMarklist
-- ------------------------------------------------------------------------------
CREATE TABLE StudentMarklist (
    MarkID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    SubjectID INT NOT NULL,
    ExamTerm VARCHAR(25) NOT NULL,
    MarksObtained DECIMAL(5,2),
    MaxMarks DECIMAL(5,2) NOT NULL DEFAULT 100.00,
    Grade VARCHAR(5),
    CONSTRAINT fk_mark_student FOREIGN KEY (StudentID) REFERENCES StudentClass(StudentID),
    CONSTRAINT fk_mark_subject FOREIGN KEY (SubjectID) REFERENCES StudentSubject(SubjectID)
);

-- ==============================================================================
-- POPULATE TABLE: Teachers (12 Faculty Records)
-- ==============================================================================
INSERT INTO Teachers (TeacherID, TeacherName, Gender, Email, Phone, Department, HireDate, Salary) VALUES
${SAMPLE_TEACHERS.map(
  t =>
    `  (${t.TeacherID}, '${t.TeacherName.replace(/'/g, "''")}', '${t.Gender}', ${
      t.Email ? `'${t.Email}'` : 'NULL'
    }, ${t.Phone ? `'${t.Phone}'` : 'NULL'}, '${t.Department}', '${t.HireDate}', ${t.Salary.toFixed(2)})`
).join(',\n')};

-- ==============================================================================
-- POPULATE TABLE: StudentSubject (10 Subject Offerings)
-- ==============================================================================
INSERT INTO StudentSubject (SubjectID, SubjectName, TeacherID, TotalCredits, MaxMarks) VALUES
${SAMPLE_SUBJECTS.map(
  s =>
    `  (${s.SubjectID}, '${s.SubjectName.replace(/'/g, "''")}', ${s.TeacherID}, ${s.TotalCredits}, ${s.MaxMarks})`
).join(',\n')};

-- ==============================================================================
-- POPULATE TABLE: StudentClass (100 Students Roster)
-- ==============================================================================
INSERT INTO StudentClass (StudentID, FirstName, LastName, Gender, ClassGrade, Section, DateOfBirth, City, AdmissionYear) VALUES
${SAMPLE_STUDENT_CLASS.map(
  st =>
    `  (${st.StudentID}, '${st.FirstName.replace(/'/g, "''")}', '${st.LastName.replace(/'/g, "''")}', '${st.Gender}', '${st.ClassGrade}', '${st.Section}', '${st.DateOfBirth}', '${st.City.replace(/'/g, "''")}', ${st.AdmissionYear})`
).join(',\n')};

-- ==============================================================================
-- POPULATE TABLE: StudentAttendance (${SAMPLE_STUDENT_ATTENDANCE.length} Daily Attendance Records)
-- ==============================================================================
INSERT INTO StudentAttendance (AttendanceID, StudentID, AttendanceDate, Status, Remarks) VALUES
${SAMPLE_STUDENT_ATTENDANCE.map(
  att =>
    `  (${att.AttendanceID}, ${att.StudentID}, '${att.AttendanceDate}', '${att.Status}', ${
      att.Remarks ? `'${att.Remarks.replace(/'/g, "''")}'` : 'NULL'
    })`
).join(',\n')};

-- ==============================================================================
-- POPULATE TABLE: StudentMarklist (${SAMPLE_STUDENT_MARKLIST.length} Exam Mark Records)
-- ==============================================================================
INSERT INTO StudentMarklist (MarkID, StudentID, SubjectID, ExamTerm, MarksObtained, MaxMarks, Grade) VALUES
${SAMPLE_STUDENT_MARKLIST.map(
  m =>
    `  (${m.MarkID}, ${m.StudentID}, ${m.SubjectID}, '${m.ExamTerm}', ${
      m.MarksObtained !== null ? m.MarksObtained.toFixed(2) : 'NULL'
    }, ${m.MaxMarks.toFixed(2)}, ${m.Grade ? `'${m.Grade}'` : 'NULL'})`
).join(',\n')};

-- ==============================================================================
-- VERIFICATION QUERIES FOR STUDENTS TO TEST THEIR INSTALLATION
-- ==============================================================================
-- 1. Verify table counts:
-- SELECT 'Teachers' AS TableName, COUNT(*) AS TotalRows FROM Teachers
-- UNION ALL
-- SELECT 'StudentSubject', COUNT(*) FROM StudentSubject
-- UNION ALL
-- SELECT 'StudentClass', COUNT(*) FROM StudentClass
-- UNION ALL
-- SELECT 'StudentAttendance', COUNT(*) FROM StudentAttendance
-- UNION ALL
-- SELECT 'StudentMarklist', COUNT(*) FROM StudentMarklist;

-- 2. Inspect StudentClass top 10 records:
-- SELECT * FROM StudentClass LIMIT 10;

-- 3. Find Class Toppers in Marklist:
-- SELECT s.FirstName, s.LastName, m.ExamTerm, sub.SubjectName, m.MarksObtained, m.Grade
-- FROM StudentMarklist m
-- JOIN StudentClass s ON m.StudentID = s.StudentID
-- JOIN StudentSubject sub ON m.SubjectID = sub.SubjectID
-- WHERE m.MarksObtained >= 90
-- ORDER BY m.MarksObtained DESC;
`;

  return header;
}

export function downloadStudentDbSqlFile(): void {
  const content = generateStudentDbSqlScript();
  const blob = new Blob([content], { type: 'application/sql;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'StudentDB_Full_Setup.sql');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
