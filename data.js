const APPS = [
  {
    id: "calculator",
    name: "Simple Calculator",
    icon: "assets/CalculatorAppIcon.png",
    tagline: "A clean calculator app built while learning Android",
    description: "A simple Android calculator app made with Kotlin and Android Studio. It focuses on a clean UI, dark/light theme work, and practical learning instead of overclaiming advanced features.",
    version: "v1.1",
    size: "1.03 MB",
    minSdk: "Android 6.0+",
    updated: "May 2026",
    // Replace this with your real APK release link when you upload the APK.
    downloadUrl: "https://github.com/dev718-code/SimpleCalculator-Android/releases/download/v1.1/Simple-Calculator-v1.1.apk",
    screenshots: [
      { label: "Dark Theme", image: "assets/screenshots/Sc1.jpg"},
      { label: "Light Theme", image: "assets/screenshots/Sc2.jpg"},
    ],
    features: [
      "Basic calculator operations",
      "Dark theme and light theme",
      "Custom old-money green/beige theme",
      "Clean Android UI",
      "Built as a learning project",
      "Made with Kotlin and Android Studio",
    ],
    badge: "Android Project",
    accentColor: "#b8a46a",
  },
];

// ─── YOUR INFO (Edit this!) ────────────────────────
const PROFILE = {
  name: "Debasish Marndi",
  role: "BCA Student • Learning Android Development",
  bio: "I'm a BCA student learning programming and Android development. Right now I am building small practical projects with Kotlin, Android Studio, HTML, CSS, and JavaScript while improving step by step.",
  location: "India",
  github: "https://github.com/dev718-code",
  email: "debasishmarndi718@gmail.com",
  linkedin: "https://www.linkedin.com/in/debasish-marndi-a39b07407/",
  timeline: [
    { year: "2026", title: "Started Android Development", desc: "Building a calculator app using Kotlin and Android Studio." },
    { year: "2026", title: "Hosted My Portfolio", desc: "Published this portfolio website using GitHub Pages." },
    { year: "Now", title: "Learning & Building", desc: "Practicing HTML, CSS, JavaScript, Java, Kotlin, and GitHub through real projects." },
  ],
};

// ─── SKILLS DATA ──────────────────────────────────
const SKILLS = [
  {
    category: "Languages",
    icon: "💻",
    bars: [
      { name: "HTML", level: 50 },
      { name: "CSS", level: 40 },
      { name: "JavaScript", level: 40 },
      { name: "Java", level: 40 },
      { name: "Kotlin", level: 25 },
    ],
  },
  {
    category: "Android",
    icon: "🤖",
    bars: [
      { name: "Android Studio", level: 40 },
      { name: "Kotlin Basics", level: 25 },
      { name: "Jetpack Compose", level: 30 },
      { name: "App UI Building", level: 35 },
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    tags: ["GitHub", "GitHub Pages", "Android Studio", "VS Code", "Photopea", "Chrome DevTools"],
  },
  {
    category: "Currently Learning",
    icon: "📚",
    tags: ["Kotlin", "Android Development", "Jetpack Compose", "Clean UI", "Responsive Web Design"],
  },
];
