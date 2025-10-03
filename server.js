// server.js

const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware: Serves static files (HTML, CSS, JS, images) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// --- Mock Course Data ---
const courses = [
    { 
        id: 'html-css', 
        title: 'HTML & CSS Fundamentals', 
        description: 'Master the building blocks of web development, from semantic structure to responsive design.', 
        topics: 10,
        difficulty: 'Beginner'
    },
    { 
        id: 'js-basics', 
        title: 'JavaScript: Core Concepts', 
        description: 'Learn client-side scripting, DOM manipulation, and fundamental programming logic.', 
        topics: 15,
        difficulty: 'Intermediate'
    },
    { 
        id: 'express-intro', 
        title: 'Node.js & Express API Development', 
        description: 'Build robust, scalable backend services and RESTful APIs using Node.js and Express.', 
        topics: 8,
        difficulty: 'Advanced'
    },
    { 
        id: 'react-redux', 
        title: 'Modern React with Hooks & Redux', 
        description: 'Dive deep into modern front-end frameworks to create fast, single-page applications.', 
        topics: 20,
        difficulty: 'Intermediate'
    }
];

// --- Routes ---

// 1. Home Route: Serves the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. API Route: Provides dynamic course data to the frontend
app.get('/api/courses', (req, res) => {
    res.json(courses);
});

// 3. Simple Course Detail Route: For a production site, you'd use a template engine (EJS) here.
app.get('/course/:courseId', (req, res) => {
    const course = courses.find(c => c.id === req.params.courseId);
    if (course) {
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head><title>${course.title}</title>
            <style>
                body { font-family: 'Poppins', sans-serif; padding: 40px; background-color: #f8f9fa; }
                .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
                h1 { color: #387ad6; }
                .details p { font-size: 1.1em; }
                a { color: #387ad6; text-decoration: none; font-weight: 600; }
            </style>
            </head>
            <body>
                <div class="container">
                    <h1>${course.title}</h1>
                    <p><strong>Difficulty:</strong> ${course.difficulty}</p>
                    <p><strong>Total Lessons:</strong> ${course.topics}</p>
                    <hr>
                    <p>${course.description}</p>
                    <p>This is the detail page for the course content!</p>
                    <br>
                    <a href="/">← Back to All Courses</a>
                </div>
            </body>
            </html>
        `);
    } else {
        res.status(404).send('<h1>404</h1><p>Course not found.</p><a href="/">Go Back Home</a>');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});