import React, { useState } from 'react';
import MainSiteHeader from '../components/common/MainSiteHeader';
import MainSiteFooter from '../components/common/MainSiteFooter';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import {
  DoodleCompassRose,
  DoodleIdeaBulb,
  DoodleGradCap,
  DoodleStar,
  DoodlePaperPlane
} from '../components/illustrations/DoodlePack';
import { sfx } from '../utils/soundEffects';
import toast, { Toaster } from 'react-hot-toast';
import './WhoWeArePage.css';

const WhoWeArePage = () => {
  return (
    <div className="who-we-are-page">
      <PencilFilter />
      <Toaster position="top-right" />
      <MainSiteHeader />

      <main className="who-main-content">
        {/* Hero Section */}
        <section className="who-hero-section">
          <div className="who-kicker-badge">
            <DoodleCompassRose size={18} />
            <span>NPATHWAYS GLOBAL · WHO WE ARE</span>
          </div>
          <h1 className="who-main-headline">
            Beyond Borders. Into Purpose.
          </h1>
          <p className="who-hero-subtext">
            Education isn't about passing exams or collecting credentials. It's about discovering who you are becoming, aligning your authentic strengths, and stepping into the global arena with clarity and unwavering confidence.
          </p>
        </section>

        {/* ====================================================
            SECTION 1: OUR PHILOSOPHY
            "Built on Three Ideas Older Than Us"
            ==================================================== */}
        <section className="who-philosophy-section">
          <div className="philosophy-header-zone">
            <span className="sub-badge">THE ARCHITECTURE OF GUIDANCE</span>
            <h2 className="philosophy-title">Our Philosophy</h2>
            <p className="philosophy-tagline">Built on Three Ideas Older Than Us</p>
            <p className="philosophy-desc">
              The ancient principles that govern how we listen, how we map, and how we mentor every single student.
            </p>
          </div>

          <div className="philosophy-cards-container">
            {/* 01: IKIGAI */}
            <div className="philo-card">
              <div className="philo-card-num">01</div>
              <div className="philo-card-header">
                <div className="philo-japanese-word">生き甲斐</div>
                <h3 className="philo-name">Ikigai</h3>
                <div className="philo-translation">your reason for being</div>
              </div>
              <p className="philo-concept">
                The point where what you love, what you're good at, what the world needs, and what sustains you overlap.
              </p>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  Most career advice optimizes for one corner of that overlap, usually <em>"what pays."</em> We map all four, every time, for every student. It's the actual method behind Clarity Compass™: not "what should you do," but "where do these four things meet for you specifically." A pathway that only satisfies one corner isn't a pathway.
                </p>
              </div>
            </div>

            {/* 02: KIKU */}
            <div className="philo-card">
              <div className="philo-card-num">02</div>
              <div className="philo-card-header">
                <div className="philo-japanese-word">聴く</div>
                <h3 className="philo-name">Kiku</h3>
                <div className="philo-translation">to truly listen</div>
              </div>
              <p className="philo-concept">
                Not just hearing what's said, but listening for what a student hasn't figured out how to say yet.
              </p>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  Most consultations start with a form. Ours start with a conversation, because the real answer rarely arrives in the first sentence. Kiku is the principle behind Step 1, the Clarity Compass™ assessment; we don't map a pathway until we've actually heard the whole thing, including the parts said quietly, or not said at all.
                </p>
              </div>
            </div>

            {/* 03: KAIZEN */}
            <div className="philo-card">
              <div className="philo-card-num">03</div>
              <div className="philo-card-header">
                <div className="philo-japanese-word">改善</div>
                <h3 className="philo-name">Kaizen</h3>
                <div className="philo-translation">continuous improvement</div>
              </div>
              <p className="philo-concept">
                Progress made in small, honest steps, not one big leap, and never standing still.
              </p>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  This is why the journey is ten steps and not one decision. A roadmap isn't a document you hand over and walk away from; it's something we keep recalibrating as the student, the syllabus, the exam landscape, or the goal itself shifts. Step 10 exists because of this principle: mentorship ends when the plan stops needing adjustment, which is never.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================
            SECTION 2: FOUNDER & CEO LETTER
            "Building Pathways to Excellence"
            ==================================================== */}
        <section className="who-founder-letter-section">
          <div className="founder-letter-frame">
            {/* Header / Subtitle */}
            <div className="letter-header">
              <div className="founder-tag">FOUNDER &amp; CEO · LETTER OF INTENT</div>
              <h2 className="letter-headline">Building Pathways to Excellence</h2>
              <div className="letter-salutation">
                To Everyone Who Has Ever Felt Lost Between Potential and Direction,
              </div>
            </div>

            {/* Letter Body */}
            <div className="letter-body-prose">
              <p className="lead-para">
                There comes a point in life where marks, degrees, and expectations stop answering the deeper question, <em>"Who am I becoming?"</em>
              </p>
              <p>
                For years, education systems have taught people how to pass examinations, but very few have taught them how to understand themselves, build resilience, communicate with confidence, or navigate a rapidly changing world with clarity and purpose.
              </p>
              <p className="highlight-callout">
                That realization became the foundation of NPathways Global.
              </p>
              <p>
                This journey did not begin with the ambition to build another study abroad company. It began with a simple but powerful belief that every individual deserves access to quality guidance, meaningful opportunities, and the confidence to pursue a life larger than their circumstances.
              </p>
              <p>
                NPathways Global was built for students standing at crossroads. For parents searching for clarity. For young people with ambition but no roadmap. For dreamers who needed structure. And for capable individuals who simply needed someone to help them see what they were truly capable of becoming.
              </p>
              <p>
                The mission has always been larger than admissions or visas. It is about building global citizens. It is about helping individuals discover their strengths, develop real-world skills, strengthen emotional resilience, and prepare themselves not just for universities, but for life itself.
              </p>
              <p>
                At NPathways, every pathway begins with self-discovery. Before countries, courses, or careers, there must first be clarity. Clarity about strengths. Clarity about goals. Clarity about identity. Because sustainable success is never built on pressure alone; it is built on alignment.
              </p>
              <p>
                This is why the vision continues to evolve beyond traditional counseling. From psychometric assessments and career mapping systems to communication training, emotional intelligence development, and AI-powered guidance tools, the goal is to create an ecosystem where education becomes transformational, not transactional.
              </p>
              <p>
                The world is changing rapidly. Careers are evolving. Technology is reshaping industries. And young people today require more than information; they require direction, adaptability, confidence, and purpose.
              </p>
              <p>
                That is the future NPathways Global hopes to contribute toward. Not by creating dependency, but by creating capable individuals who can stand on their own, think critically, adapt globally, and lead meaningfully.
              </p>
              <p className="closing-gratitude">
                To every student, parent, educator, and supporter who believes in growth, possibility, and human potential, thank you for becoming part of this journey.
              </p>
              <p>The road ahead is long, but the mission remains clear.</p>
            </div>

            {/* Signature Block */}
            <div className="letter-signature-block">
              <div className="motto-lines">
                <span className="motto-1">Beyond borders.</span>
                <span className="motto-2">Into purpose.</span>
              </div>
              <div className="signature-area">
                <div className="handwritten-sign">Deepak Rajaa</div>
                <div className="signer-role">Founder &amp; CEO, NPathways Global</div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================
            SECTION 3: GOVERNANCE & LEGAL ENTITY
            ==================================================== */}
        <section className="who-entity-section">
          <div className="entity-box">
            <h4>Corporate Governance &amp; Entity</h4>
            <p>
              <strong>nPathways Global</strong> is a registered brand of <strong>Skillinum Falcon LLP</strong>, Coimbatore, Tamil Nadu. Operating with 17 years of institutional learning and development heritage, we maintain full regulatory compliance, transparent fee milestones, and dedicated student advocacy.
            </p>
            <div className="entity-details">
              <span><strong>Headquarters:</strong> 13C, Railway Feeder Road, Periyanaickenpalayam, Coimbatore North, Tamil Nadu 641020</span>
              <span><strong>Contact Desk:</strong> talktous@npathways.world · +91 70106 68119</span>
            </div>
          </div>
        </section>
      </main>

      {/* Global Common Footer */}
      <MainSiteFooter />
    </div>
  );
};

export default WhoWeArePage;