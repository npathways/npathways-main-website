import React, { useEffect, useRef } from 'react';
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
import { Toaster } from 'react-hot-toast';
import './WhoWeArePage.css';

const WhoWeArePage = () => {
  const pageRef = useRef(null);

  // Zero-rerender cursor parallax (--mx, --my) + scroll-reveal observer matching Story experience
  useEffect(() => {
    let animId;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (pageRef.current) {
        pageRef.current.style.setProperty('--mx', currentX.toFixed(3));
        pageRef.current.style.setProperty('--my', currentY.toFixed(3));
      }
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(loop);

    const revealEls = pageRef.current?.querySelectorAll('.who-reveal') || [];
    let observer;
    if ('IntersectionObserver' in window && revealEls.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="who-we-are-page" ref={pageRef}>
      <PencilFilter />
      <Toaster position="top-right" />
      <MainSiteHeader />

      <main className="who-main-content">
        {/* Hero Section with Interactive Scattered Story Doodles */}
        <section className="who-hero-section">
          <div className="who-hero-scatter" aria-hidden="true">
            <div
              className="who-scatter-item ws-plane"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 18px), calc(var(--my, 0) * 14px), 0) rotate(calc(var(--mx, 0) * 8deg - 6deg))' }}
            >
              <DoodlePaperPlane size={76} />
            </div>
            <div
              className="who-scatter-item ws-bulb"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -16px), calc(var(--my, 0) * 12px), 0) rotate(calc(var(--my, 0) * 10deg + 8deg))' }}
            >
              <DoodleIdeaBulb size={58} />
            </div>
            <div
              className="who-scatter-item ws-cap"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * -14px), 0) rotate(calc(var(--mx, 0) * -10deg - 8deg))' }}
            >
              <DoodleGradCap size={64} />
            </div>
            <div
              className="who-scatter-item ws-star-l"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -12px), calc(var(--my, 0) * -10px), 0) rotate(calc(var(--mx, 0) * 24deg))' }}
            >
              <DoodleStar size={22} />
            </div>
            <div
              className="who-scatter-item ws-star-r"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * 16px), 0) rotate(calc(var(--my, 0) * -22deg))' }}
            >
              <DoodleStar size={20} />
            </div>
          </div>

          <div className="who-kicker-badge">
            <DoodleCompassRose size={18} />
            <span>nPathways Global · A Brand of Skillinum Falcon LLP</span>
          </div>
          <h1 className="who-main-headline">
            Beyond Borders. Into Purpose.
          </h1>
          <p className="who-hero-subtext">
            Education isn't about passing exams or collecting credentials. It's about discovering who you are becoming, aligning your authentic strengths, and stepping into the global arena with clarity and unwavering confidence.
          </p>
        </section>

        {/* Story Connector Trail */}
        <div className="who-connector-trail" aria-hidden="true">
          <svg viewBox="0 0 80 80" width="44" height="56" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5">
            <path d="M 40 4 C 58 26 22 50 40 72" />
            <polygon points="36,66 40,75 44,66" fill="#18181b" stroke="none" />
          </svg>
        </div>

        {/* ====================================================
            SECTION 1: OUR PHILOSOPHY
            "Built on Three Ideas Older Than Us"
            ==================================================== */}
        <section className="who-philosophy-section who-reveal">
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
            <div className="philo-card" onClick={() => sfx.playSparkle()}>
              <div className="philo-card-left">
                <div className="philo-card-meta">
                  <span className="philo-card-doodle" aria-hidden="true">
                    <DoodleCompassRose size={26} />
                  </span>
                  <span className="philo-card-num">01</span>
                </div>
                <div className="philo-card-header">
                  <div className="philo-japanese-word">生き甲斐</div>
                  <h3 className="philo-name">Ikigai</h3>
                  <div className="philo-translation">your reason for being</div>
                </div>
                <p className="philo-concept">
                  The point where what you love, what you're good at, what the world needs, and what sustains you overlap.
                </p>
              </div>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  Most career advice optimizes for one corner of that overlap, usually <em>"what pays."</em> We map all four, every time, for every student. It's the actual method behind Clarity Compass™: not "what should you do," but "where do these four things meet for you specifically." A pathway that only satisfies one corner isn't a pathway.
                </p>
              </div>
            </div>

            {/* 02: KIKU */}
            <div className="philo-card" onClick={() => sfx.playSparkle()}>
              <div className="philo-card-left">
                <div className="philo-card-meta">
                  <span className="philo-card-doodle" aria-hidden="true">
                    <DoodleIdeaBulb size={24} />
                  </span>
                  <span className="philo-card-num">02</span>
                </div>
                <div className="philo-card-header">
                  <div className="philo-japanese-word">聴く</div>
                  <h3 className="philo-name">Kiku</h3>
                  <div className="philo-translation">to truly listen</div>
                </div>
                <p className="philo-concept">
                  Not just hearing what's said, but listening for what a student hasn't figured out how to say yet.
                </p>
              </div>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  Most consultations start with a form. Ours start with a conversation, because the real answer rarely arrives in the first sentence. Kiku is the principle behind Step 1, the Clarity Compass™ assessment; we don't map a pathway until we've actually heard the whole thing, including the parts said quietly, or not said at all.
                </p>
              </div>
            </div>

            {/* 03: KAIZEN */}
            <div className="philo-card" onClick={() => sfx.playSparkle()}>
              <div className="philo-card-left">
                <div className="philo-card-meta">
                  <span className="philo-card-doodle" aria-hidden="true">
                    <DoodlePaperPlane size={26} />
                  </span>
                  <span className="philo-card-num">03</span>
                </div>
                <div className="philo-card-header">
                  <div className="philo-japanese-word">改善</div>
                  <h3 className="philo-name">Kaizen</h3>
                  <div className="philo-translation">continuous improvement</div>
                </div>
                <p className="philo-concept">
                  Progress made in small, honest steps, not one big leap, and never standing still.
                </p>
              </div>
              <div className="philo-how-box">
                <div className="philo-how-label">HOW WE USE IT</div>
                <p>
                  This is why the journey has four stages and is never a single decision: aptitude and passion, best-fit universities, profile and essays, admission and visa. A roadmap needs review as the student, the syllabus, the exam landscape or the goal changes. We review it with you and adjust the next step.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Connector Trail */}
        <div className="who-connector-trail" aria-hidden="true">
          <svg viewBox="0 0 80 80" width="44" height="56" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5">
            <path d="M 40 4 C 22 26 58 50 40 72" />
            <polygon points="36,66 40,75 44,66" fill="#18181b" stroke="none" />
          </svg>
        </div>

        {/* ====================================================
            SECTION 2: FOUNDER & CEO LETTER
            "Building Pathways to Excellence"
            ==================================================== */}
        <section className="who-founder-letter-section who-reveal">
          <div className="founder-letter-frame">
            <div className="letter-corner-doodle lc-top-right" aria-hidden="true">
              <DoodlePaperPlane size={42} />
            </div>
            <div className="letter-corner-doodle lc-bottom-left" aria-hidden="true">
              <DoodleStar size={24} />
            </div>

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
                That realization became the foundation of nPathways Global.
              </p>
              <p>
                This journey did not begin with the ambition to build another study abroad company. It began with a simple but powerful belief that every individual deserves access to quality guidance, meaningful opportunities, and the confidence to pursue a life larger than their circumstances.
              </p>
              <p>
                nPathways Global was built for students standing at crossroads. For parents searching for clarity. For young people with ambition but no roadmap. For dreamers who needed structure. And for capable individuals who simply needed someone to help them see what they were truly capable of becoming.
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
                That is the future nPathways Global hopes to contribute toward. Not by creating dependency, but by creating capable individuals who can stand on their own, think critically, adapt globally, and lead meaningfully.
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
                <div className="signer-role">Founder &amp; CEO, nPathways Global · Skillinum Falcon LLP</div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Connector Trail */}
        <div className="who-connector-trail" aria-hidden="true">
          <svg viewBox="0 0 80 80" width="44" height="56" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5">
            <path d="M 40 4 C 58 26 22 50 40 72" />
            <polygon points="36,66 40,75 44,66" fill="#18181b" stroke="none" />
          </svg>
        </div>

        {/* ====================================================
            SECTION 3: GOVERNANCE & LEGAL ENTITY
            ==================================================== */}
        <section className="who-entity-section who-reveal">
          <div className="entity-box">
            <div className="entity-stamp-doodle" aria-hidden="true">
              <DoodleCompassRose size={44} />
            </div>
            <h4>Corporate Governance &amp; Entity</h4>
            <p>
              <strong>nPathways Global</strong> is a brand of <strong>Skillinum Falcon LLP</strong>, Coimbatore, Tamil Nadu. Our founder, Deepak Rajaa, brings about 17 years of experience in learning and development. We work with transparent fee milestones and dedicated support for every student. The 17 years are my own experience; the LLP was formed in 2024. I have removed &ldquo;full regulatory compliance&rdquo; because it is a broad claim that we would need to prove.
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
