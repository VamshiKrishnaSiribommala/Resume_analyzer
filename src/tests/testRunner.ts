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
  assert(res1.isValid && jd3.isValid, 'TEST 3: PDF resume and TXT job description accepted');

  // TEST 4: Missing candidate name
  const nameEmpty = validateCandidateName('   ');
  const nameShort = validateCandidateName('A');
  assert(!nameEmpty.isValid && !nameShort.isValid, 'TEST 4: Missing or short candidate name rejected');

  // TEST 5: Missing resume
  const resEmpty = validateResumeFile(null);
  const resZero = validateResumeFile(new MockFile('empty.pdf', 0, 'application/pdf') as unknown as File);
  assert(!resEmpty.isValid && !resZero.isValid, 'TEST 5: Missing or 0-byte resume rejected');

  // TEST 6: Missing job description
  const jdEmpty = validateJobDescriptionFile(null);
  const jdZero = validateJobDescriptionFile(new MockFile('empty.txt', 0, 'text/plain') as unknown as File);
  assert(!jdEmpty.isValid && !jdZero.isValid, 'TEST 6: Missing or 0-byte job description rejected');

  // TEST 7: Invalid file format
  const resInvalid = validateResumeFile(new MockFile('photo.jpg', 1024 * 50, 'image/jpeg') as unknown as File);
  const jdInvalid = validateJobDescriptionFile(new MockFile('script.exe', 1024 * 50, 'application/octet-stream') as unknown as File);
  assert(!resInvalid.isValid && !jdInvalid.isValid, 'TEST 7: Invalid file formats (.jpg, .exe) rejected');

  // TEST 8: File larger than maximum allowed size (10 MB)
  const resOversize = validateResumeFile(new MockFile('huge_resume.pdf', MAX_FILE_SIZE_BYTES + 1024, 'application/pdf') as unknown as File);
  const jdOversize = validateJobDescriptionFile(new MockFile('huge_jd.txt', MAX_FILE_SIZE_BYTES + 2048, 'text/plain') as unknown as File);
  assert(!resOversize.isValid && !jdOversize.isValid, 'TEST 8: Oversized files (>10MB) rejected with clear error');

  // TEST 10: Webhook returns malformed / irregular JSON parsing resilience
  const rawArray = [
    {
      json: {
        candidate_name: 'John Doe',
        ats_score: '84',
        match_percentage: '79',
        matched_skills: 'Python, TypeScript, SQL',
        missing_skills: 'Kubernetes, AWS',
        strengths: ['Great experience', 'Strong portfolio'],
        weaknesses: ['Limited DevOps exposure']
      }
    }
  ];
  const parsed10 = parseAnalysisResponse(rawArray, 'Fallback Name', 'resume.pdf', 'jd.pdf');
  assert(
    parsed10.ats_score === 84 &&
    parsed10.match_percentage === 79 &&
    Boolean(parsed10.matched_skills?.includes('TypeScript')) &&
    parsed10.candidate_name === 'John Doe',
    'TEST 10: Array with wrapped json string scores/skills parsed safely'
  );

  // TEST 11: Webhook returns partial analysis (graceful degradation without crashing)
  const partialRaw = {
    ats_score: 72,
    // match_percentage missing
    matched_skills: ['React']
    // missing_skills, strengths, weaknesses all missing
  };
  const parsed11 = parseAnalysisResponse(partialRaw, 'Jane Smith', 'resume.pdf', 'jd.pdf');
  assert(
    parsed11.ats_score === 72 &&
    parsed11.match_percentage === null &&
    parsed11.matched_skills?.length === 1 &&
    parsed11.missing_skills?.length === 0 &&
    parsed11.candidate_name === 'Jane Smith',
    'TEST 11: Partial analysis handled safely without crashes or invented data'
  );

  console.log(`\nTEST SUMMARY: ${passed} Passed, ${failed} Failed`);
  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
