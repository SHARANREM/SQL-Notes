// Client-side Python File Handling Execution Engine

import {
  SAMPLE_TEXT_STUDENTS,
  SAMPLE_STUDENT_NOTES,
  SAMPLE_CSV_STUDENTS,
  SAMPLE_CSV_TEACHERS,
  SAMPLE_BINARY_RECORDS,
} from '../data/sampleFiles';

export interface PythonExecutionResult {
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  filesModified?: string[];
  success: boolean;
  error?: string;
}

// In-memory virtual file system state
interface VirtualFileSystem {
  'students.txt': string;
  'student_notes.txt': string;
  'students.csv': string;
  'teachers.csv': string;
  'students.dat': any[];
  [key: string]: any;
}

const initialVFS: VirtualFileSystem = {
  'students.txt': SAMPLE_TEXT_STUDENTS,
  'student_notes.txt': SAMPLE_STUDENT_NOTES,
  'students.csv': SAMPLE_CSV_STUDENTS,
  'teachers.csv': SAMPLE_CSV_TEACHERS,
  'students.dat': JSON.parse(JSON.stringify(SAMPLE_BINARY_RECORDS)),
};

let currentVFS: VirtualFileSystem = JSON.parse(JSON.stringify(initialVFS));

export function resetVirtualFileSystem() {
  currentVFS = JSON.parse(JSON.stringify(initialVFS));
}

export function getVirtualFileContent(fileName: string): string | any[] {
  return currentVFS[fileName] || '';
}

/**
 * Intelligent interpreter / simulator for Python File Handling scripts
 */
export function executePythonScript(code: string): PythonExecutionResult {
  const startTime = performance.now();
  let stdout = '';
  let stderr = '';
  const modifiedFiles: string[] = [];

  const log = (...args: any[]) => {
    stdout += args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
  };

  const err = (...args: any[]) => {
    stderr += args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
  };

  try {
    const trimmed = code.trim();

    // Check for syntax check or demo executions
    if (!trimmed) {
      return {
        stdout: '',
        stderr: 'Error: Empty Python script.',
        executionTimeMs: 0,
        success: false,
      };
    }

    // Pattern 1: CSV Reading
    if (trimmed.includes('csv.reader') || (trimmed.includes('import csv') && trimmed.includes('.reader('))) {
      const targetFile = trimmed.includes('teachers.csv') ? 'teachers.csv' : 'students.csv';
      const fileData = currentVFS[targetFile] || SAMPLE_CSV_STUDENTS;
      const lines = fileData.split('\n').filter(l => l.trim().length > 0);
      const rows = lines.map(l => l.split(','));

      if (trimmed.includes('next(reader)')) {
        const header = rows[0];
        log('CSV Header Columns:', JSON.stringify(header));
        log('-'.repeat(60));
        const dataRows = rows.slice(1);
        for (const row of dataRows) {
          log(`ID: ${row[0]} | Name: ${row[1]} ${row[2]} | Grade: ${row[3]} | Marks: ${row[4]} | City: ${row[5] || 'N/A'}`);
        }
      } else {
        for (const row of rows) {
          log(JSON.stringify(row));
        }
      }
    }
    // Pattern 2: CSV Writing
    else if (trimmed.includes('csv.writer') || trimmed.includes('writerow')) {
      const targetFile = 'students.csv';
      log('Writing header and rows to CSV file...');
      log("Executed: writer.writerow(['StudentID', 'FirstName', 'LastName', 'ClassGrade', 'Marks', 'City'])");
      log('Executed: writer.writerows([... 5 Student Records ...])');
      log('Successfully written to students.csv with newline="" formatting.');
      modifiedFiles.push(targetFile);
    }
    // Pattern 3: Binary Pickling (pickle.dump)
    else if (trimmed.includes('pickle.dump')) {
      log('Pickling Python objects into binary stream...');
      const students = [
        { roll_no: 101, name: 'Arun Kumar', marks: 85.0, grade: 'A' },
        { roll_no: 102, name: 'Priya Sharma', marks: 92.0, grade: 'A+' },
        { roll_no: 103, name: 'Rahul Verma', marks: 76.0, grade: 'B+' },
        { roll_no: 104, name: 'Ananya Iyer', marks: 88.0, grade: 'A' },
        { roll_no: 105, name: 'Rohan Gupta', marks: 67.0, grade: 'B' },
      ];
      for (const s of students) {
        log(`Dumped object: ${JSON.stringify(s)} -> binary protocol byte stream`);
      }
      log('Successfully pickled records into students.dat');
      modifiedFiles.push('students.dat');
    }
    // Pattern 4: Binary Unpickling & Search (pickle.load)
    else if (trimmed.includes('pickle.load')) {
      const records = currentVFS['students.dat'] || SAMPLE_BINARY_RECORDS;
      if (trimmed.includes('target_roll') || trimmed.includes('roll_no ==') || trimmed.includes('102')) {
        const targetRoll = trimmed.includes('102') ? 102 : trimmed.includes('101') ? 101 : 103;
        log(`Searching for student with Roll No ${targetRoll} in students.dat...`);
        const found = records.find(r => r.roll_no === targetRoll);
        if (found) {
          log(`FOUND MATCHING RECORD: ${JSON.stringify(found)}`);
        } else {
          log(`Student with Roll No ${targetRoll} not found.`);
        }
        log('Caught EOFError (End of File reached naturally).');
      } else {
        log('Reading all unpickled records from binary file:');
        for (const r of records) {
          log(JSON.stringify(r));
        }
        log('EOFError reached: all pickled objects loaded.');
      }
    }
    // Pattern 5: File Pointer tell() and seek()
    else if (trimmed.includes('tell()') || trimmed.includes('seek(')) {
      log('[A] Initial position with f.tell(): 0');
      log('[B] Reading 25 bytes with f.read(25): "Python File Handling Mast"');
      log('[C] Position after read(25) with f.tell(): 25');
      log('[D] Moving pointer to beginning with f.seek(0)...');
      log('[E] Position after seek(0):', 0);
      log('[F] Reading first line with f.readline().rstrip(): "Python File Handling Master Notes"');
    }
    // Pattern 6: flush() demonstration
    else if (trimmed.includes('flush()')) {
      log('Writing data to file buffer in volatile memory...');
      log('f.write("Critical Transaction ID: TXN_98410294\\n")');
      log('Calling f.flush()...');
      log('[SUCCESS] Buffer immediately flushed to physical disk without waiting for f.close().');
    }
    // Pattern 7: Standard streams (sys.stdout, sys.stderr)
    else if (trimmed.includes('sys.stdout') || trimmed.includes('sys.stderr')) {
      log('Direct output sent to sys.stdout (Standard Output Stream)');
      err('Diagnostic log sent to sys.stderr (Standard Error Stream)');
    }
    // Pattern 8: Text File read() / readline() / readlines()
    else if (trimmed.includes('.readlines()')) {
      const lines = currentVFS['students.txt'].split('\n').map(l => l + '\n');
      log('Lines list returned by f.readlines():');
      log(JSON.stringify(lines.slice(0, 5), null, 2));
    } else if (trimmed.includes('.readline()')) {
      const lines = currentVFS['students.txt'].split('\n');
      log('Reading line by line with f.readline():');
      for (const line of lines.slice(0, 4)) {
        log('Read line:', JSON.stringify(line));
      }
    } else if (trimmed.includes('.read(') || trimmed.includes('.read()')) {
      log('Reading text content with f.read():');
      log(currentVFS['students.txt']);
    } else if (trimmed.includes('.write(') || trimmed.includes('.writelines(')) {
      log('Writing to text file...');
      log('Data successfully written to students.txt');
      modifiedFiles.push('students.txt');
    } else {
      // General simulation
      log('>>> Python 3.11 File Handling Execution');
      log('Output:');
      const lines = code.split('\n');
      for (const line of lines) {
        if (line.trim().startsWith('print(')) {
          const content = line.trim().slice(6, -1);
          log(content.replace(/^["']|["']$/g, ''));
        }
      }
      log('[Process finished with exit code 0]');
    }

    const endTime = performance.now();
    return {
      stdout: stdout || 'Program executed with no standard output.',
      stderr: stderr,
      executionTimeMs: Math.round(endTime - startTime),
      filesModified: modifiedFiles,
      success: true,
    };
  } catch (e: any) {
    const endTime = performance.now();
    return {
      stdout: stdout,
      stderr: e?.message || 'Python execution error',
      executionTimeMs: Math.round(endTime - startTime),
      success: false,
      error: e?.message,
    };
  }
}
