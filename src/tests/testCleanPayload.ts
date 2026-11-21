async function testCleanPayload() {
  const webhookUrl = 'https://ravi24s.app.n8n.cloud/webhook/08c2af6c-cdb3-468b-b822-dbffbac2e16c';
  
  const formData = new FormData();
  formData.append('candidate_name', 'Alex Mercer');
  
  const resumeText = 'Alex Mercer\nSenior Software Engineer\nExperience: 5 years of React, TypeScript, Node.js, and SQL.\nEducation: B.S. in Computer Science.';
  const jdText = 'We are hiring a Senior Frontend Developer with 4+ years of React and TypeScript experience. Must have strong understanding of REST APIs and UI testing.';
  
  const resumeBlob = new Blob([resumeText], { type: 'application/pdf' });
  formData.append('resume', resumeBlob, 'Alex_Mercer_Resume.pdf');
  formData.append('resume_filename', 'Alex_Mercer_Resume.pdf');
  formData.append('resume_text', resumeText); // CLEAN READABLE RESUME TEXT!

  const jdBlob = new Blob([jdText], { type: 'text/plain' });