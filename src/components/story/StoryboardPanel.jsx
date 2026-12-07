import React from 'react';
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
import './StoryboardPanel.css';

const StoryboardPanel = ({ panel, onImageClick, onStartJourney }) => {
  const renderScene = () => {
    switch (panel?.id) {
      case 1:
        return <Scene1NormalDay />;
      case 2:
        return <Scene2QuestionsGrow />;
      case 3:
        return <Scene3NewDirection />;
      case 4:
        return <Scene4Conversation />;
      case 5:
        return <Scene5Approach />;
      case 6:
        return <Scene6PathwayStairs />;
      case 7:
        return <Scene7Milestone />;
      case 8:
        return <Scene8NewBeginning />;
      case 9:
        return <Scene9BeyondAdmission />;
      case 10:
        return <Scene10YourTurn onStartJourney={onStartJourney} />;
      default:
        return <Scene1NormalDay />;
    }
  };

  return (
    <div 
      className="storyboard-panel-frame"
      onClick={() => onImageClick && onImageClick(panel)}
      title="Click to view artwork details"
    >
      <div className="storyboard-panel-art-window">
        {renderScene()}

        {/* Hover zoom pill badge */}
        <div className="panel-zoom-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="11" y1="8" x2="11" y2="14" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
          <span>Expand Art</span>
        </div>
      </div>

      <div className="panel-frame-tag">
        <span className="panel-frame-number">Panel {panel.number}: {panel.title}</span>
        <span className="panel-frame-status">✦ Hand-Drawn Living Art</span>
      </div>
    </div>
  );
};

export default StoryboardPanel;
