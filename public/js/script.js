// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const coursesContainer = document.getElementById('course-cards-container');
    const loadingMessage = document.getElementById('loading-message');

    // Function to fetch and display courses
    async function fetchAndDisplayCourses() {
        try {
            // 1. Hide loading message
            loadingMessage.style.display = 'none';
            
            const response = await fetch('/api/courses');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const courses = await response.json();

            // 3. Clear the container before adding cards
            coursesContainer.innerHTML = ''; 

            // 4. Loop through data and create cards
            courses.forEach(course => {
                const card = document.createElement('div');
                card.className = 'course-card';
                
                card.innerHTML = `
                    <div>
                        <h3>${course.title}</h3>
                        <p>${course.description}</p>
                    </div>
                    <div>
                        <div class="course-meta">
                            <span>Lessons: <strong>${course.topics}</strong></span>
                            <span>Level: <strong>${course.difficulty}</strong></span>
                        </div>
                        <a href="/course/${course.id}" class="btn primary">Start Learning</a>
                    </div>
                `;

                coursesContainer.appendChild(card);
            });

        } catch (error) {
            console.error('Error fetching courses:', error);
            // 5. Display an error message if the fetch fails
            coursesContainer.innerHTML = '<p style="color: red; text-align: center;">&#9888; Failed to load courses. Please check the server connection.</p>';
        }
    }

    // Initialize the process
    fetchAndDisplayCourses();

    // Smooth scroll for the 'Start Learning Now' button
    const heroButton = document.querySelector('#hero .btn');
    if (heroButton) {
        heroButton.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        });
    }
});