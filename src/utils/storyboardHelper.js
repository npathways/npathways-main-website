// Storyboard panel coordinates and slice data
// Based on the user-uploaded 10-panel illustrated storyboard

export const STORYBOARD_IMAGE_PATHS = [
  '/storyboard.jpg',
  '/src/assets/storyboard.jpg',
  '/@fs/C:/Users/rajiv/.gemini/antigravity/brain/d667dd78-c829-45bd-bfeb-3e35ea27b90e/.user_uploaded/media_1794418339033_3771e74d.jpg'
];

export const STORY_PANELS = [
  {
    id: 1,
    number: "01",
    tag: "The Crossroads",
    title: "1. A Normal Day...",
    subtitle: "Doubt, pressure, and too many paths.",
    dialogue: "Which stream? What career? Study abroad? Am I making the right choice?",
    description: "Every student knows this moment. You are sitting with your books, working hard, but the questions in your head are louder than the syllabus. Friends are talking about entrance exams, parents want security, and every option feels like a gamble.",
    // Row 1, Col 1
    crop: { x: 0.6, y: 1.5, w: 32.4, h: 31.0 },
    theme: "doubt"
  },
  {
    id: 2,
    number: "02",
    tag: "The Dilemma",
    title: "2. The Questions Grow...",
    subtitle: "When the default path stops making sense.",
    dialogue: "Should I do a Master's? Change my career? Study abroad?",
    description: "As college finishes or early career routines set in, the questions evolve. Is this really the work I want to do for the next thirty years? Do I upskill, prepare for GRE/GMAT, pivot into tech or management, or head overseas? The noise gets louder, but real clarity is nowhere to be found.",
    // Row 1, Col 2
    crop: { x: 33.2, y: 1.5, w: 33.0, h: 31.0 },
    theme: "reflection"
  },
  {
    id: 3,
    number: "03",
    tag: "The Discovery",
    title: "3. A New Direction...",
    subtitle: "Finding someone who actually listens.",
    dialogue: "A mentor who listens? Let's try this!",
    description: "You open your laptop, tired of generic agent sales pitches and commission-driven university lists. Then you discover NPathways Global — an educational mentorship ecosystem built not to sell you a seat, but to help you find your actual purpose.",
    // Row 1, Col 3
    crop: { x: 66.4, y: 1.5, w: 33.0, h: 31.0 },
    theme: "spark"
  },
  {
    id: 4,
    number: "04",
    tag: "The Connection",
    title: "4. The Conversation",
    subtitle: "An unhurried dialogue about who you are becoming.",
    dialogue: "Let's understand you, your strengths and what you want to build for your future.",
    description: "No judgment, no high-pressure sales pitch, and no one-size-fits-all forms. Just an empathetic, structured conversation with a dedicated mentor who digs deep into your unique personality, academic strengths, and long-term vision.",
    // Row 2, Col 1
    crop: { x: 0.6, y: 34.5, w: 33.0, h: 31.2 },
    theme: "dialogue"
  },
  {
    id: 5,
    number: "05",
    tag: "The Philosophy",
    title: "5. Our Approach",
    subtitle: "Ancient wisdom guiding modern educational science.",
    dialogue: "Ikigai (Purpose) · Kiku (True Listening) · Kaizen (Continuous Growth)",
    description: "We don't optimize just for 'what pays'. We harmonize what you love, what you are good at, what the world needs, and what sustains you (Ikigai). We listen deeply to what you haven't figured out how to say yet (Kiku). And we mentor you in continuous, iterative steps (Kaizen).",
    // Row 2, Col 2
    crop: { x: 33.8, y: 34.5, w: 33.0, h: 31.2 },
    theme: "philosophy",
    pillars: [
      { name: "Ikigai", label: "Discover your purpose" },
      { name: "Kiku", label: "We listen, truly." },
      { name: "Kaizen", label: "Grow step by step." }
    ]
  },
  {
    id: 6,
    number: "06",
    tag: "The Architecture",
    title: "6. Building the Pathway Together",
    subtitle: "A step-by-step staircase that removes all anxiety.",
    dialogue: "Plan → Explore options → Prepare → Apply → Finance → Admit & Go!",
    description: "We turn an intimidating mountain into a clear flight of steps. From exploring curriculum options to diagnostic exam prep, crafting story-driven personal statements, securing scholarships and loans, to final admission clearance.",
    // Row 2, Col 3
    crop: { x: 67.0, y: 34.5, w: 32.5, h: 31.2 },
    theme: "pathway",
    steps: [
      "1. Plan",
      "2. Explore options",
      "3. Prepare (exams, skills)",
      "4. Apply (universities)",
      "5. Finance (scholarships, loans)",
      "6. Admit & Go!"
    ]
  },
  {
    id: 7,
    number: "07",
    tag: "The Breakthrough",
    title: "7. A Big Milestone!",
    subtitle: "The moment the acceptance letter arrives.",
    dialogue: "Admitted! ✓",
    description: "The hard work, the essay revisions, and the strategic preparation culminate in one unforgettable moment: holding the official offer letter in your hands, celebrated by proud parents who were supported every step of the way.",
    // Row 3, Col 1
    crop: { x: 0.6, y: 67.5, w: 25.8, h: 31.2 },
    theme: "celebration"
  },
  {
    id: 8,
    number: "08",
    tag: "The Horizon",
    title: "8. A New Beginning...",
    subtitle: "Stepping onto campus with heads held high.",
    dialogue: "From ambition to reality.",
    description: "With pre-launch orientations, student community connections, banking, and travel logistics in place, walking toward your new university feels natural, exciting, and grounded.",
    // Row 3, Col 2
    crop: { x: 26.6, y: 67.5, w: 24.8, h: 31.2 },
    theme: "journey"
  },
  {
    id: 9,
    number: "09",
    tag: "The Partnership",
    title: "9. Beyond Admission",
    subtitle: "Where other agencies stop, our true mentorship begins.",
    dialogue: "☑ Settle in  ☑ Ongoing mentorship  ☑ Career guidance  ☑ Keep growing",
    description: "A pathway isn't done on the day you get in — it's done when you are actively thriving in it. We stay in your corner through accommodation hurdles, academic adjustment, internship hunting, and early career positioning.",
    // Row 3, Col 3
    crop: { x: 51.6, y: 67.5, w: 24.8, h: 31.2 },
    theme: "growth"
  },
  {
    id: 10,
    number: "10",
    tag: "Your Turn",
    title: "10. Your Turn",
    subtitle: "Begin your own story today.",
    dialogue: "NPathways Global — Beyond Boundaries. Into Purpose.",
    description: "Your story is waiting to be written. Whether you're in school choosing streams, in college eyeing global masters, or simply seeking clarity, take the first step with mentors who walk the road with you.",
    // Row 3, Col 4
    crop: { x: 76.6, y: 67.5, w: 22.8, h: 31.2 },
    theme: "action"
  }
];

