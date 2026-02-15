import { useState, useEffect } from 'react';
import { ThemeProvider } from './components/theme-provider';
import { ThemeToggle } from './components/theme-toggle';
import { AnimatedBackground } from './components/animated-background';
import { LandingPage } from './components/landing-page';
import { AnalysisDashboard } from './components/analysis-dashboard';
import { ImproveResume } from './components/improve-resume';
import { LoadingScreen } from './components/loading-screen';
import { PageTransition } from './components/page-transition';
import { KeyboardShortcuts } from './components/keyboard-shortcuts';



// Mock analysis data
const mockAnalysisData = {
  atsScore: 78,
  matchPercentage: 75,
  detectedRole: 'Senior Full Stack Developer',
  matchedSkills: [
    'React.js',
    'Node.js',
    'TypeScript',
    'MongoDB',
    'REST APIs',
    'Git',
    'Docker',
    'AWS',
  ],
  missingSkills: [
    'Kubernetes',
    'GraphQL',
    'PostgreSQL',
    'CI/CD',
    'Testing (Jest)',
  ],
  mustHaveSkills: [
    'React.js',
    'Node.js',
    'TypeScript',
    'REST APIs',
  ],
  goodToHaveSkills: [
    'Docker',
    'AWS',
    'MongoDB',
    'GraphQL',
  ],
  insights: [
    'Your resume shows strong technical skills but lacks quantifiable achievements',
    'Consider adding more specific examples of your impact on previous projects',
    'Your soft skills section could be strengthened with concrete examples',
    'Missing key technologies mentioned in the job description',
  ],
  suggestions: [
    'Add metrics like "Improved application performance by 40%" or "Reduced API response time by 300ms"',
    'Include specific project outcomes such as user growth, revenue impact, or efficiency gains',
    'Replace generic phrases with specific scenarios where you demonstrated leadership or collaboration',
    'Consider gaining experience or certifications in Kubernetes and GraphQL to match job requirements',
  ],
};


export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');

  // Fix: Ensure page loads at the top on every screen change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentScreen]);

  const handleAnalyze = (resume, jd) => {
    // Show loading screen first
    setCurrentScreen('loading');
    // Simulate AI analysis with a delay
    setTimeout(() => {
      setCurrentScreen('analysis');
    }, 3000);
  };

  const handleImprove = () => {
    setCurrentScreen('improve');
  };

  const handleReanalyze = () => {
    setCurrentScreen('landing');
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen transition-colors duration-500">
        <AnimatedBackground />
        <ThemeToggle />
        <KeyboardShortcuts onBack={currentScreen !== 'landing' ? handleReanalyze : undefined} />

        <PageTransition pageKey={currentScreen}>
          {currentScreen === 'landing' && (
            <LandingPage onAnalyze={handleAnalyze} />
          )}

          {currentScreen === 'loading' && (
            <LoadingScreen />
          )}

          {currentScreen === 'analysis' && (
            <AnalysisDashboard data={mockAnalysisData} onImprove={handleImprove} />
          )}

          {currentScreen === 'improve' && (
            <ImproveResume onReanalyze={handleReanalyze} />
          )}
        </PageTransition>
      </div>
    </ThemeProvider>
  );
}

