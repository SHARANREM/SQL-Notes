import {
  SAMPLE_STUDENT_CLASS,
  SAMPLE_STUDENT_ATTENDANCE,
  SAMPLE_STUDENT_MARKLIST,
  SAMPLE_TEACHERS,
  SAMPLE_SUBJECTS,
  STUDENT_CLASS_TABLE_COLUMNS,
  STUDENT_ATTENDANCE_TABLE_COLUMNS,
  STUDENT_MARKLIST_TABLE_COLUMNS,
  TEACHERS_TABLE_COLUMNS,
  STUDENT_SUBJECT_TABLE_COLUMNS,
  STUDENTS_TABLE_COLUMNS,
  StudentClassRecord,
  StudentAttendanceRecord,
  StudentMarklistRecord,
  TeacherRecord,
  StudentSubjectRecord,
} from '../data/sampleDatabase';
import { TableColumn } from '../types';

export interface SqlQueryResult {
  success: boolean;
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
  message?: string;
  isCommand?: boolean;
}

type GenericRecord = Record<string, string | number | null | undefined>;

export function executeSqlQuery(rawQuery: string): SqlQueryResult {
  const startTime = performance.now();
  const trimmed = rawQuery.trim().replace(/;+$/, '').trim();

  if (!trimmed) {
    return {
      success: false,
      columns: [],
      rows: [],
      rowCount: 0,
      executionTimeMs: 0,
      message: 'Please enter an SQL query to execute.',
    };
  }

  const upper = trimmed.toUpperCase();

  // Handle DDL / Metadata commands
  if (upper === 'SHOW DATABASES' || upper === 'SHOW SCHEMAS') {
    return {
      success: true,
      columns: ['Database'],
      rows: [['information_schema'], ['mysql'], ['performance_schema'], ['StudentDB'], ['sys']],
      rowCount: 5,
      executionTimeMs: Math.round(performance.now() - startTime),
      message: '5 rows in set',
    };
  }

  if (upper === 'SHOW TABLES') {
    return {
      success: true,
      columns: ['Tables_in_StudentDB'],
      rows: [
        ['StudentAttendance'],
        ['StudentClass'],
        ['StudentMarklist'],
        ['StudentSubject'],
        ['Teachers'],
      ],
      rowCount: 5,
      executionTimeMs: Math.round(performance.now() - startTime),
      message: '5 rows in set',
    };
  }

  if (upper.startsWith('DESC ') || upper.startsWith('DESCRIBE ') || upper.startsWith('EXPLAIN ')) {
    const parts = trimmed.split(/\s+/);
    const tbl = parts[1]?.toLowerCase().replace(/[;`]/g, '');
    let columns: TableColumn[] = STUDENT_CLASS_TABLE_COLUMNS;

    if (tbl === 'teachers') {
      columns = TEACHERS_TABLE_COLUMNS;
    } else if (tbl === 'studentsubject' || tbl === 'subjects' || tbl === 'subject') {
      columns = STUDENT_SUBJECT_TABLE_COLUMNS;
    } else if (tbl === 'studentattendance' || tbl === 'attendance') {
      columns = STUDENT_ATTENDANCE_TABLE_COLUMNS;
    } else if (tbl === 'studentmarklist' || tbl === 'marklist' || tbl === 'marks') {
      columns = STUDENT_MARKLIST_TABLE_COLUMNS;
    } else if (tbl === 'students') {
      columns = STUDENTS_TABLE_COLUMNS;
    } else if (tbl === 'studentclass' || tbl === 'class' || tbl === 'student') {
      columns = STUDENT_CLASS_TABLE_COLUMNS;
    } else {
      return {
        success: false,
        columns: [],
        rows: [],
        rowCount: 0,
        executionTimeMs: Math.round(performance.now() - startTime),
        message: `Table 'StudentDB.${parts[1]}' doesn't exist. Available tables: StudentClass, StudentAttendance, StudentMarklist, Teachers, StudentSubject.`,
      };
    }

    const rows = columns.map(col => [
      col.name,
      col.type,
      col.nullable ? 'YES' : 'NO',
      col.isKey ? 'PRI' : '',
      'NULL',
      '',
    ]);

    return {
      success: true,
      columns: ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'],
      rows,
      rowCount: rows.length,
      executionTimeMs: Math.round(performance.now() - startTime),
      message: `${rows.length} rows in set`,
    };
  }

  if (
    upper.startsWith('CREATE DATABASE') ||
    upper.startsWith('USE ') ||
    upper.startsWith('DROP ') ||
    upper.startsWith('ALTER ') ||
    upper.startsWith('INSERT ') ||
    upper.startsWith('UPDATE ') ||
    upper.startsWith('DELETE ') ||
    upper.startsWith('CREATE TABLE')
  ) {
    return {
      success: true,
      columns: ['Status', 'Message'],
      rows: [['Query OK', `Command "${trimmed}" simulated successfully in sandbox mode.`]],
      rowCount: 1,
      executionTimeMs: Math.round(performance.now() - startTime),
      isCommand: true,
      message: 'Query OK, 1 row affected',
    };
  }

  // Handle SELECT Queries
  if (upper.startsWith('SELECT')) {
    try {
      return executeSelectQuery(trimmed, startTime);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      return {
        success: false,
        columns: [],
        rows: [],
        rowCount: 0,
        executionTimeMs: Math.round(performance.now() - startTime),
        message: `SQL Error: ${errorMsg}`,
      };
    }
  }

  return {
    success: false,
    columns: [],
    rows: [],
    rowCount: 0,
    executionTimeMs: Math.round(performance.now() - startTime),
    message: `Unsupported SQL statement: "${trimmed.slice(0, 30)}...". Please try SELECT, DESCRIBE StudentClass, SHOW TABLES, etc.`,
  };
}

function resolveTable(tableName: string): {
  data: GenericRecord[];
  columns: TableColumn[];
  tableName: string;
} {
  const clean = tableName.toLowerCase().replace(/[`]/g, '').trim();

  if (clean === 'teachers' || clean === 'teacher') {
    return {
      data: SAMPLE_TEACHERS as unknown as GenericRecord[],
      columns: TEACHERS_TABLE_COLUMNS,
      tableName: 'Teachers',
    };
  }
  if (clean === 'studentsubject' || clean === 'subjects' || clean === 'subject') {
    return {
      data: SAMPLE_SUBJECTS as unknown as GenericRecord[],
      columns: STUDENT_SUBJECT_TABLE_COLUMNS,
      tableName: 'StudentSubject',
    };
  }
  if (clean === 'studentattendance' || clean === 'attendance') {
    return {
      data: SAMPLE_STUDENT_ATTENDANCE as unknown as GenericRecord[],
      columns: STUDENT_ATTENDANCE_TABLE_COLUMNS,
      tableName: 'StudentAttendance',
    };
  }
  if (clean === 'studentmarklist' || clean === 'marklist' || clean === 'marks') {
    return {
      data: SAMPLE_STUDENT_MARKLIST as unknown as GenericRecord[],
      columns: STUDENT_MARKLIST_TABLE_COLUMNS,
      tableName: 'StudentMarklist',
    };
  }
  if (clean === 'students') {
    return {
      data: SAMPLE_STUDENT_CLASS as unknown as GenericRecord[],
      columns: STUDENTS_TABLE_COLUMNS,
      tableName: 'students',
    };
  }
  // Default to StudentClass
  return {
    data: SAMPLE_STUDENT_CLASS as unknown as GenericRecord[],
    columns: STUDENT_CLASS_TABLE_COLUMNS,
    tableName: 'StudentClass',
  };
}

function executeSelectQuery(query: string, startTime: number): SqlQueryResult {
  const fromMatch = query.match(/FROM\s+([a-zA-Z0-9_`]+)/i);

  let selectClause = '';
  let restOfQuery = query;

  if (fromMatch) {
    const fromIndex = query.search(/\bFROM\b/i);
    selectClause = query.substring(6, fromIndex).trim();
    restOfQuery = query.substring(fromIndex).trim();
  } else {
    selectClause = query.substring(6).trim();
    return executeCalculationQuery(selectClause, startTime);
  }

  const rawTableName = fromMatch[1];
  const { data: sourceData, columns: tableColumns } = resolveTable(rawTableName);
  let rows: GenericRecord[] = sourceData.map(r => ({ ...r }));

  const isDistinct = /^\s*DISTINCT\b/i.test(selectClause);
  if (isDistinct) {
    selectClause = selectClause.replace(/^\s*DISTINCT\b/i, '').trim();
  } else if (/^\s*ALL\b/i.test(selectClause)) {
    selectClause = selectClause.replace(/^\s*ALL\b/i, '').trim();
  }

  // Parse WHERE
  const whereMatch = restOfQuery.match(/\bWHERE\b([\s\S]*?)(?=\bORDER\s+BY\b|\bLIMIT\b|$)/i);
  if (whereMatch && whereMatch[1]) {
    const whereCondition = whereMatch[1].trim();
    rows = rows.filter(record => evaluateWhere(record, whereCondition));
  }

  // Parse ORDER BY
  const orderMatch = restOfQuery.match(/\bORDER\s+BY\b([\s\S]*?)(?=\bLIMIT\b|$)/i);
  if (orderMatch && orderMatch[1]) {
    const orderExprs = orderMatch[1].split(',').map(s => s.trim());
    rows.sort((a, b) => {
      for (const expr of orderExprs) {
        const parts = expr.split(/\s+/);
        const col = parts[0].toLowerCase();
        const isDesc = parts[1] && parts[1].toUpperCase() === 'DESC';

        const valA = getFieldValue(a, col);
        const valB = getFieldValue(b, col);

        if (valA === null || valA === undefined) return isDesc ? 1 : -1;
        if (valB === null || valB === undefined) return isDesc ? -1 : 1;

        if (valA < valB) return isDesc ? 1 : -1;
        if (valA > valB) return isDesc ? -1 : 1;
      }
      return 0;
    });
  }

  // Parse LIMIT
  const limitMatch = restOfQuery.match(/\bLIMIT\s+(\d+)/i);
  if (limitMatch && limitMatch[1]) {
    const count = parseInt(limitMatch[1], 10);
    rows = rows.slice(0, count);
  }

  // Check if aggregate
  const isAggregate = /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(selectClause);

  if (isAggregate) {
    return handleAggregateSelect(selectClause, rows, startTime);
  }

  return handleStandardSelect(selectClause, rows, tableColumns, isDistinct, startTime);
}

function getFieldValue(record: GenericRecord, fieldName: string): string | number | null | undefined {
  const lower = fieldName.toLowerCase();
  for (const [k, v] of Object.entries(record)) {
    if (k.toLowerCase() === lower) {
      return v;
    }
  }
  return undefined;
}

function evaluateWhere(record: GenericRecord, conditionStr: string): boolean {
  const cond = conditionStr.trim();

  // IS NULL / IS NOT NULL
  const nullMatch = cond.match(/([a-zA-Z_]+)\s+IS\s+(NOT\s+)?NULL/i);
  if (nullMatch) {
    const field = nullMatch[1];
    const isNot = Boolean(nullMatch[2]);
    const val = getFieldValue(record, field);
    const isNull = val === null || val === undefined;
    return isNot ? !isNull : isNull;
  }

  // Handle AND / OR
  if (/\s+OR\s+/i.test(cond)) {
    const parts = cond.split(/\s+OR\s+/i);
    return parts.some(part => evaluateSimpleCondition(record, part));
  }

  if (/\s+AND\s+/i.test(cond)) {
    const parts = cond.split(/\s+AND\s+/i);
    return parts.every(part => evaluateSimpleCondition(record, part));
  }

  return evaluateSimpleCondition(record, cond);
}

function evaluateSimpleCondition(record: GenericRecord, clause: string): boolean {
  const c = clause.trim();

  // BETWEEN x AND y
  const betweenMatch = c.match(/([a-zA-Z_]+)\s+(NOT\s+)?BETWEEN\s+(\d+(?:\.\d+)?)\s+AND\s+(\d+(?:\.\d+)?)/i);
  if (betweenMatch) {
    const field = betweenMatch[1];
    const isNot = Boolean(betweenMatch[2]);
    const min = parseFloat(betweenMatch[3]);
    const max = parseFloat(betweenMatch[4]);
    const rawVal = getFieldValue(record, field);
    if (rawVal === null || rawVal === undefined || isNaN(Number(rawVal))) return false;
    const val = Number(rawVal);
    const inRange = val >= min && val <= max;
    return isNot ? !inRange : inRange;
  }

  // IN (...)
  const inMatch = c.match(/([a-zA-Z_]+)\s+(NOT\s+)?IN\s*\(([^)]+)\)/i);
  if (inMatch) {
    const field = inMatch[1];
    const isNot = Boolean(inMatch[2]);
    const rawItems = inMatch[3].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '').toLowerCase());
    const val = getFieldValue(record, field);
    if (val === null || val === undefined) return false;
    const matches = rawItems.includes(String(val).toLowerCase());
    return isNot ? !matches : matches;
  }

  // LIKE 'pattern'
  const likeMatch = c.match(/([a-zA-Z_]+)\s+(NOT\s+)?LIKE\s*['"]([^'"]+)['"]/i);
  if (likeMatch) {
    const field = likeMatch[1];
    const isNot = Boolean(likeMatch[2]);
    const pattern = likeMatch[3];
    const val = getFieldValue(record, field);
    if (val === null || val === undefined) return false;
    const regexStr = '^' + pattern.replace(/%/g, '.*').replace(/_/g, '.') + '$';
    const regex = new RegExp(regexStr, 'i');
    const matched = regex.test(String(val));
    return isNot ? !matched : matched;
  }

  // Relational operators: =, !=, <>, >=, <=, >, <
  const opMatch = c.match(/([a-zA-Z_]+)\s*(=|!=|<>|>=|<=|>|<)\s*(['"][^'"]*['"]|\d+(?:\.\d+)?|NULL)/i);
  if (opMatch) {
    const field = opMatch[1];
    const op = opMatch[2];
    let target: string | number | null = opMatch[3].replace(/^['"]|['"]$/g, '');
    if (!isNaN(Number(target)) && target !== '') {
      target = Number(target);
    }
    const val = getFieldValue(record, field);
    if (val === null || val === undefined) return false;

    if (op === '=') return String(val).toLowerCase() === String(target).toLowerCase();
    if (op === '!=' || op === '<>') return String(val).toLowerCase() !== String(target).toLowerCase();
    if (op === '>') return Number(val) > Number(target);
    if (op === '<') return Number(val) < Number(target);
    if (op === '>=') return Number(val) >= Number(target);
    if (op === '<=') return Number(val) <= Number(target);
  }

  return true;
}

function handleStandardSelect(
  selectClause: string,
  rows: GenericRecord[],
  tableColumns: TableColumn[],
  isDistinct: boolean,
  startTime: number
): SqlQueryResult {
  if (selectClause.trim() === '*') {
    const columns = tableColumns.map(c => c.name);
    let resultRows = rows.map(r => columns.map(c => getFieldValue(r, c) ?? null));

    if (isDistinct) {
      const seen = new Set<string>();
      resultRows = resultRows.filter(row => {
        const key = JSON.stringify(row);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    return {
      success: true,
      columns,
      rows: resultRows,
      rowCount: resultRows.length,
      executionTimeMs: Math.round(performance.now() - startTime),
      message: `${resultRows.length} rows in set`,
    };
  }

  const items = splitSelectExpressions(selectClause);
  const columnHeaders: string[] = [];
  const evaluators: ((r: GenericRecord) => string | number | null)[] = [];

  for (const item of items) {
    const aliasMatch = item.match(/^(.*?)\s+(?:AS\s+)?([a-zA-Z0-9_`'"]+)$/i);
    let expr = item.trim();
    let colName = expr;

    if (aliasMatch && !expr.includes('(')) {
      expr = aliasMatch[1].trim();
      colName = aliasMatch[2].replace(/[`'"]/g, '').trim();
    } else if (aliasMatch && expr.includes(')')) {
      const lastParen = expr.lastIndexOf(')');
      const afterParen = expr.substring(lastParen + 1).trim();
      const asMatch2 = afterParen.match(/^(?:AS\s+)?([a-zA-Z0-9_`'"]+)$/i);
      if (asMatch2) {
        colName = asMatch2[1].replace(/[`'"]/g, '').trim();
        expr = expr.substring(0, lastParen + 1).trim();
      }
    }

    columnHeaders.push(colName);
    evaluators.push(compileExpressionEvaluator(expr));
  }

  let finalRows = rows.map(r => evaluators.map(fn => fn(r)));

  if (isDistinct) {
    const seen = new Set<string>();
    finalRows = finalRows.filter(row => {
      const key = JSON.stringify(row);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  return {
    success: true,
    columns: columnHeaders,
    rows: finalRows,
    rowCount: finalRows.length,
    executionTimeMs: Math.round(performance.now() - startTime),
    message: `${finalRows.length} rows in set`,
  };
}

function handleAggregateSelect(
  selectClause: string,
  rows: GenericRecord[],
  startTime: number
): SqlQueryResult {
  const items = splitSelectExpressions(selectClause);
  const columns: string[] = [];
  const outputRow: (string | number | null)[] = [];

  for (const rawItem of items) {
    let expr = rawItem.trim();
    let alias = expr;

    const asMatch = expr.match(/\)\s+(?:AS\s+)?([a-zA-Z0-9_`'"]+)$/i);
    if (asMatch) {
      alias = asMatch[1].replace(/[`'"]/g, '').trim();
      expr = expr.substring(0, expr.lastIndexOf(')') + 1).trim();
    }

    columns.push(alias);

    const aggMatch = expr.match(/^(COUNT|SUM|AVG|MIN|MAX|ROUND)\s*\((.*?)\)$/i);
    if (aggMatch) {
      const func = aggMatch[1].toUpperCase();
      const inner = aggMatch[2].trim();

      if (func === 'COUNT') {
        if (inner === '*' || inner === '1') {
          outputRow.push(rows.length);
        } else if (/^DISTINCT\s+/i.test(inner)) {
          const col = inner.replace(/^DISTINCT\s+/i, '').trim();
          const uniqueValues = new Set(rows.map(r => getFieldValue(r, col)).filter(v => v !== null && v !== undefined));
          outputRow.push(uniqueValues.size);
        } else {
          const nonNullCount = rows.filter(r => {
            const v = getFieldValue(r, inner);
            return v !== null && v !== undefined;
          }).length;
          outputRow.push(nonNullCount);
        }
      } else if (func === 'SUM') {
        const validVals = rows.map(r => getFieldValue(r, inner)).filter((v): v is number => typeof v === 'number');
        const sum = validVals.reduce((acc, curr) => acc + curr, 0);
        outputRow.push(Number(sum.toFixed(2)));
      } else if (func === 'AVG') {
        const validVals = rows.map(r => getFieldValue(r, inner)).filter((v): v is number => typeof v === 'number');
        const avg = validVals.length > 0 ? validVals.reduce((a, b) => a + b, 0) / validVals.length : null;
        outputRow.push(avg !== null ? Number(avg.toFixed(4)) : null);
      } else if (func === 'MIN') {
        const validVals = rows.map(r => getFieldValue(r, inner)).filter(v => v !== null && v !== undefined);
        if (validVals.length === 0) outputRow.push(null);
        else {
          validVals.sort((a, b) => (a < b ? -1 : 1));
          outputRow.push(validVals[0]);
        }
      } else if (func === 'MAX') {
        const validVals = rows.map(r => getFieldValue(r, inner)).filter(v => v !== null && v !== undefined);
        if (validVals.length === 0) outputRow.push(null);
        else {
          validVals.sort((a, b) => (a > b ? -1 : 1));
          outputRow.push(validVals[0]);
        }
      } else if (func === 'ROUND') {
        if (/AVG\s*\(/i.test(inner)) {
          const parts = inner.split(',');
          const decimals = parts[1] ? parseInt(parts[1].trim(), 10) : 0;
          const avgCol = inner.match(/AVG\s*\((.*?)\)/i)?.[1] || 'marks';
          const validVals = rows.map(r => getFieldValue(r, avgCol)).filter((v): v is number => typeof v === 'number');
          const avg = validVals.length > 0 ? validVals.reduce((a, b) => a + b, 0) / validVals.length : 0;
          outputRow.push(Number(avg.toFixed(decimals)));
        } else {
          outputRow.push(0);
        }
      }
    } else {
      outputRow.push(expr);
    }
  }

  return {
    success: true,
    columns,
    rows: [outputRow],
    rowCount: 1,
    executionTimeMs: Math.round(performance.now() - startTime),
    message: '1 row in set',
  };
}

function executeCalculationQuery(selectClause: string, startTime: number): SqlQueryResult {
  const items = splitSelectExpressions(selectClause);
  const columns: string[] = [];
  const rowValues: (string | number | null)[] = [];

  for (const item of items) {
    let expr = item.trim();
    let colName = expr;

    const asMatch = expr.match(/^(.*?)\s+(?:AS\s+)?([a-zA-Z0-9_`'"]+)$/i);
    if (asMatch && !expr.startsWith('CONCAT') && !expr.startsWith('SUBSTRING')) {
      expr = asMatch[1].trim();
      colName = asMatch[2].replace(/[`'"]/g, '').trim();
    }

    columns.push(colName);

    if (/^UPPER\s*\(['"](.*)['"]\)$/i.test(expr)) {
      const match = expr.match(/^UPPER\s*\(['"](.*)['"]\)$/i);
      rowValues.push(match ? match[1].toUpperCase() : '');
    } else if (/^LOWER\s*\(['"](.*)['"]\)$/i.test(expr)) {
      const match = expr.match(/^LOWER\s*\(['"](.*)['"]\)$/i);
      rowValues.push(match ? match[1].toLowerCase() : '');
    } else if (/^LENGTH\s*\(['"](.*)['"]\)$/i.test(expr)) {
      const match = expr.match(/^LENGTH\s*\(['"](.*)['"]\)$/i);
      rowValues.push(match ? match[1].length : 0);
    } else if (/^NOW\(\)/i.test(expr) || /^SYSDATE\(\)/i.test(expr)) {
      const now = new Date();
      rowValues.push(now.toISOString().replace('T', ' ').substring(0, 19));
    } else if (/^CURDATE\(\)/i.test(expr)) {
      const now = new Date();
      rowValues.push(now.toISOString().substring(0, 10));
    } else if (/^POW\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/i.test(expr)) {
      const m = expr.match(/^POW\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/i);
      rowValues.push(m ? Math.pow(Number(m[1]), Number(m[2])) : 0);
    } else if (/^MOD\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/i.test(expr)) {
      const m = expr.match(/^MOD\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/i);
      rowValues.push(m ? Number(m[1]) % Number(m[2]) : 0);
    } else if (/^SQRT\s*\(\s*(\d+)\s*\)/i.test(expr)) {
      const m = expr.match(/^SQRT\s*\(\s*(\d+)\s*\)/i);
      rowValues.push(m ? Math.sqrt(Number(m[1])) : 0);
    } else if (/^[0-9\s+\-*/().]+$/.test(expr)) {
      try {
        // eslint-disable-next-line no-eval
        const mathResult = Function(`'use strict'; return (${expr})`)();
        rowValues.push(mathResult);
      } catch {
        rowValues.push(expr);
      }
    } else {
      rowValues.push(expr.replace(/^['"]|['"]$/g, ''));
    }
  }

  return {
    success: true,
    columns,
    rows: [rowValues],
    rowCount: 1,
    executionTimeMs: Math.round(performance.now() - startTime),
    message: '1 row in set',
  };
}

function splitSelectExpressions(clause: string): string[] {
  const result: string[] = [];
  let current = '';
  let inParen = 0;
  let inQuote = false;
  let quoteChar = '';

  for (let i = 0; i < clause.length; i++) {
    const char = clause[i];
    if ((char === "'" || char === '"') && !inQuote) {
      inQuote = true;
      quoteChar = char;
      current += char;
    } else if (char === quoteChar && inQuote) {
      inQuote = false;
      current += char;
    } else if (char === '(' && !inQuote) {
      inParen++;
      current += char;
    } else if (char === ')' && !inQuote) {
      inParen--;
      current += char;
    } else if (char === ',' && inParen === 0 && !inQuote) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) {
    result.push(current.trim());
  }
  return result;
}

function compileExpressionEvaluator(rawExpr: string): (r: GenericRecord) => string | number | null {
  const expr = rawExpr.trim();

  // Direct column match
  const directVal = (r: GenericRecord) => {
    const v = getFieldValue(r, expr);
    return v !== undefined ? v : null;
  };

  // String literal 'constant'
  if (/^['"].*['"]$/.test(expr)) {
    const val = expr.slice(1, -1);
    return () => val;
  }

  // UPPER(col)
  const upperMatch = expr.match(/^UPPER\s*\(([a-zA-Z_]+)\)$/i);
  if (upperMatch) {
    const col = upperMatch[1];
    return (r: GenericRecord) => {
      const v = getFieldValue(r, col);
      return v ? String(v).toUpperCase() : null;
    };
  }

  // LOWER(col)
  const lowerMatch = expr.match(/^LOWER\s*\(([a-zA-Z_]+)\)$/i);
  if (lowerMatch) {
    const col = lowerMatch[1];
    return (r: GenericRecord) => {
      const v = getFieldValue(r, col);
      return v ? String(v).toLowerCase() : null;
    };
  }

  // LENGTH(col)
  const lenMatch = expr.match(/^LENGTH\s*\(([a-zA-Z_]+)\)$/i);
  if (lenMatch) {
    const col = lenMatch[1];
    return (r: GenericRecord) => {
      const v = getFieldValue(r, col);
      return v ? String(v).length : null;
    };
  }

  // YEAR(col)
  const yearMatch = expr.match(/^YEAR\s*\(([a-zA-Z_]+)\)$/i);
  if (yearMatch) {
    const col = yearMatch[1];
    return (r: GenericRecord) => {
      const v = getFieldValue(r, col);
      return v ? new Date(String(v)).getFullYear() : null;
    };
  }

  // MONTH(col)
  const monthMatch = expr.match(/^MONTH\s*\(([a-zA-Z_]+)\)$/i);
  if (monthMatch) {
    const col = monthMatch[1];
    return (r: GenericRecord) => {
      const v = getFieldValue(r, col);
      return v ? new Date(String(v)).getMonth() + 1 : null;
    };
  }

  // Arithmetic on column like marks + 5 or Salary * 1.1
  const mathMatch = expr.match(/^([a-zA-Z_]+)\s*([+\-*/])\s*(\d+(?:\.\d+)?)$/i);
  if (mathMatch) {
    const col = mathMatch[1];
    const op = mathMatch[2];
    const num = parseFloat(mathMatch[3]);
    return (r: GenericRecord) => {
      const val = getFieldValue(r, col);
      if (val === null || val === undefined) return null;
      const n = Number(val);
      if (op === '+') return n + num;
      if (op === '-') return n - num;
      if (op === '*') return Number((n * num).toFixed(2));
      if (op === '/') return Number((n / num).toFixed(2));
      return n;
    };
  }

  return (r: GenericRecord) => {
    const v = getFieldValue(r, expr);
    return v !== undefined ? v : expr;
  };
}
