import { parseAnalysisResponse } from '../services/webhookService';

async function testLiveWebhook() {
  const webhookUrl = 'https://ravi24s.app.n8n.cloud/webhook/08c2af6c-cdb3-468b-b822-dbffbac2e16c';
  console.log(`Connecting to n8n webhook: ${webhookUrl}`);

  const formData = new FormData();
  formData.append('candidate_name', 'Alex Mercer');
  
  // Attach test resume
  const resumeBlob = new Blob([
    'Alex Mercer\nSenior Full-Stack Engineer\nSkills: React, TypeScript, Node.js, PostgreSQL, Docker\nExperience: 5 years building SaaS products.'
  ], { type: 'application/pdf' });
  formData.append('resume', resumeBlob, 'Alex_Mercer_Resume.pdf');

  // Attach test job description
  const jdBlob = new Blob([
    'Job Title: Senior Software Engineer\nRequirements:\n- 4+ years of React and TypeScript\n- Cloud infrastructure experience with AWS and Kubernetes\n- Strong database knowledge (PostgreSQL, Redis)\n- Excellent communication skills.'
  ], { type: 'text/plain' });
  formData.append('job_description', jdBlob, 'Target_Job_Description.txt');

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(webhookUrl, {
      method: 'POST',
      body: formData,
      signal: controller.signal
    });

    clearTimeout(timeout);
    console.log(`Response status: ${response.status} ${response.statusText}`);
    const text = await response.text();
    console.log(`Response body preview (first 500 chars):\n${text.slice(0, 500)}`);

    try {
      const json = JSON.parse(text);
      console.log('Parsed JSON successfully!');
      const parsed = parseAnalysisResponse(json, 'Alex Mercer', 'Alex_Mercer_Resume.pdf', 'Target_Job_Description.txt');
      console.log('Normalized Analysis Result:', JSON.stringify(parsed, null, 2));
    } catch {
      console.log('Response was text/html (workflow may be awaiting activation or active in test mode)');
    }
  } catch (err: unknown) {
    console.error('Error contacting webhook:', err);
  }
}

testLiveWebhook();
