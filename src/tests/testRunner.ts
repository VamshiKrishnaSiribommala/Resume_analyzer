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
