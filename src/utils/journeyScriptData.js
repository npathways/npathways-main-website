/**
 * NPathways Global — "The Journey of Becoming"
 * Full script data for all 10 sections as specified in the creative brief.
 */

export const JOURNEY_SCRIPT_SECTIONS = [
  {
    id: 1,
    number: "01",
    tag: "Hero / Landing screen",
    title: "The Beginning",
    voiceover: [
      "Every journey begins somewhere.",
      "Sometimes, it's with a school student wondering what to do next.",
      "Sometimes, it's with a working professional dreaming of something more.",
      "Different people. Different stories.",
      "But one question connects them all..."
    ],
    onScreenText: "What do I want to become?",
    ctaText: "Let's find out →",
    characterFocus: "both",
    theme: "spark"
  },
  {
    id: 2,
    number: "02",
    tag: "The challenges / Understanding the visitor",
    title: "The Questions",
    voiceover: [
      "For a student, the questions might sound like this...",
      "Which stream should I choose? Which course is right for me? Where should I study? And what if I make the wrong choice?",
      "For a working professional, the questions may be different...",
      "Should I pursue a master's degree? Can I build a career abroad? Is it time for a change? And where do I even begin?"
    ],
    studentQuestions: [
      "Which stream should I choose?",
      "Which course is right for me?",
      "Where should I study?",
      "And what if I make the wrong choice?"
    ],
    proQuestions: [
      "Should I pursue a master's degree?",
      "Can I build a career abroad?",
      "Is it time for a change?",
      "And where do I even begin?"
    ],
    onScreenText: "Too many choices. Too many questions. One future to figure out.",
    characterFocus: "both",
    theme: "doubt"
  },
  {
    id: 3,
    number: "03",
    tag: "Introducing NPathways Global",
    title: "Someone Who Listens",
    voiceover: [
      "Sometimes, you don't need someone to tell you what to do.",
      "You need someone who listens.",
      "Someone who understands your interests, your strengths, your challenges and the future you imagine.",
      "That's where NPathways begins.",
      "Not with a ready-made answer.",
      "But with a conversation."
    ],
    onScreenText: "NPathways Global — Your journey, understood.",
    characterFocus: "mentor",
    theme: "connection"
  },
  {
    id: 4,
    number: "04",
    tag: "Ikigai, Kiku and Kaizen",
    title: "Our Philosophy",
    voiceover: [
      "We believe that every meaningful journey begins with understanding.",
      "Through Ikigai, we explore what gives your journey purpose.",
      "Through Kiku, we listen deeply before suggesting a direction.",
      "And through Kaizen, we believe in growing, learning and improving — one step at a time.",
      "Because your future shouldn't be decided by guesswork.",
      "It should be shaped with purpose."
    ],
    onScreenText: "Purpose. Listening. Continuous growth.",
    pillars: [
      {
        name: "Ikigai (生き甲斐)",
        headline: "Discover Purpose",
        body: "A Japanese framework finding harmony between what you love, what you excel at, what the world needs, and what sustains you."
      },
      {
        name: "Kiku (聞く)",
        headline: "Listen Deeply",
        body: "The art of truly hearing what is said and unsaid before proposing options. No sales pitches, no rigid quotas."
      },
      {
        name: "Kaizen (改善)",
        headline: "Continuous Growth",
        body: "Breaking down an intimidating multi-year transition into weekly, achievable habits and compounding milestones."
      }
    ],
    characterFocus: "philosophy",
    theme: "philosophy"
  },
  {
    id: 5,
    number: "05",
    tag: "Our services / Pathway solutions",
    title: "Building Your Pathway",
    voiceover: [
      "Once we understand where you want to go, we help you figure out how to get there.",
      "From academic planning and career discovery...",
      "To choosing the right courses, universities and opportunities.",
      "From competitive exam preparation and skill development...",
      "To study-abroad guidance, applications and visa assistance.",
      "We help turn a big, uncertain dream into smaller, achievable steps."
    ],
    pathwaySteps: [
      { step: "1", title: "Discover your direction", desc: "Diagnostic profile & Ikigai mapping" },
      { step: "2", title: "Explore the possibilities", desc: "Uncovering global courses, programs & university fit" },
      { step: "3", title: "Build the right skills", desc: "Test preparation (SAT/GRE/IELTS) & capstone projects" },
      { step: "4", title: "Prepare your applications", desc: "Crafting story-driven SOPs, essays & recommendation strategy" },
      { step: "5", title: "Plan your finances", desc: "Scholarships, grants & student-friendly secured loans" },
      { step: "6", title: "Take your next step", desc: "Visa interview mock sessions & pre-departure briefing" }
    ],
    onScreenText: "One pathway. Built around your goals.",
    characterFocus: "pathway",
    theme: "pathway"
  },
  {
    id: 6,
    number: "06",
    tag: "The NPathways 10-step roadmap",
    title: "The Journey, Step by Step",
    voiceover: [
      "Every journey needs a plan.",
      "We begin by understanding you through our Clarity Compass.",
      "Then we map your goals, identify the right opportunities and understand the skills you need to build.",
      "We help you prepare your applications, explore financial options and get ready for exams and interviews.",
      "Before you take off, we help you understand what lies ahead.",
      "And when you reach your destination, the journey doesn't end there."
    ],
    roadmapCheckpoints: [
      { id: 1, title: "Clarity Compass", desc: "Deep self-assessment across strengths, interests, and emotional drivers." },
      { id: 2, title: "Goal Mapping", desc: "Defining clear 3, 5, and 10-year academic and career milestones." },
      { id: 3, title: "Best-Fit Matching", desc: "Shortlisting institutions based on curriculum culture, geography, and ROI." },
      { id: 4, title: "Skill Gap Analysis", desc: "Pinpointing exact portfolio or academic deficits before admissions." },
      { id: 5, title: "Story-Driven Applications", desc: "Framing your personal essays into compelling, genuine human narratives." },
      { id: 6, title: "Financial Planning", desc: "Structuring tuition, living expenses, scholarships, and debt-to-income caps." },
      { id: 7, title: "Exam & Interview Prep", desc: "Diagnostic prep for standardized tests and university panel interviews." },
      { id: 8, title: "Pre-Departure Orientation", desc: "Forex, visa stampings, packing lists, and local destination briefings." },
      { id: 9, title: "Settling In", desc: "Lease review, on-campus registration, and local community welcoming." },
      { id: 10, title: "Ongoing Mentorship", desc: "Internship search support, cultural check-ins, and career trajectory review." }
    ],
    onScreenText: "A structured 10-milestone blueprint that eliminates uncertainty.",
    characterFocus: "roadmap",
    theme: "roadmap"
  },
  {
    id: 7,
    number: "07",
    tag: "Parent and family support",
    title: "The People Behind the Dream",
    voiceover: [
      "Behind every big dream, there's often a family that dreams along.",
      "We understand that choosing a course, a university or a country is not just a student's decision.",
      "It's a family decision.",
      "That's why we believe parents deserve clarity, confidence and support too.",
      "From understanding costs and destinations to preparing for the transition, we help families move forward with greater peace of mind."
    ],
    onScreenText: "Because every dream has a family behind it.",
    characterFocus: "family",
    theme: "family"
  },
  {
    id: 8,
    number: "08",
    tag: "Success / Outcomes / Study abroad",
    title: "The Moment It Becomes Real",
    voiceover: [
      "And then, one day...",
      "The questions become decisions.",
      "The plans become applications.",
      "The applications become opportunities.",
      "And the dream that once felt far away...",
      "Starts becoming real.",
      "A new university. A new country. A new career. A new chapter."
    ],
    onScreenText: "Your next chapter begins here.",
    characterFocus: "outcomes",
    theme: "outcomes"
  },
  {
    id: 9,
    number: "09",
    tag: "Ongoing support / Why NPathways",
    title: "Beyond the Destination",
    voiceover: [
      "But reaching your destination is not the end of the story.",
      "There's settling in.",
      "There's adapting to a new environment.",
      "There's learning, growing and finding your place.",
      "And through every new chapter, having the right guidance can make a difference.",
      "Because at NPathways, we don't just think about where you want to go.",
      "We care about what you become along the way."
    ],
    onScreenText: "Guidance beyond admission. Support beyond borders.",
    characterFocus: "beyond",
    theme: "beyond"
  },
  {
    id: 10,
    number: "10",
    tag: "Final CTA / Contact",
    title: "Your Story Starts Here",
    voiceover: [
      "Your story doesn't have to look like anyone else's.",
      "You don't need to have everything figured out today.",
      "You just need to take the first step.",
      "Let's understand your dreams, explore your possibilities and build a pathway that belongs to you.",
      "NPathways Global.",
      "Beyond Boundaries. Into Purpose."
    ],
    onScreenText: "Your future starts with a conversation.",
    ctaPrimary: "Start Your Journey",
    ctaSecondary: "Talk to Our Team",
    footerBrandLine: "NPathways Global — Beyond Boundaries. Into Purpose.",
    characterFocus: "both",
    theme: "action"
  }
];

