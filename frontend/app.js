const modeSelect = document.getElementById('mode-select');
const controls = document.getElementById('controls');
const classSelect = document.getElementById('class-select');
const subjectSelect = document.getElementById('subject-select');
const docInput = document.getElementById('doc-input');
const loadBtn = document.getElementById('load-btn');
const lessonContainer = document.getElementById('lesson-container');

const SERVER_URL = 'http://localhost:3000';// Replace with your server IP or domain

// Show controls
modeSelect.addEventListener('change', () => {
    controls.style.display = modeSelect.value ? 'block' : 'none';
    lessonContainer.innerHTML = '';
});

// Staff: Upload Word file to server
if(modeSelect.value === 'staff'){
    docInput.addEventListener('change', async () => {
        const file = docInput.files[0];
        const cls = classSelect.value;
        const subj = subjectSelect.value;
        if(!file || !cls || !subj) return alert('Select class, subject, and file');

        const formData = new FormData();
        formData.append('lesson', file);
        formData.append('class', cls);
        formData.append('subject', subj);

        const res = await fetch(`${SERVER_URL}/upload`, { method: 'POST', body: formData });
        alert(await res.text());
    });
}

// Student: Load lessons from server
loadBtn.addEventListener('click', async () => {
    const cls = classSelect.value;
    const subj = subjectSelect.value;
    if(!cls || !subj) return alert('Select class and subject');

    const lessonURL = `${SERVER_URL}/uploads/${cls}-${subj}.docx`;
    // Convert Word to HTML using Mammoth.js in frontend
    const response = await fetch(lessonURL);
    const arrayBuffer = await response.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    lessonContainer.innerHTML = result.value;
});
