// ─── APP DATA ─────────────────────────────────────
// Edit this file to add/remove/update your apps.
// Replace GitHub links and screenshot paths with your own.

const APPS = [
  {
    id: "calculator",
    name: "Kotlin Calc",
    icon: "🧮",
    tagline: "Clean, fast & beautiful calculator",
    description: "A modern calculator app built with Kotlin featuring a clean material design, history log, scientific functions, and dark/light theme support. Optimized for performance on all Android versions.",
    version: "v1.2.0",
    size: "3.4 MB",
    minSdk: "Android 6.0+",
    updated: "Apr 2025",
    // Replace with your actual GitHub APK release URL
    downloadUrl: "https://github.com/YOUR_USERNAME/kotlin-calc/releases/download/v1.2.0/calculator.apk",
    screenshots: [
      { label: "Home Screen", emoji: "🏠" },
      { label: "Scientific Mode", emoji: "🔬" },
      { label: "History Log", emoji: "📋" },
      { label: "Dark Theme", emoji: "🌙" },
    ],
    features: [
      "Basic & scientific operations",
      "Calculation history",
      "Dark & light theme",
      "Copy result to clipboard",
      "Smooth animations",
      "Offline — no internet needed",
    ],
    badge: "Utility",
    accentColor: "#00e5ff",
  },
  // ─── ADD MORE APPS BELOW ──────────────────────────
  // {
  //   id: "todo",
  //   name: "My Todo App",
  //   icon: "✅",
  //   tagline: "Simple & elegant task manager",
  //   description: "...",
  //   version: "v1.0.0",
  //   size: "5.1 MB",
  //   minSdk: "Android 7.0+",
  //   updated: "Mar 2025",
  //   downloadUrl: "https://github.com/YOUR_USERNAME/todo-app/releases/download/v1.0.0/todo.apk",
  //   screenshots: [
  //     { label: "Task List", emoji: "📝" },
  //     { label: "Add Task", emoji: "➕" },
  //   ],
  //   features: ["Add/edit tasks", "Mark complete", "Due dates", "Categories"],
  //   badge: "Productivity",
  //   accentColor: "#10b981",
  // },
];

// ─── YOUR INFO (Edit this!) ────────────────────────
const PROFILE = {
  name: "Your Name",
  role: "Android Developer",
  bio: "I'm a passionate Android developer building native apps with Kotlin and Android Studio. I love crafting clean, fast, and beautiful mobile experiences.",
  location: "Your City, Country",
  github: "https://github.com/YOUR_USERNAME",
  email: "your@email.com",
  linkedin: "https://linkedin.com/in/YOUR_USERNAME",
  // Education / experience timeline
  timeline: [
    { year: "2024–Now", title: "Android Developer", desc: "Building native Android apps with Kotlin, Jetpack Compose, and MVVM architecture." },
    { year: "2023", title: "Learned Kotlin", desc: "Deep-dived into Kotlin fundamentals, coroutines, and Android SDK." },
    { year: "2022", title: "Started Programming", desc: "Began with Java and OOP fundamentals, then moved to mobile development." },
  ],
};

// ─── SKILLS DATA ──────────────────────────────────
const SKILLS = [
  {
    category: "Languages",
    icon: "💻",
    bars: [
      { name: "Kotlin", level: 85 },
      { name: "Java", level: 70 },
      { name: "XML (Layouts)", level: 80 },
      { name: "SQL (Room DB)", level: 65 },
    ],
  },
  {
    category: "Android",
    icon: "🤖",
    bars: [
      { name: "Android SDK", level: 80 },
      { name: "Jetpack Compose", level: 60 },
      { name: "MVVM Architecture", level: 70 },
      { name: "Coroutines / Flow", level: 65 },
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    tags: ["Android Studio", "Git & GitHub", "Gradle", "Figma", "Firebase", "Postman", "ADB", "Logcat"],
  },
  {
    category: "Libraries",
    icon: "📦",
    tags: ["Retrofit", "Room", "Glide / Coil", "Dagger Hilt", "Navigation Component", "LiveData", "ViewModel", "DataStore"],
  },
];
