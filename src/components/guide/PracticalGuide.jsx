import React, { useState } from 'react';
import { sfx } from '../../utils/soundEffects';
import './PracticalGuide.css';

const PracticalGuide = ({ onStartJourney }) => {
  const [activeTab, setActiveTab] = useState('school'); // 'school' | 'college' | 'manifesto'
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleAccordion = (id) => {
    sfx.playClick();
    setExpandedSection(expandedSection === id ? null : id);
  };

  const handleTabChange = (tab) => {
    sfx.playClick();
    setActiveTab(tab);
    setExpandedSection(null);
  };

  return (
    <div className="practical-guide-container">
      {/* GUIDE HEADER */}
      <div className="guide-hero-banner">
        <div className="guide-pill-badge">
          <span>📚 The Practical Framework</span>
        </div>
        <h2 className="guide-main-title">
          How to Not Screw Up Your <br />
          <span className="gold-gradient-text">Educational & Global Career Pathway</span>
        </h2>
        <p className="guide-subtitle">
          Inspired by candid, battle-tested playbooks: practical guidelines, red flags to avoid, and the principles that keep students and families grounded.
        </p>

        {/* TAB SWITCHER (Like WhoIsGuilty's Designer / Developer / Manifesto) */}
        <div className="guide-tab-nav" role="tablist">
          <button
            className={`guide-tab-btn ${activeTab === 'school' ? 'active' : ''}`}
            onClick={() => handleTabChange('school')}
          >
            🎓 Guide for School Students & Parents
          </button>
          <button
            className={`guide-tab-btn ${activeTab === 'college' ? 'active' : ''}`}
            onClick={() => handleTabChange('college')}
          >
            💼 Guide for College & Career Pivoters
          </button>
          <button
            className={`guide-tab-btn ${activeTab === 'manifesto' ? 'active' : ''}`}
            onClick={() => handleTabChange('manifesto')}
          >
            📜 The NPathways Manifesto
          </button>
        </div>
      </div>

      {/* TAB CONTENT 1: HIGH SCHOOL STUDENTS & PARENTS */}
      {activeTab === 'school' && (
        <div className="guide-tab-content fade-in">
          <div className="guide-section-intro">
            <h3>Milestone Strategies for Grades 9 through 12</h3>
            <p>Stream choice and early profile building are where 70% of downstream academic friction starts. Here is what truly matters.</p>
          </div>

          <div className="guide-cards-grid">
            <div className="guide-card">
              <div className="card-badge red">Mistake #1</div>
              <h4>Choosing Streams Based on Peer Pressure</h4>
              <p>Forcing Science/PCM solely for "safe options" leads to college disengagement. Use diagnostic Ikigai mapping to test genuine cognitive curiosity.</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Map your child's natural analytical, verbal, and spatial strengths before Grade 11 course lock-in.
              </div>
            </div>

            <div className="guide-card">
              <div className="card-badge green">Strategy</div>
              <h4>Curricular Positioning (CBSE vs IB vs Cambridge)</h4>
              <p>IB and Cambridge favor inquiry, deep research essays, and global university admissions. CBSE excels in national STEM entrance rigor (JEE/NEET).</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Align your board with your intended university destination early.
              </div>
            </div>

            <div className="guide-card">
              <div className="card-badge yellow">Red Flag</div>
              <h4>Fake "Resume Padding" Activities</h4>
              <p>Admissions committees easily spot superficial certificates from week-long paid programs. Depth and longitudinal commitment always beat breadth.</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Build 1 or 2 authentic capstone projects that demonstrate genuine problem-solving.
              </div>
            </div>

            <div className="guide-card">
              <div className="card-badge blue">Timeline</div>
              <h4>Grade 9–12 Strategic Roadmap</h4>
              <ul className="guide-bullet-list">
                <li><strong>Grade 9–10:</strong> Foundation skills, reading habits, diagnostic aptitude.</li>
                <li><strong>Grade 11:</strong> Academic rigor, summer research or internship, SAT/ACT diagnostic.</li>
                <li><strong>Grade 12:</strong> Final essays, letters of recommendation, early action deadlines.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: COLLEGE GRADS & CAREER PIVOTERS */}
      {activeTab === 'college' && (
        <div className="guide-tab-content fade-in">
          <div className="guide-section-intro">
            <h3>Navigating Masters, Career Pivots & Global Mobility</h3>
            <p>Moving abroad without calculating debt-to-income ratio or visa policy changes is a massive gamble. Here is how to plan smartly.</p>
          </div>

          <div className="guide-cards-grid">
            <div className="guide-card">
              <div className="card-badge red">Mistake #1</div>
              <h4>Treating a Master's as an Escape Hatch</h4>
              <p>Heading overseas without a clear target job market or 2–3 years of strategic context usually results in high debt and underemployment.</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Clarify whether you need technical specialization (MS), managerial leadership (MBA), or practical bootcamps.
              </div>
            </div>

            <div className="guide-card">
              <div className="card-badge green">Strategy</div>
              <h4>Destination Selection Matrix (2025–2026)</h4>
              <p>Different countries have distinct post-study work visa (PSW) realities:</p>
              <ul className="guide-bullet-list">
                <li><strong>United States:</strong> 3-Year STEM OPT, world-leading compensation, lottery-based H-1B.</li>
                <li><strong>Germany:</strong> Near-zero tuition at public universities, 18-month job seeker visa, high demand in engineering.</li>
                <li><strong>United Kingdom:</strong> 2-year Graduate Route, 1-year Master's programs, fast time-to-degree.</li>
                <li><strong>Canada & Australia:</strong> Points-based PR pathways, shifting immigration caps requiring targeted regional/in-demand skill selection.</li>
              </ul>
            </div>

            <div className="guide-card">
              <div className="card-badge yellow">Financial Rule</div>
              <h4>The 1/3rd Rule on Student Loans</h4>
              <p>Your expected first-year post-graduation salary must comfortably exceed the total loan repayment commitment. Avoid predatory NBFC interest rates.</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Prioritize graduate assistantships (RA/TA), merit scholarships, and secured bank loans.
              </div>
            </div>

            <div className="guide-card">
              <div className="card-badge blue">Handoff</div>
              <h4>Statement of Purpose (SOP) vs Cover Letter</h4>
              <p>An SOP is not an autobiography. It is a persuasive hypothesis: *Why this lab, why this faculty member, and why your background fits their research.*</p>
              <div className="card-takeaway">
                <strong>Fix:</strong> Reference specific department publications and course electives.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: THE NPATHWAYS MANIFESTO */}
      {activeTab === 'manifesto' && (
        <div className="guide-tab-content fade-in">
          <div className="guide-section-intro">
            <h3>The NPathways Educational Manifesto</h3>
            <p>Our binding principles of digital and educational mentorship — honoring the student first, always.</p>
          </div>

          <div className="manifesto-principles-list">
            <div className="manifesto-item">
              <div className="manifesto-num">01</div>
              <div className="manifesto-body">
                <h4>Ikigai Over Hype</h4>
                <p>We do not steer students into trending programs just because they are popular on forums. A durable career sits at the intersection of passion, capability, real market demand, and financial sustainability.</p>
              </div>
            </div>

            <div className="manifesto-item">
              <div className="manifesto-num">02</div>
              <div className="manifesto-body">
                <h4>Kiku (聞く) — Listening Before Pitching</h4>
                <p>Most education consultancies start selling in the first five minutes. We listen. We uncover the student’s silent worries, parental financial boundaries, and underlying aspirations before recommending a single program.</p>
              </div>
            </div>

            <div className="manifesto-item">
              <div className="manifesto-num">03</div>
              <div className="manifesto-body">
                <h4>Kaizen (改善) — Incremental Excellence</h4>
                <p>Getting into a global top-50 university is not a magic trick. It is the compound result of small weekly habits: reading journals, iteratively improving drafts, practicing mock interviews, and methodical exam prep.</p>
              </div>
            </div>

            <div className="manifesto-item">
              <div className="manifesto-num">04</div>
              <div className="manifesto-body">
                <h4>Beyond Admission — We Don’t Vanish at the Airport</h4>
                <p>The true test of mentorship begins when the flight lands. We assist through course enrollment, room leases, part-time work strategies, cultural transition, and early career placement.</p>
              </div>
            </div>

            <div className="manifesto-item">
              <div className="manifesto-num">05</div>
              <div className="manifesto-body">
                <h4>Radical Transparency & Zero Commission Bias</h4>
                <p>We are independent mentors, not bulk ticket agents. If a student is better suited staying local or taking a gap year to build skills, we say so directly.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALL TO ACTION FOOTER */}
      <div className="guide-cta-strip">
        <div className="cta-left">
          <h3>Need Personalized Guidance?</h3>
          <p>Book an unhurried 1-on-1 discovery conversation with senior mentor Deepak Rajaa.</p>
        </div>
        <button className="btn-guide-start" onClick={onStartJourney}>
          Start Your Discovery Conversation →
        </button>
      </div>
    </div>
  );
};

export default PracticalGuide;

