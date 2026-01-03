        var ideas = {
            'Beginner': {
                'Web, JavaScript': [
                    { title: 'Task Tracker App', desc: 'A productivity tool to manage tasks, deadlines, and progress with user authentication.', tags: ['Web', 'Productivity', 'Beginner'] },
                    { title: 'Weather Dashboard', desc: 'Display real-time weather data using a public API with a beautiful responsive UI.', tags: ['Web', 'API', 'Beginner'] },
                    { title: 'Expense Manager', desc: 'Track spending habits and categorize expenses with visual charts and analytics.', tags: ['Web', 'Finance', 'Beginner'] }
                ],
                'Mobile, React Native': [
                    { title: 'Expense Tracker', desc: 'Track daily expenses with categories and generate simple financial reports.', tags: ['Mobile', 'Finance', 'Beginner'] },
                    { title: 'Todo List App', desc: 'Simple yet powerful todo app with notifications and cloud sync.', tags: ['Mobile', 'Productivity', 'Beginner'] }
                ],
                'Python, Data Science': [
                    { title: 'Movie Recommender', desc: 'Build a recommendation system using collaborative filtering techniques.', tags: ['Python', 'ML', 'Beginner'] }
                ]
            },
            'Intermediate': {
                'Web, JavaScript': [
                    { title: 'Collaborative Notes App', desc: 'Real-time note-taking with multiple users and cloud sync capabilities.', tags: ['Web', 'Collaboration', 'Intermediate'] },
                    { title: 'E-commerce Platform', desc: 'Full-stack e-commerce solution with payment integration and inventory management.', tags: ['Web', 'Commerce', 'Intermediate'] }
                ],
                'Mobile, React Native': [
                    { title: 'Fitness Tracker', desc: 'Monitor workouts, calories, and health metrics with detailed analytics.', tags: ['Mobile', 'Health', 'Intermediate'] }
                ],
                'Python, Data Science': [
                    { title: 'Sentiment Analysis Tool', desc: 'Analyze sentiment from social media posts and text data.', tags: ['Python', 'NLP', 'Intermediate'] }
                ]
            },
            'Advanced': {
                'Web, JavaScript': [
                    { title: 'Real-time Chat Platform', desc: 'Build a scalable chat application with WebSockets and advanced features.', tags: ['Web', 'Communication', 'Advanced'] }
                ],
                'Mobile, React Native': [
                    { title: 'AR Navigation App', desc: 'Create an augmented reality-based navigation and exploration app.', tags: ['Mobile', 'AR', 'Advanced'] }
                ],
                'Python, Data Science': [
                    { title: 'Neural Network Framework', desc: 'Develop a custom deep learning framework for advanced AI applications.', tags: ['Python', 'AI', 'Advanced'] }
                ]
            }
        };

        function generateIdea() {
            var skillLevel = document.getElementById('skillLevel').value;
            var techFocus = document.getElementById('techFocus').value;
            
            var ideasList = ideas[skillLevel][techFocus] || ideas['Beginner']['Web, JavaScript'];
            var randomIdea = ideasList[Math.floor(Math.random() * ideasList.length)];
            
            document.getElementById('ideaTitle').textContent = randomIdea.title;
            document.getElementById('ideaDesc').textContent = randomIdea.desc;
            
            var tagsContainer = document.getElementById('ideaTags');
            tagsContainer.innerHTML = '';
            for (var i = 0; i < randomIdea.tags.length; i++) {
                var tag = document.createElement('span');
                tag.className = 'tag';
                tag.textContent = randomIdea.tags[i];
                tagsContainer.appendChild(tag);
            }
            
            var outputCard = document.getElementById('outputCard');
            outputCard.classList.remove('hidden');
            outputCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function generateTechElements() {
            var container = document.getElementById('techElements');
            for (var i = 0; i < 30; i++) {
                var dot = document.createElement('div');
                dot.className = 'dot';
                dot.style.left = Math.random() * 100 + '%';
                dot.style.top = Math.random() * 100 + '%';
                dot.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(dot);
            }
        }

        window.addEventListener('load', generateTechElements);