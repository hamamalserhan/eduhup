// Enhanced lesson data with more categories and real educational videos
let lessons = [
    {
        id: 1,
        category: 'math',
        title: 'Algebra Basics: Solving Linear Equations',
        videoId: 'WUvTyaaNkzM',
        duration: '15 minutes',
        instructor: 'Khan Academy',
        description: 'Master the fundamentals of solving linear equations step by step. Learn how to isolate variables, work with coefficients, and solve real-world problems using algebraic thinking.',
        captions: 'English captions available - Perfect for visual learners with clear step-by-step explanations',
        quiz: [
            {
                question: 'To solve 3x + 7 = 22, what should you do first?',
                options: ['Divide by 3', 'Subtract 7 from both sides', 'Add 7 to both sides'],
                correct: 1
            },
            {
                question: 'What is the solution to 2x - 5 = 11?',
                options: ['x = 3', 'x = 8', 'x = 13'],
                correct: 1
            },
            {
                question: 'In the equation 4x = 20, what operation isolates x?',
                options: ['Add 4', 'Subtract 4', 'Divide by 4'],
                correct: 2
            }
        ]
    },
    {
        id: 2,
        category: 'science',
        title: 'The Complete Water Cycle Explained',
        videoId: 'ncORPosDrjI',
        duration: '12 minutes',
        instructor: 'Crash Course Kids',
        description: 'Journey through Earth\'s water cycle! Explore evaporation, condensation, precipitation, and collection. Understand how water moves through our planet\'s systems.',
        captions: 'English captions with scientific terminology clearly explained',
        quiz: [
            {
                question: 'What provides the energy for the water cycle?',
                options: ['Wind', 'The Sun', 'Gravity'],
                correct: 1
            },
            {
                question: 'When water vapor turns into liquid droplets, this is called:',
                options: ['Evaporation', 'Precipitation', 'Condensation'],
                correct: 2
            },
            {
                question: 'Most of Earth\'s water evaporates from:',
                options: ['Rivers', 'Oceans', 'Lakes'],
                correct: 1
            }
        ]
    },
    {
        id: 3,
        category: 'art',
        title: 'Color Theory for Beginners',
        videoId: 'Qj1FK8n7WgY',
        duration: '14 minutes',
        instructor: 'Proko',
        description: 'Master the fundamentals of color! Learn about the color wheel, primary and secondary colors, warm and cool tones, and how to create harmonious color schemes.',
        captions: 'English captions with color terminology and artistic concepts explained',
        quiz: [
            {
                question: 'The three primary colors are:',
                options: ['Red, Blue, Yellow', 'Red, Green, Blue', 'Yellow, Orange, Red'],
                correct: 0
            },
            {
                question: 'Colors directly opposite on the color wheel are called:',
                options: ['Analogous', 'Complementary', 'Triadic'],
                correct: 1
            },
            {
                question: 'Warm colors include:',
                options: ['Blue, Green, Purple', 'Red, Orange, Yellow', 'Black, White, Gray'],
                correct: 1
            }
        ]
    },
    {
        id: 4,
        category: 'history',
        title: 'Ancient Egypt: The Pharaohs',
        videoId: 'Z3Wvw6BivVI',
        duration: '16 minutes',
        instructor: 'Crash Course',
        description: 'Explore the fascinating world of Ancient Egypt! Learn about the pharaohs, pyramids, and the incredible civilization that thrived along the Nile River.',
        captions: 'English captions with historical terms and Egyptian pronunciations',
        quiz: [
            {
                question: 'The pharaoh was considered:',
                options: ['A god-king', 'A military leader', 'A priest'],
                correct: 0
            },
            {
                question: 'The Great Pyramid was built for:',
                options: ['Ramses II', 'Tutankhamun', 'Khufu'],
                correct: 2
            },
            {
                question: 'Ancient Egypt was located along:',
                options: ['The Tigris River', 'The Nile River', 'The Euphrates River'],
                correct: 1
            }
        ]
    },
    {
        id: 5,
        category: 'language',
        title: 'Spanish Basics: Greetings and Introductions',
        videoId: 'qE-03EATjho',
        duration: '13 minutes',
        instructor: 'SpanishPod101',
        description: 'Start your Spanish journey! Learn essential greetings, introductions, and basic conversation skills. Perfect for beginners and travelers.',
        captions: 'Spanish and English captions with pronunciation guides',
        quiz: [
            {
                question: 'How do you say "Hello" in Spanish?',
                options: ['Adiós', 'Hola', 'Gracias'],
                correct: 1
            },
            {
                question: '"My name is" in Spanish is:',
                options: ['Me llamo', 'Como estás', 'Buenos días'],
                correct: 0
            },
            {
                question: 'How do you say "Thank you" in Spanish?',
                options: ['Por favor', 'Gracias', 'De nada'],
                correct: 1
            }
        ]
    },
    {
        id: 6,
        category: 'technology',
        title: 'Introduction to Python Programming',
        videoId: 'YYXdXT2l-Gg',
        duration: '18 minutes',
        instructor: 'Programming with Mosh',
        description: 'Begin your coding journey with Python! Learn the basics of programming, variables, loops, and functions. No prior experience needed.',
        captions: 'English captions with code examples and explanations',
        quiz: [
            {
                question: 'Python is a:',
                options: ['Compiled language', 'Interpreted language', 'Assembly language'],
                correct: 1
            },
            {
                question: 'To print "Hello World" in Python, you use:',
                options: ['echo "Hello World"', 'print("Hello World")', 'console.log("Hello World")'],
                correct: 1
            },
            {
                question: 'Variables in Python are:',
                options: ['Strongly typed', 'Dynamically typed', 'Statically typed'],
                correct: 1
            }
        ]
    }
];

let completedLessons = new Set();
let currentCategory = 'all';
let badgeCount = 0;
let userLocation = null;
let weatherData = null;
let earnedBadges = []; // Array to store earned badges

// Badge system with enhanced details
const badges = [
    { 
        id: 'first_steps',
        name: 'First Steps', 
        message: 'Completed your first 3 lessons!', 
        icon: '🌟',
        color: '#fbbf24',
        description: 'You\'ve taken your first steps into the world of learning!'
    },
    { 
        id: 'knowledge_seeker',
        name: 'Knowledge Seeker', 
        message: 'Completed 6 lessons!', 
        icon: '📚',
        color: '#10b981',
        description: 'Your thirst for knowledge is growing!'
    },
    { 
        id: 'learning_master',
        name: 'Learning Master', 
        message: 'Completed 9 lessons!', 
        icon: '🎓',
        color: '#8b5cf6',
        description: 'You\'re becoming a true learning master!'
    },
    { 
        id: 'quiz_champion',
        name: 'Quiz Champion', 
        message: 'Perfect scores on multiple quizzes!', 
        icon: '🏆',
        color: '#ef4444',
        description: 'Your quiz skills are outstanding!'
    },
    { 
        id: 'location_explorer',
        name: 'Location Explorer', 
        message: 'Learned in 3 different locations!', 
        icon: '🗺️',
        color: '#3b82f6',
        description: 'You\'re exploring the world while learning!'
    },
    { 
        id: 'weather_learner',
        name: 'Weather Learner', 
        message: 'Studied in different weather conditions!', 
        icon: '🌤️',
        color: '#06b6d4',
        description: 'No weather can stop your learning journey!'
    }
];

// Local Storage Keys
const STORAGE_KEYS = {
    LESSONS: 'eduhub_lessons',
    COMPLETED: 'eduhub_completed',
    BADGES: 'eduhub_badges',
    EARNED_BADGES: 'eduhub_earned_badges',
    LOCATION: 'eduhub_location',
    WEATHER: 'eduhub_weather'
};

// DOM elements
const lessonsGrid = document.getElementById('lessonsGrid');
const categoryTabs = document.querySelectorAll('.category-tab');
const addLessonBtn = document.getElementById('addLessonBtn');
const addLessonModal = document.getElementById('addLessonModal');
const closeAddModal = document.getElementById('closeAddModal');
const addLessonForm = document.getElementById('addLessonForm');
const badgeNotification = document.getElementById('badgeNotification');
const badgeCountElement = document.getElementById('badgeCount');
const currentLocationElement = document.getElementById('currentLocation');
const scrollToTopBtn = document.getElementById('scrollToTop');

// Initialize the app
function init() {
    loadFromLocalStorage();
    renderLessons();
    setupEventListeners();
    getCurrentLocation();
    updateProgress();
    setupScrollToTop();
    updateBadgeDisplay();
}

// Load data from local storage
function loadFromLocalStorage() {
    try {
        const savedLessons = localStorage.getItem(STORAGE_KEYS.LESSONS);
        if (savedLessons) {
            lessons = JSON.parse(savedLessons);
        }

        const savedCompleted = localStorage.getItem(STORAGE_KEYS.COMPLETED);
        if (savedCompleted) {
            completedLessons = new Set(JSON.parse(savedCompleted));
        }

        const savedBadges = localStorage.getItem(STORAGE_KEYS.BADGES);
        if (savedBadges) {
            badgeCount = parseInt(savedBadges);
        }

        const savedEarnedBadges = localStorage.getItem(STORAGE_KEYS.EARNED_BADGES);
        if (savedEarnedBadges) {
            earnedBadges = JSON.parse(savedEarnedBadges);
        }

        const savedLocation = localStorage.getItem(STORAGE_KEYS.LOCATION);
        if (savedLocation) {
            userLocation = JSON.parse(savedLocation);
            updateLocationDisplay();
        }

        const savedWeather = localStorage.getItem(STORAGE_KEYS.WEATHER);
        if (savedWeather) {
            weatherData = JSON.parse(savedWeather);
            updateWeatherDisplay();
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
    }
}

// Save data to local storage
function saveToLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify(lessons));
        localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify([...completedLessons]));
        localStorage.setItem(STORAGE_KEYS.BADGES, badgeCount.toString());
        localStorage.setItem(STORAGE_KEYS.EARNED_BADGES, JSON.stringify(earnedBadges));
        if (userLocation) {
            localStorage.setItem(STORAGE_KEYS.LOCATION, JSON.stringify(userLocation));
        }
        if (weatherData) {
            localStorage.setItem(STORAGE_KEYS.WEATHER, JSON.stringify(weatherData));
        }
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

// Get current location
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                updateLocationDisplay();
                getWeatherData();
                getLocalEvents();
                getStudySpots();
                saveToLocalStorage();
            },
            (error) => {
                console.error('Error getting location:', error);
                currentLocationElement.textContent = 'Location unavailable';
                // Use default location for demo
                userLocation = { lat: 40.7128, lng: -74.0060 }; // New York
                updateLocationDisplay();
                getWeatherData();
            }
        );
    } else {
        currentLocationElement.textContent = 'Geolocation not supported';
    }
}

// Update location display
function updateLocationDisplay() {
    if (userLocation) {
        // Reverse geocoding would be implemented here
        currentLocationElement.textContent = `📍 ${userLocation.lat.toFixed(2)}, ${userLocation.lng.toFixed(2)}`;
    }
}

// Get weather data
async function getWeatherData() {
    if (!userLocation) return;

    try {
        // Using OpenWeatherMap API (you'll need to add your API key)
        // For demo purposes, we'll use mock data
        weatherData = {
            temp: Math.floor(Math.random() * 30) + 10, // Random temp between 10-40°C
            description: ['Sunny', 'Partly cloudy', 'Rainy', 'Cloudy'][Math.floor(Math.random() * 4)],
            icon: '02d'
        };
        
        updateWeatherDisplay();
        saveToLocalStorage();
    } catch (error) {
        console.error('Error fetching weather:', error);
        // Demo weather data
        weatherData = {
            temp: 22,
            description: 'Partly cloudy',
            icon: '02d'
        };
        updateWeatherDisplay();
    }
}

// Update weather display
function updateWeatherDisplay() {
    const weatherInfo = document.getElementById('weatherInfo');
    if (weatherData) {
        weatherInfo.innerHTML = `
            <div class="text-3xl font-bold mb-2">${weatherData.temp}°C</div>
            <div class="text-sm opacity-90">${weatherData.description}</div>
        `;
    }
}

// Get local events (demo data)
function getLocalEvents() {
    const localEvents = document.getElementById('localEvents');
    const events = [
        '📚 Library Workshop - 2pm',
        '🎨 Art Exhibition - 4pm',
        '🔬 Science Fair - 6pm'
    ];
    
    localEvents.innerHTML = `
        <div class="text-sm opacity-90">
            ${events.map(event => `<div class="mb-1">${event}</div>`).join('')}
        </div>
    `;
}

// Get study spots (demo data)
function getStudySpots() {
    const studySpots = document.getElementById('studySpots');
    const spots = [
        '📖 Central Library - 0.5km',
        '☕ Coffee Shop - 0.8km',
        '🏫 University Library - 1.2km'
    ];
    
    studySpots.innerHTML = `
        <div class="text-sm opacity-90">
            ${spots.map(spot => `<div class="mb-1">${spot}</div>`).join('')}
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Category tabs
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentCategory = tab.dataset.category;
            updateActiveTab(tab);
            renderLessons();
        });
    });

    // Add lesson modal
    addLessonBtn.addEventListener('click', () => {
        addLessonModal.classList.remove('hidden');
    });

    closeAddModal.addEventListener('click', () => {
        addLessonModal.classList.add('hidden');
    });

    addLessonModal.addEventListener('click', (e) => {
        if (e.target === addLessonModal) {
            addLessonModal.classList.add('hidden');
        }
    });

    // Add lesson form
    addLessonForm.addEventListener('submit', handleAddLesson);

    // Scroll to top
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Setup scroll to top functionality
function setupScrollToTop() {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.remove('hidden');
        } else {
            scrollToTopBtn.classList.add('hidden');
        }
    });
}

// Update active tab
function updateActiveTab(activeTab) {
    categoryTabs.forEach(tab => {
        tab.classList.remove('active', 'bg-indigo-600', 'text-white');
        tab.classList.add('bg-gray-200', 'text-gray-700');
    });
    activeTab.classList.add('active', 'bg-indigo-600', 'text-white');
    activeTab.classList.remove('bg-gray-200', 'text-gray-700');
}

// Extract YouTube video ID from URL
function extractVideoId(url) {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

// Handle add lesson form submission
function handleAddLesson(e) {
    e.preventDefault();
    
    const category = document.getElementById('lessonCategory').value;
    const title = document.getElementById('lessonTitle').value;
    const url = document.getElementById('lessonUrl').value;
    const duration = document.getElementById('lessonDuration').value;
    const instructor = document.getElementById('lessonInstructor').value;
    const description = document.getElementById('lessonDescription').value;
    
    const videoId = extractVideoId(url);
    if (!videoId) {
        alert('Please enter a valid YouTube URL');
        return;
    }

    const newLesson = {
        id: Date.now(), // Use timestamp as unique ID
        category,
        title,
        videoId,
        duration: `${duration} minutes`,
        instructor,
        description,
        captions: 'English captions available',
        quiz: [
            {
                question: 'What did you learn from this lesson?',
                options: ['Something new', 'A lot', 'Very interesting'],
                correct: 0
            },
            {
                question: 'Would you recommend this lesson?',
                options: ['Yes', 'Definitely', 'Absolutely'],
                correct: 0
            },
            {
                question: 'How would you rate this lesson?',
                options: ['Good', 'Great', 'Excellent'],
                correct: 2
            }
        ]
    };

    lessons.push(newLesson);
    addLessonModal.classList.add('hidden');
    addLessonForm.reset();
    renderLessons();
    updateProgress();
    saveToLocalStorage();
    
    showNotification('🎉 Lesson added successfully! Thank you for contributing to our learning community.', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500' : 'bg-blue-500'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Update progress
function updateProgress() {
    const totalLessons = lessons.length;
    const completedCount = completedLessons.size;
    const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    document.getElementById('totalLessons').textContent = totalLessons;
    document.getElementById('completedLessons').textContent = completedCount;
    document.getElementById('progressPercentage').textContent = `${progressPercentage}%`;
}

// Render lessons based on current category
function renderLessons() {
    const filteredLessons = currentCategory === 'all' 
        ? lessons 
        : lessons.filter(lesson => lesson.category === currentCategory);

    lessonsGrid.innerHTML = filteredLessons.map(lesson => createLessonCard(lesson)).join('');
}

// Create lesson card HTML
function createLessonCard(lesson) {
    const isCompleted = completedLessons.has(lesson.id);
    const completedClass = isCompleted ? 'video-completed' : '';
    
    return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover ${completedClass}">
            <div class="relative">
                <div class="h-48 bg-gradient-to-r ${getLessonGradient(lesson.category)} flex items-center justify-center relative overflow-hidden">
                    <img src="https://img.youtube.com/vi/${lesson.videoId}/maxresdefault.jpg" 
                         alt="${lesson.title}" 
                         class="w-full h-full object-cover"
                         onerror="this.style.display='none'">
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                        <div class="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all cursor-pointer" onclick="playVideo(${lesson.id})">
                            <i class="fas fa-play text-red-600 text-2xl"></i>
                        </div>
                    </div>
                </div>
                ${isCompleted ? '<div class="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm">✓ Completed</div>' : ''}
                <div id="video-${lesson.id}" class="hidden">
                    <!-- Video will be loaded here when play button is clicked -->
                </div>
            </div>
            <div class="p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="bg-${getCategoryColor(lesson.category)}-100 text-${getCategoryColor(lesson.category)}-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        ${getCategoryIcon(lesson.category)} ${lesson.category.charAt(0).toUpperCase() + lesson.category.slice(1)}
                    </span>
                    <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">⏱️ ${lesson.duration}</span>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">${lesson.title}</h3>
                <div class="text-sm text-gray-500 mb-2">
                    <span class="font-medium">👨‍🏫 ${lesson.instructor}</span>
                </div>
                <p class="text-gray-600 mb-3">${lesson.description}</p>
                <div class="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                    <div class="flex items-center">
                        <span class="text-blue-600 mr-2">📝</span>
                        <p class="text-sm text-blue-800">${lesson.captions}</p>
                    </div>
                </div>
                
                <button onclick="markAsWatched(${lesson.id})" class="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold mb-4 ${isCompleted ? 'opacity-50 cursor-not-allowed' : ''}">
                    ${isCompleted ? '✓ Watched' : '👁️ Mark as Watched'}
                </button>
                
                <!-- Quiz Section -->
                <div class="border-t pt-4">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">📝 Quick Quiz</h4>
                    <div id="quiz-${lesson.id}">
                        ${lesson.quiz.map((q, qIndex) => `
                            <div class="mb-4">
                                <p class="font-medium text-gray-800 mb-2">${qIndex + 1}. ${q.question}</p>
                                <div class="space-y-2">
                                    ${q.options.map((option, oIndex) => `
                                        <button 
                                            class="quiz-option w-full text-left p-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                                            onclick="selectAnswer(${lesson.id}, ${qIndex}, ${oIndex}, ${q.correct})"
                                        >
                                            ${option}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Get category color
function getCategoryColor(category) {
    const colors = {
        math: 'blue',
        science: 'green',
        art: 'purple',
        history: 'yellow',
        language: 'red',
        technology: 'indigo'
    };
    return colors[category] || 'gray';
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        math: '📊',
        science: '🔬',
        art: '🎨',
        history: '📚',
        language: '🗣️',
        technology: '💻'
    };
    return icons[category] || '📚';
}

// Get lesson gradient
function getLessonGradient(category) {
    const gradients = {
        math: 'from-blue-500 to-indigo-600',
        science: 'from-green-500 to-emerald-600',
        art: 'from-purple-500 to-pink-600',
        history: 'from-yellow-500 to-orange-600',
        language: 'from-red-500 to-pink-600',
        technology: 'from-indigo-500 to-purple-600'
    };
    return gradients[category] || 'from-gray-500 to-gray-600';
}

// Play video function
function playVideo(lessonId) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const thumbnailContainer = document.querySelector(`#video-${lessonId}`).previousElementSibling;
    const videoContainer = document.getElementById(`video-${lessonId}`);
    
    // Create the iframe with proper YouTube embed URL
    videoContainer.innerHTML = `
        <iframe 
            width="100%" 
            height="200" 
            src="https://www.youtube.com/embed/${lesson.videoId}?autoplay=1&rel=0" 
            frameborder="0" 
            allowfullscreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        ></iframe>
    `;
    
    // Hide thumbnail and show video
    thumbnailContainer.style.display = 'none';
    videoContainer.classList.remove('hidden');
}

// Enhanced mark lesson as watched with beautiful badge popup
function markAsWatched(lessonId) {
    if (!completedLessons.has(lessonId)) {
        completedLessons.add(lessonId);
        
        // Show beautiful success popup
        showSuccessBadgePopup();
        
        // Show a badge notification for every lesson completion
        showLessonCompletionBadge();
        
        // Check for actual badges and update
        checkForBadges();
        updateProgress();
        renderLessons();
        saveToLocalStorage();
    }
}

// Update badge display in navigation
function updateBadgeDisplay() {
    badgeCountElement.textContent = earnedBadges.length;
    
    // Add animation to the badge counter
    const badgeCounter = document.getElementById('badgeCounter');
    badgeCounter.classList.add('badge-counter-animation');
    setTimeout(() => {
        badgeCounter.classList.remove('badge-counter-animation');
    }, 600);
}

// Handle quiz answer selection
function selectAnswer(lessonId, questionIndex, selectedOption, correctOption) {
    const quizElement = document.getElementById(`quiz-${lessonId}`);
    const questionDiv = quizElement.children[questionIndex];
    const options = questionDiv.querySelectorAll('.quiz-option');
    
    // Reset all options
    options.forEach(option => {
        option.classList.remove('quiz-correct', 'quiz-incorrect');
    });
    
    // Mark correct and selected answers
    options[correctOption].classList.add('quiz-correct');
    if (selectedOption !== correctOption) {
        options[selectedOption].classList.add('quiz-incorrect');
    }
    
    // Disable all options for this question
    options.forEach(option => {
        option.disabled = true;
        option.classList.add('cursor-not-allowed');
    });
    
    // Show feedback
    setTimeout(() => {
        if (selectedOption === correctOption) {
            showNotification('✅ Correct! Great job!', 'success');
        } else {
            showNotification('❌ Not quite right. The correct answer is highlighted in green.', 'error');
        }
    }, 500);
}

// Enhanced check for badges
function checkForBadges() {
    const completedCount = completedLessons.size;
    
    // Check for new badges
    if (completedCount === 3 && !earnedBadges.includes('first_steps')) {
        earnBadge(badges[0]);
    } else if (completedCount === 6 && !earnedBadges.includes('knowledge_seeker')) {
        earnBadge(badges[1]);
    } else if (completedCount === 9 && !earnedBadges.includes('learning_master')) {
        earnBadge(badges[2]);
    }
    
    updateBadgeDisplay();
    saveToLocalStorage();
}

// Earn a badge with beautiful animation
function earnBadge(badge) {
    if (!earnedBadges.includes(badge.id)) {
        earnedBadges.push(badge.id);
        
        // Show beautiful badge notification
        showBadgeNotification(badge);
        
        // Update badge count
        badgeCount = earnedBadges.length;
        updateBadgeDisplay();
        saveToLocalStorage();
    }
}

// Show beautiful success badge popup
function showSuccessBadgePopup() {
    // Create the popup container
    const popup = document.createElement('div');
    popup.className = 'fixed inset-0 flex items-center justify-center z-50';
    popup.innerHTML = `
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        <div class="relative bg-white rounded-2xl p-8 max-w-md mx-4 text-center success-popup-enter">
            <div class="mb-6">
                <div class="w-24 h-24 mx-auto bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4">
                    <svg class="w-12 h-12 text-white checkmark-animation" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Lesson Completed!</h3>
                <p class="text-gray-600">Great job! You've successfully completed this lesson.</p>
            </div>
            <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div class="flex items-center justify-center">
                    <span class="text-green-600 text-2xl mr-2">🎉</span>
                    <span class="text-green-800 font-semibold">+1 to your learning progress!</span>
                </div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                Continue Learning
            </button>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // Create confetti effect
    createConfetti();
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (popup.parentElement) {
            popup.remove();
        }
    }, 5000);
}

// Create confetti effect
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentElement) {
                confetti.remove();
            }
        }, 5000);
    }
}

// Show lesson completion badge notification (for every lesson)
function showLessonCompletionBadge() {
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 z-50 badge-notification-enter';
    notification.innerHTML = `
        <div class="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-4 rounded-xl shadow-2xl border-2 border-green-300">
            <div class="flex items-center">
                <div class="text-4xl mr-4 animate-bounce">🎯</div>
                <div>
                    <div class="font-bold text-lg">Lesson Completed!</div>
                    <div class="text-sm opacity-90">Great job! You've completed another lesson!</div>
                    <div class="text-xs opacity-75 mt-1">Keep up the excellent work!</div>
                </div>
            </div>
            <div class="mt-3 pt-3 border-t border-green-300">
                <div class="text-xs opacity-75">Progress saved to your learning journey!</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.remove('badge-notification-enter');
        notification.classList.add('badge-notification-exit');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 500);
    }, 3000);
}

// Show beautiful badge notification (for actual badge achievements)
function showBadgeNotification(badge) {
    // Create the badge notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 z-50 badge-notification-enter';
    notification.innerHTML = `
        <div class="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-6 py-4 rounded-xl shadow-2xl border-2 border-yellow-300">
            <div class="flex items-center">
                <div class="text-4xl mr-4 animate-bounce">${badge.icon}</div>
                <div>
                    <div class="font-bold text-lg">New Badge Earned!</div>
                    <div class="text-sm opacity-90">${badge.message}</div>
                    <div class="text-xs opacity-75 mt-1">${badge.description}</div>
                </div>
            </div>
            <div class="mt-3 pt-3 border-t border-yellow-300">
                <div class="text-xs opacity-75">Badge added to your collection!</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Create confetti effect for badge
    createConfetti();
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.remove('badge-notification-enter');
        notification.classList.add('badge-notification-exit');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 500);
    }, 4000);
}

// Initialize the app when page loads
init(); 