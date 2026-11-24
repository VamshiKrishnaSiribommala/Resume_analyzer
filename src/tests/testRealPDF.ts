import { jsPDF } from 'jspdf';

async function testWithRealPDF() {
  const webhookUrl = 'https://ravi24s.app.n8n.cloud/webhook/08c2af6c-cdb3-468b-b822-dbffbac2e16c';

  // Generate a valid real PDF binary
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Alex Mercer - Senior Software Engineer', 20, 20);
  doc.setFontSize(12);
  doc.text('Email: alex.mercer@example.com | Phone: (555) 123-4567', 20, 30);
  doc.text('Skills: React, TypeScript, Node.js, PostgreSQL, Docker, AWS, Tailwind CSS', 20, 45);
  doc.text('Experience: 5 years designing and building full-stack web applications and scalable APIs.', 20, 60);
  doc.text('Education: B.S. in Computer Science, State University', 20, 75);
  const pdfBytes = doc.output('arraybuffer');

  const formData = new FormData();
  formData.append('candidate_name', 'Alex Mercer');
  
  const resumeBlob = new Blob([pdfBytes], { type: 'application/pdf' });
  formData.append('resume', resumeBlob, 'Alex_Mercer_Resume.pdf');
  formData.append('resume_filename', 'Alex_Mercer_Resume.pdf');
  formData.append('resume_text', 'Alex Mercer\nSenior Software Engineer\nSkills: React, TypeScript, Node.js, PostgreSQL, Docker, AWS, Tailwind CSS\nExperience: 5 years designing and building full-stack web applications and scalable APIs.\nEducation: B.S. in Computer Science');

  const jdText = 'Job Title: Senior Software Engineer\nRequirements:\n- 4+ years of React and TypeScript\n- Cloud infrastructure experience with AWS and Kubernetes\n- Strong database knowledge (PostgreSQL, Redis)\n- Excellent communication and code review skills.';
  const jdBlob = new Blob([jdText], { type: 'text/plain' });
  formData.append('job_description', jdBlob, 'job_description.txt');
  formData.append('job_description_text', jdText);

  console.log('Sending real valid PDF and JD to n8n...');
  const res = await fetch(webhookUrl, {
    method: 'POST',
    body: formData
  });

  console.log(`Status: ${res.status} ${res.statusText}`);
  const text = await res.text();
  console.log('n8n Response:', text.slice(0, 1000));
}

testWithRealPDF();
