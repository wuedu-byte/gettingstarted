import { useState, useEffect, useRef } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import { learningCards, roadmapSteps, checklistItems } from './data/learningContent';
import type { LearningCard } from './data/learningContent';
import './App.css';

function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'concepts' | 'roadmap' | 'simulator' | 'checklist'>('concepts');

  // Concept Cards State
  const [selectedCard, setSelectedCard] = useState<LearningCard | null>(null);

  // Roadmap Steps State
  const [activeStepId, setActiveStepId] = useState<number>(1);

  // Checklist State
  const [checkedItems, setCheckedItems] = useState<string[]>(() => {
    const saved = localStorage.getItem('edu-web-checklist');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCelebration, setShowCelebration] = useState(false);

  // Simulator State
  const [commitMessage, setCommitMessage] = useState('feat: 나의 첫 교육용 웹 앱 개발');
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [simStatus, setSimStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [simStepProgress, setSimStepProgress] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Wrapper to update checked items and check completion safely
  const updateCheckedItems = (updater: string[] | ((prev: string[]) => string[])) => {
    setCheckedItems((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (next.length === checklistItems.length && checklistItems.length > 0 && prev.length < checklistItems.length) {
        setShowCelebration(true);
      }
      return next;
    });
  };

  // Sync checklist with localStorage
  useEffect(() => {
    localStorage.setItem('edu-web-checklist', JSON.stringify(checkedItems));
  }, [checkedItems]);

  // Auto Scroll Terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [simLogs]);

  // Overall checklist progress
  const totalCount = checklistItems.length;
  const completedCount = checkedItems.filter(id => checklistItems.some(item => item.id === id)).length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Toggle checklist item
  const handleToggleCheck = (id: string) => {
    updateCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Reset checklist
  const handleResetChecklist = () => {
    if (window.confirm('학습 체크리스트를 초기화하시겠습니까? 처음부터 다시 도전할 수 있습니다!')) {
      updateCheckedItems([]);
      setShowCelebration(false);
    }
  };

  // Copy code helper
  const [copyingId, setCopyingId] = useState<number | null>(null);
  const handleCopyCode = (codeText: string, stepId: number) => {
    navigator.clipboard.writeText(codeText).then(() => {
      setCopyingId(stepId);
      setTimeout(() => setCopyingId(null), 1500);
    });
  };

  // Run deployment simulation
  const runSimulation = () => {
    if (simStatus === 'running') return;
    
    setSimStatus('running');
    setSimStepProgress(0);
    setSimLogs([]);

    const logs = [
      { text: '$ git init', type: 'command', delay: 400 },
      { text: 'Initialized empty Git repository in C:/Users/wupar/OneDrive/Documents/Github/gettingstarted/.git/', type: 'system', delay: 800 },
      { text: '$ git add .', type: 'command', delay: 1200 },
      { text: '$ git commit -m "' + commitMessage + '"', type: 'command', delay: 1600 },
      { text: '[main (root-commit) b8a1f2c] ' + commitMessage + '\n 12 files changed, 285 insertions(+)\n create mode 100644 package.json\n create mode 100644 src/App.tsx\n create mode 100644 src/index.css', type: 'system', delay: 2200 },
      { text: '$ git remote add origin https://github.com/edu-teacher/gettingstarted.git', type: 'command', delay: 2800 },
      { text: '$ git push -u origin main', type: 'command', delay: 3200 },
      { text: 'Enumerating objects: 15, done.\nCounting objects: 100% (15/15), done.\nDelta compression using up to 8 threads\nCompressing objects: 100% (12/12), done.\nWriting objects: 100% (15/15), 13.06 KiB | 2.18 MiB/s, done.\nTo https://github.com/edu-teacher/gettingstarted.git\n * [new branch]      main -> main', type: 'system', delay: 4200 },
      { text: '🚀 Vercel Webhook Triggered: Repository "gettingstarted" linked.', type: 'success', delay: 5000 },
      { text: '📦 Deploying project to production...\n   - Creating deployment project...\n   - Inspecting lockfile...\n   - Running build task: "npm run build"...', type: 'system', delay: 5800 },
      { text: 'tsc -b && vite build\nvite v8.0.12 building for production...\n✓ 32 modules transformed.\ndist/index.html                     0.45 kB\ndist/assets/index-D2H0l_Kj.css      4.12 kB\ndist/assets/index-B1tQ0PzK.js     145.22 kB\n✓ built in 1.48s', type: 'system', delay: 7200 },
      { text: '✨ Edge Network upload finished.\n✨ Deployment Completed Successfully!', type: 'success', delay: 8200 },
      { text: '🔗 Live Production URL:\n👉 https://gettingstarted-edu.vercel.app', type: 'success', delay: 9000 }
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSimLogs(prev => [...prev, log.text]);
        setSimStepProgress(Math.round(((index + 1) / logs.length) * 100));
        
        if (index === logs.length - 1) {
          setSimStatus('completed');
          // Add this simulation to checklist progress as a bonus reward
          if (!checkedItems.includes('ch-live')) {
            updateCheckedItems(prev => [...prev, 'ch-live']);
          }
        }
      }, log.delay);
    });
  };

  return (
    <div className="app-container animate-fade-in">
      {/* Celebration Modal */}
      {showCelebration && (
        <div className="celebration-overlay">
          <div className="celebration-modal">
            <span className="celebration-emoji">🎉</span>
            <h2>축하합니다! 완강 달성!</h2>
            <p>
              "교육대학원생을 위한 웹 앱개발 입문" 과정을 성공적으로 끝마치셨습니다! 
              이제 여러분은 웹 앱의 핵심 구조를 이해하고, React와 TypeScript로 기능을 구현하며, 
              Git/GitHub 관리와 Vercel을 통해 전 세계에 내가 만든 교수학습용 도구를 공유할 수 있는 역량을 갖추었습니다.
            </p>
            <p>학교 현장에서 더욱 빛나는 미래 디지털 교육 전문가가 되신 것을 진심으로 응원합니다!</p>
            <button className="sim-btn sim-btn-primary" style={{ width: '100%' }} onClick={() => setShowCelebration(false)}>
              감사합니다! (대시보드로 돌아가기)
            </button>
          </div>
        </div>
      )}

      {/* Header Area */}
      <header className="app-header">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
          <img src={viteLogo} className="animate-spin-slow" alt="Vite logo" style={{ height: '48px', width: 'auto' }} />
          <img src={reactLogo} className="animate-float" alt="React logo" style={{ height: '48px', width: 'auto' }} />
        </div>
        <div className="banner-badge animate-float">🎓 미래 교육을 위한 디지털 리터러시</div>
        <h1 className="gradient-title">교육대학원생을 위한 웹 앱개발 입문</h1>
        <p className="subtitle">
          교실 현장과 교육 연구에 필요한 나만의 웹 앱, 이제 직접 개발하고 배포해 보세요!
          Vite + React + TypeScript 기초부터 클라우드 배포까지 단숨에 익혀봅니다.
        </p>

        {/* Global Progress Panel */}
        <div className="progress-panel glass animate-slide-up">
          <div className="progress-info">
            <div className="progress-header">
              <span>📚 나의 코딩 학습 여정</span>
              <span className="progress-percentage">{progressPercentage}% 완료</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <span className="progress-status-text">
              {progressPercentage === 0 && '🚀 아래 탭들을 보며 차근차근 첫 학습 카드를 체크해 보세요!'}
              {progressPercentage > 0 && progressPercentage < 40 && '🌱 좋은 시작입니다! 개념 탐구 카드를 읽고 체크리스트를 넓혀보세요.'}
              {progressPercentage >= 40 && progressPercentage < 80 && '💪 대단해요! 반 이상 왔습니다. 단계별 실전 로드맵과 시뮬레이터도 경험해 볼까요?'}
              {progressPercentage >= 80 && progressPercentage < 100 && '🔥 거의 다 왔습니다! 배포 시뮬레이터를 돌리고 완강 배지를 얻어보세요!'}
              {progressPercentage === 100 && '🎉 완강을 축하드립니다! 현업 교육용 웹 개발자로서 첫 발걸음을 떼셨습니다.'}
            </span>
          </div>
        </div>
      </header>

      {/* Tab Controls */}
      <nav className="tabs-nav animate-slide-up">
        <button 
          className={`tab-btn ${activeTab === 'concepts' ? 'active' : ''}`}
          onClick={() => setActiveTab('concepts')}
        >
          <span className="tab-icon">💡</span> 개념 탐구 카드
        </button>
        <button 
          className={`tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          <span className="tab-icon">🗺️</span> 단계별 실전 로드맵
        </button>
        <button 
          className={`tab-btn ${activeTab === 'simulator' ? 'active' : ''}`}
          onClick={() => setActiveTab('simulator')}
        >
          <span className="tab-icon">🚀</span> 가상 배포 시뮬레이터
        </button>
        <button 
          className={`tab-btn ${activeTab === 'checklist' ? 'active' : ''}`}
          onClick={() => setActiveTab('checklist')}
        >
          <span className="tab-icon">✅</span> 나의 진척 체크리스트
          {completedCount > 0 && <span style={{ marginLeft: '4px', fontSize: '0.8rem', background: 'var(--primary)', color: 'white', padding: '2px 6px', borderRadius: '10px' }}>{completedCount}</span>}
        </button>
      </nav>

      {/* Tab Contents */}
      <main className="tab-content animate-slide-up">
        
        {/* TAB 1: Concept Deck */}
        {activeTab === 'concepts' && (
          <div className="animate-fade-in">
            <p className="deck-intro">
              웹 앱 개발을 시작하기 위해 꼭 알아야 할 5가지 핵심 기둥입니다. 
              원하는 카드를 선택해 상세 정보와 <strong>교실 속 비유</strong>, 그리고 <strong>교사를 위한 꿀팁</strong>을 확인해 보세요!
            </p>

            <div className="concept-grid">
              {learningCards.map((card) => {
                const isSelected = selectedCard?.id === card.id;
                let colorClass = 'cat-web';
                let iconClass = 'icon-web';
                if (card.id === 'react') { colorClass = 'cat-react'; iconClass = 'icon-react'; }
                if (card.id === 'typescript') { colorClass = 'cat-ts'; iconClass = 'icon-ts'; }
                if (card.id === 'github') { colorClass = 'cat-git'; iconClass = 'icon-git'; }
                if (card.id === 'vercel') { colorClass = 'cat-vercel'; iconClass = 'icon-vercel'; }

                return (
                  <div 
                    key={card.id}
                    className={`concept-card glass ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedCard(card);
                      // Auto-check concept card step on click!
                      let matchChecklistId = 'ch-env';
                      if (card.id === 'react') matchChecklistId = 'ch-component';
                      if (card.id === 'typescript') matchChecklistId = 'ch-vite';
                      if (card.id === 'github') matchChecklistId = 'ch-git-init';
                      if (card.id === 'vercel') matchChecklistId = 'ch-vercel';
                      if (!checkedItems.includes(matchChecklistId)) {
                        updateCheckedItems(prev => [...prev, matchChecklistId]);
                      }
                    }}
                  >
                    <span className="card-difficulty">{card.difficulty}</span>
                    <span className={`card-category ${colorClass}`}>{card.category}</span>
                    <div className="card-header-row">
                      <div className={`card-icon-wrapper ${iconClass}`}>
                        {card.id === 'web-app' && '🌐'}
                        {card.id === 'react' && '⚛️'}
                        {card.id === 'typescript' && '📘'}
                        {card.id === 'github' && '🐙'}
                        {card.id === 'vercel' && '▲'}
                      </div>
                      <h3 className="card-title">{card.title}</h3>
                    </div>
                    <p className="card-summary">{card.summary}</p>
                    <span className="card-click-tip">자세히 읽고 비유 탐험하기</span>
                  </div>
                );
              })}

              {/* Card Detail Panel (Displays when a card is selected) */}
              {selectedCard && (
                <div className="expanded-content-container animate-slide-up">
                  <div className="expanded-header">
                    <div className="expanded-title-group">
                      <span className="banner-badge" style={{ width: 'fit-content', marginBottom: '4px' }}>
                        {selectedCard.category} • 난이도: {selectedCard.difficulty}
                      </span>
                      <h3>{selectedCard.title}</h3>
                    </div>
                    <button className="close-btn" onClick={(e) => { e.stopPropagation(); setSelectedCard(null); }}>×</button>
                  </div>
                  
                  <div className="expanded-body">
                    <div className="expanded-section-left">
                      <div className="detail-block">
                        <div className="detail-title">📖 개념 깊이 알아보기</div>
                        <div className="detail-text">{selectedCard.description}</div>
                      </div>
                      <div className="detail-block analogy-block">
                        <div className="detail-title">🏫 교실 상황에 빗댄 쉬운 비유</div>
                        <div className="detail-text">{selectedCard.analogy}</div>
                      </div>
                    </div>
                    
                    <div className="expanded-section-right">
                      <div className="detail-block tip-block">
                        <div className="detail-title">💡 미래 교사 개발자를 위한 실전 꿀팁</div>
                        <div className="detail-text">{selectedCard.educationalTips}</div>
                      </div>
                      <button 
                        className="sim-btn sim-btn-secondary" 
                        style={{ marginTop: 'auto' }}
                        onClick={() => setSelectedCard(null)}
                      >
                        닫기
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Roadmap Steps */}
        {activeTab === 'roadmap' && (
          <div className="animate-fade-in">
            <p className="deck-intro">
              내 PC에서 시작해 실제 인터넷 클라우드에 나만의 학습 사이트를 탑재하기까지의 6단계 실전 개발 타임라인입니다. 
              각 단계를 차례대로 클릭해 실제 명령어와 소스 코드를 확인하세요!
            </p>

            <div className="roadmap-container">
              {/* Timeline Sidebar */}
              <div className="roadmap-sidebar">
                {roadmapSteps.map((step) => (
                  <button
                    key={step.id}
                    className={`roadmap-menu-item ${activeStepId === step.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveStepId(step.id);
                      // Auto check related checklists!
                      let matchChecklistId = '';
                      if (step.id === 1) matchChecklistId = 'ch-vite';
                      if (step.id === 2) matchChecklistId = 'ch-component';
                      if (step.id === 3) matchChecklistId = 'ch-devserver';
                      if (step.id === 4) matchChecklistId = 'ch-git-init';
                      if (step.id === 5) matchChecklistId = 'ch-github-push';
                      if (step.id === 6) matchChecklistId = 'ch-vercel';
                      
                      if (matchChecklistId && !checkedItems.includes(matchChecklistId)) {
                        updateCheckedItems(prev => [...prev, matchChecklistId]);
                      }
                    }}
                  >
                    <span className="roadmap-step-circle">{step.id}</span>
                    <div className="roadmap-menu-item-text">
                      <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{step.badge}</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{step.title}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Detail Content Panel */}
              {(() => {
                const step = roadmapSteps.find(s => s.id === activeStepId);
                if (!step) return null;

                return (
                  <div className="roadmap-content animate-fade-in" key={step.id}>
                    <div>
                      <span className="roadmap-header-badge">{step.badge}</span>
                      <h3 className="roadmap-step-title">{step.title}</h3>
                    </div>
                    <p className="roadmap-step-desc">{step.description}</p>
                    
                    {step.command && (
                      <div className="roadmap-code-section">
                        <div className="code-header">
                          <span>⚙️ 터미널 명령어 (Terminal Commands)</span>
                          <button 
                            className="copy-btn" 
                            onClick={() => handleCopyCode(step.command || '', step.id)}
                          >
                            {copyingId === step.id ? '✓ 복사완료' : '📄 복사하기'}
                          </button>
                        </div>
                        <pre className="roadmap-code">{step.command}</pre>
                      </div>
                    )}

                    {step.code && (
                      <div className="roadmap-code-section">
                        <div className="code-header">
                          <span>📄 {step.filename || 'Code Snippet'}</span>
                          <button 
                            className="copy-btn" 
                            onClick={() => handleCopyCode(step.code || '', step.id + 100)}
                          >
                            {copyingId === step.id + 100 ? '✓ 복사완료' : '📄 복사하기'}
                          </button>
                        </div>
                        <pre className="roadmap-code">{step.code}</pre>
                      </div>
                    )}

                    <div className="roadmap-explanation">
                      <strong>🔍 원리 파헤치기:</strong> {step.explanation}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 3: Deployment Simulator */}
        {activeTab === 'simulator' && (
          <div className="animate-fade-in">
            <p className="deck-intro">
              GitHub 업로드와 Vercel 배포 흐름이 생소하게 느껴지나요? 
              아래에 나만의 수정 버전을 기록할 <strong>커밋 메시지</strong>를 임의로 입력하고 
              <strong>배포 시뮬레이션 시작</strong>을 클릭하면 클라우드에서 실행되는 실시간 자동화 빌드 배포(CI/CD) 과정을 눈으로 생생히 확인할 수 있습니다!
            </p>

            <div className="simulator-container">
              <div className="simulator-controls">
                <div className="sim-card glass">
                  <h3 style={{ marginBottom: '16px' }}>🛠️ 깃 배포 설정</h3>
                  
                  <div className="sim-step">
                    <div className="sim-input-group">
                      <label htmlFor="commit-msg">작업 기록 메세지 (Commit Message)</label>
                      <input 
                        id="commit-msg"
                        type="text" 
                        className="sim-input" 
                        value={commitMessage}
                        onChange={(e) => setCommitMessage(e.target.value)}
                        disabled={simStatus === 'running'}
                        placeholder="예: feat: 학생 출석 관리 기능 완성"
                      />
                    </div>
                    
                    <button 
                      className="sim-btn sim-btn-primary"
                      onClick={runSimulation}
                      disabled={simStatus === 'running' || !commitMessage.trim()}
                    >
                      {simStatus === 'running' ? `🤖 배포 진행 중 (${simStepProgress}%)` : '🚀 배포 시뮬레이션 시작'}
                    </button>
                    
                    {simStatus === 'completed' && (
                      <button 
                        className="sim-btn sim-btn-secondary"
                        onClick={() => {
                          setSimLogs([]);
                          setSimStatus('idle');
                        }}
                      >
                        🔄 재설정하고 다시 해보기
                      </button>
                    )}
                  </div>
                </div>

                {/* Virtual Browser Preview (Visible when simulation completed) */}
                {simStatus === 'completed' && (
                  <div className="virtual-browser">
                    <div className="browser-header">
                      <div className="terminal-dots">
                        <span className="terminal-dot red"></span>
                        <span className="terminal-dot yellow"></span>
                        <span className="terminal-dot green"></span>
                      </div>
                      <div className="browser-address-bar">
                        🔒 https://gettingstarted-edu.vercel.app
                      </div>
                    </div>
                    <div className="browser-content">
                      <span style={{ fontSize: '1.5rem' }}>🏫</span>
                      <div className="browser-content-title">교육용 웹 앱개발 입문</div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                        작성한 <strong>"{commitMessage}"</strong> 커밋이 Vercel 서버에 탑재되었습니다!
                      </p>
                      <a 
                        href="https://github.com" 
                        target="_blank" 
                        rel="noreferrer"
                        className="sim-btn sim-btn-primary" 
                        style={{ fontSize: '0.8rem', padding: '6px 12px', marginTop: '8px' }}
                        onClick={(e) => {
                          e.preventDefault();
                          alert('가상 배포 완료! 실물 배포는 추후 여러분의 실제 GitHub 레포지토리에 커밋하여 배포해 볼 수 있습니다.');
                        }}
                      >
                        ⚡ 라이브 사이트 방문하기
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Terminal Output */}
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span className="terminal-dot red"></span>
                    <span className="terminal-dot yellow"></span>
                    <span className="terminal-dot green"></span>
                  </div>
                  <span className="terminal-title">bash - Developer CLI Terminal</span>
                  <span style={{ width: '40px' }}></span>
                </div>
                <div className="terminal-body">
                  {simLogs.length === 0 && (
                    <div style={{ color: '#64748b', fontStyle: 'italic' }}>
                      [대기 상태] 배포 시뮬레이션 시작 버튼을 누르면 Git 커밋 내역 및 Vercel 빌드 콘솔 로그가 실시간 출력됩니다...
                    </div>
                  )}
                  {simLogs.map((log, i) => {
                    let logClass = 'system';
                    if (log.startsWith('$ ')) logClass = 'command';
                    else if (log.includes('Successfully!') || log.includes('Live Production URL:') || log.includes('Triggered') || log.startsWith('👉')) logClass = 'success';
                    else if (log.includes('error') || log.includes('failed')) logClass = 'error';

                    return (
                      <div key={i} className={`terminal-log-line ${logClass}`}>
                        {log}
                      </div>
                    );
                  })}
                  <div ref={terminalEndRef} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Checklist Section */}
        {activeTab === 'checklist' && (
          <div className="animate-fade-in">
            <div className="checklist-intro">
              <div>
                <h3 style={{ fontSize: '1.25rem' }}>🎯 실전 완성 가이드 & 진척 관리</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                  준비부터 실전 배포 완료까지, 여러분의 진행 상황을 체크해 보세요. 
                  (위의 학습 카드나 실전 로드맵을 읽어도 자동으로 체크가 연동됩니다!)
                </p>
              </div>
              <button className="checklist-reset-btn" onClick={handleResetChecklist}>
                🔄 진척 초기화
              </button>
            </div>

            {/* Checklist items grouped by categories */}
            <div className="checklist-grid">
              {['1. 준비 및 기본 환경 설정', '2. 로컬 개발 및 UI 커스텀', '3. 버전 관리 (Git/GitHub)', '4. 클라우드 배포'].map((category) => {
                const categoryItems = checklistItems.filter(item => item.category === category);
                
                return (
                  <div key={category} className="checklist-category-group">
                    <h4 className="checklist-category-title">{category}</h4>
                    <div className="checklist-items-list">
                      {categoryItems.map((item) => {
                        const isChecked = checkedItems.includes(item.id);
                        
                        return (
                          <div 
                            key={item.id}
                            className={`checklist-item-card glass ${isChecked ? 'checked' : ''}`}
                            onClick={() => handleToggleCheck(item.id)}
                          >
                            <div className="checklist-checkbox-wrapper">
                              <div className="checklist-checkbox">
                                {isChecked && '✓'}
                              </div>
                            </div>
                            <div className="checklist-item-details">
                              <span className="checklist-item-title">{item.title}</span>
                              <span className="checklist-item-desc">{item.description}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>

      {/* Footer Area */}
      <footer className="app-footer">
        <p>© 2026 교육대학원생을 위한 웹 앱개발 입문. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '6px', opacity: 0.8 }}>
          본 사이트는 React + TypeScript + Vite 기반 프론트엔드로 동작하며, 순수 반응형 CSS 시스템으로 제작되었습니다.
        </p>
      </footer>
    </div>
  );
}

export default App;
