/**
 * Projects functionality for Shaheer Zia Qazi portfolio website
 * Manages project cards, modal interactions, and dynamic content loading
 */

// Project data array - now with support for multiple images
const projectsData = [
  {
  "title": "All-in-One Games",
  "subtitle": "Flutter Game Collection",
  "imageSrc": "image/project-covers/all-in-one-games.webp",
  "description": "A Flutter collection of arcade, puzzle, strategy, card, and word games with searchable categories, local player profiles, and a statistics dashboard.",
  "detailedDescription": "All-in-One Games brings classic and casual games into one Flutter app. The catalog includes Snake Xenia, Brick Breaker, Flappy Bird, Chess, Tetris, Sudoku, Space Invaders, Solitaire, Ludo, and Arrow Escape. The home screen supports search, category filters, and a featured game. Built with Flutter, GetX, and Flame, the app includes local player profiles and locally saved scores and statistics for supported games using SharedPreferences.",
  "githubLink": "",
  "liveLink": "",
  "images": [
    "image/project-covers/all-in-one-games.webp"
  ]
},
  {
    title: "Interactive Speech Therapist",
    subtitle: "Android App",
    imageSrc: "image/feature_graphics/ist.webp",
    description: "AI-powered speech therapy mobile app with real-time speech assessment, breathing exercises, word repetition, yoga-based exercises, chatbot support, community chat, educational resources, and therapist locator.",
    detailedDescription: "Interactive Speech Therapist is an AI-powered Android application developed as my final year project to assist users with speech difficulties. It includes real-time speech assessment, breathing exercises, word repetition, yoga-based exercises, an AI chatbot, community chat, educational resources, therapist locator, and Firebase-backed authentication, database, and storage. The project secured 2nd position in the final year project showcase.",
    githubLink: "",
    liveLink: "",
    images: [
      "image/feature_graphics/ist.webp",
      "image/ist.jpg", // Replace with additional screenshots
      // "image/ist.jpg"  // Replace with additional screenshots
    ]
  },
{
  title: "Quran Companion",
  subtitle: "Android App",
  imageSrc: "image/feature_graphics/QuranApp.webp",
  description: "Taqwa Companion is a complete Islamic lifestyle app with Quran, audio Quran, translations, Hadith, daily duas, prayer timings, Qibla finder, Asma ul Husna, Islamic calendar, notifications, and polished mobile UI.",
  detailedDescription: "Taqwa Companion is a full Islamic lifestyle mobile application built with Flutter, Firebase, GetX, FCM, audio playback, and Play Console deployment support. It includes Quran reading, audio Quran, translations, Hadith, daily duas, prayer timings, Qibla finder, Asma ul Husna, Islamic calendar, notifications, API-based religious content, and updates for modern Android requirements including Android 15 edge-to-edge support.",
  githubLink: "",
  liveLink: "",
  images: [
    "image/feature_graphics/QuranApp.webp",
    // "image/feature_graphics/QuranApp.webp",
    // "image/feature_graphics/QuranApp.webp",
    // "image/feature_graphics/QuranApp.webp",
  ]
},

{
  title: "Grato App",
  subtitle: "Android/iOS App",
  imageSrc: "image/feature_graphics/GratoApp.webp",
  description: "Grato is a corporate recognition and awards app with employee appreciation, awards, role-based access, filtering, real-time interactions, deep linking, and push notifications.",
  detailedDescription: "Grato is a Flutter app built with Supabase, GetX, deep linking, and FCM. It supports corporate appreciation flows, awards, role-based access, filtering, real-time interactions, and daily, weekly, monthly, quarterly, and yearly award experiences with notifications.",
  githubLink: "",
  liveLink: "",
  images: [
    "image/feature_graphics/GratoApp.webp",
    // "image/feature_graphics/GratoApp.webp",
    // "image/feature_graphics/GratoApp.webp",
    // "image/feature_graphics/GratoApp.webp",
  ]
},
  
  {
    title: "SwimStrive App",
    subtitle: "Android/iOS App",
    imageSrc: "image/feature_graphics/SwimStrive.webp",
    description: "SwimStrive is a performance and training platform for swimmers, athletes, and coaches with athlete/coach roles, AI workouts, workout libraries, video analysis, journaling, plans, and performance tracking.",
    detailedDescription: "SwimStrive is a Flutter-based training platform using Firebase, Supabase, GetX, FCM, and Stripe. It includes athlete and coach roles, AI workouts, manual workouts, stretching workouts, workout library, video analysis, journal, plans store, performance tracking, notifications, and payment flows.",
    githubLink: "",
    liveLink: "",
    images: [
      "image/feature_graphics/SwimStrive.webp",
      // "image/feature_graphics/SwimStrive.webp",
      // "image/feature_graphics/SwimStrive.webp",
      // "image/feature_graphics/SwimStrive.webp"
    ]
},

{
  title: "Affirmation App",
  subtitle: "Flutter App",
  imageSrc: "image/project-covers/affirmation.webp",
  description: "A motivational tool that delivers personalized daily affirmations to uplift and inspire users, featuring reminders, favorite affirmations, and an AI chatbot.",
  detailedDescription: "The Affirmation App is a Flutter mental wellness app with Firebase, FCM, Android native support, daily affirmations, favorites, reminders, push notifications, chatbot support, and Play Store deployment workflows.",
  githubLink: "",
  liveLink: "",
  images: [
    "image/affirmation.jpg", // Replace with additional screenshots
    // "image/affirmation.jpg"  // Replace with additional screenshots
  ]
},

{
  title: "Welsh Heritage App",
  subtitle: "Android Application",
  imageSrc: "image/feature_graphics/Welsh.webp",
  description: "An immersive Android app showcasing the rich history and culture of Wales, with interactive museum and heritage site details.",
  detailedDescription: "The Welsh Heritage App is an immersive Android application that celebrates the rich history and culture of Wales. Explore iconic museums and heritage sites with detailed descriptions, 360-degree virtual tours, and bilingual support. The app enhances user engagement with search functionality, dynamic content, and seamless navigation.",
  githubLink: "",
  liveLink: "",
  images: [
    "image/feature_graphics/Welsh.webp",
    "image/WelshHeritage.jpg", // Replace with additional screenshots
    // "image/WelshHeritage.jpg"  // Replace with additional screenshots
  ]
},

{
  title: "4Us App",
  subtitle: "Community & Networking Platform",
  imageSrc: "image/feature_graphics/4UsApp.webp",
  description: "A dynamic app designed to connect people with shared interests, events, and opportunities within a vibrant community.",
  detailedDescription: "4Us is a UK-based mobile app built with Flutter, REST APIs, Firebase, Hydrated BLoC, Google Sign-In, Apple Sign-In, and maps. I worked on home, notifications, organizer profile, business profile, maps, registration flows, authentication debugging, APNs, and API integrations.",
  githubLink: "",
  liveLink: "",
  images: [
    "image/feature_graphics/4UsApp.webp",
    // "image/4UsApp_Screenshot1.jpg", // Replace with additional screenshots
    // "image/4UsApp_Screenshot2.jpg"  // Replace with additional screenshots
  ]
},
{
  title: "Tutelagic Learners School Website",
  subtitle: "Educational Institution Website",
  imageSrc: "image/project-covers/school.webp",
  description: "A dynamic and informative school website for Tutelagic Learners School, highlighting academics, leadership, events, and resources for students and parents.",
  detailedDescription: "Designed and developed a fully responsive website for Tutelagic Learners School to showcase its academic excellence, extracurricular activities, leadership team, and resources. The site features a modern design with dedicated sections for News & Events, Faculty, Gallery, and a contact form. Built using HTML, CSS, and JavaScript, the website emphasizes accessibility, responsiveness, and clarity to ensure a smooth experience for both students and parents.",
  githubLink: "", // Replace with actual repo link
  liveLink: "https://tutelagic.vercel.app/",           // Replace with actual live link
  images: [
    "image/tlc1.png",
    "image/tlc2.png",
    "image/tlc3.png",
    "image/tlc4.png",
    "image/tlc5.png",
    "image/tlc6.png",
    "image/tlc7.png"
  ]
},

{
  title: "Portfolio Website",
  subtitle: "Personal Website",
  imageSrc: "image/portfolio-preview-2026.jpg",
  description: "My professional portfolio showcasing my skills, experience, and projects, built with HTML, CSS, and JavaScript.",
  detailedDescription: "A modern portfolio website featuring sections like About, Skills, Projects, and Contact, designed to showcase my work and expertise in software development.",
  githubLink: "https://github.com/sherryzia/Simple-Portfolio-With-HTML-CSS-JS",
  liveLink: "https://www.shaheerzia.dev/",
  images: [
    "image/portfolio.png",
    "image/portfolio1.png",
    "image/portfolio2.png",
    "image/portfolio3.png",
    "image/portfolio4.png",
    "image/portfolio5.png",
    // "image/portfolio.png", // Replace with additional screenshots
    // "image/portfolio.png"  // Replace with additional screenshots
  ]
}, 
{
    title: "FIR Management System",
    subtitle: "Website",
    imageSrc: "image/project-covers/fir.webp",
    description: "Our FIR Management System streamlines law enforcement operations by digitizing the process of registering and tracking First Information Reports (FIRs).",
    detailedDescription: "The FIR Management System is a web-based application that helps digitize FIR registration and tracking for law enforcement agencies. It includes role-specific panels for officers and facilitates transparency and accountability.",
    githubLink: "",
    liveLink: "https://fir-management.vercel.app/",
    images: [
      "image/fir.png",
      // "image/fir.png", // Replace with additional screenshots
      // "image/fir.png"  // Replace with additional screenshots
    ]
  },
  {
    title: "Music Academy Website",
    subtitle: "Next JS",
    imageSrc: "image/project-covers/music.webp",
    description: "A platform offering various music courses for aspiring musicians, built with Next.js for a seamless and engaging user experience.",
    detailedDescription: "The Music Academy Website is a Next.js-based platform featuring a clean UI, dynamic navigation, and music courses like Guitar Fundamentals, Vocal Techniques, and Music Production.",
    githubLink: "https://github.com/sherryzia/MusicAcademyWebsiteUsingNextJs",
    liveLink: "https://sherrymusicacademy-next.vercel.app/",
    images: [
      "image/MyMusic4.png",
      "image/MyMusic2.png",
      "image/MyMusic3.png",
      "image/MyMusic1.png",
      
    ]
  },
  {
    title: "Rock Paper Scissors Game",
    subtitle: "Website",
    imageSrc: "image/project-covers/rps.webp",
    description: "A fun online version of Rock Paper Scissors where users can challenge the computer with engaging animations and sound effects.",
    detailedDescription: "This web-based game allows users to play Rock Paper Scissors against a computer, featuring an intuitive UI, responsive design, and real-time score tracking.",
    githubLink: "https://github.com/sherryzia/rps.github.io",
    liveLink: "https://sherryzia.github.io/rps.github.io/",
    images: [
      "image/rps1.png",
      "image/rps2.png",
      // "image/rps.png", // Replace with additional screenshots
      // "image/rps.png"  // Replace with additional screenshots
    ]
  },
  // {
  //   title: "Customizable Landing Page Project",
  //   subtitle: "Website",
  //   imageSrc: "image/landing.png",
  //   description: "A modern, user-friendly university website built with HTML5, CSS3, and JavaScript, incorporating responsive design principles.",
  //   detailedDescription: "A multi-page responsive university website built with HTML, CSS, and JavaScript. It features an interactive layout and optimal display across devices.",
  //   githubLink: "https://github.com/sherryzia/Landing-Page",
  //   liveLink: "",
  //   images: [
  //     "image/landing.png",
  //     // "image/landing.png", // Replace with additional screenshots
  //     // "image/landing.png"  // Replace with additional screenshots
  //   ]
  // },
  
  {
    title: "War Card Game App",
    subtitle: "iOS Application",
    imageSrc: "image/project-covers/war.webp",
    description: "An engaging War Card Game app where players compete against the CPU to reach 14 points, developed using SwiftUI and Xcode.",
    detailedDescription: "Developed an engaging War Card Game app using SwiftUI and Xcode, where players compete against the CPU in a battle to reach 14 points. This app showcases skills in game development, UI design, and SwiftUI animation.",
    githubLink: "https://github.com/sherryzia/War-Card-Game",
    liveLink: "",
    images: [
      "image/ios2.jpg",
      // "image/ios2.jpg", // Replace with additional screenshots
      // "image/ios2.jpg"  // Replace with additional screenshots
    ]
  },
  {
    title: "Phonebook App",
    subtitle: "iOS Application",
    imageSrc: "image/project-covers/phonebook.webp",
    description: "A comprehensive iOS Phonebook app with contact management and chat functionality, developed using SwiftUI and Xcode.",
    detailedDescription: "Developed a comprehensive Phonebook app using SwiftUI and Xcode, enabling users to efficiently manage their contacts and initiate chats directly from the app. The app showcases smooth navigation, responsive design, and a robust data management system.",
    githubLink: "https://github.com/sherryzia/Phonebook-App",
    liveLink: "",
    images: [
      "image/ios3.jpg",
      // "image/ios3.jpg", // Replace with additional screenshots
      // "image/ios3.jpg"  // Replace with additional screenshots
    ]
  },
  {
    title: "To-Do List App",
    subtitle: "iOS Application",
    imageSrc: "image/project-covers/todo.webp",
    description: "An iOS ToDo app with Firebase authentication and Firestore real-time synchronization for managing daily tasks.",
    detailedDescription: "Developed using SwiftUI and integrated with Firebase, this iOS ToDo app enhances user productivity by allowing secure management of daily tasks. Features include real-time synchronization of tasks across devices using Firestore, robust user authentication, and a clean, intuitive interface.",
    githubLink: "https://github.com/sherryzia/ToDoList",
    liveLink: "",
    images: [
      "image/ios4.jpg",
      // "image/ios4.jpg", // Replace with additional screenshots
      // "image/ios4.jpg"  // Replace with additional screenshots
    ]
  },
  {
    title: "SwiftUI Weather App",
    subtitle: "iOS Application",
    imageSrc: "image/project-covers/weather.webp",
    description: "A weather app that fetches real-time weather data using OpenWeather and Open-Meteo APIs, dynamically updating weather conditions.",
    detailedDescription: "This SwiftUI Weather App provides real-time weather updates by integrating two APIs. It uses the OpenWeather Geocoding API to convert city names to geographical coordinates and the Open-Meteo API to fetch detailed weather conditions like temperature, humidity, and wind speed. The application enhances user engagement by dynamically displaying relevant weather images such as sunny, rainy, or cloudy conditions based on the current weather data.",
    githubLink: "https://github.com/sherryzia/Weather-App",
    liveLink: "",
    images: [
      "image/ios5.jpg",
      // "image/ios5.jpg", // Replace with additional screenshots
      // "image/ios5.jpg"  // Replace with additional screenshots
    ]
  },
 
];

// Make the projectsData array available globally
window.projectsData = projectsData;

// Card markup. Also used by tools/build-seo.mjs to write the cards into index.html,
// so crawlers that do not run JavaScript can still read every project.
window.renderProjectCard = (project) => `
        <div class="projects__image">
          <img
            src="${project.imageSrc}"
            alt="${project.title}, ${project.subtitle} project by Shaheer Zia Qazi"
            class="projects__img"
            width="1280"
            height="720"
            loading="lazy"
          />
          ${project.liveLink ? `
          <a href="${project.liveLink}" class="projects__button button" target="_blank" rel="noopener" aria-label="${project.title} website link">
            <i class="fa-solid fa-square-arrow-up-right"></i>
          </a>` : ''}
        </div>

        <div class="projects__content">
          <p class="projects__subtitle">${project.subtitle}</p>
          <h3 class="projects__title">${project.title}</h3>

          <p class="projects__description">
            ${project.description}
          </p>
        </div>

        ${project.githubLink ? `
        <div class="projects__buttons">
          <a href="${project.githubLink}" target="_blank" rel="noopener" class="projects__link" aria-label="${project.title} github link">
            <i class="fa-brands fa-github"></i> View
          </a>
        </div>
        ` : ''}
      `;

window.initProjects = function() {
  // DOM Elements
  const projectsContainer = document.querySelector('.projects__container');
  const modal = document.getElementById('projectModal');
  const modalTitle = modal.querySelector('.modal-title');
  const modalDescription = modal.querySelector('.modal-description');
  const closeModal = modal.querySelector('.close');
  
  // Generate project cards
  function generateProjectCards() {
    projectsContainer.innerHTML = '';
    
    projectsData.forEach((project, index) => {
      const projectCard = document.createElement('article');
      projectCard.className = 'projects__card';
      projectCard.setAttribute('data-project-index', index);
      
      projectCard.innerHTML = window.renderProjectCard(project);
      
      projectsContainer.appendChild(projectCard);
    });
    
    // Add click events to cards after they're all generated
    addCardClickEvents();
  }
  
  // Add click events to project cards
  function addCardClickEvents() {
    const projectCards = document.querySelectorAll('.projects__card');
    
    projectCards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Don't open modal if clicking on links
        if (e.target.tagName === 'A' || e.target.closest('a')) {
          return;
        }
        
        const projectIndex = parseInt(card.getAttribute('data-project-index'));
        const project = projectsData[projectIndex];
        
        if (project) {
          // The actual modal content will be handled by the modal-carousel.js
          // We just trigger the display here
          modal.style.display = 'block';
          
          // Dispatch a custom event to notify modal-carousel.js
          const event = new CustomEvent('projectModalOpened', {
            detail: { projectIndex: projectIndex }
          });
          document.dispatchEvent(event);
        }
      });
    });
  }
  
  // Add close event for modal
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }
  
  // Close modal if clicking outside of content
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });
  
  // Generate project cards on page load
  generateProjectCards();
  
  console.log('Projects system initialized');
};
