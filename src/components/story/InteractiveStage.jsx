import React, { useState, useEffect } from 'react';
import {
  Scene1NormalDay,
  Scene2QuestionsGrow,
  Scene3NewDirection,
  Scene4Conversation,
  Scene5Approach
} from '../illustrations/ScenesPart1';
import {
  Scene6PathwayStairs,
  Scene7Milestone,
  Scene8NewBeginning,
  Scene9BeyondAdmission,
  Scene10YourTurn
} from '../illustrations/ScenesPart2';
import { STORY_PANELS } from '../../utils/storyboardHelper';
import { sfx } from '../../utils/soundEffects';
import './InteractiveStage.css';

const InteractiveStage = ({ activeStage = 1, onStageChange, onStartJourney, onOpenGuide }) => {
  const [currentIdx, setCurrentIdx] = useState(activeStage - 1);
  const [interactionActive, setInteractionActive] = useState(false);
  const [userChoice, setUserChoice] = useState(null);

  // Sync external stage changes
  useEffect(() => {
    setCurrentIdx(activeStage - 1);
  }, [activeStage]);

  // Keyboard navigation (Left / Right Arrow)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIdx]);

  const goToNext = () => {
    if (currentIdx < STORY_PANELS.length - 1) {
      sfx.playWhoosh();
      const next = currentIdx + 1;
      setCurrentIdx(next);
      setInteractionActive(false);
      setUserChoice(null);
      if (onStageChange) onStageChange(next + 1);
    } else if (currentIdx === STORY_PANELS.length - 1 && onStartJourney) {
      onStartJourney();
    }
  };

  const goToPrev = () => {
    if (currentIdx > 0) {
      sfx.playWhoosh();
      const prev = currentIdx - 1;
      setCurrentIdx(prev);
      setInteractionActive(false);
      setUserChoice(null);
      if (onStageChange) onStageChange(prev + 1);
    }
  };

  const jumpToStage = (idx) => {
    sfx.playClick();
    setCurrentIdx(idx);
    setInteractionActive(false);
    setUserChoice(null);
    if (onStageChange) onStageChange(idx + 1);
  };

  const currentPanel = STORY_PANELS[currentIdx] || STORY_PANELS[0];

  // Render the drawn vector scene
  const renderDrawnVectorScene = (id) => {
    switch (id) {
      case 1: return <Scene1NormalDay />;
      case 2: return <Scene2QuestionsGrow />;
      case 3: return <Scene3NewDirection />;
      case 4: return <Scene4Conversation />;
      case 5: return <Scene5Approach />;
      case 6: return <Scene6PathwayStairs />;
      case 7: return <Scene7Milestone />;
      case 8: return <Scene8NewBeginning />;
      case 9: return <Scene9BeyondAdmission />;
      case 10: return <Scene10YourTurn onStartJourney={onStartJourney} />;
      default: return <Scene1NormalDay />;
    }
  };

  // Stage-specific interactive micro-mechanics (WhoIsGuilty style)
  const handleMicroInteraction = (type) => {
    setUserChoice(type);
    setInteractionActive(true);

    if (type === 'sparkle' || type === 'mentor') {
      sfx.playSparkle();
    } else if (type === 'admit') {
      sfx.playCelebration();
    } else if (type === 'pop') {
      sfx.playPop();
    } else {
      sfx.playClick();
    }
  };

  return (
    <div className="stage-fullscreen-arena">
      {/* 1. TOP HUD BAR: Stage Progress, Title & Timeline */}
      <div className="stage-fullscreen-hud-top">
        <div className="hud-stage-identity">
          <span className="hud-stage-pill">STAGE 0{currentPanel.id} / 10</span>
          <h2 className="hud-stage-title">{currentPanel.title}</h2>
          <span className="hud-stage-tag">{currentPanel.tag}</span>
        </div>

        {/* Center Timeline Scrubber */}
        <div className="hud-timeline-scrubber" role="tablist">
          {STORY_PANELS.map((p, idx) => (
            <button
              key={p.id}
              className={`hud-step-dot ${currentIdx === idx ? 'active' : ''} ${currentIdx > idx ? 'completed' : ''}`}
              onClick={() => jumpToStage(idx)}
              title={`Stage ${p.number}: ${p.title}`}
              aria-label={`Jump to stage ${p.number}`}
            >
              <span className="dot-number">{p.number}</span>
            </button>
          ))}
        </div>

        {/* Right Keyboard Indicator & Guide Shortcut */}
        <div className="hud-quick-actions">
          <span className="hud-key-hint">Press ← → to navigate</span>
          {onOpenGuide && (
            <button className="hud-guide-link" onClick={onOpenGuide}>
              Read Practical Guide →
            </button>
          )}
        </div>
      </div>

      {/* 2. MAIN CENTER PROSCENIUM (FULL VIEWPORT ARTWORK ARENA) */}
      <div className="stage-fullscreen-center">
        {/* Floating Left Arrow on Viewport Edge */}
        <button
          className={`stage-edge-arrow arrow-left ${currentIdx === 0 ? 'disabled' : ''}`}
          onClick={goToPrev}
          disabled={currentIdx === 0}
          aria-label="Previous Stage"
          title="Previous Stage (ArrowLeft)"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Central Pure Vector Artwork Canvas */}
        <div className="stage-full-canvas-host">
          <div className="stage-art-viewport">
            {renderDrawnVectorScene(currentPanel.id)}
          </div>
        </div>

        {/* Floating Right Arrow on Viewport Edge */}
        <button
          className="stage-edge-arrow arrow-right"
          onClick={goToNext}
          aria-label={currentIdx === STORY_PANELS.length - 1 ? 'Start Your Journey' : 'Next Stage'}
          title="Next Stage (ArrowRight)"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* 3. BOTTOM FLOATING COMMAND DOCK (Speech Dialogue & Gamified Decisions) */}
      <div className="stage-fullscreen-dock">
        {/* Left Column: Dialogue & Subtitle */}
        <div className="dock-dialogue-zone">
          <div className="dock-speech-bubble">
            <span className="bubble-quote-glyph">“</span>
            <p className="dock-dialogue-quote">{currentPanel.dialogue}</p>
          </div>
          <p className="dock-stage-subtitle">{currentPanel.subtitle}</p>
        </div>

        {/* Center Column: Interactive Gamified Dilemma Pills (WhoIsGuilty style) */}
        <div className="dock-interactive-zone">
          {/* Stage 1: Stream Dilemma */}
          {currentPanel.id === 1 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">What creates the most doubt?</span>
              <div className="dock-pills-row">
                <button 
                  className={`dock-pill-btn ${userChoice === 'stream' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('stream')}
                >
                  Choosing wrong stream
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'abroad' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('abroad')}
                >
                  Study Abroad vs Local
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'parent' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('parent')}
                >
                  Parental expectations
                </button>
              </div>
              {userChoice && (
                <div className="dock-feedback-banner fade-in">
                  <span>💡 <strong>NPathways Insight:</strong> 82% of students feel this exact pressure. One honest conversation dissolves the confusion.</span>
                </div>
              )}
            </div>
          )}

          {/* Stage 2: Career Pivot */}
          {currentPanel.id === 2 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">What drives your desire to pivot?</span>
              <div className="dock-pills-row">
                <button 
                  className={`dock-pill-btn ${userChoice === 'salary' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('salary')}
                >
                  Higher earning potential
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'burnout' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('burnout')}
                >
                  Work routine burnout
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'pr' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('pr')}
                >
                  Global residency
                </button>
              </div>
              {userChoice && (
                <div className="dock-feedback-banner fade-in">
                  <span>☕ <strong>NPathways Insight:</strong> A Master's is an investment, not an escape hatch. We verify target job demand first.</span>
                </div>
              )}
            </div>
          )}

          {/* Stage 3: Discovering NPathways */}
          {currentPanel.id === 3 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Why do conventional consultancies feel broken?</span>
              <div className="dock-pills-row">
                <button 
                  className={`dock-pill-btn ${userChoice === 'commission' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('sparkle')}
                >
                  Commission-driven quotas
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'onesize' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('sparkle')}
                >
                  One-size-fits-all lists
                </button>
              </div>
              {userChoice && (
                <div className="dock-feedback-banner fade-in">
                  <span>🌿 <strong>The NPathways Rule:</strong> We are mentors, not seat-fillers. Purpose comes before university commission rankings.</span>
                </div>
              )}
            </div>
          )}

          {/* Stage 4: The Conversation */}
          {currentPanel.id === 4 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Experience Kiku (True Listening):</span>
              <button 
                className="dock-action-trigger"
                onClick={() => handleMicroInteraction('mentor')}
              >
                🎧 Hear the Mentor's First Question
              </button>
              {interactionActive && (
                <div className="dock-feedback-banner fade-in">
                  <span>💡 <em>"Tell me what you love doing when no one is evaluating you or grading your work."</em></span>
                </div>
              )}
            </div>
          )}

          {/* Stage 5: The Philosophy Triad */}
          {currentPanel.id === 5 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Explore our 3 Core Pillars:</span>
              <div className="dock-pills-row">
                <button 
                  className={`dock-pill-btn ${userChoice === 'ikigai' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('pop')}
                >
                  Ikigai (Purpose)
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'kiku' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('pop')}
                >
                  Kiku (Deep Listening)
                </button>
                <button 
                  className={`dock-pill-btn ${userChoice === 'kaizen' ? 'selected' : ''}`}
                  onClick={() => handleMicroInteraction('pop')}
                >
                  Kaizen (Step by Step)
                </button>
              </div>
              {userChoice && (
                <div className="dock-feedback-banner fade-in">
                  <span>🎯 
                    {userChoice === 'ikigai' && 'Harmonizing passion, skill, societal need, and livelihood.'}
                    {userChoice === 'kiku' && 'Listening without rushing to pitch or sell.'}
                    {userChoice === 'kaizen' && 'Breaking an overwhelming journey into manageable weekly steps.'}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Stage 6: The Staircase Roadmap */}
          {currentPanel.id === 6 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Which milestone feels most intimidating?</span>
              <div className="dock-pills-row">
                <button className="dock-pill-btn" onClick={() => handleMicroInteraction('click')}>
                  Standardized Exams
                </button>
                <button className="dock-pill-btn" onClick={() => handleMicroInteraction('click')}>
                  SOP & Story Essays
                </button>
                <button className="dock-pill-btn" onClick={() => handleMicroInteraction('click')}>
                  Scholarships & Funding
                </button>
              </div>
              {userChoice && (
                <div className="dock-feedback-banner fade-in">
                  <span>🪜 <strong>Dedicated Mentors:</strong> We assign specialists for each flight of stairs — you never walk alone.</span>
                </div>
              )}
            </div>
          )}

          {/* Stage 7: The Big Milestone! */}
          {currentPanel.id === 7 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">The Moment of Truth:</span>
              <button 
                className="dock-action-trigger btn-gold-burst"
                onClick={() => handleMicroInteraction('admit')}
              >
                🎉 Unfold the Admission Letter!
              </button>
              {interactionActive && (
                <div className="dock-feedback-banner celebration-glow fade-in">
                  <span>📜 <strong>Admitted! ✓</strong> A moment of pride for student and family, earned through strategic preparation.</span>
                </div>
              )}
            </div>
          )}

          {/* Stage 8: Campus Arrival */}
          {currentPanel.id === 8 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Pre-Departure Preparedness:</span>
              <div className="dock-tags-inline">
                <span>✓ Student Visa Clearance</span>
                <span>✓ Forex & Banking</span>
                <span>✓ Local Student Network</span>
              </div>
              <div className="dock-feedback-banner fade-in mt-1">
                <span>🌍 Step off the plane into a welcoming community, not a bewildering foreign city.</span>
              </div>
            </div>
          )}

          {/* Stage 9: Beyond Admission */}
          {currentPanel.id === 9 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Post-Arrival Mentorship:</span>
              <div className="dock-tags-inline">
                <span>☑ Settle in & Housing</span>
                <span>☑ Academic Course Planning</span>
                <span>☑ Internship & Job Hunting</span>
                <span>☑ Continuous Mentorship</span>
              </div>
            </div>
          )}

          {/* Stage 10: Your Turn */}
          {currentPanel.id === 10 && (
            <div className="dock-choice-wrapper">
              <span className="choice-kicker">Your journey starts with a conversation:</span>
              <button 
                className="dock-action-trigger btn-gold-burst font-black"
                onClick={onStartJourney}
              >
                Schedule Free 1-on-1 Discovery →
              </button>
              <span className="dock-mini-caption">Zero sales pressure · 100% focused on your goals</span>
            </div>
          )}
        </div>

        {/* Right Column: Next Button Controller */}
        <div className="dock-nav-zone">
          {currentIdx < STORY_PANELS.length - 1 ? (
            <button className="dock-btn-next" onClick={goToNext}>
              <span>Next Scene</span>
              <span className="dock-arrow-icon">→</span>
            </button>
          ) : (
            <button className="dock-btn-next btn-gold-burst font-black" onClick={onStartJourney}>
              <span>Start Journey</span>
              <span className="dock-arrow-icon">→</span>
            </button>
          )}
          <span className="dock-step-counter">Scene {currentPanel.number} of 10</span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveStage;
