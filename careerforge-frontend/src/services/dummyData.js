/**
 * Realistic dummy data used as fallback when the backend is unavailable.
 * All pages import from here so the UI is always functional for demos.
 */

export const DUMMY_USER = {
  id: 1,
  name: 'Arjun Sharma',
  college: 'IIT Bombay',
  department: 'Computer Science',
  email: 'arjun@demo.com',
  graduationYear: 2025,
  targetCompanies: 'Google, Microsoft, Amazon, Flipkart',
  linkedinUrl: 'https://linkedin.com/in/arjunsharma',
  githubUrl: 'https://github.com/arjunsharma',
  placementReadinessScore: 72,
  dailyStreak: 14,
  totalPoints: 1850,
  profileCompletion: 85,
  isDarkMode: false,
}

export const DUMMY_DASHBOARD = {
  user: DUMMY_USER,
  placementReadinessScore: 72,
  profileCompletion: 85,
  dailyStreak: 14,
  totalPoints: 1850,
  totalTopics: 14,
  completedTopics: 4,
  overallProgress: 64.3,
  upcomingInterviews: 2,
  resumeStatus: 'Needs Improvement',
  resumeScore: 78,
  categoryProgress: {
    DSA: 62.5, Java: 82.5, 'Spring Boot': 65, React: 80,
    SQL: 95, Aptitude: 55, Reasoning: 70, HR: 50, Python: 100,
  },
  recentActivities: [
    'Completed topic: Python Basics',
    'Completed topic: SQL Queries',
    'Completed mock interview with Amazon',
    'Updated preparation progress',
    'Earned daily streak bonus',
  ],
  todayGoals: [
    'Complete 2 DSA problems',
    'Review Spring Boot annotations',
    'Practice 5 HR questions',
    'Update resume checklist',
  ],
  nextInterviews: [
    { id: 1, companyName: 'Google',    interviewType: 'Technical', interviewDate: '2026-07-14', status: 'Scheduled' },
    { id: 2, companyName: 'Microsoft', interviewType: 'HR',        interviewDate: '2026-07-21', status: 'Scheduled' },
  ],
  recentAchievements: [
    { id: 6, title: '14-Day Streak', icon: '⚡', pointsAwarded: 150 },
    { id: 5, title: 'Interview Ready', icon: '🎤', pointsAwarded: 50 },
    { id: 3, title: 'Topic Master', icon: '📚', pointsAwarded: 100 },
  ],
  weeklyProgress: [
    { day: 'Mon', date: '2026-07-01', score: 70, topics: 3, minutes: 95 },
    { day: 'Tue', date: '2026-07-02', score: 80, topics: 4, minutes: 110 },
    { day: 'Wed', date: '2026-07-03', score: 90, topics: 5, minutes: 130 },
    { day: 'Thu', date: '2026-07-04', score: 40, topics: 2, minutes: 60 },
    { day: 'Fri', date: '2026-07-05', score: 70, topics: 3, minutes: 95 },
    { day: 'Sat', date: '2026-07-06', score: 80, topics: 4, minutes: 110 },
    { day: 'Sun', date: '2026-07-07', score: 90, topics: 5, minutes: 130 },
  ],
}

export const DUMMY_TOPICS = [
  { id:1,  name:'Arrays & Strings',       category:'DSA',          difficulty:'Intermediate', priority:'High',   progressPercent:85, totalSubtopics:10, completedSubtopics:9,  studyHours:12.5, isCompleted:false, isBookmarked:true  },
  { id:2,  name:'Trees & Graphs',          category:'DSA',          difficulty:'Advanced',     priority:'High',   progressPercent:60, totalSubtopics:12, completedSubtopics:7,  studyHours:8.0,  isCompleted:false, isBookmarked:false },
  { id:3,  name:'Dynamic Programming',     category:'DSA',          difficulty:'Advanced',     priority:'High',   progressPercent:40, totalSubtopics:15, completedSubtopics:6,  studyHours:6.5,  isCompleted:false, isBookmarked:true  },
  { id:4,  name:'OOP Concepts',            category:'Java',         difficulty:'Intermediate', priority:'Medium', progressPercent:90, totalSubtopics:8,  completedSubtopics:7,  studyHours:10.0, isCompleted:false, isBookmarked:false },
  { id:5,  name:'Collections Framework',  category:'Java',         difficulty:'Intermediate', priority:'High',   progressPercent:75, totalSubtopics:10, completedSubtopics:8,  studyHours:7.5,  isCompleted:false, isBookmarked:false },
  { id:6,  name:'Spring Boot Basics',     category:'Spring Boot',  difficulty:'Intermediate', priority:'High',   progressPercent:65, totalSubtopics:12, completedSubtopics:8,  studyHours:9.0,  isCompleted:false, isBookmarked:false },
  { id:7,  name:'React Hooks',            category:'React',        difficulty:'Intermediate', priority:'Medium', progressPercent:80, totalSubtopics:8,  completedSubtopics:6,  studyHours:6.0,  isCompleted:false, isBookmarked:false },
  { id:8,  name:'SQL Queries',            category:'SQL',          difficulty:'Beginner',     priority:'Medium', progressPercent:100, totalSubtopics:10, completedSubtopics:10, studyHours:5.0, isCompleted:true,  isBookmarked:false },
  { id:9,  name:'Quantitative Aptitude',  category:'Aptitude',     difficulty:'Intermediate', priority:'High',   progressPercent:55, totalSubtopics:20, completedSubtopics:11, studyHours:8.0,  isCompleted:false, isBookmarked:false },
  { id:10, name:'Logical Reasoning',      category:'Reasoning',    difficulty:'Intermediate', priority:'Medium', progressPercent:70, totalSubtopics:15, completedSubtopics:10, studyHours:6.5,  isCompleted:false, isBookmarked:false },
  { id:11, name:'Python Basics',          category:'Python',       difficulty:'Beginner',     priority:'Low',    progressPercent:100, totalSubtopics:8,  completedSubtopics:8,  studyHours:4.0, isCompleted:true,  isBookmarked:false },
  { id:12, name:'HR Questions',           category:'HR',           difficulty:'Beginner',     priority:'High',   progressPercent:50, totalSubtopics:20, completedSubtopics:10, studyHours:3.5,  isCompleted:false, isBookmarked:false },
  { id:13, name:'System Design Basics',   category:'DSA',          difficulty:'Advanced',     priority:'High',   progressPercent:30, totalSubtopics:10, completedSubtopics:3,  studyHours:4.0,  isCompleted:false, isBookmarked:false },
  { id:14, name:'Communication Skills',   category:'Communication',difficulty:'Beginner',     priority:'Medium', progressPercent:60, totalSubtopics:5,  completedSubtopics:3,  studyHours:2.5,  isCompleted:false, isBookmarked:false },
]

export const DUMMY_ANALYTICS = {
  userId: 1,
  totalStudyHours: 98,
  totalTopics: 14,
  completedTopics: 4,
  completionRate: 28.6,
  totalInterviews: 3,
  successfulInterviews: 0,
  interviewSuccessRate: 0,
  skillsRadar: { DSA:62, Java:82, 'Spring Boot':65, React:80, SQL:95, Aptitude:55 },
  categoryCompletion: { Python:1, SQL:1, Java:1, React:1 },
  weeklyProgress: [
    { day:'Mon', score:70, topics:3, minutes:95  },
    { day:'Tue', score:80, topics:4, minutes:110 },
    { day:'Wed', score:90, topics:5, minutes:130 },
    { day:'Thu', score:40, topics:2, minutes:60  },
    { day:'Fri', score:70, topics:3, minutes:95  },
    { day:'Sat', score:80, topics:4, minutes:110 },
    { day:'Sun', score:90, topics:5, minutes:130 },
  ],
  monthlyProgress: [
    { week:'Week 1', avgScore:55, totalTopics:8  },
    { week:'Week 2', avgScore:63, totalTopics:10 },
    { week:'Week 3', avgScore:72, totalTopics:12 },
    { week:'Week 4', avgScore:81, totalTopics:14 },
  ],
  progressTimeline: [],
  currentStreak: 14,
  longestStreak: 14,
  totalAchievements: 6,
  placementReadinessScore: 72,
}

export const DUMMY_ACHIEVEMENTS = [
  { id:1,  title:'First Login',      description:'Logged in for the first time',         icon:'🎯', category:'Milestone', pointsAwarded:10,   isUnlocked:true,  unlockedAt:'2026-06-09T10:00:00' },
  { id:2,  title:'7-Day Streak',     description:'Studied 7 days in a row',              icon:'🔥', category:'Streak',    pointsAwarded:50,   isUnlocked:true,  unlockedAt:'2026-06-25T10:00:00' },
  { id:3,  title:'Topic Master',     description:'Completed 5 topics',                   icon:'📚', category:'Progress',  pointsAwarded:100,  isUnlocked:true,  unlockedAt:'2026-06-29T10:00:00' },
  { id:4,  title:'Resume Builder',   description:'Uploaded your first resume',           icon:'📄', category:'Resume',    pointsAwarded:30,   isUnlocked:true,  unlockedAt:'2026-06-19T10:00:00' },
  { id:5,  title:'Interview Ready',  description:'Scheduled first mock interview',       icon:'🎤', category:'Interview', pointsAwarded:50,   isUnlocked:true,  unlockedAt:'2026-07-04T10:00:00' },
  { id:6,  title:'14-Day Streak',    description:'Studied 14 days in a row',             icon:'⚡', category:'Streak',    pointsAwarded:150,  isUnlocked:true,  unlockedAt:'2026-07-09T10:00:00' },
  { id:7,  title:'DSA Champion',     description:'Complete all DSA topics',              icon:'🏆', category:'Progress',  pointsAwarded:500,  isUnlocked:false },
  { id:8,  title:'Placement Ready',  description:'Reach 90% readiness score',            icon:'🚀', category:'Milestone', pointsAwarded:1000, isUnlocked:false },
  { id:9,  title:'30-Day Streak',    description:'Study 30 consecutive days',            icon:'💎', category:'Streak',    pointsAwarded:300,  isUnlocked:false },
  { id:10, title:'Note Taker',       description:'Create 10 study notes',                icon:'📝', category:'Progress',  pointsAwarded:75,   isUnlocked:false },
  { id:11, title:'Speed Coder',      description:'Solve 50 DSA problems',                icon:'⚡', category:'Progress',  pointsAwarded:200,  isUnlocked:false },
  { id:12, title:'Interview Pro',    description:'Complete 5 mock interviews',           icon:'🎯', category:'Interview', pointsAwarded:250,  isUnlocked:false },
]

export const DUMMY_INTERVIEWS = [
  {
    id:1, companyName:'Google', interviewType:'Technical', interviewDate:'2026-07-14',
    interviewTime:'10:00', durationMinutes:60, status:'Scheduled', result:'Pending',
    platform:'Google Meet', confidenceLevel:70, roundNumber:1,
    technicalQuestions:'Arrays, Trees, Dynamic Programming, System Design',
  },
  {
    id:2, companyName:'Microsoft', interviewType:'HR', interviewDate:'2026-07-21',
    interviewTime:'14:30', durationMinutes:45, status:'Scheduled', result:'Pending',
    platform:'Teams', confidenceLevel:80, roundNumber:2,
    hrQuestions:'Tell me about yourself, Strengths, Weaknesses, 5-year plan',
  },
  {
    id:3, companyName:'Amazon', interviewType:'Mock', interviewDate:'2026-07-06',
    interviewTime:'11:00', durationMinutes:60, status:'Completed', result:'Pending',
    platform:'Zoom', confidenceLevel:65, roundNumber:1,
    feedback:'Good problem-solving approach. Work on time complexity explanations.',
    technicalQuestions:'LinkedList, Binary Search, OOP Design',
  },
]

export const DUMMY_NOTES = [
  { id:1, title:'DP Patterns',          category:'DSA',         content:'Key DP patterns: 0/1 Knapsack, LCS, LIS, Matrix Chain. Always think: what is the subproblem?', isPinned:true,  isBookmarked:false, color:'#6366f1', tags:'dp,dynamic-programming,important', createdAt:'2026-07-01T10:00:00', updatedAt:'2026-07-05T14:00:00' },
  { id:2, title:'HR Interview Tips',    category:'HR',          content:'STAR method: Situation, Task, Action, Result. Always quantify achievements.', isPinned:false, isBookmarked:true,  color:'#10b981', tags:'hr,interview', createdAt:'2026-07-02T10:00:00', updatedAt:'2026-07-02T10:00:00' },
  { id:3, title:'Spring Boot Annots',   category:'Spring Boot', content:'@RestController, @Service, @Repository, @Autowired, @Entity, @GetMapping, @PostMapping', isPinned:false, isBookmarked:false, color:'#f59e0b', tags:'spring,java,backend', createdAt:'2026-07-03T10:00:00', updatedAt:'2026-07-03T10:00:00' },
  { id:4, title:'Graph Algorithms',     category:'DSA',         content:'BFS for shortest path, DFS for connected components. Remember to track visited nodes.', isPinned:false, isBookmarked:true,  color:'#8b5cf6', tags:'graph,bfs,dfs', createdAt:'2026-07-04T10:00:00', updatedAt:'2026-07-04T10:00:00' },
  { id:5, title:'SQL Cheatsheet',       category:'SQL',         content:'GROUP BY, HAVING, JOINS (INNER, LEFT, RIGHT), subqueries, window functions.', isPinned:true,  isBookmarked:false, color:'#06b6d4', tags:'sql,database', createdAt:'2026-07-05T10:00:00', updatedAt:'2026-07-06T10:00:00' },
  { id:6, title:'System Design Notes',  category:'DSA',         content:'Load balancing, caching, database sharding, CAP theorem, microservices patterns.', isPinned:false, isBookmarked:false, color:'#ef4444', tags:'system-design,architecture', createdAt:'2026-07-06T10:00:00', updatedAt:'2026-07-06T10:00:00' },
]

export const DUMMY_RESUME = {
  id:1, userId:1, fileName:'Arjun_Sharma_Resume_v2.pdf', fileUrl:'/resumes/arjun_v2.pdf',
  versionNumber:2, resumeScore:78,
  hasProjects:true, hasSkills:true, hasCertifications:true, hasAchievements:false,
  hasSummary:true, hasExperience:false, hasEducation:true, hasContact:true,
  missingSections:'Achievements, Work Experience',
  feedback:'Strong technical skills section. Add quantified achievements and internship experience to push score above 85.',
  isActive:true, uploadedAt:'2026-06-15T10:00:00',
}

export const DUMMY_RESUME_HISTORY = [
  DUMMY_RESUME,
  { id:2, userId:1, fileName:'Arjun_Sharma_Resume_v1.pdf', fileUrl:'/resumes/arjun_v1.pdf',
    versionNumber:1, resumeScore:62, hasProjects:true, hasSkills:true, hasCertifications:false,
    hasAchievements:false, hasSummary:false, hasExperience:false, hasEducation:true, hasContact:true,
    isActive:false, uploadedAt:'2026-05-20T10:00:00' },
]

export const DUMMY_LEADERBOARD = [
  { id:1,  name:'Arjun Sharma',    college:'IIT Bombay',    department:'Computer Science', totalPoints:1850, dailyStreak:14, placementReadinessScore:72 },
  { id:2,  name:'Priya Patel',     college:'NIT Trichy',    department:'IT',               totalPoints:2100, dailyStreak:21, placementReadinessScore:81 },
  { id:3,  name:'Rahul Verma',     college:'VIT Vellore',   department:'Computer Science', totalPoints:1720, dailyStreak:9,  placementReadinessScore:68 },
  { id:4,  name:'Sneha Iyer',      college:'BITS Pilani',   department:'CS & Economics',   totalPoints:1980, dailyStreak:18, placementReadinessScore:76 },
  { id:5,  name:'Karan Mehta',     college:'IIT Delhi',     department:'Computer Science', totalPoints:2350, dailyStreak:30, placementReadinessScore:88 },
  { id:6,  name:'Aisha Khan',      college:'IIT Madras',    department:'Information Tech', totalPoints:1650, dailyStreak:7,  placementReadinessScore:63 },
  { id:7,  name:'Vikram Singh',    college:'DTU Delhi',     department:'Software Eng',     totalPoints:1450, dailyStreak:5,  placementReadinessScore:58 },
  { id:8,  name:'Divya Nair',      college:'Amrita Univ',   department:'Computer Science', totalPoints:1580, dailyStreak:11, placementReadinessScore:61 },
  { id:9,  name:'Rohan Gupta',     college:'Manipal Univ',  department:'Computer Science', totalPoints:1310, dailyStreak:3,  placementReadinessScore:52 },
  { id:10, name:'Tanvi Sharma',    college:'IIIT Hyderabad',department:'Computer Science', totalPoints:2540, dailyStreak:25, placementReadinessScore:91 },
].sort((a,b) => b.totalPoints - a.totalPoints)
