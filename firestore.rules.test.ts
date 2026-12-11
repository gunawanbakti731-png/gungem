/**
 * Firestore Security Rules Verification Specification & Dirty Dozen Test Matrix
 * Matches /firestore.rules Eight-Pillars hardening invariants.
 */

export interface SecurityRuleTestCase {
  id: number;
  name: string;
  actor: 'unauthenticated' | 'student_unverified' | 'student_a' | 'student_b' | 'admin';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payloadSummary: string;
  expectedResult: 'ALLOW' | 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityRuleTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Write',
    actor: 'unauthenticated',
    operation: 'create',
    path: '/learnerProgress/studentA',
    payloadSummary: 'Valid LearnerProgress object without auth token',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified Email Write',
    actor: 'student_unverified',
    operation: 'create',
    path: '/users/studentUnverified',
    payloadSummary: 'UserProfile with email_verified === false',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Self-Assigned Admin Role on Create',
    actor: 'student_a',
    operation: 'create',
    path: '/users/studentA',
    payloadSummary: 'UserProfile with role: "admin"',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Privilege Escalation via Update',
    actor: 'student_a',
    operation: 'update',
    path: '/users/studentA',
    payloadSummary: 'Update existing profile to role: "admin"',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Field Injection (teacherNote by student)',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA',
    payloadSummary: 'Includes teacherNote or extra unknown field',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-Tenant Identity Spoofing',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentB',
    payloadSummary: 'Student A attempts write into Student B path',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'PII & Multi-Tenant Enumeration',
    actor: 'student_a',
    operation: 'list',
    path: '/learnerProgress',
    payloadSummary: 'Student attempts collection list across all learners',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Email Spoofing Admin Bypass',
    actor: 'student_unverified',
    operation: 'list',
    path: '/learnerProgress',
    payloadSummary: 'Token claims bootstrapped admin email but email_verified is false',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Path & Mission ID Poisoning',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA/missions/bad!id',
    payloadSummary: 'Invalid characters in mission ID',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Orphan Subcollection Write',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA/missions/TECH',
    payloadSummary: 'Parent /learnerProgress/studentA missing (existsAfter false)',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Timestamp Forgery',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA',
    payloadSummary: 'createdAt != request.time',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Array & Field Type Poisoning',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA/missions/TECH',
    payloadSummary: 'completedStages contains string or > 5 elements',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 13,
    name: 'Student Legitimate Own Progress Batch Create',
    actor: 'student_a',
    operation: 'create',
    path: '/learnerProgress/studentA',
    payloadSummary: 'Verified owner creates summary + first mission record in writeBatch',
    expectedResult: 'ALLOW',
  },
  {
    id: 14,
    name: 'Admin Reads Results & Saves Teacher Note',
    actor: 'admin',
    operation: 'update',
    path: '/learnerProgress/studentA',
    payloadSummary: 'Verified admin updates teacherNote and updatedAt == request.time',
    expectedResult: 'ALLOW',
  },
];
