import React, { useState } from 'react';
import { sfx } from '../../utils/soundEffects';
import toast from 'react-hot-toast';
import {
  DoodleCompassRose,
  DoodleGlobe,
  DoodleGradCap,
  DoodleIdeaBulb,
  DoodleStar,
  DoodlePaperPlane
} from '../illustrations/DoodlePack';
import './NPathwaysServiceHub.css';

const TABS = [
  { id: 'compass', label: 'Clarity Compass' },
  { id: 'study-abroad', label: 'Study Abroad Plans' },
  { id: 'destinations', label: 'Destination Packages' },
  { id: 'standalone-visa', label: 'Standalone & Visa' },
  { id: 'test-prep', label: 'Test Prep & Languages' }
];

const NPathwaysServiceHub = ({ onOpenDiscoveryModal }) => {
  const [activeTab, setActiveTab] = useState('compass');
  const [activeCountry, setActiveCountry] = useState('germany');

  const handleAction = (serviceName) => {
    sfx.playSparkle();
    if (onOpenDiscoveryModal) {
      onOpenDiscoveryModal(serviceName);
    } else {
      toast.success(`Selected ${serviceName}. A counsellor will contact you within 24 hours.`);
    }
  };

  return (
    <section id="section-services-pricing" className="npathways-service-hub-section">
      <div className="hub-container">

        {/* Section Header */}
        <div className="hub-header-zone">
          <div className="hub-kicker-badge">
            <DoodleCompassRose size={18} />
            <span>STRUCTURED GUIDANCE &amp; SERVICES</span>
          </div>
          <h2 className="hub-main-headline">
            One Pathway. Planned Properly.
          </h2>
          <p className="hub-subtext">
            No ambiguous promises. No generic templates. Seasoned counsellors providing structured, honest guidance tailored to your pathway.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="hub-nav-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`hub-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => {
                sfx.playClick();
                setActiveTab(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Clarity Compass */}
        {activeTab === 'compass' && (
          <div className="hub-tab-pane animate-fade-in">
            <div className="hub-pane-intro">
              <h3>Know where you are pointed before you start walking.</h3>
              <p>
                Most students choose a stream or country based on marks or casual advice. Clarity Compass pairs structured psychometric mapping (interests, aptitude, personality, values) with an in-depth 1-on-1 counsellor debrief with student and parents.
              </p>
            </div>

            <div className="pricing-cards-grid grid-3-col">
              {/* Core Tier */}
              <div className="pricing-card">
                <div className="card-top-tag">FOUNDATIONAL</div>
                <h4 className="card-title">Compass Core</h4>
                <p className="card-purpose">
                  Ideal for Classes 9–12, Undergraduates, and early-career switchers needing diagnostic clarity.
                </p>
                <ul className="card-features-list">
                  <li><strong>Online Psychometric Assessment</strong> (Aptitude, Personality &amp; Values)</li>
                  <li><strong>Comprehensive Written Report</strong> with Top 7 Career &amp; Course Matches</li>
                  <li><strong>60-Minute 1-on-1 Debrief</strong> with Student &amp; Parent</li>
                  <li><strong>Personalized Pathway Plan</strong> with tangible next milestones</li>
                </ul>
                <button
                  className="hub-cta-btn secondary"
                  onClick={() => handleAction('Clarity Compass Core')}
                >
                  Book Compass Core
                </button>
              </div>

              {/* Pro Tier (Featured) */}
              <div className="pricing-card featured">
                <div className="card-top-tag featured-badge">RECOMMENDED FOR ADMISSIONS</div>
                <h4 className="card-title">Compass Pro</h4>
                <p className="card-purpose">
                  Assessment plus 6 months of guided follow-through to build a competitive university profile.
                </p>
                <ul className="card-features-list">
                  <li><strong>Everything in Compass Core included</strong></li>
                  <li><strong>2 One-on-One Follow-Up Sessions</strong> over 6 months</li>
                  <li><strong>Personalized Profile-Building Roadmap</strong> (Extracurriculars, spikes, projects)</li>
                  <li><strong>Curated Course &amp; College Shortlist</strong> tailored to your budget &amp; ambitions</li>
                </ul>
                <button
                  className="hub-cta-btn primary"
                  onClick={() => handleAction('Clarity Compass Pro')}
                >
                  Enrol in Compass Pro
                </button>
              </div>

              {/* Lite Tier (Institutions) */}
              <div className="pricing-card">
                <div className="card-top-tag">FOR SCHOOLS &amp; COLLEGES</div>
                <h4 className="card-title">Compass Lite</h4>
                <p className="card-purpose">
                  Cohort career assessment for institutions. Minimum 100 students per batch.
                </p>
                <ul className="card-features-list">
                  <li><strong>Online Assessment</strong> for every enrolled student</li>
                  <li><strong>Automated Individual Student Report</strong></li>
                  <li><strong>45-Minute Interactive Group Debrief</strong> on campus or online</li>
                  <li><strong>Institutional Summary Dashboard</strong> for Placement Cells &amp; Leadership</li>
                </ul>
                <button
                  className="hub-cta-btn secondary"
                  onClick={() => handleAction('Clarity Compass Lite (Institutions)')}
                >
                  Request Institution Quote
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Study Abroad Plans */}
        {activeTab === 'study-abroad' && (
          <div className="hub-tab-pane animate-fade-in">
            <div className="hub-pane-intro">
              <h3>Choose the level of support you actually need.</h3>
              <p>
                Studying abroad involves an extensive tail of paperwork. We offer four structured tiers from a starter option to a fully managed journey with pre-departure and landing support.
              </p>
            </div>

            {/* Comparison Matrix Table */}
            <div className="hub-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Service Deliverable</th>
                    <th className="tier-col">
                      <div className="tier-name">Lite</div>
                    </th>
                    <th className="tier-col">
                      <div className="tier-name">Basic</div>
                    </th>
                    <th className="tier-col highlighted">
                      <div className="tier-name">Standard</div>
                      <span className="col-badge">POPULAR</span>
                    </th>
                    <th className="tier-col">
                      <div className="tier-name">Pro</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="feature-label">Target Countries</td>
                    <td>1 Country</td>
                    <td>2 Countries</td>
                    <td className="highlighted-cell">3 Countries</td>
                    <td>5 Countries</td>
                  </tr>
                  <tr>
                    <td className="feature-label">University Applications</td>
                    <td>Up to 3</td>
                    <td>Up to 5</td>
                    <td className="highlighted-cell">Up to 7</td>
                    <td>Up to 10</td>
                  </tr>
                  <tr>
                    <td className="feature-label">IELTS / TOEFL Prep</td>
                    <td>Prep Materials</td>
                    <td>Self-Prep Access</td>
                    <td className="highlighted-cell">Full Course Included</td>
                    <td>Full Course Included</td>
                  </tr>
                  <tr>
                    <td className="feature-label">SOP &amp; Resume</td>
                    <td>Curated Samples</td>
                    <td>Guided Writing</td>
                    <td className="highlighted-cell">Done-for-you Drafting</td>
                    <td>Done-for-you Drafting + Essays</td>
                  </tr>
                  <tr>
                    <td className="feature-label">Visa Assistance</td>
                    <td>Guided Review</td>
                    <td>Done-for-you Filing</td>
                    <td className="highlighted-cell">Done-for-you Filing + Fin Profile</td>
                    <td>Complete Filing + Endorsements</td>
                  </tr>
                  <tr>
                    <td className="feature-label">Mock Visa Interviews</td>
                    <td>2 Sessions</td>
                    <td>3 with Feedback</td>
                    <td className="highlighted-cell">5 with 1-on-1 Coaching</td>
                    <td>Unlimited Mocks</td>
                  </tr>
                  <tr>
                    <td className="feature-label">Travel &amp; Logistics</td>
                    <td>Basic advice</td>
                    <td>Air, Forex &amp; City Guide</td>
                    <td className="highlighted-cell">Travel Insurance + Kit + City Guide</td>
                    <td>Insurance + Luggage Kit + Forex</td>
                  </tr>
                  <tr>
                    <td className="feature-label">Landing &amp; Career Mentoring</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="highlighted-cell">—</td>
                    <td>Alumni Mentoring, Job Prep, Grooming</td>
                  </tr>
                  <tr>
                    <td className="feature-label">Action</td>
                    <td>
                      <button
                        className="tbl-cta-btn outline"
                        onClick={() => handleAction('Study Abroad Lite')}
                      >
                        Choose Lite
                      </button>
                    </td>
                    <td>
                      <button
                        className="tbl-cta-btn secondary"
                        onClick={() => handleAction('Study Abroad Basic')}
                      >
                        Choose Basic
                      </button>
                    </td>
                    <td className="highlighted-cell">
                      <button
                        className="tbl-cta-btn primary"
                        onClick={() => handleAction('Study Abroad Standard')}
                      >
                        Choose Standard
                      </button>
                    </td>
                    <td>
                      <button
                        className="tbl-cta-btn secondary"
                        onClick={() => handleAction('Study Abroad Pro')}
                      >
                        Choose Pro
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-caption-disclaimer">
              <strong>Note:</strong> "Guided" means we review and advise while you complete; "Done for you" means our counsellors draft and handle the execution. University application fees, consular visa charges, test registration, and flight tickets are paid directly to the respective bodies.
            </div>
          </div>
        )}

        {/* Tab 3: Destination Packages */}
        {activeTab === 'destinations' && (
          <div className="hub-tab-pane animate-fade-in">
            <div className="hub-pane-intro">
              <h3>Country-Specific End-to-End Packages. Structured in Milestones.</h3>
              <p>
                Each destination package is structured in stages, moving to the next milestone after key deliverables (such as receiving an official offer letter) are achieved.
              </p>
            </div>

            {/* Country Selector Tabs */}
            <div className="country-subnav">
              <button
                className={`country-pill ${activeCountry === 'germany' ? 'active' : ''}`}
                onClick={() => setActiveCountry('germany')}
              >
                Germany (Masters)
              </button>
              <button
                className={`country-pill ${activeCountry === 'italy' ? 'active' : ''}`}
                onClick={() => setActiveCountry('italy')}
              >
                Italy (Public)
              </button>
              <button
                className={`country-pill ${activeCountry === 'japan' ? 'active' : ''}`}
                onClick={() => setActiveCountry('japan')}
              >
                Japan
              </button>
              <button
                className={`country-pill ${activeCountry === 'mbbs' ? 'active' : ''}`}
                onClick={() => setActiveCountry('mbbs')}
              >
                MBBS Abroad
              </button>
              <button
                className={`country-pill ${activeCountry === 'ivyleague' ? 'active' : ''}`}
                onClick={() => setActiveCountry('ivyleague')}
              >
                Ivy League &amp; Top Global
              </button>
            </div>

            {/* Country Details Box */}
            <div className="country-detail-card">
              {activeCountry === 'germany' && (
                <div>
                  <div className="pkg-header-row">
                    <div>
                      <h4 className="pkg-country-title">Study in Germany (Masters Pathway)</h4>
                      <div className="pkg-tags">Public Universities • Low Tuition • High ROI</div>
                    </div>
                  </div>

                  <div className="stages-grid">
                    <div className="stage-block">
                      <div className="stage-num">STAGE 01</div>
                      <h5>Registration &amp; University Applications</h5>
                      <ul>
                        <li>University profiling and shortlisting (up to 10 universities)</li>
                        <li>Up to 5 complete applications submitted</li>
                        <li>SOP writing, CV crafting, LOR/transcript sample templates</li>
                        <li>APS certificate assistance and interview preparation</li>
                        <li>University correspondence and admission follow-up</li>
                      </ul>
                    </div>

                    <div className="stage-block">
                      <div className="stage-num">STAGE 02</div>
                      <h5>Offer Received → Visa &amp; Landing Services</h5>
                      <ul>
                        <li>Official Offer of Admission confirmation</li>
                        <li>Education loan facilitation &amp; Blocked Account setup</li>
                        <li>German consulate visa documentation &amp; mock interviews</li>
                        <li>Air-ticket, forex, accommodation search &amp; pre-departure session</li>
                        <li><strong>Free travel kit included</strong></li>
                      </ul>
                    </div>
                  </div>

                  <div className="pkg-action-footer">
                    <div className="pkg-exclusions">Excludes: University application fees, consulate visa fee, health insurance, APS verification fee, airfare.</div>
                    <button
                      className="hub-cta-btn primary"
                      onClick={() => handleAction('Germany Masters Package')}
                    >
                      Enquire for Germany Intake
                    </button>
                  </div>
                </div>
              )}

              {activeCountry === 'italy' && (
                <div>
                  <div className="pkg-header-row">
                    <div>
                      <h4 className="pkg-country-title">Study in Italy (Public Universities &amp; Scholarships)</h4>
                      <div className="pkg-tags">100% Regional Scholarship Pathways • DSU Guidance</div>
                    </div>
                  </div>

                  <div className="stages-grid">
                    <div className="stage-block">
                      <div className="stage-num">STAGE 01</div>
                      <h5>Registration, Applications &amp; Offer Letter</h5>
                      <ul>
                        <li>University profiling and shortlisting across top public universities</li>
                        <li>SOP writing, Europass CV formatting, IELTS coaching</li>
                        <li>Up to 5 university applications &amp; follow-up until offer letter</li>
                      </ul>
                    </div>

                    <div className="stage-block">
                      <div className="stage-num">STAGE 02</div>
                      <h5>Scholarships, DOV &amp; Visa Filing</h5>
                      <ul>
                        <li>Regional scholarship application support (e.g., DSU / EDISU)</li>
                        <li>Apostille and translation guidance + Declaration of Value (DOV)</li>
                        <li>Consular visa filing, appointment booking &amp; mock interview</li>
                        <li>Flight, accommodation, forex &amp; pre-departure orientation</li>
                        <li><strong>Free travel kit included</strong></li>
                      </ul>
                    </div>
                  </div>

                  <div className="pkg-action-footer">
                    <div className="pkg-exclusions">Excludes: University enrollment fees, IELTS exam, embassy visa fee, apostille/translation costs.</div>
                    <button
                      className="hub-cta-btn primary"
                      onClick={() => handleAction('Italy Public University Package')}
                    >
                      Enquire for Italy Intake
                    </button>
                  </div>
                </div>
              )}

              {activeCountry === 'japan' && (
                <div>
                  <div className="pkg-header-row">
                    <div>
                      <h4 className="pkg-country-title">Study in Japan (Global Degrees &amp; MEXT Guidance)</h4>
                      <div className="pkg-tags">English-Taught Degrees • Part-Time Work Rights</div>
                    </div>
                  </div>

                  <div className="stages-grid">
                    <div className="stage-block">
                      <div className="stage-num">STAGE 01</div>
                      <h5>Registration &amp; University Applications</h5>
                      <ul>
                        <li>University profiling, SOP drafting, IELTS coaching</li>
                        <li>Up to 3 university applications and professor correspondence</li>
                        <li>Follow-up until receipt of offer letter</li>
                      </ul>
                    </div>

                    <div className="stage-block">
                      <div className="stage-num">STAGE 02</div>
                      <h5>COE, Scholarships &amp; Visa Services</h5>
                      <ul>
                        <li>Certificate of Eligibility (COE) and enrolment documentation</li>
                        <li>Scholarship application assistance and embassy visa interview prep</li>
                        <li>Flight, forex, accommodation support &amp; pre-departure briefing</li>
                        <li><strong>Free travel kit included</strong></li>
                      </ul>
                    </div>
                  </div>

                  <div className="pkg-action-footer">
                    <div className="pkg-exclusions">Excludes: University entrance examination/screening fees, insurance, airfare.</div>
                    <button
                      className="hub-cta-btn primary"
                      onClick={() => handleAction('Study in Japan Package')}
                    >
                      Enquire for Japan Intake
                    </button>
                  </div>
                </div>
              )}

              {activeCountry === 'mbbs' && (
                <div>
                  <div className="pkg-header-row">
                    <div>
                      <h4 className="pkg-country-title">MBBS Abroad (Russia &amp; Georgia)</h4>
                      <div className="pkg-tags">WDOMS Listed • NMC Compliant • English Medium</div>
                    </div>
                  </div>

                  <div className="single-pkg-details">
                    <p>
                      A comprehensive, hassle-free pathway for medical aspirants seeking NMC-approved medical universities in Russia or Georgia.
                    </p>
                    <ul className="pkg-checks-list">
                      <li>University selection and direct admission confirmation</li>
                      <li>NEET scorecard verification and eligibility check</li>
                      <li>Ministry of Education approval &amp; visa invitation processing</li>
                      <li>Flight booking, accompanied travel support, and airport reception</li>
                      <li>Hostel allotment and on-ground student liaison support</li>
                      <li><strong>Free travel kit included</strong></li>
                    </ul>
                  </div>

                  <div className="pkg-action-footer">
                    <div className="pkg-exclusions">Note: Students must qualify NEET. University tuition, hostel, airfare, and visa fees are paid directly to institutions.</div>
                    <button
                      className="hub-cta-btn primary"
                      onClick={() => handleAction('MBBS Abroad Package')}
                    >
                      Check MBBS Eligibility
                    </button>
                  </div>
                </div>
              )}

              {activeCountry === 'ivyleague' && (
                <div>
                  <div className="pkg-header-row">
                    <div>
                      <h4 className="pkg-country-title">Ivy League &amp; Top 30 Global Universities</h4>
                      <div className="pkg-tags">USA • UK • Singapore • Highly Selective Admissions</div>
                    </div>
                  </div>

                  <div className="stages-grid grid-3">
                    <div className="stage-block">
                      <div className="stage-num">STAGE 01</div>
                      <h5>Preparatory Stage (UG Only)</h5>
                      <ul>
                        <li>Book &amp; media writing mentorship</li>
                        <li>Extracurricular profile building &amp; sports/music projects</li>
                        <li>Summer programme selection</li>
                        <li>Social impact and research initiatives</li>
                      </ul>
                    </div>

                    <div className="stage-block">
                      <div className="stage-num">STAGE 02</div>
                      <h5>Core Preparation &amp; Spikes</h5>
                      <ul>
                        <li>Deep academic spike assessment</li>
                        <li>Corporate, social &amp; AI industry networking</li>
                        <li>Advanced analytical reading &amp; writing skills</li>
                        <li>Resume crafting &amp; personal grooming</li>
                      </ul>
                    </div>

                    <div className="stage-block">
                      <div className="stage-num">STAGE 03</div>
                      <h5>Application &amp; Admission</h5>
                      <ul>
                        <li>Applications to up to 10 top universities</li>
                        <li>Essay brainstorming, drafting and review</li>
                        <li>Recommendation letter (LOR) strategy</li>
                        <li>Financial aid / CSS Profile guidance</li>
                        <li>US F-1 Visa / UK CAS interview training</li>
                      </ul>
                    </div>
                  </div>

                  <div className="pkg-action-footer">
                    <div className="pkg-exclusions">UG students complete all 3 stages; Masters and PhD applicants begin directly at Stage 2.</div>
                    <button
                      className="hub-cta-btn primary"
                      onClick={() => handleAction('Ivy League Pathway')}
                    >
                      Apply for Ivy League Evaluation
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Standalone & Visa Services */}
        {activeTab === 'standalone-visa' && (
          <div className="hub-tab-pane animate-fade-in">
            <div className="hub-pane-intro">
              <h3>Standalone Application &amp; Visa Services</h3>
              <p>
                Targeted, à la carte services for students and professionals who only need specific application components, housing/loan setup, or dedicated visa representation.
              </p>
            </div>

            <div className="standalone-services-grid">
              {/* Standalone Application Drafting */}
              <div className="service-column-card">
                <h4 className="col-card-title">Application Drafting &amp; Financial Assistance</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">SOP Writing</div>
                      <div className="item-desc">One tailored Statement of Purpose written for your specific application.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('SOP Writing')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">LOR Drafting</div>
                      <div className="item-desc">One letter of recommendation draft matching target university standards.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('LOR Drafting')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Accommodation &amp; Education Loan Assistance</div>
                      <div className="item-desc">Help finding verified student housing and applying for an education loan (collateral / non-collateral).</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Accommodation & Education Loan Assistance')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comprehensive Visa Services */}
              <div className="service-column-card">
                <h4 className="col-card-title">Dedicated Visa &amp; Relocation Services</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Visa Services</div>
                      <div className="item-desc">Visa guidance, official form filling, document review, financial profiling and appointment booking.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Visa Services')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Visa Services (Rejection Case)</div>
                      <div className="item-desc">Everything in Visa Services plus visa SOP review, a dedicated counsellor and re-application support after a refusal.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Visa Services (Rejection Case)')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Visa + Housing + Ticketing</div>
                      <div className="item-desc">Visa Services with visa SOP review and dedicated counsellor, plus housing, flight ticketing, airport pickup and extra baggage assistance.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Visa + Housing + Ticketing')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Visa + Housing + Ticketing (Re-Application Case)</div>
                      <div className="item-desc">The complete Visa + Housing + Ticketing suite plus full re-application support and refusal remediation after a previous visa refusal.</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Visa + Housing + Ticketing (Re-Application Case)')}
                      >
                        Book Service →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Test Prep & Languages */}
        {activeTab === 'test-prep' && (
          <div className="hub-tab-pane animate-fade-in">
            <div className="hub-pane-intro">
              <h3>Test Prep &amp; Language Add-ons</h3>
              <p>
                Structured test preparation and certified foreign language training tailored to your target score and timeline.
              </p>
            </div>

            <div className="test-prep-multi-grid">
              {/* Category 1: IELTS Courses */}
              <div className="service-column-card">
                <h4 className="col-card-title">IELTS Coaching</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">IELTS Self Prep</div>
                      <div className="item-desc">Pre-recorded, mocks and practice tests</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('IELTS Self Prep')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">IELTS Full Course</div>
                      <div className="item-desc">18 hrs coaching, teaching + mocks</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('IELTS Full Course')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">IELTS Foundation</div>
                      <div className="item-desc">8 weeks, beginner + advanced</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('IELTS Foundation')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">IELTS Personalised Coaching</div>
                      <div className="item-desc">25 hrs, one-to-one online</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('IELTS Personalised Coaching')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category 2: Standardized & Aptitude Tests */}
              <div className="service-column-card">
                <h4 className="col-card-title">PTE, TOEFL, SAT, GRE &amp; GMAT</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">PTE Academic</div>
                      <div className="item-desc">6 weeks, practice tests + mocks</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('PTE Academic')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">TOEFL iBT</div>
                      <div className="item-desc">12 weeks, grammar coaching + doubt solving</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('TOEFL iBT')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">SAT</div>
                      <div className="item-desc">12 weeks, for UG aspirants</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('SAT')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">GRE</div>
                      <div className="item-desc">12 weeks, training + mocks, for master's aspirants</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('GRE')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">GMAT</div>
                      <div className="item-desc">8 weeks, for MBA aspirants</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('GMAT')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">Spoken English Champion</div>
                      <div className="item-desc">10 weeks live, beginner + advanced</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('Spoken English Champion')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category 3: German Language */}
              <div className="service-column-card">
                <h4 className="col-card-title">German Language Training</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">German Basic + A1</div>
                      <div className="item-desc">150 days comprehensive training for German study and visa requirements</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('German Basic + A1')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">German A1 / A2 / B1 (each)</div>
                      <div className="item-desc">90 days dedicated single level coaching</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('German A1 / A2 / B1 (each)')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">German Basic + A1 + A2</div>
                      <div className="item-desc">210 days foundation through elementary qualification</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('German Basic + A1 + A2')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">German Basic to B1</div>
                      <div className="item-desc">308 days complete fluency track for German university admissions</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('German Basic to B1')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category 4: French Language */}
              <div className="service-column-card">
                <h4 className="col-card-title">French Language Training</h4>
                <div className="items-price-table">
                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">French Basic + A1</div>
                      <div className="item-desc">150 days; morning or evening / all timings / weekend</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('French Basic + A1')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">French Basic + A1 + A2</div>
                      <div className="item-desc">Morning or evening / all timings</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('French Basic + A1 + A2')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">French A2 / B1 / B2 (each)</div>
                      <div className="item-desc">90 days dedicated single level coaching</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('French A2 / B1 / B2 (each)')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>

                  <div className="item-row">
                    <div className="item-main-col">
                      <div className="item-name">French B1 + B2 + TEF</div>
                      <div className="item-desc">210 days advanced proficiency and Canadian immigration TEF preparation</div>
                    </div>
                    <div className="item-action-col">
                      <button
                        className="item-book-btn"
                        onClick={() => handleAction('French B1 + B2 + TEF')}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mandatory Common Terms & Regulatory Footer */}
        <div className="hub-legal-footer">
          <div className="legal-entity-row">
            <p>
              <strong>nPathways Global</strong> is a brand of <strong>Skillinum Falcon LLP</strong>, 13C, Railway Feeder Road, Periyanaickenpalayam, Coimbatore North, Coimbatore, Tamil Nadu 641020.
            </p>
          </div>
          <div className="legal-terms-row">
            <p>
              Third-party fees (universities, testing bodies, consulates, awarding bodies) are paid directly by the student and are not collected by us. Admission, visa and exam outcomes rest with the concerned institutions.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NPathwaysServiceHub;