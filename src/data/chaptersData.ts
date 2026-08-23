import { Chapter } from '../types';
import { CHAPTER_6_DATA } from './chapter6Data';

export const CHAPTERS_DATA: Chapter[] = [
  CHAPTER_6_DATA,
  {
    id: 'chapter-10',
    number: 10,
    title: 'Chapter 10 - Relational Databases',
    description: 'Master foundational relational database concepts, DBMS architecture, keys, views, and SQL statement classifications.',
    topics: [
      {
        id: '10.1-introduction',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.1',
        title: 'Introduction to Databases',
        subtitle: 'From Manual File Systems to Modern Data Management',
        description: 'Understand what databases are, why organized data storage is vital, and how computerized databases revolutionized information handling.',
        sections: [
          {
            id: '10.1-sec-1',
            title: '1. What is a Database?',
            content: 'A **Database** is an organized, logically coherent collection of related data stored electronically in a computer system. Rather than storing records across disconnected files or physical paper sheets, a database integrates data into structured formats that multiple users and applications can query and modify concurrently.',
            bulletPoints: [
              '**Data vs. Information**: Data is raw unorganized facts (e.g., numbers, names); Information is processed, meaningful, and contextualized data.',
              '**Persistence**: Data persists safely on non-volatile storage media across program restarts.',
              '**Concurrent Access**: Thousands of users can safely read and write data simultaneously.',
            ],
          },
          {
            id: '10.1-sec-2',
            title: '2. Evolution from Traditional File Systems',
            content: 'Before Database Management Systems (DBMS), organizations stored data in flat operating system files (like `.txt` or `.csv`). This caused severe organizational and technical drawbacks.',
            comparisonTable: {
              headers: ['Aspect', 'Traditional File System', 'Database Management System (DBMS)'],
              rows: [
                ['Data Redundancy', 'High - duplicate copies stored in every department', 'Minimal - centralized and normalized storage'],
                ['Data Inconsistency', 'Frequent - updating one file leaves other files stale', 'Prevented - single authoritative source updated in real time'],
                ['Data Isolation', 'Data scattered across disparate file formats', 'Unified structure accessible through standard SQL queries'],
                ['Concurrent Access', 'Prone to race conditions and file lock clashes', 'Managed seamlessly with ACID transaction locks'],
                ['Data Security', 'Operating system file permissions only (coarse)', 'Granular column & row level access controls'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'A database is an organized collection of related data managed electronically.',
          'Traditional file systems suffer from redundancy, inconsistency, and poor security.',
          'DBMS centralizes data and enables multi-user concurrent querying.',
        ],
      },
      {
        id: '10.2-purpose-of-dbms',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.2',
        title: 'Purpose of DBMS',
        subtitle: 'Core Capabilities and Advantages of Database Management Systems',
        description: 'Discover the specific engineering problems that a Database Management System solves.',
        sections: [
          {
            id: '10.2-sec-1',
            title: '1. Overcoming File System Limitations',
            content: 'A **Database Management System (DBMS)** is a software package designed to define, manipulate, retrieve, and manage data in a database. It acts as an intelligent intermediary between end-user applications and the underlying physical storage.',
            calloutType: 'note',
            calloutText: 'Key DBMS Goal: Provide both physical data independence (storage details hidden) and logical data independence (schema changes do not break programs).',
          },
          {
            id: '10.2-sec-2',
            title: '2. Five Key Advantages of DBMS',
            content: 'Modern enterprise systems rely on DBMS due to five foundational pillars:',
            bulletPoints: [
              '**1. Reduction of Redundancy**: Centralized data modeling eliminates duplicate storage across tables.',
              '**2. Maintenance of Data Integrity**: Constraints (PRIMARY KEY, NOT NULL, CHECK, FOREIGN KEY) guarantee accuracy and validity.',
              '**3. Data Security & Access Control**: Role-based access ensures only authorized users can read or alter specific tables.',
              '**4. Crash Recovery & Backup**: Transaction logs and Write-Ahead Logging (WAL) prevent data loss during power outages.',
              '**5. Standards Enforcement**: Standardized SQL dialect across platforms ensures portability.',
            ],
          },
        ],
        quizzes: [
          {
            id: 'q10.2-1',
            question: 'Which of the following is NOT a major problem solved by a DBMS?',
            options: [
              'Data Redundancy',
              'Data Inconsistency',
              'Hardware Manufacturing Costs',
              'Unauthorized Access',
            ],
            correctAnswer: 'Hardware Manufacturing Costs',
            explanation: 'DBMS manages software-level data organization, integrity, and security, but does not dictate hardware manufacturing costs.',
          },
        ],
        keyTakeaways: [
          'DBMS acts as an abstraction layer between user applications and disk storage.',
          'Integrity constraints ensure database correctness and consistency.',
        ],
      },
      {
        id: '10.3-relational-database-model',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.3',
        title: 'Relational Database Model',
        subtitle: 'The Mathematical Foundations of Relations and Tables',
        description: 'Explore Edgar F. Codd\'s revolutionary relational model introduced at IBM in 1970.',
        sections: [
          {
            id: '10.3-sec-1',
            title: '1. The Relational Concept (E.F. Codd, 1970)',
            content: 'Dr. Edgar F. Codd proposed representing all data in terms of mathematical **relations**, visually depicted as two-dimensional **tables** containing rows (tuples) and columns (attributes).',
            bulletPoints: [
              '**Mathematical Basis**: Based on first-order predicate logic and set theory.',
              '**No Pointer Spaghetti**: Unlike hierarchical or network models, relationships are represented purely through data values (Foreign Keys).',
              '**Declarative Querying**: Users specify *what* data they need, rather than *how* the computer must navigate disk sectors to find it.',
            ],
          },
          {
            id: '10.3-sec-2',
            title: '2. Properties of Relational Tables',
            content: 'For a table to be considered a true relation in the relational model, it must satisfy strict mathematical properties:',
            bulletPoints: [
              '**Atomic Values**: Each cell must contain a single, indivisible value (First Normal Form - 1NF).',
              '**Unique Rows**: No two rows can be exact duplicates; a primary key must uniquely identify each tuple.',
              '**Distinct Column Names**: All attributes within the same relation must have unique names.',
              '**Order Independence**: The ordering of rows and columns has no bearing on database semantics.',
            ],
          },
        ],
        keyTakeaways: [
          'The relational model organizes data into 2D tables called relations.',
          'Relationships between tables are formed using shared key attributes, not hardwired physical pointers.',
        ],
      },
      {
        id: '10.4-relational-terminology',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.4',
        title: 'Relational Model Terminology & Keys',
        subtitle: 'Tuples, Attributes, Cardinality, Degree, and Database Keys in StudentDB',
        description: 'Comprehensive definitions and comparison of essential relational database terms and key types illustrated through StudentDB.',
        sections: [
          {
            id: '10.4-sec-1',
            title: '1. Relational Vocabulary with StudentDB Examples',
            content: 'Master the formal mathematical terms alongside standard SQL table terms:',
            comparisonTable: {
              headers: ['Formal Relational Term', 'SQL / File Term', 'Definition & StudentDB Example'],
              rows: [
                ['Relation', 'Table / Entity Set', 'A two-dimensional grid of rows and columns (e.g., `StudentClass`, `Teachers`, `StudentAttendance`)'],
                ['Tuple', 'Row / Record', 'A single entity occurrence (e.g., StudentID 1001: Arun Kumar, Class 10A, Chennai)'],
                ['Attribute', 'Column / Field', 'A named property or characteristic (e.g., `Salary`, `MarksObtained`, `DateOfBirth`)'],
                ['Domain', 'Data Type & Permissible Set', 'The set of all permissible values for an attribute (e.g., `Status` ∈ {\'Present\', \'Absent\', \'On Leave\'})'],
                ['Degree', 'Number of Columns', 'Total number of attributes in the relation (e.g., `StudentClass` has 9 columns -> Degree = 9)'],
                ['Cardinality', 'Number of Rows', 'Total number of records in the relation (e.g., `StudentClass` has 100 student records -> Cardinality = 100)'],
              ],
            },
          },
          {
            id: '10.4-sec-2',
            title: '2. Relational Database Keys & Integrity Rules',
            content: 'Keys are fundamental to enforcing Entity Integrity and Referential Integrity in relational database schemas.',
            bulletPoints: [
              '**Candidate Key**: Any attribute (or minimal set of attributes) capable of uniquely identifying every tuple (e.g., `StudentID` or `Email` in `Teachers`).',
              '**Primary Key**: The specific Candidate Key chosen as the primary identifier (e.g., `TeacherID` in `Teachers`, `StudentID` in `StudentClass`). Cannot be NULL and must be unique.',
              '**Alternate Key**: Candidate keys that were not chosen as the primary key (e.g., Teacher\'s official `Email` or `Phone`).',
              '**Foreign Key**: An attribute in a child table that references the Primary Key of a parent table (e.g., `StudentID` in `StudentAttendance` references `StudentClass(StudentID)`).',
              '**Composite Key**: A primary key or candidate key composed of two or more columns combined together.',
            ],
            calloutType: 'tip',
            calloutText: 'Golden Rule: Candidate Keys = Primary Key + Alternate Keys. Every Primary Key is a Candidate Key, but not every Candidate Key becomes the Primary Key.',
          },
        ],
        quizzes: [
          {
            id: 'q10.4-1',
            question: 'If a table has 8 columns and 10 rows, what is its Degree and Cardinality?',
            options: [
              'Degree = 10, Cardinality = 8',
              'Degree = 8, Cardinality = 10',
              'Degree = 80, Cardinality = 1',
              'Degree = 8, Cardinality = 8',
            ],
            correctAnswer: 'Degree = 8, Cardinality = 10',
            explanation: 'Degree refers to the number of columns (8), while Cardinality refers to the number of rows/tuples (10).',
          },
        ],
        keyTakeaways: [
          'Degree = Number of columns; Cardinality = Number of rows.',
          'Primary Keys cannot contain NULL values.',
          'Foreign Keys reference Primary Keys to enforce referential integrity.',
        ],
      },
      {
        id: '10.5-brief-history-mysql',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.5',
        title: 'Brief History of MySQL',
        subtitle: 'Origin, Evolution, and Industry Adoption',
        description: 'Learn how MySQL grew from a fast internal data tool into the world\'s most popular open-source relational database.',
        sections: [
          {
            id: '10.5-sec-1',
            title: '1. Origins of MySQL',
            content: 'MySQL was created in 1995 by Swedish company **MySQL AB**, founded by Michael "Monty" Widenius, David Axmark, and Allan Larsson. The name "My" was named after Michael Widenius\'s eldest daughter, My.',
            bulletPoints: [
              '**1995**: First internal release for Unix/Linux systems.',
              '**2000**: MySQL adopted the open-source GNU General Public License (GPL).',
              '**2008**: Sun Microsystems acquired MySQL AB for $1 Billion.',
              '**2010**: Oracle Corporation acquired Sun Microsystems and continues active development of MySQL Community & Enterprise Server.',
            ],
          },
        ],
        keyTakeaways: [
          'MySQL was created in 1995 by Michael Widenius, David Axmark, and Allan Larsson.',
          'It is currently maintained and developed by Oracle Corporation.',
        ],
      },
      {
        id: '10.6-mysql-database-system',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.6',
        title: 'MySQL Database System',
        subtitle: 'Client-Server Architecture and Key Engine Features',
        description: 'Understand how the MySQL server communicates with clients and handles concurrency.',
        sections: [
          {
            id: '10.6-sec-1',
            title: '1. Client-Server Architecture',
            content: 'MySQL functions on a multi-threaded **Client-Server Architecture**:',
            bulletPoints: [
              '**MySQL Server (`mysqld`)**: The background daemon that listens on TCP port 3306, manages table files on disk, executes SQL queries, maintains caches, and enforces transactions.',
              '**MySQL Clients**: Command-line utilities (`mysql`), visual GUI tools (MySQL Workbench, phpMyAdmin, DBeaver), and programming language connectors (JDBC, ODBC, PyMySQL, Node.js mysql2).',
            ],
            calloutType: 'info',
            calloutText: 'Port 3306 is the standard default network port used by MySQL Server across Linux and Windows systems.',
          },
        ],
        keyTakeaways: [
          'MySQL operates on a client-server model over default port 3306.',
          'The server daemon `mysqld` processes queries and manages storage.',
        ],
      },
      {
        id: '10.7-starting-mysql',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.7',
        title: 'Starting and Connecting to MySQL',
        subtitle: 'CLI Commands, Authentication, and Session Management',
        description: 'Learn how to start the MySQL service and authenticate using the command line.',
        sections: [
          {
            id: '10.7-sec-1',
            title: '1. Command Line Login Syntax',
            content: 'To connect to MySQL from a terminal, use the client binary with host, user, and password parameters:',
            codeExamples: [
              {
                title: 'Connecting to Local MySQL Server',
                query: 'mysql -u root -p',
                explanation: [
                  '`mysql`: Launches the MySQL command line client utility.',
                  '`-u root`: Specifies connecting as user "root" (the superuser administrator).',
                  '`-p`: Prompts securely for the user password without echoing characters to screen.',
                ],
              },
            ],
            calloutType: 'tip',
            calloutText: 'To exit the MySQL interactive shell prompt at any time, type `QUIT;` or `EXIT;`.',
          },
        ],
        keyTakeaways: [
          'Connect via `mysql -u root -p`.',
          'Terminate MySQL session via `EXIT;` or `QUIT;`.',
        ],
      },
      {
        id: '10.8-mysql-and-sql',
        chapterId: 'chapter-10',
        chapterNumber: 10,
        topicNumber: '10.8',
        title: 'MySQL and SQL Classification',
        subtitle: 'DDL, DML, DQL, DCL, and TCL Commands Explained',
        description: 'Deep dive into the functional categorization of SQL statements and transaction control.',
        sections: [
          {
            id: '10.8-sec-1',
            title: '1. What is SQL?',
            content: '**SQL (Structured Query Language)** is the standardized international language (ANSI/ISO) for creating, querying, updating, and controlling relational databases.',
            calloutType: 'note',
            calloutText: 'SQL is non-procedural: you specify WHAT data you want, not step-by-step algorithms of HOW to search memory.',
          },
          {
            id: '10.8-sec-2',
            title: '2. The 5 Major Classifications of SQL Statements',
            content: 'Every SQL command falls into one of five functional categories:',
            comparisonTable: {
              headers: ['Category', 'Full Name', 'Primary Purpose', 'Key Command Examples'],
              rows: [
                ['DDL', 'Data Definition Language', 'Defines, alters, or destroys database schema structure', '`CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`'],
                ['DML', 'Data Manipulation Language', 'Inserts, updates, or deletes data records inside tables', '`INSERT`, `UPDATE`, `DELETE`'],
                ['DQL', 'Data Query Language', 'Retrieves and extracts data from one or more tables', '`SELECT`'],
                ['DCL', 'Data Control Language', 'Manages user privileges and security permissions', '`GRANT`, `REVOKE`'],
                ['TCL', 'Transaction Control Language', 'Manages atomic units of database work and recovery', '`COMMIT`, `ROLLBACK`, `SAVEPOINT`'],
              ],
            },
          },
        ],
        quizzes: [
          {
            id: 'q10.8-1',
            question: 'Which of the following is classified as a DDL (Data Definition Language) command?',
            options: ['SELECT', 'INSERT', 'CREATE', 'UPDATE'],
            correctAnswer: 'CREATE',
            explanation: 'CREATE defines new tables/databases (DDL), whereas INSERT and UPDATE are DML, and SELECT is DQL.',
          },
        ],
        keyTakeaways: [
          'DDL modifies table structures (CREATE, ALTER, DROP).',
          'DML modifies row data (INSERT, UPDATE, DELETE).',
          'DQL queries data (SELECT).',
          'TCL manages transactions (COMMIT, ROLLBACK).',
        ],
      },
    ],
  },
  {
    id: 'chapter-11',
    number: 11,
    title: 'Chapter 11 - Simple Queries in SQL',
    description: 'Comprehensive query mastery from basic SELECT, WHERE filtering, operators, NULL handling, built-in scalar functions to aggregate calculations.',
    topics: [
      {
        id: '11.1-introduction',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.1',
        title: 'Introduction to Simple SQL Queries',
        subtitle: 'The Anatomy and Power of the SELECT Statement',
        description: 'Understand how SQL queries retrieve structured subsets of data from relational tables.',
        sections: [
          {
            id: '11.1-sec-1',
            title: '1. What is a Query?',
            content: 'A **Query** is an inquiry or request made to a database system to extract specific records that meet given criteria. In SQL, the `SELECT` statement is the universal command used to formulate queries.',
            bulletPoints: [
              'Non-destructive: `SELECT` queries never modify or delete existing disk records.',
              'Returns dynamic virtual result sets structured as rows and columns.',
            ],
          },
        ],
        keyTakeaways: [
          'Queries extract data without modifying the underlying tables.',
          'The `SELECT` statement is the core of SQL Data Query Language (DQL).',
        ],
      },
      {
        id: '11.2-sql-elements',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.2',
        title: 'MySQL SQL Elements',
        subtitle: 'Literals, Data Types, NULLs, and Comments',
        description: 'The fundamental building blocks that make up valid SQL statements in MySQL.',
        sections: [
          {
            id: '11.2-sec-1',
            title: '1. Literals (Constants)',
            content: 'A literal is a fixed constant data value written directly into an SQL statement.',
            bulletPoints: [
              '**Numeric Literals**: Integers (`101`, `-45`) or Decimals (`85.50`, `3.14159`) written without quotes.',
              '**String (Text) Literals**: Characters enclosed in single quotes (`\'Chennai\'`, `\'CS\'`) or double quotes (`"Arun"`).',
              '**Date & Time Literals**: Standard ISO formatted strings enclosed in quotes (`\'2005-04-12\'` for YYYY-MM-DD).',
              '**Boolean Literals**: `TRUE` (evaluates to 1) and `FALSE` (evaluates to 0).',
            ],
          },
          {
            id: '11.2-sec-2',
            title: '2. MySQL Core Data Types',
            content: 'MySQL provides specialized data types tailored for optimal memory and storage efficiency:',
            comparisonTable: {
              headers: ['Data Type', 'Category', 'Description & Example Usage'],
              rows: [
                ['`INT` / `INTEGER`', 'Numeric', 'Standard 4-byte signed whole numbers (-2,147,483,648 to 2,147,483,647). E.g., `roll_no`, `age`'],
                ['`DECIMAL(M, D)`', 'Numeric', 'Exact precision fixed-point numbers. `DECIMAL(5,2)` stores up to 999.99 (ideal for marks/currency)'],
                ['`CHAR(N)`', 'Character', 'Fixed-length text (0-255 chars). Pads remaining space with spaces. E.g., `gender CHAR(1)`'],
                ['`VARCHAR(N)`', 'Character', 'Variable-length text (0-65,535 chars). Uses only bytes needed + 1 byte prefix. E.g., `name VARCHAR(50)`'],
                ['`DATE`', 'Temporal', 'Calendar date formatted as `YYYY-MM-DD`. Range: `1000-01-01` to `9999-12-31`. E.g., `dob`'],
                ['`DATETIME`', 'Temporal', 'Date and time combined: `YYYY-MM-DD HH:MM:SS`'],
              ],
            },
          },
          {
            id: '11.2-sec-3',
            title: '3. The Concept of NULL Values',
            content: '`NULL` represents a special state indicating **missing, unknown, unassigned, or not applicable** information.',
            calloutType: 'warning',
            calloutText: 'CRITICAL RULE: NULL is NOT equal to zero (0) and is NOT an empty text string (\'\'). NULL represents the complete absence of a value.',
          },
          {
            id: '11.2-sec-4',
            title: '4. Comments in MySQL',
            content: 'Comments document query logic and are ignored during execution:',
            bulletPoints: [
              'Single line dash comment: `-- This is a single line comment (space required after dashes)`',
              'Single line hash comment: `# This is another single line comment`',
              'Multi-line block comment: `/* This is a multi-line comment block */`',
            ],
          },
        ],
        keyTakeaways: [
          'String and date literals require single quotes; numbers do not.',
          '`VARCHAR` saves disk space by dynamically allocating character bytes.',
          '`NULL` signifies unknown or missing data, distinct from `0` or `""`.',
        ],
      },
      {
        id: '11.3-sql-command-syntax',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.3',
        title: 'SQL Command Syntax Rules',
        subtitle: 'Formatting, Case Sensitivity, and Semicolon Terminators',
        description: 'Standard rules for writing clean, error-free SQL statements across MySQL environments.',
        sections: [
          {
            id: '11.3-sec-1',
            title: '1. Standard Syntax Rules',
            content: 'Follow these universally accepted SQL formatting standards:',
            bulletPoints: [
              '**Semicolon (`;`) Terminator**: Every standalone SQL statement ends with a semicolon to tell the server the query is complete.',
              '**Case Sensitivity**: SQL keywords (`SELECT`, `FROM`, `WHERE`) are case-insensitive. By convention, write SQL keywords in UPPERCASE and table/column names in lowercase.',
              '**Free-form Layout**: SQL statements can span multiple lines and can use generous indentation to enhance readability.',
            ],
          },
        ],
        keyTakeaways: [
          'End statements with a semicolon (`;`).',
          'Keywords are case-insensitive, but uppercase is standard best practice.',
        ],
      },
      {
        id: '11.4-sample-database',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.4',
        title: 'Sample Database: StudentDB Architecture & Schema',
        subtitle: 'The 5 Relational Tables: StudentClass, StudentAttendance, StudentMarklist, Teachers, and StudentSubject',
        description: 'Explore the complete StudentDB relational school database with 5 normalized tables and hundreds of realistic practice records.',
        sections: [
          {
            id: '11.4-sec-1',
            title: '1. Overview of StudentDB Architecture',
            content: 'To practice real-world SQL querying, **StudentDB** models an entire educational institution. Instead of an isolated single table, it contains **5 interconnected tables** with Primary and Foreign Key relationships, representing students, faculty, courses, attendance rolls, and academic marks.',
            comparisonTable: {
              headers: ['Table Name', 'Primary Key', 'Foreign Keys', 'Rows', 'Core Purpose / Real-World Entity'],
              rows: [
                ['`Teachers`', '`TeacherID`', 'None', '12', 'Faculty profiles, departmental assignments, hire dates, and salary.'],
                ['`StudentSubject`', '`SubjectID`', '`TeacherID` -> `Teachers`', '10', 'Academic subjects, course credits, and assigned instructor.'],
                ['`StudentClass`', '`StudentID`', 'None', '100', 'Master student roster, class standards (10, 11, 12), sections, and demographics.'],
                ['`StudentAttendance`', '`AttendanceID`', '`StudentID` -> `StudentClass`', '180+', 'Daily attendance log: Present, Absent, or On Leave with remarks.'],
                ['`StudentMarklist`', '`MarkID`', '`StudentID`, `SubjectID`', '250+', 'Exam score records across Quarterly, Half-Yearly, and Annual terms.'],
              ],
            },
            calloutType: 'tip',
            calloutText: 'Notice the referential chain: `Teachers` teaches `StudentSubject`. `StudentClass` attends classes recorded in `StudentAttendance` and earns grades stored in `StudentMarklist`.',
          },
          {
            id: '11.4-sec-2',
            title: '2. Detailed DDL Schema for All 5 Tables',
            content: 'Here is the standard SQL DDL (Data Definition Language) script used to construct the database schema in MySQL or PostgreSQL:',
            codeExamples: [
              {
                title: 'StudentDB Table Creation Script (DDL)',
                query: `CREATE DATABASE StudentDB;
USE StudentDB;

-- 1. Teachers Table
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

-- 2. StudentSubject Table
CREATE TABLE StudentSubject (
    SubjectID INT PRIMARY KEY,
    SubjectName VARCHAR(60) NOT NULL,
    TeacherID INT NOT NULL,
    TotalCredits INT NOT NULL,
    MaxMarks INT NOT NULL DEFAULT 100,
    FOREIGN KEY (TeacherID) REFERENCES Teachers(TeacherID)
);

-- 3. StudentClass Table (100 Students)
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

-- 4. StudentAttendance Table (180+ Daily Logs)
CREATE TABLE StudentAttendance (
    AttendanceID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    AttendanceDate DATE NOT NULL,
    Status VARCHAR(15) NOT NULL,
    Remarks VARCHAR(100),
    FOREIGN KEY (StudentID) REFERENCES StudentClass(StudentID)
);

-- 5. StudentMarklist Table (250+ Marks Ledger)
CREATE TABLE StudentMarklist (
    MarkID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    SubjectID INT NOT NULL,
    ExamTerm VARCHAR(25) NOT NULL,
    MarksObtained DECIMAL(5,2),
    MaxMarks DECIMAL(5,2) NOT NULL DEFAULT 100.00,
    Grade VARCHAR(5),
    FOREIGN KEY (StudentID) REFERENCES StudentClass(StudentID),
    FOREIGN KEY (SubjectID) REFERENCES StudentSubject(SubjectID)
);`,
                explanation: [
                  '`Teachers`: Primary Key `TeacherID`. Contains contact details and department.',
                  '`StudentSubject`: Links `TeacherID` as a Foreign Key to identify course faculty.',
                  '`StudentClass`: Contains 100 student records across Class 10, 11, and 12.',
                  '`StudentAttendance`: Tracks daily roll call with statuses (Present, Absent, On Leave).',
                  '`StudentMarklist`: Evaluates student performance across Quarterly, Half-Yearly, and Annual exams.',
                ],
              },
            ],
          },
          {
            id: '11.4-sec-3',
            title: '3. Sample Practice Queries on Each Table',
            content: 'You can test queries live in the interactive playground below or on any of the 5 tables:',
            codeExamples: [
              {
                title: 'Querying StudentClass Roster',
                query: `SELECT StudentID, FirstName, LastName, ClassGrade, Section, City 
FROM StudentClass 
WHERE City = 'Chennai' 
ORDER BY ClassGrade, FirstName;`,
                explanation: [
                  'Filters all students from Chennai and orders them alphabetically within their grade.',
                ],
              },
              {
                title: 'Querying Teachers by Department and Salary',
                query: `SELECT TeacherName, Department, Salary 
FROM Teachers 
WHERE Salary >= 60000 
ORDER BY Salary DESC;`,
                explanation: [
                  'Projects faculty earning 60,000+ per month sorted from highest to lowest salary.',
                ],
              },
              {
                title: 'Inspecting Absentee Attendance Records',
                query: `SELECT AttendanceID, StudentID, AttendanceDate, Status, Remarks 
FROM StudentAttendance 
WHERE Status IN ('Absent', 'On Leave');`,
                explanation: [
                  'Filters roll calls where students were either absent or on medical/sick leave.',
                ],
              },
              {
                title: 'Finding High Performers in Marklist',
                query: `SELECT MarkID, StudentID, SubjectID, ExamTerm, MarksObtained, Grade 
FROM StudentMarklist 
WHERE MarksObtained >= 90 
ORDER BY MarksObtained DESC;`,
                explanation: [
                  'Extracts top academic scorers earning an A+ grade.',
                ],
              },
            ],
          },
          {
            id: '11.4-sec-4',
            title: '4. Downloadable Complete SQL File for Self-Practice',
            content: 'You can download the full **`StudentDB_Full_Setup.sql`** script by clicking the **"Download StudentDB.sql"** button above or in the DB Data Inspector. You can open and run this file directly in **MySQL Workbench**, **phpMyAdmin**, **DB Browser for SQLite**, or any SQL client to execute your queries locally with 500+ realistic rows.',
            bulletPoints: [
              '**Self-contained**: Automatically creates `StudentDB` database and all 5 tables with primary/foreign keys.',
              '**Hundreds of Rows**: Pre-populated with 100 students, 12 teachers, 10 subjects, 180 attendance logs, and 250 mark records.',
              '**Built-in Verification**: Includes built-in test queries at the bottom of the file for quick validation.',
            ],
          },
        ],
        tryItQuery: 'SELECT * FROM StudentClass LIMIT 10;',
        keyTakeaways: [
          '`StudentDB` is organized into 5 relational tables: `Teachers`, `StudentSubject`, `StudentClass`, `StudentAttendance`, and `StudentMarklist`.',
          'Use the top "Download StudentDB.sql" button to get the complete script for offline practice.',
          'Foreign keys maintain relational integrity between students, courses, faculty, attendance, and exam scores.',
        ],
      },
      {
        id: '11.5.1-creating-database',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.1',
        title: 'Creating and Accessing Database',
        subtitle: '`CREATE DATABASE`, `SHOW DATABASES`, and `USE`',
        description: 'How to create a database catalog, list available schemas, and select the active workspace.',
        sections: [
          {
            id: '11.5.1-sec-1',
            title: '1. Database Commands',
            content: 'Before creating tables, you must create and activate a database workspace container.',
            codeExamples: [
              {
                title: 'Listing and Activating Databases',
                query: `SHOW DATABASES;
USE students_db;
SHOW TABLES;`,
                explanation: [
                  '`SHOW DATABASES;`: Displays all databases hosted on the server.',
                  '`USE students_db;`: Sets `students_db` as the active default schema for subsequent queries.',
                  '`SHOW TABLES;`: Lists all tables inside the currently active database.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SHOW TABLES;',
        keyTakeaways: [
          '`USE database_name;` switches the active working database.',
        ],
      },
      {
        id: '11.5.2-select-command',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.2',
        title: 'The SELECT Command',
        subtitle: 'Basic Syntax and Clause Structure',
        description: 'Master the fundamental grammar and clause order of the SELECT statement.',
        sections: [
          {
            id: '11.5.2-sec-1',
            title: '1. General SELECT Syntax',
            content: 'The `SELECT` command specifies which attributes to project and which source tables to read from.',
            codeExamples: [
              {
                title: 'Standard Query Format',
                query: 'SELECT roll_no, name, city, marks FROM students;',
                explanation: [
                  '`SELECT`: Specifies the list of columns to be retrieved.',
                  '`FROM students`: Specifies the source table name.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT roll_no, name, city, marks FROM students;',
        keyTakeaways: [
          'SELECT specifies columns; FROM specifies the target table.',
        ],
      },
      {
        id: '11.5.3-select-all-columns',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.3',
        title: 'Selecting All Columns (*)',
        subtitle: 'The Asterisk Wildcard Selector',
        description: 'Using the asterisk character to project every attribute in its original table definition order.',
        sections: [
          {
            id: '11.5.3-sec-1',
            title: '1. The Asterisk (*) Operator',
            content: 'The asterisk symbol (`*`) acts as a shorthand wildcard meaning "all columns".',
            codeExamples: [
              {
                title: 'Retrieve All 8 Columns for All 10 Students',
                query: 'SELECT * FROM students;',
                explanation: [
                  'Returns all 8 columns in the exact order declared during `CREATE TABLE`.',
                  'Equivalent to writing out every column name manually.',
                ],
              },
            ],
            calloutType: 'tip',
            calloutText: 'In production software, explicitly naming columns is preferred over `*` to avoid unexpected schema changes and reduce memory payload.',
          },
        ],
        tryItQuery: 'SELECT * FROM students;',
        keyTakeaways: [
          '`SELECT *` retrieves all columns in table definition order.',
        ],
      },
      {
        id: '11.5.4-reordering-columns',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.4',
        title: 'Selecting & Reordering Columns',
        subtitle: 'Custom Projections and Column Subsets',
        description: 'Tailoring the output by selecting only required columns and customizing their display order.',
        sections: [
          {
            id: '11.5.4-sec-1',
            title: '1. Custom Projection',
            content: 'SQL allows specifying any subset of columns in whatever sequence you choose, independent of physical storage order on disk.',
            codeExamples: [
              {
                title: 'Reordering Columns in Output',
                query: 'SELECT name, marks, department, city FROM students;',
                explanation: [
                  'Only 4 of the 8 columns are displayed.',
                  'Columns appear in the exact order listed in the SELECT clause.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT name, marks, department, city FROM students;',
        keyTakeaways: [
          'Output column order is determined by the SELECT list order, not table definition.',
        ],
      },
      {
        id: '11.5.5-distinct',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.5',
        title: 'Eliminating Duplicates (DISTINCT)',
        subtitle: 'Filtering Out Duplicate Output Values',
        description: 'How the DISTINCT keyword removes duplicate rows from query results.',
        sections: [
          {
            id: '11.5.5-sec-1',
            title: '1. The DISTINCT Keyword',
            content: 'By default, SQL displays all rows including duplicate values. Placing `DISTINCT` immediately after `SELECT` suppresses duplicate values so that each unique value appears only once.',
            codeExamples: [
              {
                title: 'Find Unique Departments',
                query: 'SELECT DISTINCT department FROM students;',
                explanation: [
                  'Original table has CS, IT, CS, DS, IT, AI, CS, DS, AI, NULL.',
                  'DISTINCT filters duplicates, returning only unique values: CS, IT, DS, AI, NULL.',
                ],
              },
              {
                title: 'Find Unique Cities',
                query: 'SELECT DISTINCT city FROM students;',
                explanation: [
                  'Chennai appears 3 times in raw data, Bengaluru 2 times.',
                  '`DISTINCT city` displays each city once.',
                ],
              },
            ],
            calloutType: 'note',
            calloutText: 'DISTINCT applies to the combination of all selected columns, not just the first one.',
          },
        ],
        tryItQuery: 'SELECT DISTINCT department FROM students;',
        quizzes: [
          {
            id: 'q11.5.5-1',
            question: 'What happens when DISTINCT is applied to a column containing multiple NULL values?',
            options: [
              'All NULL values are deleted from the table',
              'All NULLs are ignored and omitted from output',
              'Exactly one NULL value is displayed',
              'An SQL syntax error is thrown',
            ],
            correctAnswer: 'Exactly one NULL value is displayed',
            explanation: 'SQL treats all NULLs as duplicates of each other for DISTINCT operations, retaining exactly one NULL row in the output set.',
          },
        ],
        keyTakeaways: [
          '`DISTINCT` eliminates duplicate rows from the final result set.',
          '`DISTINCT` treats multiple NULLs as identical and outputs one NULL.',
        ],
      },
      {
        id: '11.5.6-all',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.6',
        title: 'The ALL Keyword',
        subtitle: 'Default Behavior in SQL Projections',
        description: 'Understanding the ALL keyword as the explicit counterpart to DISTINCT.',
        sections: [
          {
            id: '11.5.6-sec-1',
            title: '1. Default ALL Behavior',
            content: 'The `ALL` keyword retains all duplicate rows. Because `ALL` is the default behavior in SQL, `SELECT city FROM students;` and `SELECT ALL city FROM students;` produce identical results.',
            codeExamples: [
              {
                title: 'Explicit ALL Selection',
                query: 'SELECT ALL city FROM students;',
                explanation: [
                  'Returns all 10 rows, including repeated instances of Chennai and Bengaluru.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT ALL city FROM students;',
        keyTakeaways: [
          '`ALL` is the default behavior of `SELECT` if no keyword is specified.',
        ],
      },
      {
        id: '11.5.7-table-structure',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.7',
        title: 'Viewing Table Structure (DESCRIBE)',
        subtitle: '`DESCRIBE` and `DESC` Commands',
        description: 'How to inspect table column names, types, nullability, keys, and default values.',
        sections: [
          {
            id: '11.5.7-sec-1',
            title: '1. The DESCRIBE Command',
            content: 'Use `DESCRIBE table_name;` or `DESC table_name;` to display schema metadata for any table.',
            codeExamples: [
              {
                title: 'Inspect `students` Schema',
                query: 'DESCRIBE students;',
                explanation: [
                  'Shows Field name, Data Type, Nullability (YES/NO), Key (PRI for Primary Key), and Default values.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'DESCRIBE students;',
        keyTakeaways: [
          '`DESC` or `DESCRIBE` displays column names, data types, and constraints.',
        ],
      },
      {
        id: '11.5.8-simple-calculations',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.8',
        title: 'Simple Calculations without Tables',
        subtitle: 'Using SQL as an Interactive Calculator',
        description: 'Executing arithmetic and system functions without a FROM clause in MySQL.',
        sections: [
          {
            id: '11.5.8-sec-1',
            title: '1. Calculations in MySQL',
            content: 'In MySQL, you can evaluate arithmetic expressions, constants, and built-in functions without referencing any table (in Oracle, this requires `FROM DUAL`).',
            codeExamples: [
              {
                title: 'Arithmetic Calculations',
                query: 'SELECT 150 + 75 * 2 AS Result, (100 - 20) / 4 AS Division;',
                explanation: [
                  'Multiplication has higher precedence than addition: 75 * 2 = 150, + 150 = 300.',
                  'Parentheses override precedence: (100 - 20) = 80, / 4 = 20.',
                ],
              },
              {
                title: 'Server Time & Constants',
                query: 'SELECT NOW() AS Current_Timestamp, CURDATE() AS Current_Date;',
                explanation: [
                  'Calls MySQL temporal functions returning system clock values.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT 150 + 75 * 2 AS Result, (100 - 20) / 4 AS Division;',
        keyTakeaways: [
          'MySQL allows `SELECT` without a `FROM` clause for calculations.',
        ],
      },
      {
        id: '11.5.9-scalar-expressions',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.9',
        title: 'Scalar Expressions on Column Data',
        subtitle: 'Performing Row-by-Row Mathematical Computations',
        description: 'Applying arithmetic operations directly on table columns during query projection.',
        sections: [
          {
            id: '11.5.9-sec-1',
            title: '1. Modifying Output with Arithmetic',
            content: 'You can perform mathematical computations on numeric columns during query execution without altering the original table values stored on disk.',
            codeExamples: [
              {
                title: 'Calculate Grace Marks (+5)',
                query: 'SELECT name, marks, marks + 5 AS Boosted_Marks FROM students;',
                explanation: [
                  'Adds 5 to each student\'s marks in the output set.',
                  'Notice: For Meera whose marks is NULL, `NULL + 5` produces `NULL`.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT name, marks, marks + 5 AS Boosted_Marks FROM students;',
        keyTakeaways: [
          'Scalar expressions compute values dynamically per row.',
          'Calculations do not alter underlying table data on disk.',
        ],
      },
      {
        id: '11.5.10-column-aliases',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.10',
        title: 'Column Aliases (AS)',
        subtitle: 'Assigning Meaningful Names to Output Columns',
        description: 'How to use the AS keyword to rename output headers and format reports.',
        sections: [
          {
            id: '11.5.10-sec-1',
            title: '1. The AS Keyword',
            content: 'A **Column Alias** provides a temporary display name for a column or expression in query output. It does not rename the column in the physical table schema.',
            bulletPoints: [
              'Syntax: `SELECT column_name AS Alias_Name FROM table;`',
              'The `AS` keyword is optional, but strongly recommended for clarity.',
              'If the alias contains spaces or special characters, enclose it in quotes: `AS "Student Full Name"`.',
            ],
            codeExamples: [
              {
                title: 'Using Column Aliases',
                query: 'SELECT roll_no AS ID, name AS Student_Name, marks * 1.1 AS Scaled_Score FROM students;',
                explanation: [
                  'Replaces raw column headers with user-friendly titles `ID`, `Student_Name`, and `Scaled_Score`.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT roll_no AS ID, name AS Student_Name, marks * 1.1 AS Scaled_Score FROM students;',
        keyTakeaways: [
          '`AS` assigns a temporary header name to an output column.',
          'Use quotes around aliases containing spaces or special characters.',
        ],
      },
      {
        id: '11.5.11-null-handling',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.11',
        title: 'Handling NULL Values in Expressions',
        subtitle: 'Arithmetic Propagation of NULLs in SQL',
        description: 'How NULL behaves when combined with arithmetic operators and comparison expressions.',
        sections: [
          {
            id: '11.5.11-sec-1',
            title: '1. The NULL Arithmetic Rule',
            content: 'Any arithmetic calculation (`+`, `-`, `*`, `/`, `%`) involving a `NULL` value always yields `NULL`.',
            comparisonTable: {
              headers: ['Expression', 'Evaluates To', 'Reason'],
              rows: [
                ['`marks + 10` (when marks = 85)', '`95`', '85 + 10 = 95'],
                ['`marks + 10` (when marks = NULL)', '`NULL`', 'Unknown + 10 is still Unknown'],
                ['`marks * 0` (when marks = NULL)', '`NULL`', 'Even multiplying NULL by 0 yields NULL in SQL'],
                ['`NULL = NULL`', '`UNKNOWN (False)`', 'Cannot compare unknown values with standard equality operator'],
              ],
            },
          },
        ],
        tryItQuery: 'SELECT name, marks, marks + 10 AS Plus_Ten, marks * 0 AS Times_Zero FROM students;',
        keyTakeaways: [
          'Any arithmetic operation on a `NULL` value results in `NULL`.',
          'Use `IS NULL` or `IFNULL()` to handle missing values safely.',
        ],
      },
      {
        id: '11.5.12-text-in-output',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.12',
        title: 'Inserting Text & Literals in Output',
        subtitle: 'Generating Readable Sentences and Custom Labels',
        description: 'Combining literal strings with database column values in query output.',
        sections: [
          {
            id: '11.5.12-sec-1',
            title: '1. Literal Values in SELECT',
            content: 'You can insert custom string constants into the SELECT list. The literal will be repeated for every row in the output set.',
            codeExamples: [
              {
                title: 'Literal Strings in Query Projection',
                query: "SELECT name, 'studies in', department, 'at department branch' AS Info FROM students;",
                explanation: [
                  'Outputs literal string constants beside each student record.',
                ],
              },
            ],
          },
        ],
        tryItQuery: "SELECT name, 'studies in', department, 'at branch' AS Info FROM students;",
        keyTakeaways: [
          'Literal text in single quotes is repeated for every row in the output.',
        ],
      },
      {
        id: '11.5.13-where-clause',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.13',
        title: 'Filtering Rows with WHERE',
        subtitle: 'Predicate Conditions and Record Selection',
        description: 'Using the WHERE clause to specify conditional filtering criteria on table rows.',
        sections: [
          {
            id: '11.5.13-sec-1',
            title: '1. The WHERE Clause',
            content: 'The `WHERE` clause filters records so that only rows meeting the search condition (predicate evaluates to `TRUE`) are included in the result.',
            bulletPoints: [
              'Placed immediately after the `FROM` clause.',
              'Filters rows before any `ORDER BY` sorting is applied.',
              'Conditions evaluate to `TRUE`, `FALSE`, or `UNKNOWN`. Only `TRUE` rows are returned.',
            ],
            codeExamples: [
              {
                title: 'Filter Students by Department',
                query: "SELECT name, age, city, marks FROM students WHERE department = 'CS';",
                explanation: [
                  'Evaluates department for all 10 students.',
                  'Returns the 3 students in CS: Arun Kumar (85), Rahul Verma (76), Vikram Singh (58).',
                ],
              },
            ],
          },
        ],
        tryItQuery: "SELECT name, age, city, marks FROM students WHERE department = 'CS';",
        keyTakeaways: [
          '`WHERE` filters rows based on conditional expressions.',
          'Only rows evaluating to `TRUE` are returned in the result set.',
        ],
      },
      {
        id: '11.5.14-relational-operators',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.14',
        title: 'Relational Operators',
        subtitle: '`=`, `<>`, `!=`, `<`, `>`, `<=`, `>=`',
        description: 'Using standard relational comparison operators in WHERE conditions.',
        sections: [
          {
            id: '11.5.14-sec-1',
            title: '1. Comparison Operators in SQL',
            content: 'Relational operators compare two expressions and return a boolean truth value:',
            comparisonTable: {
              headers: ['Operator', 'Meaning', 'Sample Query Condition'],
              rows: [
                ['`=`', 'Equal to', '`WHERE department = \'IT\'`'],
                ['`!=` or `<>`', 'Not equal to', '`WHERE city != \'Chennai\'`'],
                ['`>`', 'Greater than', '`WHERE marks > 80`'],
                ['`<`', 'Less than', '`WHERE age < 20`'],
                ['`>=`', 'Greater than or equal to', '`WHERE marks >= 85`'],
                ['`<=`', 'Less than or equal to', '`WHERE age <= 19`'],
              ],
            },
            codeExamples: [
              {
                title: 'Find Students with Marks >= 85',
                query: 'SELECT name, department, marks FROM students WHERE marks >= 85;',
                explanation: [
                  'Returns high achievers: Arun (85), Priya (92), Ananya (88), Sneha (95).',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT name, department, marks FROM students WHERE marks >= 85;',
        keyTakeaways: [
          'Both `<>` and `!=` represent "not equal to".',
          'String comparisons in MySQL are case-insensitive by default.',
        ],
      },
      {
        id: '11.5.15-logical-operators',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.15',
        title: 'Logical Operators (AND, OR, NOT)',
        subtitle: 'Combining Multiple Search Conditions',
        description: 'Building compound filtering predicates using Boolean logic operators.',
        sections: [
          {
            id: '11.5.15-sec-1',
            title: '1. Boolean Operators in SQL',
            content: 'Combine multiple search conditions using `AND`, `OR`, and `NOT`:',
            bulletPoints: [
              '**`AND`**: Returns TRUE only if BOTH conditions on either side are TRUE.',
              '**`OR`**: Returns TRUE if AT LEAST ONE condition is TRUE.',
              '**`NOT`**: Reverses the truth value of a condition.',
            ],
            codeExamples: [
              {
                title: 'Students in CS Department with Marks >= 80 (AND)',
                query: "SELECT name, department, city, marks FROM students WHERE department = 'CS' AND marks >= 80;",
                explanation: [
                  'Both conditions must be met.',
                  'Returns Arun Kumar (CS, 85 marks).',
                ],
              },
              {
                title: 'Students from Chennai OR Bengaluru (OR)',
                query: "SELECT name, city, department FROM students WHERE city = 'Chennai' OR city = 'Bengaluru';",
                explanation: [
                  'Returns all students living in Chennai (Arun, Ananya, Karthik) or Bengaluru (Priya, Pooja).',
                ],
              },
            ],
          },
        ],
        tryItQuery: "SELECT name, department, city, marks FROM students WHERE department = 'CS' AND marks >= 80;",
        keyTakeaways: [
          '`AND` requires all conditions to be TRUE.',
          '`OR` requires at least one condition to be TRUE.',
          '`AND` has higher precedence than `OR`.',
        ],
      },
      {
        id: '11.5.16-between',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.16',
        title: 'Range Searching (BETWEEN)',
        subtitle: 'Inclusive Value Range Filtering',
        description: 'Using BETWEEN and NOT BETWEEN to filter numeric, string, and date ranges.',
        sections: [
          {
            id: '11.5.16-sec-1',
            title: '1. The BETWEEN Operator',
            content: 'The `BETWEEN` operator defines an **inclusive** range test. `val BETWEEN min AND max` is equivalent to `val >= min AND val <= max`.',
            codeExamples: [
              {
                title: 'Find Marks Between 75 and 90',
                query: 'SELECT name, department, marks FROM students WHERE marks BETWEEN 75 AND 90;',
                explanation: [
                  'Includes endpoints 75 and 90.',
                  'Returns: Arun (85), Rahul (76), Ananya (88), Pooja (82).',
                ],
              },
            ],
            calloutType: 'tip',
            calloutText: 'Remember: In `BETWEEN min AND max`, the smaller number must always be written first.',
          },
        ],
        tryItQuery: 'SELECT name, department, marks FROM students WHERE marks BETWEEN 75 AND 90;',
        keyTakeaways: [
          '`BETWEEN` is inclusive of both boundary values.',
          '`NOT BETWEEN` returns values strictly outside the range.',
        ],
      },
      {
        id: '11.5.17-in-operator',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.17',
        title: 'Set Membership (IN / NOT IN)',
        subtitle: 'Matching Against Discrete Value Lists',
        description: 'Using IN and NOT IN for cleaner, shorthand multi-value equality testing.',
        sections: [
          {
            id: '11.5.17-sec-1',
            title: '1. The IN Operator',
            content: 'The `IN` operator tests whether a column value matches any value in a specified list of literals. It replaces lengthy chains of `OR` clauses.',
            codeExamples: [
              {
                title: 'Find Students in CS, IT, or AI Departments',
                query: "SELECT name, department, city FROM students WHERE department IN ('CS', 'IT', 'AI');",
                explanation: [
                  'Equivalent to `department = \'CS\' OR department = \'IT\' OR department = \'AI\'`.',
                ],
              },
              {
                title: 'Find Students NOT in Chennai or Bengaluru',
                query: "SELECT name, city FROM students WHERE city NOT IN ('Chennai', 'Bengaluru');",
                explanation: [
                  'Returns students from Hyderabad, Mumbai, Ahmedabad, Delhi, and Kochi.',
                ],
              },
            ],
          },
        ],
        tryItQuery: "SELECT name, department, city FROM students WHERE department IN ('CS', 'IT', 'AI');",
        keyTakeaways: [
          '`IN` is a cleaner shorthand for multiple `OR` conditions.',
          '`NOT IN` tests for exclusion from a list.',
        ],
      },
      {
        id: '11.5.18-like-operator',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.18',
        title: 'Pattern Matching (LIKE & Wildcards)',
        subtitle: 'Searching Substrings using `%` and `_`',
        description: 'Master SQL pattern matching using the percent (%) and underscore (_) wildcard symbols.',
        sections: [
          {
            id: '11.5.18-sec-1',
            title: '1. The SQL Wildcards',
            content: 'The `LIKE` operator matches text against flexible search patterns using two special wildcards:',
            comparisonTable: {
              headers: ['Wildcard', 'Matches', 'Example Pattern', 'Match Outcome'],
              rows: [
                ['`%` (Percent)', 'Zero, one, or multiple characters of any type', '`\'A%\'`', 'Any name starting with "A" (Arun, Ananya)'],
                ['`%` (Percent)', 'Zero, one, or multiple characters of any type', '`\'%a\'`', 'Any name ending with "a" (Priya, Sneha, Pooja, Meera)'],
                ['`%` (Percent)', 'Zero, one, or multiple characters of any type', '`\'%ar%\'`', 'Contains "ar" anywhere (Arun, Sharma, Karthik)'],
                ['`_` (Underscore)', 'Exactly ONE single character', '`\'_r%\'`', 'Second letter is "r" (Arun, Priya)'],
                ['`_` (Underscore)', 'Exactly ONE single character', '`\'_____\'` (5 underscores)', 'Exactly 5 characters in length (Priya, Sneha, Pooja, Meera)'],
              ],
            },
            codeExamples: [
              {
                title: 'Find All Names Starting with "P"',
                query: "SELECT name, department, city FROM students WHERE name LIKE 'P%';",
                explanation: [
                  'Matches Priya Sharma and Pooja Reddy.',
                ],
              },
            ],
          },
        ],
        tryItQuery: "SELECT name, department, city FROM students WHERE name LIKE 'P%';",
        quizzes: [
          {
            id: 'q11.5.18-1',
            question: 'Which pattern matches names where the second letter is "a"?',
            options: ['\'%a%\'', '\'_a%\'', '\'a_%\'', '\'__a%\''],
            correctAnswer: '\'_a%\'',
            explanation: '\'_a%\' specifies one character before "a" (the underscore), followed by any number of characters (percent).',
          },
        ],
        keyTakeaways: [
          '`%` matches zero or more characters.',
          '`_` matches exactly one character.',
          '`LIKE` is case-insensitive in standard MySQL.',
        ],
      },
      {
        id: '11.5.19-searching-null',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.19',
        title: 'Searching for NULL (IS NULL)',
        subtitle: '`IS NULL` and `IS NOT NULL` Testing',
        description: 'Why you must NEVER use `= NULL` and how to query missing records correctly.',
        sections: [
          {
            id: '11.5.19-sec-1',
            title: '1. The IS NULL Predicate',
            content: 'Because `NULL` represents an unknown state, testing `column = NULL` always evaluates to `UNKNOWN` (treated as FALSE) and returns zero rows. You must always use the `IS NULL` or `IS NOT NULL` operators.',
            codeExamples: [
              {
                title: 'Find Students with Missing Marks',
                query: 'SELECT roll_no, name, department, marks FROM students WHERE marks IS NULL;',
                explanation: [
                  'Correctly returns Meera Nair (roll_no 110).',
                  'Note: `WHERE marks = NULL` would incorrectly return 0 rows.',
                ],
              },
              {
                title: 'Find Students with Known Departments',
                query: 'SELECT roll_no, name, department FROM students WHERE department IS NOT NULL;',
                explanation: [
                  'Returns the 9 students who have an assigned department.',
                ],
              },
            ],
            calloutType: 'warning',
            calloutText: 'Common Exam Trap: Writing `WHERE marks = NULL` or `WHERE marks != NULL` is INCORRECT. Always write `WHERE marks IS NULL` or `WHERE marks IS NOT NULL`.',
          },
        ],
        tryItQuery: 'SELECT roll_no, name, department, marks FROM students WHERE marks IS NULL;',
        keyTakeaways: [
          'Never use `= NULL` or `!= NULL`.',
          'Always use `IS NULL` or `IS NOT NULL`.',
        ],
      },
      {
        id: '11.5.20-operator-precedence',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.20',
        title: 'Operator Precedence in SQL',
        subtitle: 'Evaluation Order and Parenthesis Overrides',
        description: 'Rules governing how complex mathematical and logical expressions are evaluated.',
        sections: [
          {
            id: '11.5.20-sec-1',
            title: '1. Precedence Hierarchy',
            content: 'When evaluating complex WHERE expressions, SQL follows strict operator precedence:',
            comparisonTable: {
              headers: ['Precedence Level', 'Operators', 'Description'],
              rows: [
                ['1 (Highest)', '`( )`', 'Parentheses (force grouping and override default precedence)'],
                ['2', '`*`, `/`, `%` / `MOD`', 'Multiplication, division, modulo'],
                ['3', '`+`, `-`', 'Addition, subtraction'],
                ['4', '`=`, `<>`, `!=`, `<`, `>`, `<=`, `>=`', 'Relational comparisons'],
                ['5', '`IS NULL`, `LIKE`, `IN`, `BETWEEN`', 'SQL predicate operators'],
                ['6', '`NOT`', 'Logical negation'],
                ['7', '`AND`', 'Logical conjunction (evaluated BEFORE OR!)'],
                ['8 (Lowest)', '`OR`', 'Logical disjunction'],
              ],
            },
            calloutType: 'tip',
            calloutText: 'Because AND takes precedence over OR, `cond1 OR cond2 AND cond3` is evaluated as `cond1 OR (cond2 AND cond3)`. Use parentheses to make intentions explicit.',
          },
        ],
        keyTakeaways: [
          'Parentheses `( )` have the highest precedence.',
          '`AND` is always evaluated before `OR`.',
        ],
      },
      {
        id: '11.5.21-order-by',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.5.21',
        title: 'Sorting Results (ORDER BY)',
        subtitle: 'Ascending (ASC) and Descending (DESC) Sorting',
        description: 'Controlling the presentation order of query result sets.',
        sections: [
          {
            id: '11.5.21-sec-1',
            title: '1. The ORDER BY Clause',
            content: 'The `ORDER BY` clause sorts the result set in ascending (`ASC`, default) or descending (`DESC`) order. It is always written as the final clause of a basic SELECT query.',
            codeExamples: [
              {
                title: 'Sort by Marks Descending (Toppers First)',
                query: 'SELECT name, department, marks FROM students ORDER BY marks DESC;',
                explanation: [
                  'Highest score (Sneha: 95) appears first; lowest score appears last.',
                  'Note: In MySQL, NULL values are placed last in DESC order.',
                ],
              },
              {
                title: 'Multi-Column Sorting (Department ASC, Marks DESC)',
                query: 'SELECT department, name, marks FROM students ORDER BY department ASC, marks DESC;',
                explanation: [
                  'First sorts by department alphabetically: AI, CS, DS, IT, NULL.',
                  'Within each department, students are sorted from highest marks to lowest.',
                ],
              },
            ],
          },
        ],
        tryItQuery: 'SELECT name, department, marks FROM students ORDER BY marks DESC;',
        keyTakeaways: [
          '`ORDER BY` is the final clause in standard SELECT statements.',
          '`ASC` is default (smallest to largest); `DESC` sorts largest to smallest.',
          'Multi-column sorting sorts secondary columns when primary column values tie.',
        ],
      },
      {
        id: '11.6-mysql-functions',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.6',
        title: 'MySQL Built-in Scalar Functions',
        subtitle: 'String, Numeric, and Temporal Function Reference',
        description: 'Comprehensive guide to single-row functions that transform input values into computed results.',
        sections: [
          {
            id: '11.6-sec-1',
            title: '1. String (Text) Functions',
            content: 'Functions that manipulate character string data:',
            comparisonTable: {
              headers: ['Function', 'Description', 'Example Query', 'Output'],
              rows: [
                ['`UPPER(str)` / `UCASE(str)`', 'Converts string to uppercase', '`SELECT UPPER(name) FROM students;`', '`ARUN KUMAR`'],
                ['`LOWER(str)` / `LCASE(str)`', 'Converts string to lowercase', '`SELECT LOWER(city) FROM students;`', '`chennai`'],
                ['`LENGTH(str)`', 'Returns string length in bytes/chars', '`SELECT name, LENGTH(name) FROM students;`', '`Arun Kumar -> 10`'],
                ['`CONCAT(s1, s2, ...)`', 'Concatenates strings together', '`SELECT CONCAT(name, " - ", city) FROM students;`', '`Arun Kumar - Chennai`'],
                ['`SUBSTRING(str, pos, len)`', 'Extracts substring starting at pos', '`SELECT SUBSTRING("DATABASE", 1, 4);`', '`DATA`'],
              ],
            },
          },
          {
            id: '11.6-sec-2',
            title: '2. Numeric (Mathematical) Functions',
            content: 'Functions that perform mathematical operations on numbers:',
            comparisonTable: {
              headers: ['Function', 'Description', 'Example Query', 'Output'],
              rows: [
                ['`ROUND(N, D)`', 'Rounds N to D decimal places', '`SELECT ROUND(79.2222, 2);`', '`79.22`'],
                ['`MOD(N, M)`', 'Returns remainder of N / M', '`SELECT MOD(19, 4);`', '`3`'],
                ['`POW(X, Y)` / `POWER(X, Y)`', 'Calculates X raised to power Y', '`SELECT POW(2, 5);`', '`32`'],
                ['`SQRT(N)`', 'Returns square root of N', '`SELECT SQRT(64);`', '`8`'],
              ],
            },
          },
          {
            id: '11.6-sec-3',
            title: '3. Date & Time Functions',
            content: 'Functions that inspect and manipulate temporal values:',
            comparisonTable: {
              headers: ['Function', 'Description', 'Example Query', 'Output'],
              rows: [
                ['`CURDATE()`', 'Returns current system date', '`SELECT CURDATE();`', '`YYYY-MM-DD`'],
                ['`NOW()` / `SYSDATE()`', 'Returns current date and time', '`SELECT NOW();`', '`YYYY-MM-DD HH:MM:SS`'],
                ['`YEAR(date)`', 'Extracts 4-digit year component', '`SELECT name, YEAR(dob) FROM students;`', '`2005`'],
                ['`MONTH(date)`', 'Extracts month number (1-12)', '`SELECT name, MONTH(dob) FROM students;`', '`4`'],
              ],
            },
          },
        ],
        tryItQuery: 'SELECT name, UPPER(name) AS Caps, LENGTH(name) AS Name_Length, YEAR(dob) AS Birth_Year FROM students;',
        keyTakeaways: [
          'Scalar functions operate on one row at a time and return one result per row.',
          'String positions in SQL start at 1, NOT 0.',
        ],
      },
      {
        id: '11.7-aggregate-functions',
        chapterId: 'chapter-11',
        chapterNumber: 11,
        topicNumber: '11.7',
        title: 'Aggregate (Multi-Row) Functions',
        subtitle: '`COUNT`, `SUM`, `AVG`, `MIN`, and `MAX`',
        description: 'Computing summary statistics over collections of rows with special NULL handling rules.',
        sections: [
          {
            id: '11.7-sec-1',
            title: '1. What are Aggregate Functions?',
            content: 'An **Aggregate Function** (also known as a Multi-Row or Group Function) processes a set of values across multiple rows and condenses them into a single summary scalar value.',
            comparisonTable: {
              headers: ['Function', 'Description', 'NULL Handling Rule'],
              rows: [
                ['`COUNT(*)`', 'Counts all rows in the table', 'Includes rows with NULL values'],
                ['`COUNT(col)`', 'Counts non-null values in the column', 'Ignores NULLs'],
                ['`SUM(col)`', 'Calculates total sum of numeric values', 'Ignores NULLs'],
                ['`AVG(col)`', 'Computes arithmetic mean of numeric values', 'Ignores NULLs (divides sum by non-null count!)'],
                ['`MIN(col)`', 'Returns the minimum (smallest) value', 'Ignores NULLs'],
                ['`MAX(col)`', 'Returns the maximum (largest) value', 'Ignores NULLs'],
              ],
            },
          },
          {
            id: '11.7-sec-2',
            title: '2. Complete Aggregate Statistical Query',
            content: 'Observe how each aggregate function computes summary metrics on our 10 students:',
            codeExamples: [
              {
                title: 'Comprehensive Class Statistics',
                query: `SELECT 
    COUNT(*) AS Total_Students,
    COUNT(marks) AS Students_With_Marks,
    SUM(marks) AS Total_Marks,
    AVG(marks) AS Class_Average,
    ROUND(AVG(marks), 2) AS Rounded_Average,
    MIN(marks) AS Lowest_Score,
    MAX(marks) AS Highest_Score
FROM students;`,
                explanation: [
                  '`COUNT(*)` = 10 (all 10 rows).',
                  '`COUNT(marks)` = 9 (ignores Meera\'s NULL).',
                  '`SUM(marks)` = 713.',
                  '`AVG(marks)` = 713 / 9 = 79.2222 (Notice division is by 9, NOT 10!).',
                  '`MIN(marks)` = 58 (Vikram).',
                  '`MAX(marks)` = 95 (Sneha).',
                ],
              },
            ],
            calloutType: 'warning',
            calloutText: 'Exam Alert: You CANNOT use aggregate functions directly in a WHERE clause (e.g. `WHERE marks > AVG(marks)` is ILLEGAL). Filtering on aggregates requires the `HAVING` clause or a subquery.',
          },
        ],
        tryItQuery: `SELECT 
    COUNT(*) AS Total_Students,
    COUNT(marks) AS Students_With_Marks,
    SUM(marks) AS Total_Marks,
    ROUND(AVG(marks), 2) AS Rounded_Avg,
    MIN(marks) AS Min_Score,
    MAX(marks) AS Max_Score
FROM students;`,
        quizzes: [
          {
            id: 'q11.7-1',
            question: 'Why does AVG(marks) divide by 9 instead of 10 in our sample dataset?',
            options: [
              'Because the first row is always omitted',
              'Because Meera has a NULL score, and AVG() ignores NULL rows when computing the divisor',
              'Because SQL uses zero-based indexing for averages',
              'Because marks are capped at 90%',
            ],
            correctAnswer: 'Because Meera has a NULL score, and AVG() ignores NULL rows when computing the divisor',
            explanation: 'SQL aggregate functions (SUM, AVG, MIN, MAX) automatically ignore NULL values. AVG() calculates SUM(marks) / COUNT(marks), which is 713 / 9.',
          },
        ],
        keyTakeaways: [
          'Aggregate functions summarize multiple rows into a single value.',
          '`COUNT(*)` includes NULLs; `COUNT(column)` ignores NULLs.',
          '`AVG()` divides by non-null count, not total row count.',
          'Never put aggregate functions directly in a `WHERE` clause.',
        ],
      },
    ],
  },
];
