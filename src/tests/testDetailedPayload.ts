async function testPayload() {
  const webhookUrl = 'https://ravi24s.app.n8n.cloud/webhook/08c2af6c-cdb3-468b-b822-dbffbac2e16c';
  
  const formData = new FormData();
  formData.append('candidate_name', 'Alex Mercer');
  
  const jdText = 'Senior React & TypeScript Developer with 5+ years of experience. Must know Tailwind CSS, REST APIs, and modern frontend tools.';
  
  // Send file
  const resumeBlob = new Blob(['Alex Mercer Resume details here...'], { type: 'application/pdf' });
  formData.append('resume', resumeBlob, 'Alex_Mercer_Resume.pdf');
  formData.append('resume_name', 'Alex_Mercer_Resume.pdf');
  formData.append('resume_size', resumeBlob.size.toString());

  const jdBlob = new Blob([jdText], { type: 'text/plain' });
  formData.append('job_description', jdBlob, 'job_description.txt');
  
  // ALSO send plain text fields in body so n8n can access directly via $json.body
  formData.append('job_description_text', jdText);
  formData.append('job_description_content', jdText);

  console.log('Sending test payload to n8n...');
  const res = await fetch(webhookUrl, {
    method: 'POST',
    body: formData
  });

  const text = await res.text();
  console.log('n8n Response:', text);
}

testPayload();
