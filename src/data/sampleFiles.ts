// Virtual Sample Data Files for Chapter 6: Python File Handling

export interface VirtualFile {
  name: string;
  type: 'txt' | 'csv' | 'dat';
  description: string;
  content: string;
  binaryRecords?: any[];
}

export const SAMPLE_TEXT_STUDENTS = `101,Arun Kumar,85.00,Chennai
102,Priya Sharma,92.00,Bengaluru
103,Rahul Verma,76.00,Hyderabad
104,Ananya Iyer,88.00,Chennai
105,Rohan Gupta,67.00,Mumbai
106,Sneha Patel,95.00,Ahmedabad
107,Vikram Singh,58.00,Delhi
108,Pooja Reddy,82.00,Bengaluru
109,Karthik Raja,70.00,Chennai
110,Meera Nair,89.50,Kochi`;

export const SAMPLE_STUDENT_NOTES = `Python File Handling Master Notes
Chapter 6: Data Files, Streams and File Operations
--------------------------------------------------
Line 1: Files provide permanent secondary storage for volatile memory.
Line 2: Text files store standard ASCII/Unicode strings with EOL translation.
Line 3: Binary files preserve exact in-memory byte representations using pickle.
Line 4: CSV files store structured tabular datasets separated by comma delimiters.
Line 5: Always close files or use the 'with open(...)' context manager block!`;

export const SAMPLE_CSV_STUDENTS = `StudentID,FirstName,LastName,ClassGrade,Marks,City
1001,Arun,Sharma,Class 10,85.0,Chennai
1002,Priya,Gupta,Class 11,92.0,Coimbatore
1003,Rahul,Singh,Class 12,76.0,Trichy
1004,Ananya,Reddy,Class 10,88.0,Lucknow
1005,Rohan,Raja,Class 11,67.0,Kochi
1006,Sneha,Nair,Class 12,95.0,Bengaluru
1007,Vikram,Sundaram,Class 10,58.0,Madurai
1008,Pooja,Natarajan,Class 11,82.0,Visakhapatnam
1009,Karthik,Subramanian,Class 12,70.0,Pune
1010,Meera,Krishnan,Class 10,89.5,Kochi`;

export const SAMPLE_CSV_TEACHERS = `TeacherID,TeacherName,Department,Salary,Email
1,Dr. Radhakrishnan S,Mathematics,65000.0,radhakrishnan@school.edu
2,Mrs. Anandhi Sundaram,Computer Science,58000.0,anandhi.s@school.edu
3,Mr. Arvind Swamy,Physics,62000.0,arvind.swamy@school.edu
4,Dr. Meenakshi Sundaram,Chemistry,70000.0,meenakshi.s@school.edu
5,Mrs. Kavitha Raman,English,54000.0,kavitha.r@school.edu
6,Mr. Rajesh Nambiar,Biology,52000.0,rajesh.n@school.edu`;

export const SAMPLE_BINARY_RECORDS = [
  { roll_no: 101, name: 'Arun Kumar', marks: 85.0, grade: 'A' },
  { roll_no: 102, name: 'Priya Sharma', marks: 92.0, grade: 'A+' },
  { roll_no: 103, name: 'Rahul Verma', marks: 76.0, grade: 'B+' },
  { roll_no: 104, name: 'Ananya Iyer', marks: 88.0, grade: 'A' },
  { roll_no: 105, name: 'Rohan Gupta', marks: 67.0, grade: 'B' },
  { roll_no: 106, name: 'Sneha Patel', marks: 95.0, grade: 'A+' },
  { roll_no: 107, name: 'Vikram Singh', marks: 58.0, grade: 'C' },
  { roll_no: 108, name: 'Pooja Reddy', marks: 82.0, grade: 'A' },
  { roll_no: 109, name: 'Karthik Raja', marks: 70.0, grade: 'B+' },
  { roll_no: 110, name: 'Meera Nair', marks: 89.5, grade: 'A' },
];

export const VIRTUAL_FILES: VirtualFile[] = [
  {
    name: 'students.txt',
    type: 'txt',
    description: 'Plain text file containing comma-delimited student records',
    content: SAMPLE_TEXT_STUDENTS,
  },
  {
    name: 'student_notes.txt',
    type: 'txt',
    description: 'Multi-line text file for demonstrating read(), readline(), readlines(), seek(), tell()',
    content: SAMPLE_STUDENT_NOTES,
  },
  {
    name: 'students.csv',
    type: 'csv',
    description: 'Comma Separated Values table of 10 student records with header row',
    content: SAMPLE_CSV_STUDENTS,
  },
  {
    name: 'teachers.csv',
    type: 'csv',
    description: 'CSV file containing faculty profiles and departmental information',
    content: SAMPLE_CSV_TEACHERS,
  },
  {
    name: 'students.dat',
    type: 'dat',
    description: 'Binary pickled file of serialized Python student record dictionaries',
    content: '0x800495... [Pickled Binary Protocol 4 Stream: 10 Dict Objects]',
    binaryRecords: SAMPLE_BINARY_RECORDS,
  },
];

// Helper to generate full Python File Handling Master script for download
export function generatePythonFileHandlingScript(): string {
  return `"""
==============================================================================
PYTHON FILE HANDLING MASTER PRACTICE SUITE (CHAPTER 6: PAGES 199 - 278)
Includes Text Files (.txt), Binary Files (.dat), and CSV Files (.csv)
Modules Used: pickle, csv, sys, os
==============================================================================
"""

import os
import sys
import pickle
import csv

# ----------------------------------------------------------------------------
# 1. TEXT FILE OPERATIONS (.txt)
# ----------------------------------------------------------------------------

def demo_text_file_write():
    """Writing to a text file using write() and writelines()."""
    print("\\n--- 1. Writing to Text File (students.txt) ---")
    with open('students.txt', 'w') as f:
        # write() takes a string and does not add automatic newline
        f.write("101,Arun Kumar,85.00,Chennai\\n")
        f.write("102,Priya Sharma,92.00,Bengaluru\\n")
        
        # writelines() takes a list of strings
        more_lines = [
            "103,Rahul Verma,76.00,Hyderabad\\n",
            "104,Ananya Iyer,88.00,Chennai\\n",
            "105,Rohan Gupta,67.00,Mumbai\\n"
        ]
        f.writelines(more_lines)
    print("Successfully written 5 student records to students.txt")

def demo_text_file_read():
    """Reading from text file using read(), readline(), and readlines()."""
    print("\\n--- 2. Reading from Text File ---")
    with open('students.txt', 'r') as f:
        print("[A] Reading first 20 characters with read(20):")
        chunk = f.read(20)
        print(repr(chunk))
        
        print("\\n[B] Current File Pointer Position using tell():", f.tell())
        
        print("\\n[C] Resetting pointer to start with seek(0):")
        f.seek(0)
        
        print("\\n[D] Reading line-by-line with readline() and rstrip():")
        line = f.readline()
        while line:
            clean_line = line.rstrip('\\n')
            parts = clean_line.split(',')
            print(f"Roll: {parts[0]} | Name: {parts[1]:<15} | Marks: {parts[2]} | City: {parts[3]}")
            line = f.readline()

# ----------------------------------------------------------------------------
# 2. BINARY FILE OPERATIONS (.dat / .bin) USING PICKLE
# ----------------------------------------------------------------------------

def demo_binary_file_pickling():
    """Pickling (serializing) Python dictionaries into a binary file."""
    print("\\n--- 3. Writing onto Binary File with pickle.dump() ---")
    students_data = [
        {'roll_no': 101, 'name': 'Arun Kumar', 'marks': 85.0, 'grade': 'A'},
        {'roll_no': 102, 'name': 'Priya Sharma', 'marks': 92.0, 'grade': 'A+'},
        {'roll_no': 103, 'name': 'Rahul Verma', 'marks': 76.0, 'grade': 'B+'},
        {'roll_no': 104, 'name': 'Ananya Iyer', 'marks': 88.0, 'grade': 'A'},
        {'roll_no': 105, 'name': 'Rohan Gupta', 'marks': 67.0, 'grade': 'B'},
    ]
    with open('students.dat', 'wb') as f:
        for s in students_data:
            pickle.dump(s, f)
    print("Successfully pickled 5 student objects into students.dat")

def demo_binary_file_unpickling_and_search(target_roll=102):
    """Reading (unpickling) with pickle.load() and searching records."""
    print(f"\\n--- 4. Unpickling from Binary File & Searching for Roll No {target_roll} ---")
    found = False
    with open('students.dat', 'rb') as f:
        try:
            while True:
                record = pickle.load(f)
                if record['roll_no'] == target_roll:
                    print(f"FOUND MATCHING RECORD: {record}")
                    found = True
                    break
        except EOFError:
            # End of File reached
            pass
    if not found:
        print(f"Student with Roll No {target_roll} not found.")

def demo_binary_file_update(target_roll=103, new_marks=81.5, new_grade='A'):
    """Updating a record in a binary file using seek() and tell()."""
    print(f"\\n--- 5. Updating Binary Record (Roll {target_roll} -> Marks {new_marks}) ---")
    records = []
    with open('students.dat', 'rb') as f:
        try:
            while True:
                records.append(pickle.load(f))
        except EOFError:
            pass

    updated = False
    for r in records:
        if r['roll_no'] == target_roll:
            r['marks'] = new_marks
            r['grade'] = new_grade
            updated = True

    if updated:
        with open('students.dat', 'wb') as f:
            for r in records:
                pickle.dump(r, f)
        print(f"Record for Roll No {target_roll} successfully updated.")

# ----------------------------------------------------------------------------
# 3. CSV FILE OPERATIONS (.csv) USING CSV MODULE
# ----------------------------------------------------------------------------

def demo_csv_write():
    """Writing tabular data to a CSV file with csv.writer()."""
    print("\\n--- 6. Writing to CSV File (students.csv) ---")
    header = ['StudentID', 'FirstName', 'LastName', 'ClassGrade', 'Marks', 'City']
    rows = [
        [1001, 'Arun', 'Sharma', 'Class 10', 85.0, 'Chennai'],
        [1002, 'Priya', 'Gupta', 'Class 11', 92.0, 'Coimbatore'],
        [1003, 'Rahul', 'Singh', 'Class 12', 76.0, 'Trichy'],
        [1004, 'Ananya', 'Reddy', 'Class 10', 88.0, 'Lucknow'],
        [1005, 'Rohan', 'Raja', 'Class 11', 67.0, 'Kochi']
    ]
    # Note newline='' is critical to prevent blank lines on Windows platforms
    with open('students.csv', 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(header)
        writer.writerows(rows)
    print("CSV Header & 5 rows successfully written to students.csv")

def demo_csv_read():
    """Reading from CSV file using csv.reader()."""
    print("\\n--- 7. Reading from CSV File ---")
    with open('students.csv', 'r', newline='') as f:
        reader = csv.reader(f)
        header = next(reader) # Read header
        print("CSV Header Columns:", header)
        print("-" * 60)
        for row in reader:
            print(f"ID: {row[0]} | Name: {row[1]} {row[2]:<8} | Grade: {row[3]} | Marks: {row[4]} | City: {row[5]}")

# ----------------------------------------------------------------------------
# 4. STANDARD STREAMS (sys.stdin, sys.stdout, sys.stderr)
# ----------------------------------------------------------------------------

def demo_standard_streams():
    """Demonstrating sys.stdout and sys.stderr streams."""
    print("\\n--- 8. Standard Streams Demo ---")
    sys.stdout.write("Direct output to sys.stdout (standard output stream)\\n")
    sys.stderr.write("Diagnostic/Error message sent to sys.stderr (error stream)\\n")
    sys.stdout.flush()
    sys.stderr.flush()

# ----------------------------------------------------------------------------
# MAIN EXECUTION RUNNER
# ----------------------------------------------------------------------------
if __name__ == '__main__':
    print("==========================================================")
    print("RUNNING COMPLETE PYTHON FILE HANDLING PRACTICE SUITE")
    print("==========================================================")
    demo_text_file_write()
    demo_text_file_read()
    demo_binary_file_pickling()
    demo_binary_file_unpickling_and_search(102)
    demo_binary_file_update(103, 81.5, 'A')
    demo_csv_write()
    demo_csv_read()
    demo_standard_streams()
    print("\\nAll File Handling routines executed successfully!")
`;
}

// Download helper
export function downloadFile(filename: string, content: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPythonPackage() {
  const scriptContent = generatePythonFileHandlingScript();
  downloadFile('python_file_handling_master.py', scriptContent, 'text/x-python');
}
