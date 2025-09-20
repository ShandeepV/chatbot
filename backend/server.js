const express = require('express');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static('uploads')); // Serve uploaded lessons
app.use(fileUpload());

// Upload Word file
app.post('/upload', async (req, res) => {
    if(!req.files || !req.files.lesson) return res.status(400).send('No file uploaded.');
    const lessonFile = req.files.lesson;
    const className = req.body.class;
    const subject = req.body.subject;
    const filename = `${className}-${subject}.docx`;
    await lessonFile.mv(path.join(__dirname, 'uploads', filename));
    res.send('Lesson uploaded successfully!');
});

// List all uploaded lessons
app.get('/lessons', (req, res) => {
    const files = fs.readdirSync(path.join(__dirname, 'uploads'));
    res.json(files);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
