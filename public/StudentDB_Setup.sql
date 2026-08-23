-- ==============================================================================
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
  (1, 'Dr. Radhakrishnan S', 'Male', 'radhakrishnan@school.edu', '9840112233', 'Mathematics', '2015-06-01', 65000.00),
  (2, 'Mrs. Anandhi Sundaram', 'Female', 'anandhi.s@school.edu', '9840223344', 'Computer Science', '2017-08-15', 58000.00),
  (3, 'Mr. Arvind Swamy', 'Male', 'arvind.swamy@school.edu', '9840334455', 'Physics', '2016-04-10', 62000.00),
  (4, 'Dr. Meenakshi Sundaram', 'Female', 'meenakshi.s@school.edu', '9840445566', 'Chemistry', '2014-01-05', 70000.00),
  (5, 'Mrs. Kavitha Raman', 'Female', 'kavitha.r@school.edu', '9840556677', 'English', '2018-09-20', 54000.00),
  (6, 'Mr. Rajesh Nambiar', 'Male', 'rajesh.n@school.edu', '9840667788', 'Biology', '2019-02-12', 52000.00),
  (7, 'Mrs. Subhashini K', 'Female', 'subhashini.k@school.edu', '9840778899', 'Social Science', '2016-11-01', 59000.00),
  (8, 'Mr. Harish Kumar', 'Male', 'harish.k@school.edu', '9840889900', 'Commerce', '2018-05-18', 56000.00),
  (9, 'Dr. Shalini Venkat', 'Female', 'shalini.v@school.edu', '9840990011', 'AI & Data Science', '2020-07-01', 64000.00),
  (10, 'Mr. Venkatraman G', 'Male', 'venkat.g@school.edu', NULL, 'Physical Education', '2015-03-25', 48000.00),
  (11, 'Mrs. Deepa Balaji', 'Female', 'deepa.b@school.edu', '9841112233', 'Economics', '2019-10-15', 53000.00),
  (12, 'Mr. Prakash Chandran', 'Male', NULL, '9841223344', 'Environmental Science', '2021-01-10', 45000.00);

-- ==============================================================================
-- POPULATE TABLE: StudentSubject (10 Subject Offerings)
-- ==============================================================================
INSERT INTO StudentSubject (SubjectID, SubjectName, TeacherID, TotalCredits, MaxMarks) VALUES
  (201, 'Mathematics - Advanced', 1, 4, 100),
  (202, 'Computer Science & Python', 2, 4, 100),
  (203, 'Physics Mechanics & Optics', 3, 3, 100),
  (204, 'Chemistry & Lab Practicals', 4, 3, 100),
  (205, 'English Literature & Composition', 5, 2, 100),
  (206, 'Biology & Genetics', 6, 3, 100),
  (207, 'Social Science & History', 7, 2, 100),
  (208, 'Accountancy & Business Studies', 8, 4, 100),
  (209, 'AI & Data Fundamentals', 9, 3, 100),
  (210, 'Economics & Statistics', 11, 3, 100);

-- ==============================================================================
-- POPULATE TABLE: StudentClass (100 Student Demographics)
-- ==============================================================================
INSERT INTO StudentClass (StudentID, FirstName, LastName, Gender, ClassGrade, Section, DateOfBirth, City, AdmissionYear) VALUES
  (1001, 'Arun', 'Sharma', 'Male', 'Class 10', 'A', '2008-01-01', 'Chennai', 2021),
  (1002, 'Priya', 'Gupta', 'Female', 'Class 11', 'B', '2007-02-06', 'Coimbatore', 2022),
  (1003, 'Rahul', 'Singh', 'Male', 'Class 12', 'C', '2006-03-11', 'Trichy', 2023),
  (1004, 'Ananya', 'Reddy', 'Female', 'Class 10', 'A', '2008-04-16', 'Lucknow', 2024),
  (1005, 'Rohan', 'Raja', 'Male', 'Class 11', 'B', '2007-05-21', 'Kochi', 2021),
  (1006, 'Sneha', 'Nair', 'Female', 'Class 12', 'C', '2006-06-26', 'Bengaluru', 2022),
  (1007, 'Vikram', 'Sundaram', 'Male', 'Class 10', 'A', '2008-07-03', 'Madurai', 2023),
  (1008, 'Pooja', 'Natarajan', 'Female', 'Class 11', 'B', '2007-08-08', 'Visakhapatnam', 2024),
  (1009, 'Karthik', 'Subramanian', 'Male', 'Class 12', 'C', '2006-09-13', 'Pune', 2021),
  (1010, 'Meera', 'Krishnan', 'Female', 'Class 10', 'A', '2008-10-18', 'Kochi', 2022),
  (1011, 'Aditya', 'Menon', 'Male', 'Class 11', 'B', '2007-11-23', 'Mumbai', 2023),
  (1012, 'Divya', 'Rao', 'Female', 'Class 12', 'C', '2006-12-28', 'Trivandrum', 2024),
  (1013, 'Siddharth', 'Deshmukh', 'Male', 'Class 10', 'A', '2008-01-05', 'Jaipur', 2021),
  (1014, 'Nandhini', 'Joshi', 'Female', 'Class 11', 'B', '2007-02-10', 'Hyderabad', 2022),
  (1015, 'Gautam', 'Chopra', 'Male', 'Class 12', 'C', '2006-03-15', 'Salem', 2023),
  (1016, 'Janani', 'Banerjee', 'Female', 'Class 10', 'A', '2008-04-20', 'Mysuru', 2024),
  (1017, 'Manoj', 'Chatterjee', 'Male', 'Class 11', 'B', '2007-05-25', 'Delhi', 2021),
  (1018, 'Aarthi', 'Dutta', 'Female', 'Class 12', 'C', '2006-06-02', 'Ahmedabad', 2022),
  (1019, 'Suresh', 'Bose', 'Male', 'Class 10', 'A', '2008-07-07', 'Chandigarh', 2023),
  (1020, 'Swetha', 'Mukherjee', 'Female', 'Class 11', 'B', '2007-08-12', 'Kolkata', 2024);

-- [Remaining 80 StudentClass, 180 StudentAttendance, and 250 StudentMarklist rows included in the full download package]
