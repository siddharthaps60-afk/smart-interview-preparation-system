// Mock data for the Smart Interview Preparation System
// This layer simulates API responses and will be replaced by FastAPI calls in Phase 2

export const mockUser = {
  id: 'usr_001',
  name: 'Siddhartha Sharma',
  email: 'siddhartha@example.com',
  role: 'Software Engineer',
  experience: 'Intermediate',
  joinedAt: '2024-06-15',
}

export const dashboardStats = {
  interviewsCompleted: 24,
  averageScore: 78,
  technicalScore: 82,
  communicationScore: 74,
  confidenceScore: 71,
  questionsPracticed: 156,
  currentStreak: 7,
}

export const weeklyScores = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 75 },
  { day: 'Wed', score: 68 },
  { day: 'Thu', score: 80 },
  { day: 'Fri', score: 78 },
  { day: 'Sat', score: 84 },
  { day: 'Sun', score: 82 },
]

export const monthlyImprovement = [
  { month: 'Jun', score: 62 },
  { month: 'Jul', score: 68 },
  { month: 'Aug', score: 71 },
  { month: 'Sep', score: 75 },
  { month: 'Oct', score: 78 },
]

export const skillPerformance = [
  { skill: 'Technical', score: 82 },
  { skill: 'Communication', score: 74 },
  { skill: 'Coding', score: 85 },
  { skill: 'System Design', score: 68 },
  { skill: 'Problem Solving', score: 79 },
  { skill: 'Confidence', score: 71 },
]

export const recommendedPractice = [
  { id: 1, title: 'Java Interview', role: 'Java Developer', difficulty: 'Medium', questions: 15, icon: '☕', color: 'from-orange-400 to-red-500' },
  { id: 2, title: 'Python Interview', role: 'Python Developer', difficulty: 'Easy', questions: 12, icon: '🐍', color: 'from-blue-400 to-green-500' },
  { id: 3, title: 'Data Structures & Algorithms', role: 'Software Engineer', difficulty: 'Hard', questions: 20, icon: '📊', color: 'from-purple-400 to-pink-500' },
  { id: 4, title: 'SQL Interview', role: 'Data Analyst', difficulty: 'Medium', questions: 10, icon: '🗄️', color: 'from-cyan-400 to-blue-500' },
  { id: 5, title: 'HR Interview', role: 'General', difficulty: 'Easy', questions: 8, icon: '👤', color: 'from-green-400 to-teal-500' },
  { id: 6, title: 'System Design', role: 'Backend Developer', difficulty: 'Hard', questions: 5, icon: '🏗️', color: 'from-slate-400 to-gray-600' },
]

export const recentActivity = [
  { id: 1, type: 'Mock Interview', title: 'Technical Interview - Software Engineer', score: 82, date: '2024-10-07', duration: '30 min' },
  { id: 2, type: 'Coding Practice', title: 'Two Sum - Easy', score: 95, date: '2024-10-07', duration: '12 min' },
  { id: 3, type: 'Practice', title: 'React Interview Questions', score: 88, date: '2024-10-06', duration: '20 min' },
  { id: 4, type: 'Mock Interview', title: 'HR Interview - Behavioral', score: 74, date: '2024-10-05', duration: '20 min' },
  { id: 5, type: 'System Design', title: 'Design a URL Shortener', score: 68, date: '2024-10-04', duration: '45 min' },
]

export const interviewLibraryData = [
  { id: 1, title: 'HR Round Basics', category: 'HR', role: 'General', difficulty: 'Easy', questions: 8, duration: '15 min', description: 'Common HR questions to build your confidence' },
  { id: 2, title: 'Behavioral Deep Dive', category: 'Behavioral', role: 'General', difficulty: 'Medium', questions: 12, duration: '25 min', description: 'STAR method and situational questions' },
  { id: 3, title: 'Java Technical Interview', category: 'Technical', role: 'Java Developer', difficulty: 'Medium', questions: 15, duration: '30 min', description: 'Core Java, OOP, collections, and multithreading' },
  { id: 4, title: 'Python Technical Interview', category: 'Technical', role: 'Python Developer', difficulty: 'Medium', questions: 14, duration: '30 min', description: 'Python fundamentals, decorators, generators' },
  { id: 5, title: 'DSA Coding Round', category: 'Coding', role: 'Software Engineer', difficulty: 'Hard', questions: 10, duration: '45 min', description: 'Arrays, trees, graphs, dynamic programming' },
  { id: 6, title: 'System Design Fundamentals', category: 'System Design', role: 'Backend Developer', difficulty: 'Hard', questions: 5, duration: '45 min', description: 'Scalability, load balancing, caching strategies' },
  { id: 7, title: 'React Frontend Interview', category: 'IT Roles', role: 'Frontend Developer', difficulty: 'Medium', questions: 12, duration: '25 min', description: 'Hooks, state management, performance' },
  { id: 8, title: 'Full Stack Interview', category: 'IT Roles', role: 'Full Stack Developer', difficulty: 'Hard', questions: 18, duration: '45 min', description: 'Frontend, backend, databases, and deployment' },
  { id: 9, title: 'Data Analyst Interview', category: 'IT Roles', role: 'Data Analyst', difficulty: 'Medium', questions: 12, duration: '30 min', description: 'SQL, statistics, data visualization' },
  { id: 10, title: 'DevOps Engineer Interview', category: 'IT Roles', role: 'DevOps Engineer', difficulty: 'Hard', questions: 14, duration: '35 min', description: 'CI/CD, Docker, Kubernetes, cloud' },
  { id: 11, title: 'Google Preparation Pack', category: 'Company Preparation', role: 'Software Engineer', difficulty: 'Hard', questions: 20, duration: '45 min', description: 'Google-style coding and system design' },
  { id: 12, title: 'Amazon Leadership Principles', category: 'Company Preparation', role: 'General', difficulty: 'Medium', questions: 15, duration: '30 min', description: 'Amazon behavioral and leadership questions' },
]

export const practiceCategories = {
  technical: [
    { id: 'py', name: 'Python', icon: '🐍', count: 15 },
    { id: 'java', name: 'Java', icon: '☕', count: 15 },
    { id: 'cpp', name: 'C++', icon: '⚡', count: 15 },
    { id: 'js', name: 'JavaScript', icon: '📜', count: 15 },
    { id: 'react', name: 'React', icon: '⚛️', count: 15 },
    { id: 'node', name: 'Node.js', icon: '🟢', count: 15 },
    { id: 'sql', name: 'SQL', icon: '🗄️', count: 15 },
    { id: 'mongo', name: 'MongoDB', icon: '🍃', count: 15 },
    { id: 'os', name: 'Operating Systems', icon: '💻', count: 15 },
    { id: 'cn', name: 'Computer Networks', icon: '🌐', count: 15 },
    { id: 'dbms', name: 'DBMS', icon: '🗃️', count: 15 },
    { id: 'oop', name: 'OOP', icon: '🧩', count: 15 },
    { id: 'dsa', name: 'DSA', icon: '📊', count: 15 },
    { id: 'aiml', name: 'AI/ML', icon: '🤖', count: 15 },
    { id: 'security', name: 'Cybersecurity', icon: '🔒', count: 15 },
    { id: 'cloud', name: 'Cloud', icon: '☁️', count: 15 },
  ],
  behavioral: [
    { id: 'about', name: 'Tell me about yourself', icon: '👋', count: 5 },
    { id: 'strengths', name: 'Strengths and weaknesses', icon: '💪', count: 5 },
    { id: 'teamwork', name: 'Teamwork', icon: '🤝', count: 5 },
    { id: 'conflict', name: 'Conflict', icon: '⚔️', count: 5 },
    { id: 'leadership', name: 'Leadership', icon: '👑', count: 5 },
    { id: 'failure', name: 'Failure', icon: '📉', count: 5 },
    { id: 'problemsolving', name: 'Problem solving', icon: '🧠', count: 5 },
    { id: 'careergoals', name: 'Career goals', icon: '🎯', count: 5 },
  ],
  communication: [
    { id: 'speaking', name: 'Speaking clearly', icon: '🎤', count: 5 },
    { id: 'structuring', name: 'Structuring answers', icon: '📋', count: 5 },
    { id: 'fillers', name: 'Eliminating filler words', icon: '🚫', count: 4 },
    { id: 'confidence', name: 'Answer confidence', icon: '💪', count: 4 },
  ],
}

export const practiceQuestions = {
  "py": [
    {
      "id": 1,
      "question": "What is the difference between a list and a tuple in Python?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 2,
      "question": "Explain how decorators work in Python with an example.",
      "difficulty": "Medium",
      "topic": "Advanced"
    },
    {
      "id": 3,
      "question": "What are Python generators and how do they differ from regular functions?",
      "difficulty": "Medium",
      "topic": "Advanced"
    },
    {
      "id": 4,
      "question": "How does garbage collection and reference counting work in Python?",
      "difficulty": "Hard",
      "topic": "Memory"
    },
    {
      "id": 5,
      "question": "What is the GIL (Global Interpreter Lock) in CPython and how does it affect multithreading?",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 6,
      "question": "What is the difference between deepcopy and shallow copy in Python?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 7,
      "question": "Explain Python's method resolution order (MRO) and C3 linearization.",
      "difficulty": "Hard",
      "topic": "OOP"
    },
    {
      "id": 8,
      "question": "How do context managers work in Python and how do you write a custom one using __enter__ and __exit__?",
      "difficulty": "Medium",
      "topic": "Core"
    },
    {
      "id": 9,
      "question": "Explain the difference between *args and **kwargs in Python function definitions.",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 10,
      "question": "What are metaclasses in Python and when would you realistically use them?",
      "difficulty": "Hard",
      "topic": "Advanced"
    },
    {
      "id": 11,
      "question": "How does memory management work for small integers and interned strings in CPython?",
      "difficulty": "Medium",
      "topic": "Internals"
    },
    {
      "id": 12,
      "question": "Explain how asyncio event loops and coroutines (async/await) work under the hood.",
      "difficulty": "Hard",
      "topic": "Async"
    },
    {
      "id": 13,
      "question": "What is monkey patching in Python and what are its risks?",
      "difficulty": "Medium",
      "topic": "Patterns"
    },
    {
      "id": 14,
      "question": "Explain the purpose of __slots__ and how it optimizes memory usage.",
      "difficulty": "Medium",
      "topic": "Performance"
    },
    {
      "id": 15,
      "question": "What is the difference between @staticmethod and @classmethod?",
      "difficulty": "Easy",
      "topic": "OOP"
    }
  ],
  "java": [
    {
      "id": 1,
      "question": "What is the difference between abstract classes and interfaces in modern Java?",
      "difficulty": "Medium",
      "topic": "OOP"
    },
    {
      "id": 2,
      "question": "Explain the Java Memory Model, JVM heap generations, and garbage collection algorithms (G1, ZGC).",
      "difficulty": "Hard",
      "topic": "JVM"
    },
    {
      "id": 3,
      "question": "What is the difference between HashMap, HashTable, and ConcurrentHashMap?",
      "difficulty": "Medium",
      "topic": "Collections"
    },
    {
      "id": 4,
      "question": "How does the synchronized keyword, intrinsic lock, and ReentrantLock work in Java?",
      "difficulty": "Medium",
      "topic": "Concurrency"
    },
    {
      "id": 5,
      "question": "What are lambda expressions, functional interfaces, and Stream API in Java 8+?",
      "difficulty": "Easy",
      "topic": "Features"
    },
    {
      "id": 6,
      "question": "Explain the difference between fail-fast and fail-safe iterators in Java collections.",
      "difficulty": "Medium",
      "topic": "Collections"
    },
    {
      "id": 7,
      "question": "What is the volatile keyword in Java and how does it prevent instruction reordering?",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 8,
      "question": "What is class loading in JVM and what are bootstrap, extension, and system class loaders?",
      "difficulty": "Hard",
      "topic": "JVM"
    },
    {
      "id": 9,
      "question": "What is the difference between checked and unchecked exceptions in Java?",
      "difficulty": "Easy",
      "topic": "Exceptions"
    },
    {
      "id": 10,
      "question": "How does String immutability work in Java and what is the String Constant Pool?",
      "difficulty": "Easy",
      "topic": "Core"
    },
    {
      "id": 11,
      "question": "Explain the ForkJoinPool and work-stealing algorithm in Java concurrency.",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 12,
      "question": "What is the difference between Comparable and Comparator interfaces?",
      "difficulty": "Easy",
      "topic": "Collections"
    },
    {
      "id": 13,
      "question": "How do virtual threads (Project Loom) in Java 21 differ from platform threads?",
      "difficulty": "Hard",
      "topic": "Modern Java"
    },
    {
      "id": 14,
      "question": "What is reflection in Java, what are its practical use cases, and what are its drawbacks?",
      "difficulty": "Medium",
      "topic": "Advanced"
    },
    {
      "id": 15,
      "question": "How do equals() and hashCode() contracts interact in hash-based collections?",
      "difficulty": "Medium",
      "topic": "Core"
    }
  ],
  "cpp": [
    {
      "id": 1,
      "question": "What is the difference between pointers and references in C++?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 2,
      "question": "Explain RAII (Resource Acquisition Is Initialization) and smart pointers (unique_ptr, shared_ptr, weak_ptr).",
      "difficulty": "Medium",
      "topic": "Memory"
    },
    {
      "id": 3,
      "question": "What are rvalue references and move semantics (std::move) in C++11?",
      "difficulty": "Hard",
      "topic": "Modern C++"
    },
    {
      "id": 4,
      "question": "Explain the difference between stack and heap memory allocation in C++.",
      "difficulty": "Easy",
      "topic": "Memory"
    },
    {
      "id": 5,
      "question": "What is the virtual table (vtable) and virtual table pointer (vptr) mechanism for runtime polymorphism?",
      "difficulty": "Hard",
      "topic": "OOP"
    },
    {
      "id": 6,
      "question": "Explain the Rule of Three, Rule of Five, and Rule of Zero in modern C++.",
      "difficulty": "Medium",
      "topic": "Design"
    },
    {
      "id": 7,
      "question": "What is template metaprogramming, SFINAE, and concepts in C++20?",
      "difficulty": "Hard",
      "topic": "Templates"
    },
    {
      "id": 8,
      "question": "What is the difference between struct and class in C++?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 9,
      "question": "Explain undefined behavior (UB) in C++ with three common examples.",
      "difficulty": "Medium",
      "topic": "Safety"
    },
    {
      "id": 10,
      "question": "What is the difference between static_cast, dynamic_cast, const_cast, and reinterpret_cast?",
      "difficulty": "Medium",
      "topic": "Casting"
    },
    {
      "id": 11,
      "question": "How does copy elision and Return Value Optimization (RVO) work in C++ compilers?",
      "difficulty": "Hard",
      "topic": "Performance"
    },
    {
      "id": 12,
      "question": "Explain the difference between std::vector, std::list, and std::deque in terms of memory layout and performance.",
      "difficulty": "Medium",
      "topic": "STL"
    },
    {
      "id": 13,
      "question": "What are lambda expressions in C++ and how do capture lists ([&], [=], [this]) work?",
      "difficulty": "Medium",
      "topic": "Modern C++"
    },
    {
      "id": 14,
      "question": "What is memory alignment and structure padding in C++ data structures?",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 15,
      "question": "What is constexpr and consteval in C++ and how do they enable compile-time computation?",
      "difficulty": "Medium",
      "topic": "Templates"
    }
  ],
  "js": [
    {
      "id": 1,
      "question": "Explain the JavaScript Event Loop, call stack, microtask queue (Promises), and macrotask queue (setTimeout).",
      "difficulty": "Hard",
      "topic": "Async"
    },
    {
      "id": 2,
      "question": "What is the difference between var, let, and const in terms of scope, hoisting, and temporal dead zone?",
      "difficulty": "Easy",
      "topic": "Scope"
    },
    {
      "id": 3,
      "question": "Explain closures in JavaScript with a real-world use case like data privacy or memoization.",
      "difficulty": "Medium",
      "topic": "Core"
    },
    {
      "id": 4,
      "question": "What is prototype inheritance and how does the prototype chain work in JavaScript?",
      "difficulty": "Medium",
      "topic": "OOP"
    },
    {
      "id": 5,
      "question": "Explain the difference between == and === (type coercion rules) in JavaScript.",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 6,
      "question": "How does the 'this' keyword bind in regular functions, arrow functions, and call/apply/bind?",
      "difficulty": "Medium",
      "topic": "Core"
    },
    {
      "id": 7,
      "question": "What are Promises, Promise.all, Promise.allSettled, Promise.race, and Promise.any?",
      "difficulty": "Medium",
      "topic": "Async"
    },
    {
      "id": 8,
      "question": "Explain debounce and throttle functions and when to use each for event handling.",
      "difficulty": "Medium",
      "topic": "Patterns"
    },
    {
      "id": 9,
      "question": "What is event bubbling, event capturing, and event delegation in the browser DOM?",
      "difficulty": "Medium",
      "topic": "DOM"
    },
    {
      "id": 10,
      "question": "How does garbage collection (mark-and-sweep) work in V8 engine and how do memory leaks happen?",
      "difficulty": "Hard",
      "topic": "Memory"
    },
    {
      "id": 11,
      "question": "What is the difference between shallow copy and deep copy in JavaScript (Object.assign vs structuredClone)?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 12,
      "question": "What are ES Modules (import/export) versus CommonJS (require/module.exports)?",
      "difficulty": "Easy",
      "topic": "Modules"
    },
    {
      "id": 13,
      "question": "What are WeakMap and WeakSet in JavaScript and why are they used to prevent memory leaks?",
      "difficulty": "Hard",
      "topic": "Collections"
    },
    {
      "id": 14,
      "question": "Explain Proxy and Reflect API in JavaScript and how modern reactivity systems (like Vue 3) use them.",
      "difficulty": "Hard",
      "topic": "Advanced"
    },
    {
      "id": 15,
      "question": "What are Web Workers and how do they enable multi-threaded execution in JavaScript?",
      "difficulty": "Medium",
      "topic": "Concurrency"
    }
  ],
  "react": [
    {
      "id": 1,
      "question": "What is the Virtual DOM and how does React's reconciliation diffing algorithm work?",
      "difficulty": "Medium",
      "topic": "Core"
    },
    {
      "id": 2,
      "question": "Explain the difference between useState and useReducer, and when to pick one over the other.",
      "difficulty": "Medium",
      "topic": "Hooks"
    },
    {
      "id": 3,
      "question": "How does useEffect work and how do you properly manage its dependency array to prevent stale closures?",
      "difficulty": "Easy",
      "topic": "Hooks"
    },
    {
      "id": 4,
      "question": "How do you optimize performance in a React application (React.memo, useMemo, useCallback, code splitting)?",
      "difficulty": "Hard",
      "topic": "Performance"
    },
    {
      "id": 5,
      "question": "What is React Context and why is it not a complete replacement for state managers like Redux or Zustand?",
      "difficulty": "Medium",
      "topic": "State"
    },
    {
      "id": 6,
      "question": "Explain the component lifecycle in React functional components compared to class components.",
      "difficulty": "Easy",
      "topic": "Lifecycle"
    },
    {
      "id": 7,
      "question": "What are custom hooks in React and how do you build a useDebounce or useFetch hook?",
      "difficulty": "Medium",
      "topic": "Hooks"
    },
    {
      "id": 8,
      "question": "What are React Error Boundaries and how do you capture runtime component crashes?",
      "difficulty": "Medium",
      "topic": "Error Handling"
    },
    {
      "id": 9,
      "question": "What are controlled versus uncontrolled components in React forms?",
      "difficulty": "Easy",
      "topic": "Forms"
    },
    {
      "id": 10,
      "question": "Explain Server-Side Rendering (SSR), Static Site Generation (SSG), and React Server Components (RSC).",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 11,
      "question": "What is React Fiber and how does it enable asynchronous, priority-based rendering?",
      "difficulty": "Hard",
      "topic": "Internals"
    },
    {
      "id": 12,
      "question": "Why shouldn't you mutate state directly in React, and how does structural sharing preserve identity?",
      "difficulty": "Easy",
      "topic": "Core"
    },
    {
      "id": 13,
      "question": "What are Portals in React and what are their typical use cases (modals, tooltips)?",
      "difficulty": "Easy",
      "topic": "DOM"
    },
    {
      "id": 14,
      "question": "Explain useLayoutEffect vs useEffect and when synchronous DOM measurement is required.",
      "difficulty": "Hard",
      "topic": "Hooks"
    },
    {
      "id": 15,
      "question": "How does React handle synthetic events and event pooling/delegation under the hood?",
      "difficulty": "Medium",
      "topic": "Internals"
    }
  ],
  "node": [
    {
      "id": 1,
      "question": "Explain the architecture of Node.js, libuv thread pool, and non-blocking I/O.",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 2,
      "question": "What is the difference between process.nextTick() and setImmediate() in the Node.js event loop?",
      "difficulty": "Hard",
      "topic": "Event Loop"
    },
    {
      "id": 3,
      "question": "How do Streams and Buffers work in Node.js and why are streams crucial for handling large files?",
      "difficulty": "Medium",
      "topic": "Streams"
    },
    {
      "id": 4,
      "question": "Explain the Cluster module in Node.js and how it scales applications across multiple CPU cores.",
      "difficulty": "Medium",
      "topic": "Scaling"
    },
    {
      "id": 5,
      "question": "What is middleware in Express.js and how does error-handling middleware work?",
      "difficulty": "Easy",
      "topic": "Express"
    },
    {
      "id": 6,
      "question": "How do you detect and prevent memory leaks in a production Node.js application?",
      "difficulty": "Hard",
      "topic": "Debugging"
    },
    {
      "id": 7,
      "question": "What is the EventEmitter class in Node.js and how does the publisher-subscriber pattern work with it?",
      "difficulty": "Medium",
      "topic": "Events"
    },
    {
      "id": 8,
      "question": "Explain how authentication with JSON Web Tokens (JWT) and refresh tokens is implemented in Node.js.",
      "difficulty": "Medium",
      "topic": "Security"
    },
    {
      "id": 9,
      "question": "What is the difference between spawn(), fork(), and exec() in the child_process module?",
      "difficulty": "Medium",
      "topic": "Processes"
    },
    {
      "id": 10,
      "question": "How do you handle unhandled promise rejections and uncaught exceptions in Node.js safely?",
      "difficulty": "Easy",
      "topic": "Error Handling"
    },
    {
      "id": 11,
      "question": "What is backpressure in Node.js streams and how do pipe() and pipeline() handle it?",
      "difficulty": "Hard",
      "topic": "Streams"
    },
    {
      "id": 12,
      "question": "What are Worker Threads in Node.js and how do they differ from child processes for CPU-intensive tasks?",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 13,
      "question": "How do you implement rate limiting in a Node.js REST API using Redis token buckets?",
      "difficulty": "Medium",
      "topic": "API Design"
    },
    {
      "id": 14,
      "question": "Explain database connection pooling in Node.js backends and why it improves throughput.",
      "difficulty": "Easy",
      "topic": "Databases"
    },
    {
      "id": 15,
      "question": "What is graceful shutdown in Node.js and how do you handle SIGTERM/SIGINT signals in production?",
      "difficulty": "Medium",
      "topic": "Production"
    }
  ],
  "sql": [
    {
      "id": 1,
      "question": "What is the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN?",
      "difficulty": "Easy",
      "topic": "Joins"
    },
    {
      "id": 2,
      "question": "Explain database normalization forms (1NF, 2NF, 3NF, BCNF) and when denormalization is preferred.",
      "difficulty": "Medium",
      "topic": "Design"
    },
    {
      "id": 3,
      "question": "What are clustered vs non-clustered indexes, and how do B-Tree indexes speed up lookups?",
      "difficulty": "Medium",
      "topic": "Indexes"
    },
    {
      "id": 4,
      "question": "Write an efficient SQL query to find the Nth highest salary from an Employee table.",
      "difficulty": "Medium",
      "topic": "Queries"
    },
    {
      "id": 5,
      "question": "What is the difference between WHERE and HAVING clauses in SQL aggregation?",
      "difficulty": "Easy",
      "topic": "Queries"
    },
    {
      "id": 6,
      "question": "Explain ACID properties in relational databases and how each property is guaranteed.",
      "difficulty": "Medium",
      "topic": "Transactions"
    },
    {
      "id": 7,
      "question": "What are SQL transaction isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) and their trade-offs?",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 8,
      "question": "Explain window functions in SQL (ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD()) with examples.",
      "difficulty": "Medium",
      "topic": "Advanced"
    },
    {
      "id": 9,
      "question": "What is an index seek versus an index scan, and what causes an index to be bypassed?",
      "difficulty": "Hard",
      "topic": "Performance"
    },
    {
      "id": 10,
      "question": "What is the difference between DELETE, TRUNCATE, and DROP statements in SQL?",
      "difficulty": "Easy",
      "topic": "Commands"
    },
    {
      "id": 11,
      "question": "Explain query execution plans (EXPLAIN / EXPLAIN ANALYZE) and how you use them to optimize slow queries.",
      "difficulty": "Hard",
      "topic": "Optimization"
    },
    {
      "id": 12,
      "question": "What are database deadlocks in SQL, what conditions cause them, and how do you resolve them?",
      "difficulty": "Hard",
      "topic": "Transactions"
    },
    {
      "id": 13,
      "question": "What are Common Table Expressions (CTEs) and recursive CTEs, and when are they better than subqueries?",
      "difficulty": "Medium",
      "topic": "Queries"
    },
    {
      "id": 14,
      "question": "What is database partitioning (range, list, hash) and how does it improve query performance on large tables?",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 15,
      "question": "Explain primary keys, foreign keys, and cascading delete/update constraints.",
      "difficulty": "Easy",
      "topic": "Schema"
    }
  ],
  "mongo": [
    {
      "id": 1,
      "question": "How does MongoDB store data internally, and what is BSON compared to JSON?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 2,
      "question": "Explain embedding versus referencing documents in MongoDB schema design and their trade-offs.",
      "difficulty": "Medium",
      "topic": "Schema Design"
    },
    {
      "id": 3,
      "question": "How does the MongoDB aggregation pipeline work ($match, $group, $project, $lookup, $unwind)?",
      "difficulty": "Medium",
      "topic": "Aggregation"
    },
    {
      "id": 4,
      "question": "What are compound indexes in MongoDB and how does the index prefix rule affect query coverage?",
      "difficulty": "Hard",
      "topic": "Indexes"
    },
    {
      "id": 5,
      "question": "Explain replica sets in MongoDB, election mechanisms, primary-secondary failover, and write concerns.",
      "difficulty": "Hard",
      "topic": "High Availability"
    },
    {
      "id": 6,
      "question": "How does MongoDB sharding work, what is a shard key, and what makes a good shard key?",
      "difficulty": "Hard",
      "topic": "Sharding"
    },
    {
      "id": 7,
      "question": "What are multi-document transactions in MongoDB and when should they be used?",
      "difficulty": "Medium",
      "topic": "Transactions"
    },
    {
      "id": 8,
      "question": "What is the WiredTiger storage engine and how does its document-level concurrency and compression work?",
      "difficulty": "Hard",
      "topic": "Internals"
    },
    {
      "id": 9,
      "question": "What are TTL (Time-To-Live) indexes in MongoDB and what are their use cases (session stores, audit logs)?",
      "difficulty": "Easy",
      "topic": "Indexes"
    },
    {
      "id": 10,
      "question": "What is the difference between findOneAndUpdate, updateOne, and replaceOne in MongoDB?",
      "difficulty": "Easy",
      "topic": "CRUD"
    },
    {
      "id": 11,
      "question": "Explain change streams in MongoDB and how they enable event-driven architectures.",
      "difficulty": "Medium",
      "topic": "Architecture"
    },
    {
      "id": 12,
      "question": "What are Read Concerns (local, available, majority, linearizable) and Write Concerns in MongoDB?",
      "difficulty": "Hard",
      "topic": "Consistency"
    },
    {
      "id": 13,
      "question": "How do you perform and optimize text search queries and full-text indexes in MongoDB?",
      "difficulty": "Medium",
      "topic": "Search"
    },
    {
      "id": 14,
      "question": "What is capped collection in MongoDB and what are its typical performance benefits and restrictions?",
      "difficulty": "Easy",
      "topic": "Storage"
    },
    {
      "id": 15,
      "question": "How do you diagnose and fix slow queries in MongoDB using explain('executionStats') and the database profiler?",
      "difficulty": "Hard",
      "topic": "Performance"
    }
  ],
  "os": [
    {
      "id": 1,
      "question": "What is the difference between a process and a thread, and how does context switching work?",
      "difficulty": "Easy",
      "topic": "Processes"
    },
    {
      "id": 2,
      "question": "Explain the four necessary conditions for deadlock (Coffman conditions) and methods for prevention/avoidance.",
      "difficulty": "Medium",
      "topic": "Deadlocks"
    },
    {
      "id": 3,
      "question": "What is virtual memory, paging, page tables, and how does the Translation Lookaside Buffer (TLB) work?",
      "difficulty": "Hard",
      "topic": "Memory"
    },
    {
      "id": 4,
      "question": "Explain CPU scheduling algorithms (FCFS, SJF, Round Robin, Multi-level Feedback Queue).",
      "difficulty": "Medium",
      "topic": "Scheduling"
    },
    {
      "id": 5,
      "question": "What are mutexes, semaphores (counting vs binary), and spinlocks, and how do they resolve race conditions?",
      "difficulty": "Medium",
      "topic": "Synchronization"
    },
    {
      "id": 6,
      "question": "What is a system call and what happens during a user space to kernel space mode transition?",
      "difficulty": "Medium",
      "topic": "Kernel"
    },
    {
      "id": 7,
      "question": "Explain page replacement algorithms (FIFO, LRU, Optimal, Clock algorithm) and thrashing.",
      "difficulty": "Hard",
      "topic": "Memory"
    },
    {
      "id": 8,
      "question": "What is Inter-Process Communication (IPC) and what mechanisms exist (pipes, shared memory, message queues, sockets)?",
      "difficulty": "Medium",
      "topic": "IPC"
    },
    {
      "id": 9,
      "question": "What is an interrupt vs an exception vs a trap in operating system architectures?",
      "difficulty": "Easy",
      "topic": "Hardware"
    },
    {
      "id": 10,
      "question": "Explain the structure and operation of the Linux VFS (Virtual File System) and inodes.",
      "difficulty": "Hard",
      "topic": "File Systems"
    },
    {
      "id": 11,
      "question": "What is the critical section problem and how does Peterson's algorithm or hardware test-and-set solve it?",
      "difficulty": "Medium",
      "topic": "Synchronization"
    },
    {
      "id": 12,
      "question": "What is demand paging, page fault handling flow, and dirty bit tracking?",
      "difficulty": "Hard",
      "topic": "Memory"
    },
    {
      "id": 13,
      "question": "Explain memory fragmentation (internal vs external) and how buddy systems and compaction mitigate it.",
      "difficulty": "Medium",
      "topic": "Memory"
    },
    {
      "id": 14,
      "question": "What is copy-on-write (COW) and how does it optimize the fork() system call?",
      "difficulty": "Hard",
      "topic": "Kernel"
    },
    {
      "id": 15,
      "question": "What is a zombie process and an orphan process, and how are they cleaned up by init/systemd?",
      "difficulty": "Easy",
      "topic": "Processes"
    }
  ],
  "cn": [
    {
      "id": 1,
      "question": "Explain the OSI 7-layer model vs the TCP/IP 4-layer model and the responsibility of each layer.",
      "difficulty": "Easy",
      "topic": "Models"
    },
    {
      "id": 2,
      "question": "Explain the TCP 3-way handshake and 4-way termination with sequence and acknowledgement numbers.",
      "difficulty": "Medium",
      "topic": "TCP"
    },
    {
      "id": 3,
      "question": "What is the difference between TCP and UDP, and when would you choose UDP over TCP?",
      "difficulty": "Easy",
      "topic": "Transport"
    },
    {
      "id": 4,
      "question": "How does DNS resolution work step-by-step from root servers down to local cache?",
      "difficulty": "Medium",
      "topic": "DNS"
    },
    {
      "id": 5,
      "question": "Explain TCP congestion control (Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery).",
      "difficulty": "Hard",
      "topic": "TCP"
    },
    {
      "id": 6,
      "question": "What happens under the hood from the moment you type a URL into a browser until the web page renders?",
      "difficulty": "Hard",
      "topic": "Web Architecture"
    },
    {
      "id": 7,
      "question": "What is the difference between HTTP/1.1, HTTP/2 (multiplexing, HPACK), and HTTP/3 (QUIC over UDP)?",
      "difficulty": "Hard",
      "topic": "HTTP"
    },
    {
      "id": 8,
      "question": "Explain how TLS/SSL handshake works (asymmetric key exchange, certificates, symmetric session keys).",
      "difficulty": "Hard",
      "topic": "Security"
    },
    {
      "id": 9,
      "question": "What is the difference between symmetric and asymmetric encryption in network communications?",
      "difficulty": "Easy",
      "topic": "Cryptography"
    },
    {
      "id": 10,
      "question": "What is NAT (Network Address Translation) and CIDR (Classless Inter-Domain Routing)?",
      "difficulty": "Medium",
      "topic": "IP"
    },
    {
      "id": 11,
      "question": "What are WebSockets and how do they differ from HTTP polling and Server-Sent Events (SSE)?",
      "difficulty": "Medium",
      "topic": "Realtime"
    },
    {
      "id": 12,
      "question": "What is ARP (Address Resolution Protocol) and how does it map IP addresses to MAC addresses?",
      "difficulty": "Easy",
      "topic": "Data Link"
    },
    {
      "id": 13,
      "question": "What is CORS (Cross-Origin Resource Sharing) and how do preflight OPTIONS requests work?",
      "difficulty": "Medium",
      "topic": "Web Security"
    },
    {
      "id": 14,
      "question": "Explain routing protocols: difference between Distance Vector (RIP) and Link State (OSPF, BGP).",
      "difficulty": "Hard",
      "topic": "Routing"
    },
    {
      "id": 15,
      "question": "What is a Content Delivery Network (CDN) and how does anycast routing and edge caching accelerate content delivery?",
      "difficulty": "Medium",
      "topic": "Infrastructure"
    }
  ],
  "dbms": [
    {
      "id": 1,
      "question": "Explain the difference between DBMS and RDBMS, and what relational integrity implies.",
      "difficulty": "Easy",
      "topic": "Foundations"
    },
    {
      "id": 2,
      "question": "Explain 1NF, 2NF, 3NF, and Boyce-Codd Normal Form (BCNF) with concrete examples.",
      "difficulty": "Medium",
      "topic": "Normalization"
    },
    {
      "id": 3,
      "question": "What is the difference between logical data independence and physical data independence?",
      "difficulty": "Easy",
      "topic": "Architecture"
    },
    {
      "id": 4,
      "question": "Explain the Write-Ahead Logging (WAL) protocol and ARIES recovery algorithm.",
      "difficulty": "Hard",
      "topic": "Recovery"
    },
    {
      "id": 5,
      "question": "What are serializability, conflict serializability, and view serializability in concurrency control?",
      "difficulty": "Hard",
      "topic": "Concurrency"
    },
    {
      "id": 6,
      "question": "Explain Two-Phase Locking (2PL), Strict 2PL, and Rigorous 2PL in transaction management.",
      "difficulty": "Hard",
      "topic": "Transactions"
    },
    {
      "id": 7,
      "question": "What is the difference between B-Trees and B+ Trees, and why do databases overwhelmingly prefer B+ Trees for indexes?",
      "difficulty": "Medium",
      "topic": "Indexing"
    },
    {
      "id": 8,
      "question": "Explain the CAP theorem and the trade-offs between Consistency, Availability, and Partition Tolerance.",
      "difficulty": "Medium",
      "topic": "Distributed DB"
    },
    {
      "id": 9,
      "question": "What is the difference between pessimistic locking and optimistic concurrency control (OCC)?",
      "difficulty": "Medium",
      "topic": "Locking"
    },
    {
      "id": 10,
      "question": "What is database checkpointing and how does it bound crash recovery time?",
      "difficulty": "Medium",
      "topic": "Recovery"
    },
    {
      "id": 11,
      "question": "Explain the difference between row-oriented databases (PostgreSQL) and columnar databases (ClickHouse, Snowflake).",
      "difficulty": "Hard",
      "topic": "Storage"
    },
    {
      "id": 12,
      "question": "What is database replication (master-slave, master-master) and synchronous versus asynchronous replication?",
      "difficulty": "Medium",
      "topic": "Replication"
    },
    {
      "id": 13,
      "question": "What is database sharding and horizontal partitioning versus vertical partitioning?",
      "difficulty": "Medium",
      "topic": "Scaling"
    },
    {
      "id": 14,
      "question": "Explain query optimization heuristics and cost-based query optimizers (CBO).",
      "difficulty": "Hard",
      "topic": "Optimization"
    },
    {
      "id": 15,
      "question": "What is the phantom read problem and how do range locks or snapshot isolation prevent it?",
      "difficulty": "Hard",
      "topic": "Isolation"
    }
  ],
  "oop": [
    {
      "id": 1,
      "question": "Explain the four core principles of Object-Oriented Programming (Encapsulation, Abstraction, Inheritance, Polymorphism).",
      "difficulty": "Easy",
      "topic": "Principles"
    },
    {
      "id": 2,
      "question": "Explain the SOLID principles with concise examples for each letter.",
      "difficulty": "Medium",
      "topic": "Design Principles"
    },
    {
      "id": 3,
      "question": "What is the difference between composition and inheritance, and why is 'composition over inheritance' favored?",
      "difficulty": "Easy",
      "topic": "Design"
    },
    {
      "id": 4,
      "question": "Explain compile-time (static) polymorphism vs runtime (dynamic) polymorphism with code scenarios.",
      "difficulty": "Medium",
      "topic": "Polymorphism"
    },
    {
      "id": 5,
      "question": "What is the Singleton design pattern, and how do you implement it thread-safely (Double-Checked Locking)?",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 6,
      "question": "Explain the Factory Method and Abstract Factory design patterns and their architectural differences.",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 7,
      "question": "What is the Observer pattern and how does it relate to reactive event-driven programming?",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 8,
      "question": "Explain the Strategy pattern and how it adheres to the Open/Closed Principle.",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 9,
      "question": "What is the Decorator pattern and how does it dynamically add behavior without subclassing?",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 10,
      "question": "What is the difference between an abstract class and an interface, and when should you choose each?",
      "difficulty": "Easy",
      "topic": "Core"
    },
    {
      "id": 11,
      "question": "What is Dependency Injection (DI) and Inversion of Control (IoC), and why are they critical for unit testing?",
      "difficulty": "Medium",
      "topic": "Architecture"
    },
    {
      "id": 12,
      "question": "Explain the Adapter pattern vs Facade pattern vs Proxy pattern.",
      "difficulty": "Medium",
      "topic": "Design Patterns"
    },
    {
      "id": 13,
      "question": "What is the Liskov Substitution Principle (LSP) and what is a classic violation (Square vs Rectangle)?",
      "difficulty": "Hard",
      "topic": "SOLID"
    },
    {
      "id": 14,
      "question": "What is method overloading versus method overriding, and what are their binding rules?",
      "difficulty": "Easy",
      "topic": "Core"
    },
    {
      "id": 15,
      "question": "What are cohesion and coupling in software engineering, and why do we strive for high cohesion and loose coupling?",
      "difficulty": "Medium",
      "topic": "Software Engineering"
    }
  ],
  "dsa": [
    {
      "id": 1,
      "question": "Explain the time and space complexity of Quicksort, Mergesort, and Heapsort across best, average, and worst cases.",
      "difficulty": "Medium",
      "topic": "Sorting"
    },
    {
      "id": 2,
      "question": "How do you detect a cycle in a linked list and find the start node of the cycle (Floyd's Tortoise and Hare)?",
      "difficulty": "Medium",
      "topic": "Linked Lists"
    },
    {
      "id": 3,
      "question": "What is dynamic programming, what are overlapping subproblems and optimal substructure, and how does memoization differ from tabulation?",
      "difficulty": "Hard",
      "topic": "DP"
    },
    {
      "id": 4,
      "question": "Explain Breadth-First Search (BFS) and Depth-First Search (DFS) on graphs, and their respective queue/stack mechanisms.",
      "difficulty": "Medium",
      "topic": "Graphs"
    },
    {
      "id": 5,
      "question": "How does a hash table work internally, what are hash collisions, and how do separate chaining and open addressing resolve them?",
      "difficulty": "Easy",
      "topic": "Hashing"
    },
    {
      "id": 6,
      "question": "What is a Binary Search Tree (BST) and what is an AVL tree / Red-Black Tree for maintaining balanced O(log N) operations?",
      "difficulty": "Hard",
      "topic": "Trees"
    },
    {
      "id": 7,
      "question": "Explain Dijkstra's shortest path algorithm using a min-heap, and why it fails with negative edge weights.",
      "difficulty": "Hard",
      "topic": "Graphs"
    },
    {
      "id": 8,
      "question": "What is a Min-Heap / Max-Heap, how does heapify work in O(N) time, and how is a priority queue implemented?",
      "difficulty": "Medium",
      "topic": "Heaps"
    },
    {
      "id": 9,
      "question": "Explain the Disjoint Set Union (DSU / Union-Find) data structure with path compression and union by rank.",
      "difficulty": "Hard",
      "topic": "Graphs"
    },
    {
      "id": 10,
      "question": "What is a Trie (Prefix Tree) and how does it achieve O(L) search, insert, and prefix lookup?",
      "difficulty": "Medium",
      "topic": "Trees"
    },
    {
      "id": 11,
      "question": "Explain the Two Pointers technique and Sliding Window technique with typical problem scenarios.",
      "difficulty": "Easy",
      "topic": "Algorithms"
    },
    {
      "id": 12,
      "question": "What is Monotonic Stack / Monotonic Queue and what problems (Next Greater Element, Daily Temperatures) does it solve in O(N)?",
      "difficulty": "Medium",
      "topic": "Stacks"
    },
    {
      "id": 13,
      "question": "Explain Topological Sort on Directed Acyclic Graphs (DAGs) using Kahn's algorithm (indegree) and DFS post-order.",
      "difficulty": "Medium",
      "topic": "Graphs"
    },
    {
      "id": 14,
      "question": "What is the 0/1 Knapsack problem and how do you formulate its DP state transitions and space optimization to 1D?",
      "difficulty": "Hard",
      "topic": "DP"
    },
    {
      "id": 15,
      "question": "Explain Bit Manipulation tricks: checking if a number is a power of 2, counting set bits (Brian Kernighan), and XOR swap.",
      "difficulty": "Easy",
      "topic": "Bit Manipulation"
    }
  ],
  "aiml": [
    {
      "id": 1,
      "question": "What is the difference between Supervised, Unsupervised, and Reinforcement Learning?",
      "difficulty": "Easy",
      "topic": "Basics"
    },
    {
      "id": 2,
      "question": "Explain the Bias-Variance Trade-off, and how overfitting and underfitting can be diagnosed and prevented.",
      "difficulty": "Medium",
      "topic": "Foundations"
    },
    {
      "id": 3,
      "question": "What is the Transformer architecture and how does the Self-Attention mechanism work mathematically?",
      "difficulty": "Hard",
      "topic": "Deep Learning"
    },
    {
      "id": 4,
      "question": "Explain evaluation metrics for classification: Precision, Recall, F1-Score, ROC-AUC, and Confusion Matrix.",
      "difficulty": "Easy",
      "topic": "Evaluation"
    },
    {
      "id": 5,
      "question": "What is Gradient Descent, Stochastic Gradient Descent (SGD), and Adam optimizer?",
      "difficulty": "Medium",
      "topic": "Optimization"
    },
    {
      "id": 6,
      "question": "What is Retrieval-Augmented Generation (RAG) and how does vector similarity search (embeddings) augment LLMs?",
      "difficulty": "Hard",
      "topic": "LLMs"
    },
    {
      "id": 7,
      "question": "Explain backpropagation and the chain rule in training multi-layer neural networks.",
      "difficulty": "Medium",
      "topic": "Deep Learning"
    },
    {
      "id": 8,
      "question": "What are vanishing and exploding gradients, and how do residual connections (ResNet) and LayerNorm resolve them?",
      "difficulty": "Hard",
      "topic": "Deep Learning"
    },
    {
      "id": 9,
      "question": "What is the difference between L1 regularization (Lasso) and L2 regularization (Ridge)?",
      "difficulty": "Medium",
      "topic": "Regularization"
    },
    {
      "id": 10,
      "question": "Explain Random Forest vs Gradient Boosting (XGBoost, LightGBM) and bagging vs boosting principles.",
      "difficulty": "Medium",
      "topic": "Ensembles"
    },
    {
      "id": 11,
      "question": "What are Word Embeddings (Word2Vec, GloVe) vs contextual embeddings (BERT, RoBERTa)?",
      "difficulty": "Medium",
      "topic": "NLP"
    },
    {
      "id": 12,
      "question": "Explain LoRA (Low-Rank Adaptation) and parameter-efficient fine-tuning (PEFT) for large language models.",
      "difficulty": "Hard",
      "topic": "LLMs"
    },
    {
      "id": 13,
      "question": "What is Cross-Validation (K-Fold, Stratified K-Fold) and why is it essential for robust model validation?",
      "difficulty": "Easy",
      "topic": "Validation"
    },
    {
      "id": 14,
      "question": "How does Reinforcement Learning from Human Feedback (RLHF) align Large Language Models?",
      "difficulty": "Hard",
      "topic": "Alignment"
    },
    {
      "id": 15,
      "question": "What are cosine similarity and dot product in vector databases (Pinecone, Chroma, Milvus) for semantic search?",
      "difficulty": "Easy",
      "topic": "Vector DB"
    }
  ],
  "security": [
    {
      "id": 1,
      "question": "Explain the OWASP Top 10 vulnerabilities and the most common web application attack vectors.",
      "difficulty": "Medium",
      "topic": "Web Security"
    },
    {
      "id": 2,
      "question": "What is SQL Injection (SQLi), how does it occur, and how do prepared statements / parameterized queries prevent it?",
      "difficulty": "Easy",
      "topic": "Injection"
    },
    {
      "id": 3,
      "question": "What is Cross-Site Scripting (XSS), what are Stored, Reflected, and DOM-based XSS, and how do you mitigate them?",
      "difficulty": "Medium",
      "topic": "Web Security"
    },
    {
      "id": 4,
      "question": "What is Cross-Site Request Forgery (CSRF) and how do anti-CSRF tokens and SameSite cookie attributes prevent it?",
      "difficulty": "Medium",
      "topic": "Web Security"
    },
    {
      "id": 5,
      "question": "Explain password hashing best practices (bcrypt, Argon2, PBKDF2, salt, work factor) and why MD5/SHA256 are insecure for passwords.",
      "difficulty": "Easy",
      "topic": "Cryptography"
    },
    {
      "id": 6,
      "question": "What is Public Key Infrastructure (PKI), digital certificates, Certificate Authorities (CAs), and certificate pinning?",
      "difficulty": "Hard",
      "topic": "PKI"
    },
    {
      "id": 7,
      "question": "Explain Zero Trust Architecture (ZTA) and the core principle of 'never trust, always verify'.",
      "difficulty": "Medium",
      "topic": "Architecture"
    },
    {
      "id": 8,
      "question": "What is a Man-in-the-Middle (MITM) attack and how does HTTPS with HSTS prevent it?",
      "difficulty": "Easy",
      "topic": "Network Security"
    },
    {
      "id": 9,
      "question": "Explain OAuth 2.0 grant types (Authorization Code with PKCE, Client Credentials) and OpenID Connect (OIDC).",
      "difficulty": "Hard",
      "topic": "Auth"
    },
    {
      "id": 10,
      "question": "What is Server-Side Request Forgery (SSRF) and how do attackers exploit cloud metadata endpoints (169.254.169.254)?",
      "difficulty": "Hard",
      "topic": "Cloud Security"
    },
    {
      "id": 11,
      "question": "What is a DDoS attack and what mitigation strategies (rate limiting, WAF, Anycast scrubbing) exist?",
      "difficulty": "Medium",
      "topic": "Network Security"
    },
    {
      "id": 12,
      "question": "Explain Content Security Policy (CSP) headers and how they prevent unauthorized script execution.",
      "difficulty": "Medium",
      "topic": "Headers"
    },
    {
      "id": 13,
      "question": "What is the difference between authentication and authorization, and what are RBAC vs ABAC models?",
      "difficulty": "Easy",
      "topic": "Access Control"
    },
    {
      "id": 14,
      "question": "What are replay attacks and how do nonces, timestamps, and message authentication codes (HMAC) mitigate them?",
      "difficulty": "Medium",
      "topic": "Cryptography"
    },
    {
      "id": 15,
      "question": "What is secure secret management in production (AWS Secrets Manager, HashiCorp Vault) and why should secrets never be committed to git?",
      "difficulty": "Easy",
      "topic": "DevSecOps"
    }
  ],
  "cloud": [
    {
      "id": 1,
      "question": "Explain the differences between IaaS, PaaS, and SaaS cloud delivery models with real-world examples.",
      "difficulty": "Easy",
      "topic": "Models"
    },
    {
      "id": 2,
      "question": "What is Docker containerization, how do containers differ from virtual machines, and what are cgroups and namespaces?",
      "difficulty": "Medium",
      "topic": "Containers"
    },
    {
      "id": 3,
      "question": "Explain Kubernetes architecture: control plane components (API server, etcd, scheduler) and node components (kubelet, kube-proxy).",
      "difficulty": "Hard",
      "topic": "Kubernetes"
    },
    {
      "id": 4,
      "question": "What is Infrastructure as Code (IaC) and how does Terraform manage state and declarative configuration?",
      "difficulty": "Medium",
      "topic": "DevOps"
    },
    {
      "id": 5,
      "question": "Explain Serverless computing (AWS Lambda) and its cold start problem, execution limits, and stateless nature.",
      "difficulty": "Medium",
      "topic": "Serverless"
    },
    {
      "id": 6,
      "question": "What is the difference between horizontal auto-scaling (HPA) and vertical auto-scaling (VPA) in cloud environments?",
      "difficulty": "Easy",
      "topic": "Scaling"
    },
    {
      "id": 7,
      "question": "Explain Cloud Storage classes (Hot, Warm, Cold/Glacier, Deep Archive) and lifecycle management rules.",
      "difficulty": "Easy",
      "topic": "Storage"
    },
    {
      "id": 8,
      "question": "What is a VPC (Virtual Private Cloud), public/private subnets, Internet Gateways, and NAT Gateways?",
      "difficulty": "Medium",
      "topic": "Networking"
    },
    {
      "id": 9,
      "question": "Explain CI/CD pipelines (GitHub Actions, GitLab CI) and blue-green vs canary deployment strategies.",
      "difficulty": "Medium",
      "topic": "DevOps"
    },
    {
      "id": 10,
      "question": "What is the Cloud Shared Responsibility Model between the cloud provider and the customer?",
      "difficulty": "Easy",
      "topic": "Governance"
    },
    {
      "id": 11,
      "question": "Explain Kubernetes Pod lifecycle, ReplicaSets, Deployments, and rolling updates without downtime.",
      "difficulty": "Hard",
      "topic": "Kubernetes"
    },
    {
      "id": 12,
      "question": "What is a Service Mesh (Istio, Linkerd) and how does it manage traffic, mTLS, and observability across microservices?",
      "difficulty": "Hard",
      "topic": "Microservices"
    },
    {
      "id": 13,
      "question": "How do you achieve multi-region high availability and disaster recovery (RTO vs RPO) in the cloud?",
      "difficulty": "Hard",
      "topic": "Resilience"
    },
    {
      "id": 14,
      "question": "What are cloud load balancers (Application Load Balancer Layer 7 vs Network Load Balancer Layer 4)?",
      "difficulty": "Medium",
      "topic": "Networking"
    },
    {
      "id": 15,
      "question": "Explain observability in distributed systems: Logging, Metrics, and Distributed Tracing (OpenTelemetry).",
      "difficulty": "Medium",
      "topic": "Observability"
    }
  ],
  "about": [
    {
      "id": 1,
      "question": "Walk me through your resume and key career milestones.",
      "difficulty": "Easy",
      "topic": "Introduction"
    },
    {
      "id": 2,
      "question": "What inspired you to pursue software engineering and technology?",
      "difficulty": "Easy",
      "topic": "Background"
    },
    {
      "id": 3,
      "question": "What is your proudest engineering project and what was your specific contribution?",
      "difficulty": "Medium",
      "topic": "Experience"
    },
    {
      "id": 4,
      "question": "How do you stay updated with emerging technologies and industry best practices?",
      "difficulty": "Easy",
      "topic": "Continuous Learning"
    },
    {
      "id": 5,
      "question": "What type of engineering work culture and team dynamic brings out your best work?",
      "difficulty": "Easy",
      "topic": "Culture"
    }
  ],
  "strengths": [
    {
      "id": 1,
      "question": "What are your top three technical and personal strengths?",
      "difficulty": "Easy",
      "topic": "Self-Awareness"
    },
    {
      "id": 2,
      "question": "What is an area of growth or technical weakness you are actively improving?",
      "difficulty": "Medium",
      "topic": "Improvement"
    },
    {
      "id": 3,
      "question": "How do you handle tasks or technologies outside your comfort zone?",
      "difficulty": "Medium",
      "topic": "Adaptability"
    },
    {
      "id": 4,
      "question": "Give an example of a time your attention to detail prevented a production issue.",
      "difficulty": "Medium",
      "topic": "Quality"
    },
    {
      "id": 5,
      "question": "How do you balance writing pristine, maintainable code with tight product delivery deadlines?",
      "difficulty": "Medium",
      "topic": "Trade-offs"
    }
  ],
  "teamwork": [
    {
      "id": 1,
      "question": "Describe a time you collaborated with cross-functional partners (Designers, PMs, QA) to ship a feature.",
      "difficulty": "Easy",
      "topic": "Cross-Functional"
    },
    {
      "id": 2,
      "question": "How do you approach conducting constructive, empathetic code reviews for peers?",
      "difficulty": "Medium",
      "topic": "Peer Review"
    },
    {
      "id": 3,
      "question": "Tell me about a time you mentored a junior engineer or intern.",
      "difficulty": "Medium",
      "topic": "Mentorship"
    },
    {
      "id": 4,
      "question": "Describe a project where team members had differing technical opinions and how you reached consensus.",
      "difficulty": "Hard",
      "topic": "Consensus"
    },
    {
      "id": 5,
      "question": "How do you foster psychological safety and knowledge sharing within your engineering team?",
      "difficulty": "Medium",
      "topic": "Culture"
    }
  ],
  "conflict": [
    {
      "id": 1,
      "question": "Describe a situation where you strongly disagreed with a senior engineer or manager's technical decision. How did you handle it?",
      "difficulty": "Hard",
      "topic": "Disagreement"
    },
    {
      "id": 2,
      "question": "Tell me about a time an interpersonal conflict arose within your sprint team and how it was resolved.",
      "difficulty": "Medium",
      "topic": "Resolution"
    },
    {
      "id": 3,
      "question": "How do you respond when a stakeholder pushes back on engineering estimates or technical debt cleanup?",
      "difficulty": "Hard",
      "topic": "Stakeholder Management"
    },
    {
      "id": 4,
      "question": "Describe a scenario where you received critical feedback during a performance review. What actions did you take?",
      "difficulty": "Medium",
      "topic": "Feedback"
    },
    {
      "id": 5,
      "question": "How do you handle working with a difficult teammate who is unresponsive or missed commitments?",
      "difficulty": "Medium",
      "topic": "Accountability"
    }
  ],
  "leadership": [
    {
      "id": 1,
      "question": "Tell me about a time you took initiative on a project without being explicitly asked.",
      "difficulty": "Medium",
      "topic": "Initiative"
    },
    {
      "id": 2,
      "question": "Describe how you led the migration of a legacy codebase or infrastructure modernization effort.",
      "difficulty": "Hard",
      "topic": "Technical Leadership"
    },
    {
      "id": 3,
      "question": "How do you prioritize technical debt against incoming customer feature requests?",
      "difficulty": "Medium",
      "topic": "Prioritization"
    },
    {
      "id": 4,
      "question": "Describe a time you advocated for improved automated testing and CI/CD quality gates across your org.",
      "difficulty": "Medium",
      "topic": "Standards"
    },
    {
      "id": 5,
      "question": "How do you onboard new engineers quickly and ensure they have a successful first 30 days?",
      "difficulty": "Easy",
      "topic": "Onboarding"
    }
  ],
  "failure": [
    {
      "id": 1,
      "question": "Describe a time you caused or were involved in a critical production outage. What was the post-mortem root cause and fix?",
      "difficulty": "Hard",
      "topic": "Incident Management"
    },
    {
      "id": 2,
      "question": "Tell me about a project that failed to meet its deadline or business goals. What lessons did you learn?",
      "difficulty": "Medium",
      "topic": "Retrospective"
    },
    {
      "id": 3,
      "question": "Describe a time you made the wrong architectural choice. How did you realize it and pivot?",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 4,
      "question": "Have you ever missed an edge case during testing that reached users? How did you improve test coverage afterwards?",
      "difficulty": "Medium",
      "topic": "Testing"
    },
    {
      "id": 5,
      "question": "What is the biggest mistake you have made as an engineer, and how did it change your perspective?",
      "difficulty": "Hard",
      "topic": "Growth"
    }
  ],
  "problemsolving": [
    {
      "id": 1,
      "question": "Walk me through your methodology when diagnosing an intermittent, hard-to-reproduce bug in distributed production systems.",
      "difficulty": "Hard",
      "topic": "Debugging"
    },
    {
      "id": 2,
      "question": "Describe how you optimized a high-latency database query or bottlenecked API endpoint.",
      "difficulty": "Medium",
      "topic": "Optimization"
    },
    {
      "id": 3,
      "question": "How do you approach solving a technical problem when there is incomplete documentation or ambiguity?",
      "difficulty": "Medium",
      "topic": "Ambiguity"
    },
    {
      "id": 4,
      "question": "Tell me about an innovative or unconventional technical solution you designed to meet a tight resource constraint.",
      "difficulty": "Hard",
      "topic": "Innovation"
    },
    {
      "id": 5,
      "question": "How do you break down a complex, large-scale software system requirement into manageable iterative sprint deliverables?",
      "difficulty": "Medium",
      "topic": "Decomposition"
    }
  ],
  "careergoals": [
    {
      "id": 1,
      "question": "Where do you see yourself professionally in the next 3 to 5 years (Staff Engineer, Tech Lead, Engineering Manager)?",
      "difficulty": "Easy",
      "topic": "Vision"
    },
    {
      "id": 2,
      "question": "What specific skills or technologies are you most eager to deepen in this role?",
      "difficulty": "Easy",
      "topic": "Goals"
    },
    {
      "id": 3,
      "question": "Why are you interested in joining our company and working on our engineering mission?",
      "difficulty": "Easy",
      "topic": "Motivation"
    },
    {
      "id": 4,
      "question": "What constitutes a successful, fulfilling day for you as an engineer?",
      "difficulty": "Easy",
      "topic": "Values"
    },
    {
      "id": 5,
      "question": "What impact do you want your engineering work to have on end-users and the engineering community?",
      "difficulty": "Medium",
      "topic": "Impact"
    }
  ],
  "speaking": [
    {
      "id": 1,
      "question": "Explain a complex technical concept (e.g. Distributed Consensus or Sharding) to a non-technical executive in 90 seconds.",
      "difficulty": "Medium",
      "topic": "Simplicity"
    },
    {
      "id": 2,
      "question": "How do you communicate the trade-offs of refactoring technical debt vs shipping new features to non-technical stakeholders?",
      "difficulty": "Medium",
      "topic": "Stakeholders"
    },
    {
      "id": 3,
      "question": "What techniques do you use to speak at an even, articulate pace during high-stakes technical interviews?",
      "difficulty": "Easy",
      "topic": "Pacing"
    },
    {
      "id": 4,
      "question": "How do you summarize an incident update to company executives during an active Sev-1 outage?",
      "difficulty": "Hard",
      "topic": "Crisis Communication"
    },
    {
      "id": 5,
      "question": "Deliver a 2-minute elevator pitch highlighting why you are the best candidate for this role.",
      "difficulty": "Easy",
      "topic": "Pitch"
    }
  ],
  "structuring": [
    {
      "id": 1,
      "question": "Explain the STAR framework (Situation, Task, Action, Result) and demonstrate it with a behavioral scenario.",
      "difficulty": "Easy",
      "topic": "STAR Method"
    },
    {
      "id": 2,
      "question": "How do you structure an answer when an interviewer asks an open-ended architectural question like 'Design WhatsApp'?",
      "difficulty": "Hard",
      "topic": "Architecture"
    },
    {
      "id": 3,
      "question": "What is the Pyramid Principle (Executive Summary first, supporting arguments following) in technical presentations?",
      "difficulty": "Medium",
      "topic": "Structure"
    },
    {
      "id": 4,
      "question": "How do you organize your thoughts out loud before writing code in a live whiteboard interview?",
      "difficulty": "Medium",
      "topic": "Live Coding"
    },
    {
      "id": 5,
      "question": "How do you structure an RFC (Request for Comments) or Architecture Decision Record (ADR)?",
      "difficulty": "Medium",
      "topic": "Documentation"
    }
  ],
  "fillers": [
    {
      "id": 1,
      "question": "What strategy do you use to replace filler words ('um', 'uh', 'like', 'you know') with deliberate pauses?",
      "difficulty": "Easy",
      "topic": "Clarity"
    },
    {
      "id": 2,
      "question": "Practice answering: 'What is your preferred programming language and why?' with zero filler words.",
      "difficulty": "Medium",
      "topic": "Fluency"
    },
    {
      "id": 3,
      "question": "Why do verbal pauses project more confidence and composure than speaking continuously without thinking?",
      "difficulty": "Easy",
      "topic": "Confidence"
    },
    {
      "id": 4,
      "question": "How do you recover smoothly if you lose your train of thought midway through an interview explanation?",
      "difficulty": "Medium",
      "topic": "Recovery"
    }
  ],
  "confidence": [
    {
      "id": 1,
      "question": "How do you project confidence when you are asked about a technology you have never used before?",
      "difficulty": "Medium",
      "topic": "Adaptability"
    },
    {
      "id": 2,
      "question": "What body language, eye contact, and vocal modulation cues convey professional authority in video interviews?",
      "difficulty": "Easy",
      "topic": "Presence"
    },
    {
      "id": 3,
      "question": "How do you handle aggressive follow-up questions from an interviewer probing the limits of your knowledge?",
      "difficulty": "Hard",
      "topic": "Composure"
    },
    {
      "id": 4,
      "question": "How do you ask engaging, insightful questions back to the interviewers at the end of the session?",
      "difficulty": "Easy",
      "topic": "Reverse Interviewing"
    }
  ]
}

export const codingProblems = [
  {
    "id": 1,
    "title": "Two Sum",
    "category": "Arrays",
    "difficulty": "Easy",
    "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]"
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]"
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0,1]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Only one valid answer exists."
    ],
    "testCases": [
      {
        "input": "[2,7,11,15], 9",
        "expected": "[0,1]",
        "status": "passed"
      },
      {
        "input": "[3,2,4], 6",
        "expected": "[1,2]",
        "status": "passed"
      },
      {
        "input": "[3,3], 6",
        "expected": "[0,1]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def two_sum(nums, target):\n    # Return indices [i, j]\n    lookup = {}\n    for i, num in enumerate(nums):\n        comp = target - num\n        if comp in lookup:\n            return [lookup[comp], i]\n        lookup[num] = i\n    return []",
      "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[]{};\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n        return {};\n    }\n};",
      "javascript": "function twoSum(nums, target) {\n    // Your code here\n    return [];\n}"
    }
  },
  {
    "id": 2,
    "title": "Best Time to Buy and Sell Stock",
    "category": "Arrays",
    "difficulty": "Easy",
    "description": "You are given an array prices where prices[i] is the price of a given stock on the ith day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5",
        "explanation": "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5."
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0",
        "explanation": "In this case, no transactions are done and max profit = 0."
      }
    ],
    "constraints": [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    "testCases": [
      {
        "input": "[7,1,5,3,6,4]",
        "expected": "5",
        "status": "passed"
      },
      {
        "input": "[7,6,4,3,1]",
        "expected": "0",
        "status": "passed"
      },
      {
        "input": "[2,4,1]",
        "expected": "2",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def max_profit(prices):\n    # Return max profit integer\n    pass",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        return 0;\n    }\n};",
      "javascript": "function maxProfit(prices) {\n    return 0;\n}"
    }
  },
  {
    "id": 3,
    "title": "Product of Array Except Self",
    "category": "Arrays",
    "difficulty": "Medium",
    "description": "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].\n\nYou must write an algorithm that runs in O(n) time and without using the division operation.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30"
    ],
    "testCases": [
      {
        "input": "[1,2,3,4]",
        "expected": "[24,12,8,6]",
        "status": "passed"
      },
      {
        "input": "[-1,1,0,-3,3]",
        "expected": "[0,0,9,0,0]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def product_except_self(nums):\n    pass",
      "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        return new int[]{};\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        return {};\n    }\n};",
      "javascript": "function productExceptSelf(nums) {\n    return [];\n}"
    }
  },
  {
    "id": 4,
    "title": "Maximum Subarray",
    "category": "Arrays",
    "difficulty": "Medium",
    "description": "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6",
        "explanation": "The subarray [4,-1,2,1] has the largest sum 6."
      },
      {
        "input": "nums = [1]",
        "output": "1"
      },
      {
        "input": "nums = [5,4,-1,7,8]",
        "output": "23"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "testCases": [
      {
        "input": "[-2,1,-3,4,-1,2,1,-5,4]",
        "expected": "6",
        "status": "passed"
      },
      {
        "input": "[1]",
        "expected": "1",
        "status": "passed"
      },
      {
        "input": "[5,4,-1,7,8]",
        "expected": "23",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def max_sub_array(nums):\n    # Kadane's Algorithm\n    pass",
      "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        return 0;\n    }\n};",
      "javascript": "function maxSubArray(nums) {\n    return 0;\n}"
    }
  },
  {
    "id": 5,
    "title": "Valid Palindrome",
    "category": "Strings",
    "difficulty": "Easy",
    "description": "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.\n\nGiven a string s, return true if it is a palindrome, or false otherwise.",
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true"
      },
      {
        "input": "s = \"race a car\"",
        "output": "false"
      },
      {
        "input": "s = \" \"",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= s.length <= 2 * 10^5",
      "s consists only of printable ASCII characters."
    ],
    "testCases": [
      {
        "input": "\"A man, a plan, a canal: Panama\"",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "\"race a car\"",
        "expected": "false",
        "status": "passed"
      },
      {
        "input": "\" \"",
        "expected": "true",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def is_palindrome(s):\n    pass",
      "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isPalindrome(string s) {\n        return false;\n    }\n};",
      "javascript": "function isPalindrome(s) {\n    return false;\n}"
    }
  },
  {
    "id": 6,
    "title": "Longest Substring Without Repeating Characters",
    "category": "Strings",
    "difficulty": "Medium",
    "description": "Given a string s, find the length of the longest substring without duplicate characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "The answer is \"abc\", with the length of 3."
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3"
      }
    ],
    "constraints": [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces."
    ],
    "testCases": [
      {
        "input": "\"abcabcbb\"",
        "expected": "3",
        "status": "passed"
      },
      {
        "input": "\"bbbbb\"",
        "expected": "1",
        "status": "passed"
      },
      {
        "input": "\"pwwkew\"",
        "expected": "3",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def length_of_longest_substring(s):\n    pass",
      "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 0;\n    }\n};",
      "javascript": "function lengthOfLongestSubstring(s) {\n    return 0;\n}"
    }
  },
  {
    "id": 7,
    "title": "Longest Palindromic Substring",
    "category": "Strings",
    "difficulty": "Medium",
    "description": "Given a string s, return the longest palindromic substring in s.",
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\""
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 1000",
      "s consists of only digits and English letters."
    ],
    "testCases": [
      {
        "input": "\"babad\"",
        "expected": "\"bab\"",
        "status": "passed"
      },
      {
        "input": "\"cbbd\"",
        "expected": "\"bb\"",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def longest_palindrome(s):\n    pass",
      "java": "class Solution {\n    public String longestPalindrome(String s) {\n        return \"\";\n    }\n}",
      "cpp": "class Solution {\npublic:\n    string longestPalindrome(string s) {\n        return \"\";\n    }\n};",
      "javascript": "function longestPalindrome(s) {\n    return \"\";\n}"
    }
  },
  {
    "id": 8,
    "title": "Valid Anagram",
    "category": "Strings",
    "difficulty": "Easy",
    "description": "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s and t consist of lowercase English letters."
    ],
    "testCases": [
      {
        "input": "\"anagram\", \"nagaram\"",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "\"rat\", \"car\"",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def is_anagram(s, t):\n    pass",
      "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        return false;\n    }\n};",
      "javascript": "function isAnagram(s, t) {\n    return false;\n}"
    }
  },
  {
    "id": 9,
    "title": "Group Anagrams",
    "category": "Hash Maps",
    "difficulty": "Medium",
    "description": "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "[[\"a\"]]"
      }
    ],
    "constraints": [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters."
    ],
    "testCases": [
      {
        "input": "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "expected": "3 groups",
        "status": "passed"
      },
      {
        "input": "[\"\"]",
        "expected": "1 group",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def group_anagrams(strs):\n    pass",
      "java": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        return {};\n    }\n};",
      "javascript": "function groupAnagrams(strs) {\n    return [];\n}"
    }
  },
  {
    "id": 10,
    "title": "Contains Duplicate",
    "category": "Hash Maps",
    "difficulty": "Easy",
    "description": "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false"
      },
      {
        "input": "nums = [1,1,1,3,3,4,3,2,4,2]",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "testCases": [
      {
        "input": "[1,2,3,1]",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "[1,2,3,4]",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def contains_duplicate(nums):\n    pass",
      "java": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        return false;\n    }\n};",
      "javascript": "function containsDuplicate(nums) {\n    return false;\n}"
    }
  },
  {
    "id": 11,
    "title": "Subarray Sum Equals K",
    "category": "Hash Maps",
    "difficulty": "Medium",
    "description": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.",
    "examples": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000",
      "-10^7 <= k <= 10^7"
    ],
    "testCases": [
      {
        "input": "[1,1,1], 2",
        "expected": "2",
        "status": "passed"
      },
      {
        "input": "[1,2,3], 3",
        "expected": "2",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def subarray_sum(nums, k):\n    pass",
      "java": "class Solution {\n    public int subarraySum(int[] nums, int k) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        return 0;\n    }\n};",
      "javascript": "function subarraySum(nums, k) {\n    return 0;\n}"
    }
  },
  {
    "id": 12,
    "title": "Reverse Linked List",
    "category": "Linked Lists",
    "difficulty": "Easy",
    "description": "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      }
    ],
    "constraints": [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    "testCases": [
      {
        "input": "[1,2,3,4,5]",
        "expected": "[5,4,3,2,1]",
        "status": "passed"
      },
      {
        "input": "[]",
        "expected": "[]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def reverse_list(head):\n    pass",
      "java": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        return nullptr;\n    }\n};",
      "javascript": "function reverseList(head) {\n    return null;\n}"
    }
  },
  {
    "id": 13,
    "title": "Merge Two Sorted Lists",
    "category": "Linked Lists",
    "difficulty": "Easy",
    "description": "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list.",
    "examples": [
      {
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "output": "[1,1,2,3,4,4]"
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      }
    ],
    "constraints": [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100"
    ],
    "testCases": [
      {
        "input": "[1,2,4], [1,3,4]",
        "expected": "[1,1,2,3,4,4]",
        "status": "passed"
      },
      {
        "input": "[], [0]",
        "expected": "[0]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def merge_two_lists(list1, list2):\n    pass",
      "java": "class Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        return nullptr;\n    }\n};",
      "javascript": "function mergeTwoLists(list1, list2) {\n    return null;\n}"
    }
  },
  {
    "id": 14,
    "title": "Linked List Cycle",
    "category": "Linked Lists",
    "difficulty": "Easy",
    "description": "Given head, the head of a linked list, determine if the linked list has a cycle in it.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true"
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false"
      }
    ],
    "constraints": [
      "The number of the nodes in the list is in the range [0, 10^4].",
      "-10^5 <= Node.val <= 10^5"
    ],
    "testCases": [
      {
        "input": "[3,2,0,-4] with cycle",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "[1] without cycle",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def has_cycle(head):\n    pass",
      "java": "class Solution {\n    public boolean hasCycle(ListNode head) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool hasCycle(ListNode *head) {\n        return false;\n    }\n};",
      "javascript": "function hasCycle(head) {\n    return false;\n}"
    }
  },
  {
    "id": 15,
    "title": "Remove Nth Node From End of List",
    "category": "Linked Lists",
    "difficulty": "Medium",
    "description": "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]"
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      }
    ],
    "constraints": [
      "The number of nodes in the list is sz.",
      "1 <= sz <= 30",
      "0 <= Node.val <= 100",
      "1 <= n <= sz"
    ],
    "testCases": [
      {
        "input": "[1,2,3,4,5], 2",
        "expected": "[1,2,3,5]",
        "status": "passed"
      },
      {
        "input": "[1], 1",
        "expected": "[]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def remove_nth_from_end(head, n):\n    pass",
      "java": "class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        return nullptr;\n    }\n};",
      "javascript": "function removeNthFromEnd(head, n) {\n    return null;\n}"
    }
  },
  {
    "id": 16,
    "title": "Valid Parentheses",
    "category": "Stacks",
    "difficulty": "Easy",
    "description": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'."
    ],
    "testCases": [
      {
        "input": "\"()\"",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "\"()[]{}\"",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "\"(]\"",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def is_valid(s):\n    pass",
      "java": "class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool isValid(string s) {\n        return false;\n    }\n};",
      "javascript": "function isValid(s) {\n    return false;\n}"
    }
  },
  {
    "id": 17,
    "title": "Min Stack",
    "category": "Stacks",
    "difficulty": "Medium",
    "description": "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time O(1).",
    "examples": [
      {
        "input": "[\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"]\n[[],[-2],[0],[-3],[],[],[],[]]",
        "output": "[null,null,null,null,-3,null,0,-2]"
      }
    ],
    "constraints": [
      "-2^31 <= val <= 2^31 - 1",
      "Methods pop, top and getMin operations will always be called on non-empty stacks."
    ],
    "testCases": [
      {
        "input": "push(-2), push(0), push(-3), getMin()",
        "expected": "-3",
        "status": "passed"
      },
      {
        "input": "pop(), top(), getMin()",
        "expected": "-2",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "class MinStack:\n    def __init__(self):\n        pass\n    def push(self, val: int) -> None:\n        pass\n    def pop(self) -> None:\n        pass\n    def top(self) -> int:\n        pass\n    def getMin(self) -> int:\n        pass",
      "java": "class MinStack {\n    public MinStack() {}\n    public void push(int val) {}\n    public void pop() {}\n    public int top() { return 0; }\n    public int getMin() { return 0; }\n}",
      "cpp": "class MinStack {\npublic:\n    MinStack() {}\n    void push(int val) {}\n    void pop() {}\n    int top() { return 0; }\n    int getMin() { return 0; }\n};",
      "javascript": "var MinStack = function() {};"
    }
  },
  {
    "id": 18,
    "title": "Daily Temperatures",
    "category": "Stacks",
    "difficulty": "Medium",
    "description": "Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.",
    "examples": [
      {
        "input": "temperatures = [73,74,75,71,69,72,76,73]",
        "output": "[1,1,4,2,1,1,0,0]"
      },
      {
        "input": "temperatures = [30,40,50,60]",
        "output": "[1,1,1,0]"
      }
    ],
    "constraints": [
      "1 <= temperatures.length <= 10^5",
      "30 <= temperatures[i] <= 100"
    ],
    "testCases": [
      {
        "input": "[73,74,75,71,69,72,76,73]",
        "expected": "[1,1,4,2,1,1,0,0]",
        "status": "passed"
      },
      {
        "input": "[30,40,50,60]",
        "expected": "[1,1,1,0]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def daily_temperatures(temperatures):\n    pass",
      "java": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        return new int[]{};\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        return {};\n    }\n};",
      "javascript": "function dailyTemperatures(temperatures) {\n    return [];\n}"
    }
  },
  {
    "id": 19,
    "title": "Implement Queue using Stacks",
    "category": "Queues",
    "difficulty": "Easy",
    "description": "Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support push, peek, pop, and empty.",
    "examples": [
      {
        "input": "[\"MyQueue\", \"push\", \"push\", \"peek\", \"pop\", \"empty\"]\n[[], [1], [2], [], [], []]",
        "output": "[null, null, null, 1, 1, false]"
      }
    ],
    "constraints": [
      "1 <= x <= 9",
      "At most 100 calls will be made to push, pop, peek, and empty."
    ],
    "testCases": [
      {
        "input": "push(1), push(2), peek()",
        "expected": "1",
        "status": "passed"
      },
      {
        "input": "pop(), empty()",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "class MyQueue:\n    def __init__(self):\n        pass",
      "java": "class MyQueue {\n    public MyQueue() {}\n}",
      "cpp": "class MyQueue {\npublic:\n    MyQueue() {}\n};",
      "javascript": "var MyQueue = function() {};"
    }
  },
  {
    "id": 20,
    "title": "Sliding Window Maximum",
    "category": "Queues",
    "difficulty": "Hard",
    "description": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. Return the max sliding window.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "[3,3,5,5,6,7]"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "[1]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "1 <= k <= nums.length"
    ],
    "testCases": [
      {
        "input": "[1,3,-1,-3,5,3,6,7], 3",
        "expected": "[3,3,5,5,6,7]",
        "status": "passed"
      },
      {
        "input": "[1], 1",
        "expected": "[1]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def max_sliding_window(nums, k):\n    pass",
      "java": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        return new int[]{};\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        return {};\n    }\n};",
      "javascript": "function maxSlidingWindow(nums, k) {\n    return [];\n}"
    }
  },
  {
    "id": 21,
    "title": "Binary Search",
    "category": "Binary Search",
    "difficulty": "Easy",
    "description": "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All the integers in nums are unique."
    ],
    "testCases": [
      {
        "input": "[-1,0,3,5,9,12], 9",
        "expected": "4",
        "status": "passed"
      },
      {
        "input": "[-1,0,3,5,9,12], 2",
        "expected": "-1",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def search(nums, target):\n    pass",
      "java": "class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};",
      "javascript": "function search(nums, target) {\n    return -1;\n}"
    }
  },
  {
    "id": 22,
    "title": "Search in Rotated Sorted Array",
    "category": "Binary Search",
    "difficulty": "Medium",
    "description": "Given the array nums after possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. You must write an algorithm with O(log n) runtime complexity.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "testCases": [
      {
        "input": "[4,5,6,7,0,1,2], 0",
        "expected": "4",
        "status": "passed"
      },
      {
        "input": "[4,5,6,7,0,1,2], 3",
        "expected": "-1",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def search_rotated(nums, target):\n    pass",
      "java": "class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};",
      "javascript": "function search(nums, target) {\n    return -1;\n}"
    }
  },
  {
    "id": 23,
    "title": "Find Minimum in Rotated Sorted Array",
    "category": "Binary Search",
    "difficulty": "Medium",
    "description": "Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time.",
    "examples": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2]",
        "output": "0"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000",
      "-5000 <= nums[i] <= 5000"
    ],
    "testCases": [
      {
        "input": "[3,4,5,1,2]",
        "expected": "1",
        "status": "passed"
      },
      {
        "input": "[4,5,6,7,0,1,2]",
        "expected": "0",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def find_min(nums):\n    pass",
      "java": "class Solution {\n    public int findMin(int[] nums) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        return 0;\n    }\n};",
      "javascript": "function findMin(nums) {\n    return 0;\n}"
    }
  },
  {
    "id": 24,
    "title": "Maximum Depth of Binary Tree",
    "category": "Trees",
    "difficulty": "Easy",
    "description": "Given the root of a binary tree, return its maximum depth.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-100 <= Node.val <= 100"
    ],
    "testCases": [
      {
        "input": "[3,9,20,null,null,15,7]",
        "expected": "3",
        "status": "passed"
      },
      {
        "input": "[]",
        "expected": "0",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def max_depth(root):\n    pass",
      "java": "class Solution {\n    public int maxDepth(TreeNode root) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        return 0;\n    }\n};",
      "javascript": "function maxDepth(root) {\n    return 0;\n}"
    }
  },
  {
    "id": 25,
    "title": "Invert Binary Tree",
    "category": "Trees",
    "difficulty": "Easy",
    "description": "Given the root of a binary tree, invert the tree, and return its root.",
    "examples": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]"
      },
      {
        "input": "root = [2,1,3]",
        "output": "[2,3,1]"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [0, 100].",
      "-100 <= Node.val <= 100"
    ],
    "testCases": [
      {
        "input": "[4,2,7,1,3,6,9]",
        "expected": "[4,7,2,9,6,3,1]",
        "status": "passed"
      },
      {
        "input": "[]",
        "expected": "[]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def invert_tree(root):\n    pass",
      "java": "class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        return nullptr;\n    }\n};",
      "javascript": "function invertTree(root) {\n    return null;\n}"
    }
  },
  {
    "id": 26,
    "title": "Binary Tree Level Order Traversal",
    "category": "Trees",
    "difficulty": "Medium",
    "description": "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]"
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [0, 2000].",
      "-1000 <= Node.val <= 1000"
    ],
    "testCases": [
      {
        "input": "[3,9,20,null,null,15,7]",
        "expected": "[[3],[9,20],[15,7]]",
        "status": "passed"
      },
      {
        "input": "[]",
        "expected": "[]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def level_order(root):\n    pass",
      "java": "class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        return new ArrayList<>();\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        return {};\n    }\n};",
      "javascript": "function levelOrder(root) {\n    return [];\n}"
    }
  },
  {
    "id": 27,
    "title": "Lowest Common Ancestor of a BST",
    "category": "Trees",
    "difficulty": "Medium",
    "description": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.",
    "examples": [
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        "output": "6"
      },
      {
        "input": "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
        "output": "2"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [2, 10^5].",
      "-10^9 <= Node.val <= 10^9",
      "All Node.val are unique."
    ],
    "testCases": [
      {
        "input": "p = 2, q = 8",
        "expected": "6",
        "status": "passed"
      },
      {
        "input": "p = 2, q = 4",
        "expected": "2",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def lowest_common_ancestor(root, p, q):\n    pass",
      "java": "class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        return nullptr;\n    }\n};",
      "javascript": "function lowestCommonAncestor(root, p, q) {\n    return null;\n}"
    }
  },
  {
    "id": 28,
    "title": "Number of Islands",
    "category": "Graphs",
    "difficulty": "Medium",
    "description": "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    "examples": [
      {
        "input": "grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]",
        "output": "1"
      },
      {
        "input": "grid = [[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]",
        "output": "3"
      }
    ],
    "constraints": [
      "m == grid.length",
      "n == grid[i].length",
      "1 <= m, n <= 300"
    ],
    "testCases": [
      {
        "input": "grid with 1 island",
        "expected": "1",
        "status": "passed"
      },
      {
        "input": "grid with 3 islands",
        "expected": "3",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def num_islands(grid):\n    pass",
      "java": "class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        return 0;\n    }\n};",
      "javascript": "function numIslands(grid) {\n    return 0;\n}"
    }
  },
  {
    "id": 29,
    "title": "Clone Graph",
    "category": "Graphs",
    "difficulty": "Medium",
    "description": "Given a reference of a node in a connected undirected graph. Return a deep copy (clone) of the graph.",
    "examples": [
      {
        "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        "output": "[[2,4],[1,3],[2,4],[1,3]]"
      },
      {
        "input": "adjList = [[]]",
        "output": "[[]]"
      }
    ],
    "constraints": [
      "The number of nodes in the graph is in the range [0, 100].",
      "1 <= Node.val <= 100"
    ],
    "testCases": [
      {
        "input": "4-node connected graph",
        "expected": "Cloned graph identical",
        "status": "passed"
      },
      {
        "input": "Empty graph",
        "expected": "null",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def clone_graph(node):\n    pass",
      "java": "class Solution {\n    public Node cloneGraph(Node node) {\n        return null;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        return nullptr;\n    }\n};",
      "javascript": "function cloneGraph(node) {\n    return null;\n}"
    }
  },
  {
    "id": 30,
    "title": "Course Schedule",
    "category": "Graphs",
    "difficulty": "Medium",
    "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take bi first if you want to take ai. Return true if you can finish all courses, or false otherwise.",
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "true"
      },
      {
        "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000"
    ],
    "testCases": [
      {
        "input": "2, [[1,0]]",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "2, [[1,0],[0,1]]",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def can_finish(numCourses, prerequisites):\n    pass",
      "java": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        return false;\n    }\n};",
      "javascript": "function canFinish(numCourses, prerequisites) {\n    return false;\n}"
    }
  },
  {
    "id": 31,
    "title": "Climbing Stairs",
    "category": "Recursion",
    "difficulty": "Easy",
    "description": "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    "examples": [
      {
        "input": "n = 2",
        "output": "2"
      },
      {
        "input": "n = 3",
        "output": "3"
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "testCases": [
      {
        "input": "2",
        "expected": "2",
        "status": "passed"
      },
      {
        "input": "3",
        "expected": "3",
        "status": "passed"
      },
      {
        "input": "5",
        "expected": "8",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def climb_stairs(n):\n    pass",
      "java": "class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n        return 0;\n    }\n};",
      "javascript": "function climbStairs(n) {\n    return 0;\n}"
    }
  },
  {
    "id": 32,
    "title": "Coin Change",
    "category": "Dynamic Programming",
    "difficulty": "Medium",
    "description": "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.",
    "examples": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3",
        "explanation": "11 = 5 + 5 + 1"
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4"
    ],
    "testCases": [
      {
        "input": "[1,2,5], 11",
        "expected": "3",
        "status": "passed"
      },
      {
        "input": "[2], 3",
        "expected": "-1",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def coin_change(coins, amount):\n    pass",
      "java": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return -1;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        return -1;\n    }\n};",
      "javascript": "function coinChange(coins, amount) {\n    return -1;\n}"
    }
  },
  {
    "id": 33,
    "title": "House Robber",
    "category": "Dynamic Programming",
    "difficulty": "Medium",
    "description": "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected. Return the maximum amount of money you can rob tonight without alerting the police.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4"
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    "testCases": [
      {
        "input": "[1,2,3,1]",
        "expected": "4",
        "status": "passed"
      },
      {
        "input": "[2,7,9,3,1]",
        "expected": "12",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def rob(nums):\n    pass",
      "java": "class Solution {\n    public int rob(int[] nums) {\n        return 0;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        return 0;\n    }\n};",
      "javascript": "function rob(nums) {\n    return 0;\n}"
    }
  },
  {
    "id": 34,
    "title": "Merge Intervals",
    "category": "Sorting",
    "difficulty": "Medium",
    "description": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= starti <= endi <= 10^4"
    ],
    "testCases": [
      {
        "input": "[[1,3],[2,6],[8,10],[15,18]]",
        "expected": "[[1,6],[8,10],[15,18]]",
        "status": "passed"
      },
      {
        "input": "[[1,4],[4,5]]",
        "expected": "[[1,5]]",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def merge(intervals):\n    pass",
      "java": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}",
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        return {};\n    }\n};",
      "javascript": "function merge(intervals) {\n    return [];\n}"
    }
  },
  {
    "id": 35,
    "title": "Jump Game",
    "category": "Greedy Algorithms",
    "difficulty": "Medium",
    "description": "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "true"
      },
      {
        "input": "nums = [3,2,1,0,4]",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^5"
    ],
    "testCases": [
      {
        "input": "[2,3,1,1,4]",
        "expected": "true",
        "status": "passed"
      },
      {
        "input": "[3,2,1,0,4]",
        "expected": "false",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "def can_jump(nums):\n    pass",
      "java": "class Solution {\n    public boolean canJump(int[] nums) {\n        return false;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        return false;\n    }\n};",
      "javascript": "function canJump(nums) {\n    return false;\n}"
    }
  },
  {
    "id": 36,
    "title": "Second Highest Salary",
    "category": "SQL",
    "difficulty": "Medium",
    "description": "Write a SQL query to get the second highest salary from the Employee table. If there is no second highest salary, the query should return null.",
    "examples": [
      {
        "input": "Employee table with salaries [100, 200, 300]",
        "output": "200"
      },
      {
        "input": "Employee table with salaries [100]",
        "output": "null"
      }
    ],
    "constraints": [
      "Employee table: id INT, salary INT"
    ],
    "testCases": [
      {
        "input": "[100, 200, 300]",
        "expected": "200",
        "status": "passed"
      },
      {
        "input": "[100]",
        "expected": "null",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "# Write SQL Query:\n# SELECT MAX(salary) as SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
      "java": "// SELECT MAX(salary) as SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
      "cpp": "// SELECT MAX(salary) as SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
      "javascript": "-- Write your SQL query here\nSELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);"
    }
  },
  {
    "id": 37,
    "title": "Employees Earning More Than Their Managers",
    "category": "SQL",
    "difficulty": "Easy",
    "description": "Write a SQL query to find the employees who earn more than their managers. Return the employee name.",
    "examples": [
      {
        "input": "Employee table with Joe (70k, manager Henry 60k), Henry (60k), Sam (60k), Max (90k)",
        "output": "Joe"
      }
    ],
    "constraints": [
      "Employee table: id INT, name VARCHAR, salary INT, managerId INT"
    ],
    "testCases": [
      {
        "input": "Joe earns 70000, Manager Henry earns 60000",
        "expected": "Joe",
        "status": "passed"
      }
    ],
    "starterCode": {
      "python": "# SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;",
      "java": "// SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;",
      "cpp": "// SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;",
      "javascript": "-- Write your SQL query here\nSELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;"
    }
  }
]

export const systemDesignProblems = [
  {
    id: 1,
    title: 'Design a URL Shortener',
    difficulty: 'Medium',
    description: 'Design a URL shortening service like bit.ly that can take a long URL and return a short, unique URL. The service should handle redirects when a short URL is accessed.',
    requirements: {
      functional: [
        'Generate a short URL for a given long URL',
        'Redirect short URL to original long URL',
        'Custom short URLs support',
        'URL expiration option',
      ],
      nonFunctional: [
        'High availability and low latency',
        'Short URLs should not be predictable',
        'Handle 100M URLs with 100K new URLs per day',
        'URLs should be persistent',
      ],
    },
    components: ['API Gateway', 'URL Generator Service', 'Database (Cassandra/DynamoDB)', 'Cache (Redis)', 'Load Balancer'],
    hints: [
      'Consider using base62 encoding for short URLs',
      'Think about collision handling strategies',
      'Consider caching frequently accessed URLs',
    ],
  },
  {
    id: 2,
    title: 'Design a Food Delivery System',
    difficulty: 'Hard',
    description: 'Design a food delivery platform like Uber Eats or DoorDash that connects customers with restaurants and delivery drivers.',
    requirements: {
      functional: [
        'Browse restaurants and menus',
        'Place and track orders',
        'Real-time delivery tracking',
        'Payment processing',
        'Rating and review system',
      ],
      nonFunctional: [
        'Low latency for real-time tracking',
        'Handle peak hour traffic',
        'High consistency for orders and payments',
        'Scalable to millions of users',
      ],
    },
    components: ['Customer App', 'Restaurant App', 'Driver App', 'Order Service', 'Notification Service', 'GPS Tracking', 'Payment Gateway', 'Message Queue (Kafka)'],
    hints: [
      'Use WebSocket for real-time tracking',
      'Consider geospatial indexing for nearby drivers',
      'Implement idempotent order processing',
    ],
  },
  {
    id: 3,
    title: 'Design a Chat Application',
    difficulty: 'Hard',
    description: 'Design a real-time chat application like WhatsApp or Telegram that supports one-on-one and group messaging.',
    requirements: {
      functional: [
        'One-on-one chat',
        'Group chat (up to 100 members)',
        'Message delivery status (sent, delivered, read)',
        'Media sharing (images, videos, documents)',
        'Offline message support',
      ],
      nonFunctional: [
        'Low latency message delivery',
        'Messages should be ordered',
        'Support 100M concurrent users',
        'End-to-end encryption',
      ],
    },
    components: ['Chat Server', 'Message Queue', 'WebSocket Connections', 'User Service', 'Notification Service', 'Media Storage (S3)', 'Database (Cassandra)'],
    hints: [
      'Use WebSocket for real-time communication',
      'Consider message ordering with sequence numbers',
      'Implement message queues for offline users',
    ],
  },
  {
    id: 4,
    title: 'Design a Video Streaming Platform',
    difficulty: 'Hard',
    description: 'Design a video streaming platform like YouTube or Netflix that allows users to upload, store, and stream videos.',
    requirements: {
      functional: [
        'Video upload and processing',
        'Video streaming with adaptive quality',
        'Search and recommendations',
        'User subscriptions and notifications',
        'Comments and likes',
      ],
      nonFunctional: [
        'Smooth playback with minimal buffering',
        'Support millions of concurrent viewers',
        'CDN for global content delivery',
        'Handle large video files efficiently',
      ],
    },
    components: ['Upload Service', 'Transcoding Service', 'CDN', 'Video Storage', 'Metadata Database', 'Recommendation Engine', 'Notification Service'],
    hints: [
      'Use adaptive bitrate streaming (HLS/DASH)',
      'Implement video transcoding pipeline',
      'Leverage CDN for edge caching',
    ],
  },
  {
    id: 5,
    title: 'Design an Online Interview Platform',
    difficulty: 'Hard',
    description: 'Design an online interview platform that supports video calls, code collaboration, and real-time interview evaluation.',
    requirements: {
      functional: [
        'Real-time video and audio communication',
        'Shared code editor with syntax highlighting',
        'Whiteboard for system design',
        'Interview recording and playback',
        'AI-powered feedback generation',
      ],
      nonFunctional: [
        'Low latency video (< 200ms)',
        'Synchronized code editing',
        'Scalable to 10K concurrent interviews',
        'Secure recording storage',
      ],
    },
    components: ['WebRTC Server', 'Code Collaboration Service (OT/CRDT)', 'Recording Service', 'AI Feedback Engine', 'Media Server (SFU)', 'Database', 'Redis Cache'],
    hints: [
      'Use WebRTC for peer-to-peer video',
      'Consider Operational Transformation for code sync',
      'Implement SFU for scalability',
    ],
  },
]

export const mockInterviewQuestions = [
  {
    id: 1,
    question: 'Tell me about yourself and your background in software engineering.',
    category: 'HR',
    difficulty: 'Easy',
    modelAnswer: 'A strong answer should be 2-3 minutes long, covering your current role, relevant experience, key achievements, and why you\'re interested in this position. Structure it as: present, past, future.',
  },
  {
    id: 2,
    question: 'Describe a challenging technical problem you solved recently. What was your approach?',
    category: 'Behavioral',
    difficulty: 'Medium',
    modelAnswer: 'Use the STAR method: Situation, Task, Action, Result. Be specific about the technical challenge, your problem-solving process, and the measurable outcome.',
  },
  {
    id: 3,
    question: 'Explain the difference between SQL and NoSQL databases. When would you choose one over the other?',
    category: 'Technical',
    difficulty: 'Medium',
    modelAnswer: 'SQL databases are relational, ACID-compliant, and best for structured data with complex queries. NoSQL databases are non-relational, horizontally scalable, and better for unstructured data, high-velocity reads/writes, and flexible schemas.',
  },
  {
    id: 4,
    question: 'How does the React Virtual DOM work and why is it important for performance?',
    category: 'Technical',
    difficulty: 'Medium',
    modelAnswer: 'The Virtual DOM is a lightweight copy of the real DOM. React compares the new VDOM with the previous one (diffing), calculates the minimal set of changes, and batches them into the real DOM (reconciliation). This minimizes expensive DOM operations.',
  },
  {
    id: 5,
    question: 'Design a caching layer for a high-traffic web application. What strategies would you use?',
    category: 'System Design',
    difficulty: 'Hard',
    modelAnswer: 'Discuss cache-aside vs write-through patterns, TTL strategies, LRU eviction, multi-level caching (browser, CDN, application, database), cache invalidation, and handling cache stampede with techniques like request coalescing.',
  },
]

export const interviewResultData = {
  overallScore: 78,
  categories: [
    { name: 'Technical Knowledge', score: 82 },
    { name: 'Communication', score: 74 },
    { name: 'Confidence', score: 71 },
    { name: 'Problem Solving', score: 79 },
    { name: 'Relevance', score: 85 },
    { name: 'Clarity', score: 76 },
    { name: 'Structure', score: 72 },
  ],
  feedback: {
    strengths: [
      'Strong understanding of core data structures and algorithms',
      'Clear and articulate communication when explaining technical concepts',
      'Good use of examples to illustrate points',
      'Demonstrated solid problem-solving approach',
    ],
    improvements: [
      'Answers could be more structured using the STAR method for behavioral questions',
      'Some hesitation when discussing system design topics',
      'Could provide more specific metrics and outcomes from past experiences',
      'Need to work on confidence during follow-up questions',
    ],
    suggestedAnswer: 'For the question about database differences, a better answer would start with: "SQL and NoSQL databases serve different use cases. SQL databases like PostgreSQL provide ACID compliance and are ideal for applications requiring complex joins and transactions, such as financial systems. NoSQL databases like MongoDB offer flexible schemas and horizontal scalability, making them better suited for content management, real-time analytics, and IoT applications..."',
    recommendedTopics: [
      'System Design Fundamentals',
      'STAR Method for Behavioral Interviews',
      'Database Optimization Techniques',
      'Microservices Architecture',
    ],
  },
  questionAnalysis: [
    {
      id: 1,
      question: 'Tell me about yourself and your background in software engineering.',
      userAnswer: 'I have been working as a software engineer for 3 years, primarily working with React and Node.js. I graduated in 2021 and have been with my current company since then, building web applications.',
      score: 72,
      strength: 'Concise and covers relevant experience',
      weakness: 'Lacks structure and doesn\'t mention key achievements',
      suggestion: 'Structure your answer as present-past-future. Start with your current role, mention 1-2 key achievements, and end with why you\'re looking for a new opportunity.',
    },
    {
      id: 2,
      question: 'Describe a challenging technical problem you solved recently.',
      userAnswer: 'We had a performance issue where our API was taking too long to respond. I profiled the application and found N+1 query issues. I implemented eager loading and added Redis caching, which reduced response times by 60%.',
      score: 86,
      strength: 'Clear problem, specific solution, measurable outcome',
      weakness: 'Could elaborate on the investigation process',
      suggestion: 'Add more detail about how you identified the root cause and why you chose this solution over alternatives.',
    },
    {
      id: 3,
      question: 'Explain the difference between SQL and NoSQL databases.',
      userAnswer: 'SQL is relational with tables and relationships. NoSQL is document-based. SQL is good for complex queries and NoSQL is better for scaling.',
      score: 68,
      strength: 'Captures the basic difference',
      weakness: 'Very surface-level, missing key tradeoffs and use cases',
      suggestion: 'Dive deeper into ACID properties, CAP theorem, specific examples of each, and when to choose one over the other.',
    },
    {
      id: 4,
      question: 'How does the React Virtual DOM work?',
      userAnswer: 'The Virtual DOM is a representation of the real DOM in memory. When state changes, React creates a new VDOM and compares it with the old one, then updates only the changed parts in the real DOM.',
      score: 84,
      strength: 'Accurate description of the diffing and reconciliation process',
      weakness: 'Could mention why this is faster than direct DOM manipulation',
      suggestion: 'Explain why DOM operations are expensive and how batching updates minimizes reflows and repaints.',
    },
    {
      id: 5,
      question: 'Design a caching layer for a high-traffic web application.',
      userAnswer: 'I would use Redis as a cache. Put it between the application and database. Set TTLs on cache entries. Use cache-aside pattern where the app checks cache first, then database.',
      score: 65,
      strength: 'Mentions key concepts like Redis, TTL, and cache-aside',
      weakness: 'Missing discussion of cache invalidation, eviction policies, and handling cache failures',
      suggestion: 'Discuss LRU eviction, cache stampede prevention, write-through vs write-behind, and multi-tier caching strategies.',
    },
  ],
}

export const interviewHistoryData = [
  { id: 1, date: '2024-10-07', type: 'Technical', role: 'Software Engineer', score: 82, duration: '30 min', status: 'Completed' },
  { id: 2, date: '2024-10-05', type: 'HR', role: 'General', score: 74, duration: '20 min', status: 'Completed' },
  { id: 3, date: '2024-10-04', type: 'System Design', role: 'Backend Developer', score: 68, duration: '45 min', status: 'Completed' },
  { id: 4, date: '2024-10-02', type: 'Coding', role: 'Software Engineer', score: 90, duration: '45 min', status: 'Completed' },
  { id: 5, date: '2024-09-28', type: 'Mixed', role: 'Full Stack Developer', score: 76, duration: '30 min', status: 'Completed' },
  { id: 6, date: '2024-09-25', type: 'Behavioral', role: 'General', score: 80, duration: '20 min', status: 'Completed' },
  { id: 7, date: '2024-09-20', type: 'Technical', role: 'Python Developer', score: 71, duration: '30 min', status: 'Completed' },
  { id: 8, date: '2024-09-18', type: 'Coding', role: 'Software Engineer', score: 88, duration: '30 min', status: 'Completed' },
]

export const progressData = {
  overall: 78,
  technical: 82,
  communication: 74,
  coding: 85,
  systemDesign: 68,
  consistency: 71,
  weeklyData: [
    { week: 'W1', technical: 70, communication: 65, coding: 75, systemDesign: 60 },
    { week: 'W2', technical: 74, communication: 68, coding: 78, systemDesign: 62 },
    { week: 'W3', technical: 78, communication: 71, coding: 82, systemDesign: 65 },
    { week: 'W4', technical: 82, communication: 74, coding: 85, systemDesign: 68 },
  ],
  weakestAreas: [
    { area: 'System Design', score: 68, recommendation: 'Practice distributed systems and scalability concepts' },
    { area: 'Communication', score: 74, recommendation: 'Work on structuring answers using STAR method' },
    { area: 'Confidence', score: 71, recommendation: 'Practice more mock interviews to build confidence' },
  ],
  recommendedPractice: [
    { topic: 'System Design Fundamentals', priority: 'High', estimatedTime: '2 hours' },
    { topic: 'Behavioral Interview STAR Method', priority: 'High', estimatedTime: '1 hour' },
    { topic: 'Database Design Patterns', priority: 'Medium', estimatedTime: '1.5 hours' },
    { topic: 'Dynamic Programming', priority: 'Medium', estimatedTime: '2 hours' },
  ],
}

export const resumeAnalysisData = {
  atsScore: 72,
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS', 'Docker'],
  missingSkills: ['TypeScript', 'Kubernetes', 'GraphQL', 'Redis', 'CI/CD', 'Microservices', 'Terraform'],
  structure: {
    score: 80,
    feedback: 'Your resume has a clean structure with clear sections. Consider adding a summary statement at the top.',
  },
  experience: {
    score: 75,
    feedback: 'Good experience descriptions. Use more action verbs and quantify achievements where possible.',
  },
  projects: {
    score: 68,
    feedback: 'Add more technical details to your project descriptions. Mention technologies used and your specific role.',
  },
  education: {
    score: 90,
    feedback: 'Education section is well-formatted and complete.',
  },
  recommendations: [
    'Add a professional summary at the top of your resume',
    'Quantify your achievements (e.g., "Improved performance by 40%")',
    'Add missing keywords from job descriptions you\'re targeting',
    'Include links to your GitHub and LinkedIn profiles',
    'Tailor your resume for each job application',
    'Keep your resume to 1-2 pages maximum',
  ],
}

export const jobDescriptionAnalysisData = {
  requiredSkills: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Microservices', 'Git'],
  preferredSkills: ['Docker', 'Kubernetes', 'AWS', 'React', 'Kafka', 'Redis'],
  technologies: ['Java 11+', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS', 'Kafka'],
  experienceRequired: '3-5 years',
  keywords: ['microservices', 'REST API', 'backend', 'Java', 'Spring', 'agile', 'CI/CD', 'scalability'],
  interviewTopics: [
    'Java fundamentals and OOP concepts',
    'Spring Boot and dependency injection',
    'REST API design principles',
    'Microservices architecture',
    'Database design and SQL optimization',
    'System design and scalability',
  ],
  skillMatch: 68,
  matchedSkills: ['Java', 'SQL', 'Git', 'REST APIs'],
  unmatchedSkills: ['Spring Boot', 'Microservices', 'Docker', 'Kubernetes', 'AWS', 'Kafka'],
}

export const chatbotResponses = {
  'how do i start a mock interview': 'To start a mock interview, go to the Mock Interview page from the sidebar. You can configure the interview by selecting the type (HR, Technical, Coding, System Design, or Mixed), your target role, experience level, difficulty, number of questions, and duration. Once configured, click "Start Interview" to begin your session!',
  'which interview should i practice first': 'Based on your current performance, I recommend starting with a Technical interview for your target role. Your technical score is 82, which is good, but practicing more will help you maintain consistency. You could also try a Mixed interview to get a well-rounded practice session covering different areas.',
  'what does my score mean': 'Your overall score is 78/100, which is above average. Scores are calculated across multiple dimensions: Technical Knowledge (82), Communication (74), Confidence (71), Problem Solving (79), Relevance (85), Clarity (76), and Structure (72). A score above 75 indicates you\'re interview-ready, but focusing on your weaker areas can push you above 85.',
  'how can i improve my technical score': 'Your technical score is 82, which is solid. To improve further: 1) Practice more coding problems, especially in your weaker DSA topics. 2) Review fundamental concepts in your primary language. 3) Practice explaining your thought process out loud. 4) Use the Practice page to drill specific topics. 5) Try harder difficulty mock interviews to challenge yourself.',
  'what is system design': 'System design is the process of defining the architecture, components, modules, interfaces, and data for a system to satisfy specified requirements. In interviews, you\'re typically asked to design a large-scale system (like a URL shortener, chat app, or video streaming platform). Key topics include scalability, load balancing, caching, database sharding, and CAP theorem. Visit the System Design page to practice!',
  'how should i prepare for a software engineer interview': 'A well-rounded preparation plan includes: 1) Practice coding problems (DSA) - aim for 50+ problems across different topics. 2) Study system design fundamentals. 3) Prepare behavioral answers using the STAR method. 4) Review core CS concepts (OS, Networks, DBMS). 5) Do at least 5-10 mock interviews. 6) Research the company and role. Use our Mock Interview and Practice pages to get started!',
}

export const chatbotSuggestions = [
  'How do I start a mock interview?',
  'Which interview should I practice first?',
  'What does my score mean?',
  'How can I improve my technical score?',
  'What is system design?',
  'How should I prepare for a software engineer interview?',
]

export const interviewTypes = [
  { value: 'hr', label: 'HR / Behavioral', icon: '👤' },
  { value: 'technical', label: 'Technical', icon: '💻' },
  { value: 'coding', label: 'Coding', icon: '⌨️' },
  { value: 'system_design', label: 'System Design', icon: '🏗️' },
  { value: 'mixed', label: 'Mixed Interview', icon: '🎯' },
]

export const targetRoles = [
  'Software Engineer',
  'Software Developer',
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Java Developer',
  'Python Developer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'AI Engineer',
  'DevOps Engineer',
  'Cloud Engineer',
  'Cybersecurity Analyst',
  'QA Engineer',
  'Mobile Developer',
  'Database Developer',
]

export const experienceLevels = [
  { value: 'fresher', label: 'Fresher' },
  { value: 'entry', label: 'Entry Level' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'experienced', label: 'Experienced' },
]

export const difficultyLevels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
]

export const questionCounts = [5, 10, 15, 20]
export const durationOptions = [10, 20, 30, 45]

export const codingLanguages = [
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'javascript', label: 'JavaScript' },
]
