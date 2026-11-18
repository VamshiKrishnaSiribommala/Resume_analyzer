import {
  validateCandidateName,
  validateResumeFile,
  validateJobDescriptionFile,
  MAX_FILE_SIZE_BYTES
} from '../utils/fileValidation';
import { parseAnalysisResponse } from '../services/webhookService';

// Mock File for testing in Node / DOM environment
class MockFile {
  name: string;
  size: number;
  type: string;

  constructor(name: string, size: number, type: string) {
    this.name = name;
    this.size = size;
    this.type = type;
  }
}

function runTests() {
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName} ${detail ? `- ${detail}` : ''}`);
      failed++;
    }
  }

  console.log('=== RUNNING CAREERFIT AI ACCEPTANCE TESTS ===\n');

  // TEST 1: Valid candidate name, PDF resume, PDF job description
  const name1 = validateCandidateName('Alexandra Vance');
  const res1 = validateResumeFile(new MockFile('my_resume.pdf', 1024 * 50, 'application/pdf') as unknown as File);
  const jd1 = validateJobDescriptionFile(new MockFile('job_role.pdf', 1024 * 40, 'application/pdf') as unknown as File);
  assert(name1.isValid && res1.isValid && jd1.isValid, 'TEST 1: Valid name, PDF resume, PDF job description');

  // TEST 2: Valid candidate name, DOCX resume, DOCX job description
  const res2 = validateResumeFile(new MockFile('candidate.docx', 1024 * 80, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') as unknown as File);
  const jd2 = validateJobDescriptionFile(new MockFile('specs.docx', 1024 * 60, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') as unknown as File);
  assert(res2.isValid && jd2.isValid, 'TEST 2: DOCX resume and DOCX job description accepted');

  // TEST 3: PDF resume and TXT job description
  const jd3 = validateJobDescriptionFile(new MockFile('job_description.txt', 2048, 'text/plain') as unknown as File);